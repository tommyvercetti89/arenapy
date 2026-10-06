import json
import os
import queue
import re
import subprocess
import sys
import threading
import tkinter as tk
from pathlib import Path
from tkinter import filedialog, messagebox, ttk

BASE_DIR = Path(__file__).resolve().parent.parent
JSON_PATH = BASE_DIR / "questions.json"
JS_PATH = BASE_DIR / "questions.js"
SW_PATH = BASE_DIR / "sw.js"

DIFFS = ["beginner", "intermediate", "advanced", "expert"]
DIFF_LABELS = {
    "beginner": "Başlangıç",
    "intermediate": "Orta",
    "advanced": "İleri",
    "expert": "Uzman"
}
LABEL_TO_DIFF = {label: key for key, label in DIFF_LABELS.items()}

Q_TYPES = [
    ("output", "Bu kodun çıktısı nedir?"),
    ("run", "Bu kodu çalıştırınca ne olur?"),
    ("screen", "Ekrana ne yazdırılır?")
]
LABEL_TO_QTYPE = {label: key for key, label in Q_TYPES}
QTYPE_TO_LABEL = {key: label for key, label in Q_TYPES}

ERR_OPTION = {"tr": "Hata verir", "en": "Raises an error"}
ERROR_NAMES = {
    "TypeError", "ValueError", "NameError", "KeyError", "IndexError",
    "ZeroDivisionError", "AttributeError", "SyntaxError", "IndentationError",
    "UnboundLocalError", "RecursionError", "OverflowError", "RuntimeError",
    "StopIteration", "ImportError", "OSError"
}

GIT_NAME = "tommyvercetti89"
GIT_EMAIL = "251458081+tommyvercetti89@users.noreply.github.com"

BG = "#000000"
PANEL = "#0b0b10"
FIELD = "#13131a"
BORDER = "#2a2a35"
FG = "#ffffff"
MUTED = "#c6c6d0"
DIM = "#8b8b97"
YELLOW = "#ffd43b"
GREEN = "#3ddc84"
RED = "#ff6b6b"


def load_data(path=JSON_PATH):
    with open(path, "r", encoding="utf-8") as handle:
        data = json.load(handle)
    if "questions" not in data or "topics" not in data:
        raise ValueError("Geçersiz soru dosyası: questions/topics bulunamadı")
    return data


def save_data(data, path=JSON_PATH):
    with open(path, "w", encoding="utf-8", newline="\n") as handle:
        json.dump(data, handle, ensure_ascii=False, indent=2)
        handle.write("\n")


def option_tr(option):
    if isinstance(option, str):
        return option
    return option.get("tr", "")


def option_en(option):
    if isinstance(option, str):
        return option
    return option.get("en", "")


def normalize_option(tr_text, en_text):
    tr_text = tr_text.strip()
    en_text = en_text.strip()
    if tr_text == ERR_OPTION["tr"]:
        return dict(ERR_OPTION)
    if en_text and en_text != tr_text:
        return {"tr": tr_text, "en": en_text}
    return tr_text


def run_code(code, timeout=12):
    env = os.environ.copy()
    env["PYTHONIOENCODING"] = "utf-8"
    try:
        proc = subprocess.run(
            [sys.executable, "-c", code],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            env=env,
            timeout=timeout
        )
    except subprocess.TimeoutExpired:
        return "timeout", "", ""
    if proc.returncode == 0:
        return "ok", proc.stdout, proc.stderr
    return "error", proc.stdout, proc.stderr


def last_error_line(stderr):
    lines = [line.strip() for line in stderr.strip().splitlines() if line.strip()]
    return lines[-1] if lines else "bilinmeyen hata"


def check_question(item):
    expected = option_tr(item["options"][item["answer"]])

    if item.get("skipAuto"):
        return True, "manuel onaylı (otomatik doğrulama atlandı)"

    status, out, err = run_code(item["code"])

    if expected == ERR_OPTION["tr"]:
        if status == "error":
            return True, "doğru: kod hata veriyor"
        if status == "timeout":
            return False, "kod zaman aşımına uğradı, hata beklendiyse de uygun değil"
        return False, "hata bekleniyordu ama kod sorunsuz çalıştı"

    if expected in ERROR_NAMES:
        if status == "timeout":
            return False, "zaman aşımı"
        if status == "ok":
            return False, f"{expected} bekleniyordu ama kod hata vermedi"
        ok = expected in last_error_line(err)
        return ok, f"beklenen hata: {expected}"

    if status == "timeout":
        return False, "zaman aşımı"
    if status == "error":
        return False, f"kod hata verdi: {last_error_line(err)}"

    actual = out.strip()
    if actual == expected:
        return True, f"doğru: {actual!r}"
    return False, f"beklenen: {expected!r} | gerçek çıktı: {actual!r}"


def verify_all(data, on_progress=None):
    errors = []
    warnings = []
    total = 0
    for diff in DIFFS:
        for index, item in enumerate(data["questions"].get(diff, [])):
            total += 1
            if on_progress:
                on_progress(total, f"{DIFF_LABELS[diff]} #{index + 1}")
            ok, message = check_question(item)
            label = f"{diff}[{index + 1}]"
            if not ok:
                errors.append(f"{label}: {message}")
            elif item.get("skipAuto"):
                warnings.append(f"{label}: {message}")
    return total, errors, warnings


def js_str(text):
    return json.dumps(text, ensure_ascii=False)


def js_template(text):
    escaped = text.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
    return "`" + escaped + "`"


def option_js(option):
    if isinstance(option, str):
        return js_str(option)
    if option.get("tr") == ERR_OPTION["tr"] and option.get("en") == ERR_OPTION["en"]:
        return "ERR"
    return "{ tr: " + js_str(option.get("tr", "")) + ", en: " + js_str(option.get("en", "")) + " }"


def build_js(data):
    lines = []
    lines.append('const ERR = { tr: "Hata verir", en: "Raises an error" };')
    lines.append("")
    lines.append("const QUESTIONS = {")

    for diff_index, diff in enumerate(DIFFS):
        items = data["questions"].get(diff, [])
        lines.append(f"  {diff}: [")
        for item_index, item in enumerate(items):
            lines.append("    {")
            lines.append("      code: " + js_template(item["code"]) + ",")
            if item.get("q") and item["q"] != "output":
                lines.append("      q: " + js_str(item["q"]) + ",")
            options = ", ".join(option_js(option) for option in item["options"])
            lines.append("      options: [" + options + "],")
            lines.append(f'      answer: {int(item["answer"])},')
            if item.get("skipAuto"):
                lines.append("      skipAuto: true,")
            lines.append("      explanation: {")
            lines.append("        tr: " + js_template(item["explanation"]["tr"]) + ",")
            lines.append("        en: " + js_template(item["explanation"]["en"]))
            lines.append("      }")
            lines.append("    }" + ("," if item_index != len(items) - 1 else ""))
        lines.append("  ]" + ("," if diff_index != len(DIFFS) - 1 else ""))
        if diff_index != len(DIFFS) - 1:
            lines.append("")

    lines.append("};")
    lines.append("")
    lines.append("const TOPIC_LABELS = {")
    topic_items = list(data["topics"].items())
    for index, (topic_key, label) in enumerate(topic_items):
        suffix = "," if index != len(topic_items) - 1 else ""
        lines.append(f"  {js_str(topic_key)}: {{ tr: {js_str(label['tr'])}, en: {js_str(label['en'])} }}{suffix}")
    lines.append("};")
    lines.append("")
    lines.append("const TOPICS = {")
    for diff_index, diff in enumerate(DIFFS):
        topics = [item["topic"] for item in data["questions"].get(diff, [])]
        suffix = "," if diff_index != len(DIFFS) - 1 else ""
        lines.append(f"  {diff}: [{', '.join(js_str(topic) for topic in topics)}]{suffix}")
    lines.append("};")
    lines.append("")
    return "\n".join(lines)


def write_js(data):
    content = build_js(data)
    with open(JS_PATH, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(content)


def bump_sw_cache():
    if not SW_PATH.exists():
        return None
    text = SW_PATH.read_text(encoding="utf-8")
    match = re.search(r'const CACHE = "arenapy-v(\d+)";', text)
    if not match:
        return None
    new_version = int(match.group(1)) + 1
    text = text.replace(match.group(0), f'const CACHE = "arenapy-v{new_version}";')
    with open(SW_PATH, "w", encoding="utf-8", newline="\n") as handle:
        handle.write(text)
    return new_version


def run_git(args, timeout=None):
    return subprocess.run(
        ["git"] + args,
        cwd=str(BASE_DIR),
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=timeout
    )


def git_publish(message):
    log_parts = []

    result = run_git(["add", "questions.json", "questions.js", "sw.js"])
    log_parts.append("$ git add\n" + (result.stdout or "") + (result.stderr or ""))
    if result.returncode != 0:
        return False, "\n".join(log_parts)

    result = run_git([
        "-c", f"user.name={GIT_NAME}",
        "-c", f"user.email={GIT_EMAIL}",
        "commit", "-m", message
    ])
    log_parts.append("$ git commit\n" + (result.stdout or "") + (result.stderr or ""))
    combined = (result.stdout or "") + (result.stderr or "")
    if result.returncode != 0:
        if "nothing to commit" in combined:
            return True, "Değişiklik yok, commit gerekmedi."
        return False, "\n".join(log_parts)

    result = run_git(["push"], timeout=120)
    log_parts.append("$ git push\n" + (result.stdout or "") + (result.stderr or ""))
    if result.returncode != 0:
        return False, "\n".join(log_parts)

    return True, "\n".join(log_parts)


class EditorApp:
    def __init__(self, root):
        self.root = root
        self.data = load_data()
        self.current = None
        self.busy = False
        self.task_queue = queue.Queue()
        self.option_tr_vars = [tk.StringVar() for _ in range(4)]
        self.option_en_vars = [tk.StringVar() for _ in range(4)]
        self.option_tr_prev = [""] * 4
        self.answer_var = tk.IntVar(value=-1)
        self.search_var = tk.StringVar()
        self.level_filter_var = tk.StringVar(value="Tümü")
        self.diff_var = tk.StringVar()
        self.topic_var = tk.StringVar()
        self.qtype_var = tk.StringVar()
        self.status_var = tk.StringVar(value="Hazır")

        self._build_style()
        self._build_layout()
        self._bind_events()
        self.refresh_tree()
        self.update_counts()

    def _build_style(self):
        self.root.configure(bg=BG)
        self.root.title("ArenaPy Soru Editörü")
        self.root.geometry("1240x780")
        self.root.minsize(1000, 640)

        style = ttk.Style(self.root)
        style.theme_use("clam")
        style.configure(".", background=BG, foreground=FG, fieldbackground=FIELD,
                        bordercolor=BORDER, lightcolor=PANEL, darkcolor=PANEL)
        style.configure("TFrame", background=BG)
        style.configure("Panel.TFrame", background=PANEL)
        style.configure("TLabel", background=BG, foreground=FG)
        style.configure("Muted.TLabel", background=BG, foreground=DIM)
        style.configure("Panel.TLabel", background=PANEL, foreground=MUTED)
        style.configure("TButton", background=FIELD, foreground=FG, padding=6, borderwidth=1)
        style.map("TButton",
                  background=[("active", "#22222c"), ("disabled", "#101015")],
                  foreground=[("disabled", DIM)])
        style.configure("Accent.TButton", background=YELLOW, foreground="#141414")
        style.map("Accent.TButton", background=[("active", "#ffdf60"), ("disabled", "#3a3320")])
        style.configure("Danger.TButton", background="#2a1416", foreground=RED)
        style.map("Danger.TButton", background=[("active", "#3a1a1d")])
        style.configure("TCombobox", fieldbackground=FIELD, background=FIELD,
                        foreground=FG, arrowcolor=FG, selectbackground=FIELD,
                        selectforeground=FG)
        style.map("TCombobox",
                  fieldbackground=[("readonly", FIELD)],
                  foreground=[("readonly", FG)])
        style.configure("Treeview", background=PANEL, fieldbackground=PANEL,
                        foreground=FG, rowheight=25, borderwidth=0)
        style.configure("Treeview.Heading", background=FIELD, foreground=MUTED,
                        borderwidth=0, padding=4)
        style.map("Treeview", background=[("selected", "#2a2a36")],
                  foreground=[("selected", FG)])
        style.configure("TRadiobutton", background=BG, foreground=FG)
        style.map("TRadiobutton", background=[("active", BG)], foreground=[("active", FG)])
        style.configure("TEntry", fieldbackground=FIELD, foreground=FG, insertcolor=FG)
        style.configure("Horizontal.TProgressbar", background=YELLOW, troughcolor=PANEL,
                        bordercolor=BG, lightcolor=YELLOW, darkcolor=YELLOW)

        self.root.option_add("*TCombobox*Listbox.background", FIELD)
        self.root.option_add("*TCombobox*Listbox.foreground", FG)
        self.root.option_add("*TCombobox*Listbox.selectBackground", "#2a2a36")
        self.root.option_add("*TCombobox*Listbox.selectForeground", YELLOW)

    def _build_layout(self):
        self.root.grid_rowconfigure(1, weight=1)
        self.root.grid_columnconfigure(0, weight=1)

        header = ttk.Frame(self.root, padding=(14, 12, 14, 8))
        header.grid(row=0, column=0, sticky="ew")
        ttk.Label(header, text="ArenaPy Soru Editörü",
                  font=("Segoe UI", 15, "bold")).pack(side="left")
        self.counts_label = ttk.Label(header, style="Muted.TLabel", text="")
        self.counts_label.pack(side="right")

        main = ttk.Frame(self.root, padding=(14, 0, 14, 8))
        main.grid(row=1, column=0, sticky="nsew")
        main.grid_rowconfigure(0, weight=1)
        main.grid_columnconfigure(0, weight=0)
        main.grid_columnconfigure(1, weight=1)

        left = ttk.Frame(main, style="Panel.TFrame", padding=10)
        left.grid(row=0, column=0, sticky="nsw", padx=(0, 10))
        left.grid_rowconfigure(3, weight=1)
        left.grid_columnconfigure(0, weight=1)

        ttk.Label(left, text="Sorular", style="Panel.TLabel",
                  font=("Segoe UI", 11, "bold")).grid(row=0, column=0, sticky="w")
        ttk.Entry(left, textvariable=self.search_var).grid(row=1, column=0, sticky="ew", pady=(6, 4))
        ttk.Combobox(left, textvariable=self.level_filter_var, state="readonly",
                     values=["Tümü"] + [DIFF_LABELS[d] for d in DIFFS]).grid(
            row=2, column=0, sticky="ew", pady=(0, 6))

        tree_frame = ttk.Frame(left, style="Panel.TFrame")
        tree_frame.grid(row=3, column=0, sticky="nsew")
        tree_frame.grid_rowconfigure(0, weight=1)
        tree_frame.grid_columnconfigure(0, weight=1)
        self.tree = ttk.Treeview(tree_frame, columns=("level", "topic", "code", "answer"),
                                 show="headings", selectmode="browse")
        self.tree.heading("level", text="Seviye")
        self.tree.heading("topic", text="Konu")
        self.tree.heading("code", text="Kod")
        self.tree.heading("answer", text="Doğru")
        self.tree.column("level", width=80, stretch=False)
        self.tree.column("topic", width=120, stretch=False)
        self.tree.column("code", width=240, stretch=True)
        self.tree.column("answer", width=80, stretch=False)
        self.tree.grid(row=0, column=0, sticky="nsew")
        tree_scroll = ttk.Scrollbar(tree_frame, orient="vertical", command=self.tree.yview)
        tree_scroll.grid(row=0, column=1, sticky="ns")
        self.tree.configure(yscrollcommand=tree_scroll.set)

        right = ttk.Frame(main, padding=0)
        right.grid(row=0, column=1, sticky="nsew")
        right.grid_columnconfigure(0, weight=1)
        right.grid_rowconfigure(2, weight=1)

        top_form = ttk.Frame(right)
        top_form.grid(row=0, column=0, sticky="ew")
        top_form.grid_columnconfigure(5, weight=1)

        ttk.Label(top_form, text="Seviye").grid(row=0, column=0, sticky="w", padx=(0, 6))
        self.diff_box = ttk.Combobox(top_form, textvariable=self.diff_var, state="readonly",
                                     width=12, values=[DIFF_LABELS[d] for d in DIFFS])
        self.diff_box.grid(row=0, column=1, sticky="w", padx=(0, 14))

        ttk.Label(top_form, text="Konu").grid(row=0, column=2, sticky="w", padx=(0, 6))
        self.topic_box = ttk.Combobox(top_form, textvariable=self.topic_var, state="readonly", width=24)
        self.topic_box.grid(row=0, column=3, sticky="w", padx=(0, 14))

        ttk.Label(top_form, text="Soru tipi").grid(row=0, column=4, sticky="e", padx=(0, 6))
        self.qtype_box = ttk.Combobox(top_form, textvariable=self.qtype_var, state="readonly",
                                      width=26, values=[label for _, label in Q_TYPES])
        self.qtype_box.grid(row=0, column=5, sticky="e")

        code_frame = ttk.Frame(right)
        code_frame.grid(row=1, column=0, sticky="nsew", pady=(8, 6))
        code_frame.grid_columnconfigure(0, weight=1)
        ttk.Label(code_frame, text="Kod", style="Muted.TLabel").grid(row=0, column=0, sticky="w")
        self.code_text = tk.Text(code_frame, height=11, wrap="none", bg=FIELD, fg=FG,
                                 insertbackground=FG, selectbackground="#2a2a36",
                                 font=("Consolas", 10), relief="flat", padx=8, pady=6,
                                 highlightthickness=1, highlightbackground=BORDER,
                                 highlightcolor=YELLOW)
        self.code_text.grid(row=1, column=0, sticky="nsew")
        code_scroll = ttk.Scrollbar(code_frame, orient="vertical", command=self.code_text.yview)
        code_scroll.grid(row=1, column=1, sticky="ns")
        self.code_text.configure(yscrollcommand=code_scroll.set)

        body = ttk.Frame(right)
        body.grid(row=2, column=0, sticky="nsew")
        body.grid_columnconfigure(0, weight=1)
        body.grid_columnconfigure(1, weight=1)

        options_frame = ttk.Frame(body)
        options_frame.grid(row=0, column=0, sticky="nsew", padx=(0, 8))
        options_frame.grid_columnconfigure(2, weight=1)
        options_frame.grid_columnconfigure(4, weight=1)
        ttk.Label(options_frame, text="Şıklar (doğru olanı işaretle)",
                  style="Muted.TLabel").grid(row=0, column=0, columnspan=5, sticky="w", pady=(0, 4))

        letters = ["A", "B", "C", "D"]
        for i in range(4):
            ttk.Radiobutton(options_frame, variable=self.answer_var,
                            value=i).grid(row=i + 1, column=0, sticky="w")
            ttk.Label(options_frame, text=letters[i], width=2).grid(row=i + 1, column=1, sticky="w")
            ttk.Entry(options_frame, textvariable=self.option_tr_vars[i]).grid(
                row=i + 1, column=2, sticky="ew", padx=(0, 4), pady=2)
            ttk.Entry(options_frame, textvariable=self.option_en_vars[i]).grid(
                row=i + 1, column=4, sticky="ew", pady=2)

        ttk.Label(options_frame, text="Türkçe şık", style="Muted.TLabel").grid(
            row=5, column=2, sticky="w")
        ttk.Label(options_frame, text="İngilizce şık (TR ile aynıysa boş bırak)",
                  style="Muted.TLabel").grid(row=5, column=4, sticky="w")

        run_frame = ttk.Frame(options_frame)
        run_frame.grid(row=6, column=0, columnspan=5, sticky="ew", pady=(8, 0))
        run_frame.grid_columnconfigure(0, weight=1)
        self.run_button = ttk.Button(run_frame, text="Kodu Çalıştır ve Sonucu Göster",
                                     command=self.run_current_code)
        self.run_button.grid(row=0, column=0, sticky="w")
        self.run_output = tk.Text(run_frame, height=4, wrap="word", bg=PANEL, fg=MUTED,
                                  font=("Consolas", 9), relief="flat", padx=6, pady=4,
                                  highlightthickness=1, highlightbackground=BORDER)
        self.run_output.grid(row=1, column=0, sticky="ew", pady=(6, 0))
        self.run_output.configure(state="disabled")

        explanation_frame = ttk.Frame(body)
        explanation_frame.grid(row=0, column=1, sticky="nsew")
        explanation_frame.grid_columnconfigure(0, weight=1)
        ttk.Label(explanation_frame, text="Açıklama (Türkçe)",
                  style="Muted.TLabel").grid(row=0, column=0, sticky="w", pady=(0, 4))
        self.explanation_tr = tk.Text(explanation_frame, height=6, wrap="word", bg=FIELD, fg=FG,
                                      insertbackground=FG, selectbackground="#2a2a36",
                                      font=("Segoe UI", 10), relief="flat", padx=8, pady=6,
                                      highlightthickness=1, highlightbackground=BORDER,
                                      highlightcolor=YELLOW)
        self.explanation_tr.grid(row=1, column=0, sticky="nsew")
        ttk.Label(explanation_frame, text="Açıklama (İngilizce)",
                  style="Muted.TLabel").grid(row=2, column=0, sticky="w", pady=(8, 4))
        self.explanation_en = tk.Text(explanation_frame, height=6, wrap="word", bg=FIELD, fg=FG,
                                      insertbackground=FG, selectbackground="#2a2a36",
                                      font=("Segoe UI", 10), relief="flat", padx=8, pady=6,
                                      highlightthickness=1, highlightbackground=BORDER,
                                      highlightcolor=YELLOW)
        self.explanation_en.grid(row=3, column=0, sticky="nsew")

        buttons = ttk.Frame(right)
        buttons.grid(row=3, column=0, sticky="ew", pady=(10, 0))
        self.new_button = ttk.Button(buttons, text="Yeni Soru", command=self.new_question)
        self.new_button.pack(side="left")
        self.save_button = ttk.Button(buttons, text="Kaydet", style="Accent.TButton",
                                      command=self.save_current)
        self.save_button.pack(side="left", padx=8)
        self.delete_button = ttk.Button(buttons, text="Sil", style="Danger.TButton",
                                        command=self.delete_current)
        self.delete_button.pack(side="left")
        self.clear_button = ttk.Button(buttons, text="Formu Temizle", command=self.new_question)
        self.clear_button.pack(side="left", padx=8)

        bottom = ttk.Frame(self.root, padding=(14, 0, 14, 12))
        bottom.grid(row=2, column=0, sticky="ew")
        bottom.grid_columnconfigure(4, weight=1)

        self.verify_button = ttk.Button(bottom, text="Tümünü Doğrula", command=self.verify_all_clicked)
        self.verify_button.grid(row=0, column=0, sticky="w")
        self.publish_button = ttk.Button(bottom, text="Yayınla (Doğrula + Commit + Push)",
                                         style="Accent.TButton", command=self.publish_clicked)
        self.publish_button.grid(row=0, column=1, sticky="w", padx=8)
        self.export_button = ttk.Button(bottom, text="Dışa Aktar", command=self.export_json)
        self.export_button.grid(row=0, column=2, sticky="w")
        self.import_button = ttk.Button(bottom, text="İçe Aktar", command=self.import_json)
        self.import_button.grid(row=0, column=3, sticky="w", padx=8)

        self.progress = ttk.Progressbar(bottom, mode="determinate", maximum=100)
        self.progress.grid(row=1, column=0, columnspan=4, sticky="ew", pady=(8, 0))
        ttk.Label(bottom, textvariable=self.status_var, style="Muted.TLabel").grid(
            row=2, column=0, columnspan=5, sticky="w", pady=(6, 0))

    def _bind_events(self):
        self.search_var.trace_add("write", lambda *args: self.refresh_tree())
        self.level_filter_var.trace_add("write", lambda *args: self.refresh_tree())
        self.tree.bind("<<TreeviewSelect>>", self.on_tree_select)
        self.root.bind("<Control-s>", lambda event: self.save_current())
        for i in range(4):
            self.option_tr_vars[i].trace_add("write", lambda *args, idx=i: self.sync_option_en(idx))

    def sync_option_en(self, index):
        tr_var = self.option_tr_vars[index]
        en_var = self.option_en_vars[index]
        new_value = tr_var.get()
        old_value = self.option_tr_prev[index]
        if en_var.get() in ("", old_value):
            en_var.set(new_value)
        self.option_tr_prev[index] = new_value

    def refresh_topic_box(self):
        topics = sorted(self.data["topics"].items(), key=lambda item: item[1]["tr"].lower())
        self.topic_label_to_key = {label["tr"]: key for key, label in topics}
        self.topic_box.configure(values=[label["tr"] for _, label in topics])

    def refresh_tree(self):
        self.tree.delete(*self.tree.get_children())
        query = self.search_var.get().strip().lower()
        level_filter = self.level_filter_var.get()

        for diff in DIFFS:
            if level_filter != "Tümü" and DIFF_LABELS[diff] != level_filter:
                continue
            for index, item in enumerate(self.data["questions"].get(diff, [])):
                first_line = item["code"].strip().splitlines()[0] if item["code"].strip() else ""
                answer_text = option_tr(item["options"][item["answer"]])
                haystack = " ".join([
                    diff, DIFF_LABELS[diff], item.get("topic", ""),
                    item["code"], answer_text,
                    " ".join(option_tr(o) for o in item["options"])
                ]).lower()
                if query and query not in haystack:
                    continue
                preview = first_line[:60] + ("..." if len(first_line) > 60 else "")
                answer_preview = answer_text[:20] + ("..." if len(answer_text) > 20 else "")
                self.tree.insert("", "end", iid=f"{diff}|{index}",
                                 values=(DIFF_LABELS[diff], item.get("topic", ""),
                                         preview, answer_preview))

    def update_counts(self):
        counts = " | ".join(f"{DIFF_LABELS[d]}: {len(self.data['questions'].get(d, []))}" for d in DIFFS)
        total = sum(len(self.data["questions"].get(d, [])) for d in DIFFS)
        self.counts_label.configure(text=f"Toplam: {total}   |   {counts}")

    def on_tree_select(self, event=None):
        selection = self.tree.selection()
        if not selection:
            return
        diff, index = selection[0].split("|")
        self.load_item(diff, int(index))

    def item_snapshot(self, item):
        return (
            item["code"],
            json.dumps(item["options"], ensure_ascii=False, sort_keys=True),
            item["answer"]
        )

    def load_item(self, diff, index):
        item = self.data["questions"][diff][index]
        self.current = (diff, index)
        self.loaded_skip_auto = bool(item.get("skipAuto"))
        self.loaded_snapshot = self.item_snapshot(item)
        self.diff_var.set(DIFF_LABELS[diff])
        self.topic_var.set(self.data["topics"].get(item.get("topic", ""), {}).get("tr", ""))
        qtype = item.get("q", "output")
        self.qtype_var.set(QTYPE_TO_LABEL.get(qtype, QTYPE_TO_LABEL["output"]))

        self.code_text.delete("1.0", "end")
        self.code_text.insert("1.0", item["code"])

        for i in range(4):
            tr_text = option_tr(item["options"][i]) if i < len(item["options"]) else ""
            en_text = option_en(item["options"][i]) if i < len(item["options"]) else ""
            self.option_tr_prev[i] = tr_text
            self.option_tr_vars[i].set(tr_text)
            self.option_en_vars[i].set(en_text if en_text != tr_text else "")

        self.answer_var.set(int(item["answer"]))

        self.explanation_tr.delete("1.0", "end")
        self.explanation_tr.insert("1.0", item["explanation"]["tr"])
        self.explanation_en.delete("1.0", "end")
        self.explanation_en.insert("1.0", item["explanation"]["en"])

        self.set_run_output("")
        self.status_var.set(f"Yüklendi: {DIFF_LABELS[diff]} #{index + 1}")

    def new_question(self):
        self.current = None
        self.loaded_skip_auto = False
        self.loaded_snapshot = None
        self.code_text.delete("1.0", "end")
        for i in range(4):
            self.option_tr_prev[i] = ""
            self.option_tr_vars[i].set("")
            self.option_en_vars[i].set("")
        self.answer_var.set(-1)
        self.explanation_tr.delete("1.0", "end")
        self.explanation_en.delete("1.0", "end")
        self.diff_var.set(DIFF_LABELS[DIFFS[0]])
        self.topic_var.set("")
        self.qtype_var.set(QTYPE_TO_LABEL["output"])
        self.set_run_output("")
        self.status_var.set("Yeni soru modu")
        if self.tree.selection():
            self.tree.selection_remove(*self.tree.selection())

    def set_run_output(self, text):
        self.run_output.configure(state="normal")
        self.run_output.delete("1.0", "end")
        self.run_output.insert("1.0", text)
        self.run_output.configure(state="disabled")

    def collect_item(self):
        code = self.code_text.get("1.0", "end-1c").rstrip("\n")
        if not code.strip():
            messagebox.showwarning("Eksik", "Kod boş olamaz.")
            return None

        if not self.diff_var.get():
            messagebox.showwarning("Eksik", "Seviye seç.")
            return None

        topic_key = self.topic_label_to_key.get(self.topic_var.get())
        if not topic_key:
            messagebox.showwarning("Eksik", "Konu seç.")
            return None

        options = []
        for i in range(4):
            tr_text = self.option_tr_vars[i].get().strip()
            en_text = self.option_en_vars[i].get().strip()
            if not tr_text:
                messagebox.showwarning("Eksik", f"{'ABCD'[i]} şıkkı boş olamaz.")
                return None
            options.append(normalize_option(tr_text, en_text))

        answer = self.answer_var.get()
        if answer not in (0, 1, 2, 3):
            messagebox.showwarning("Eksik", "Doğru şıkkı işaretle.")
            return None

        explanation_tr = self.explanation_tr.get("1.0", "end-1c").strip()
        explanation_en = self.explanation_en.get("1.0", "end-1c").strip()
        if not explanation_tr or not explanation_en:
            messagebox.showwarning("Eksik", "Türkçe ve İngilizce açıklama zorunlu.")
            return None

        q_type = LABEL_TO_QTYPE.get(self.qtype_var.get(), "output")

        item = {
            "topic": topic_key,
            "code": code,
            "options": options,
            "answer": answer,
            "explanation": {"tr": explanation_tr, "en": explanation_en}
        }
        if q_type != "output":
            item["q"] = q_type
        return item

    def find_duplicate(self, item):
        for diff in DIFFS:
            for index, existing in enumerate(self.data["questions"].get(diff, [])):
                if self.current == (diff, index):
                    continue
                if existing["code"].strip() == item["code"].strip():
                    return diff, index
        return None

    def save_current(self):
        if self.busy:
            return
        item = self.collect_item()
        if item is None:
            return

        duplicate = self.find_duplicate(item)
        if duplicate:
            diff, index = duplicate
            if not messagebox.askyesno("Tekrar eden soru",
                                       f"Aynı kod {DIFF_LABELS[diff]} #{index + 1} sorusunda da var.\nYine de kaydetmek istiyor musun?"):
                return

        preserved = (
            self.current is not None
            and self.loaded_skip_auto
            and self.loaded_snapshot == self.item_snapshot(item)
        )

        if preserved:
            item["skipAuto"] = True
            message = "manuel onaylı (soru içeriği değişmedi)"
        else:
            ok, message = check_question(item)
            if not ok:
                if not messagebox.askyesno("Doğrulama başarısız",
                                           f"{message}\n\nManuel onaylı olarak kaydetmek istiyor musun? (yayın öncesi otomatik kontrol atlanır)"):
                    return
                item["skipAuto"] = True
            else:
                item.pop("skipAuto", None)

        diff_key = LABEL_TO_DIFF[self.diff_var.get()]

        if self.current:
            old_diff, old_index = self.current
            if old_diff == diff_key:
                self.data["questions"][diff_key][old_index] = item
                new_index = old_index
            else:
                self.data["questions"][old_diff].pop(old_index)
                self.data["questions"][diff_key].append(item)
                new_index = len(self.data["questions"][diff_key]) - 1
        else:
            self.data["questions"][diff_key].append(item)
            new_index = len(self.data["questions"][diff_key]) - 1

        save_data(self.data)
        self.current = (diff_key, new_index)
        self.refresh_tree()
        self.update_counts()
        iid = f"{diff_key}|{new_index}"
        if self.tree.exists(iid):
            self.tree.selection_set(iid)
            self.tree.see(iid)
        self.status_var.set(f"Kaydedildi: {DIFF_LABELS[diff_key]} #{new_index + 1} ({message})")

    def delete_current(self):
        if self.busy:
            return
        if not self.current:
            messagebox.showinfo("Sil", "Silmek için listeden bir soru seç.")
            return
        diff, index = self.current
        if not messagebox.askyesno("Sil", f"{DIFF_LABELS[diff]} #{index + 1} silinsin mi?"):
            return
        self.data["questions"][diff].pop(index)
        save_data(self.data)
        self.current = None
        self.new_question()
        self.refresh_tree()
        self.update_counts()
        self.status_var.set("Soru silindi.")

    def run_current_code(self):
        if self.busy:
            return
        code = self.code_text.get("1.0", "end-1c").rstrip("\n")
        if not code.strip():
            self.set_run_output("Kod boş.")
            return

        def worker(task_queue):
            task_queue.put(("status", "Kod çalıştırılıyor..."))
            status, out, err = run_code(code)
            if status == "timeout":
                text = "Zaman aşımı: kod 12 saniyede bitmedi."
            elif status == "error":
                text = f"Kod hata verdi:\n{err.strip() or out.strip()}"
            else:
                text = f"Çıktı:\n{out.rstrip() if out.rstrip() else '(çıktı yok)'}"
            task_queue.put(("run_output", text))
            task_queue.put(("result", (True, "")))

        self.start_task(worker, "Kod çalıştırılıyor...")

    def verify_all_clicked(self):
        if self.busy:
            return

        total_count = sum(len(self.data["questions"].get(d, [])) for d in DIFFS)

        def worker(task_queue):
            def progress(current, label):
                task_queue.put(("progress", (current, total_count)))
                task_queue.put(("status", f"Doğrulanıyor: {label}"))

            total, errors, warnings = verify_all(self.data, progress)
            if errors:
                summary = f"{total} soru kontrol edildi.\n\n{len(errors)} HATA bulundu:\n\n" + "\n".join(errors[:15])
                task_queue.put(("result", (False, summary)))
            else:
                summary = f"{total} soru kontrol edildi. Tümü doğru!"
                if warnings:
                    summary += f"\n\n{len(warnings)} soru manuel onaylı (otomatik kontrol atlandı):\n" + "\n".join(warnings)
                task_queue.put(("result", (True, summary)))

        self.start_task(worker, "Tüm sorular doğrulanıyor...")

    def publish_clicked(self):
        if self.busy:
            return
        if not messagebox.askyesno("Yayınla",
                                   "1) Tüm sorular doğrulanacak\n2) questions.js üretilecek\n3) commit + push yapılacak\n\nDevam edilsin mi?"):
            return

        total_count = sum(len(self.data["questions"].get(d, [])) for d in DIFFS)

        def worker(task_queue):
            def progress(current, label):
                task_queue.put(("progress", (current, total_count)))
                task_queue.put(("status", f"Doğrulanıyor: {label}"))

            task_queue.put(("status", "Tüm sorular doğrulanıyor..."))
            total, errors, warnings = verify_all(self.data, progress)
            if errors:
                text = f"Yayın iptal edildi: {len(errors)} soru doğrulamadan geçemedi.\n\n" + "\n".join(errors[:15])
                task_queue.put(("result", (False, text)))
                return

            task_queue.put(("status", "questions.js üretiliyor..."))
            save_data(self.data)
            write_js(self.data)
            version = bump_sw_cache()

            task_queue.put(("status", "Git commit + push..."))
            ok, log = git_publish("Sorular guncellendi (ArenaPy Soru Editoru)")

            if ok:
                text = f"Yayınlandı! {total} soru doğrulandı."
                if version:
                    text += f"\nService worker önbelleği v{version} oldu."
                if warnings:
                    text += f"\n({len(warnings)} manuel onaylı soru var.)"
                text += "\n\n" + log
                task_queue.put(("result", (True, text)))
            else:
                task_queue.put(("result", (False, "Git işlemi başarısız:\n\n" + log)))

        self.start_task(worker, "Yayınlanıyor...")

    def export_json(self):
        if self.busy:
            return
        path = filedialog.asksaveasfilename(defaultextension=".json",
                                            initialfile="questions_yedek.json",
                                            filetypes=[("JSON", "*.json")])
        if not path:
            return
        save_data(self.data, Path(path))
        messagebox.showinfo("Dışa Aktar", "Yedek kaydedildi:\n" + path)

    def import_json(self):
        if self.busy:
            return
        path = filedialog.askopenfilename(filetypes=[("JSON", "*.json")])
        if not path:
            return
        try:
            imported = load_data(Path(path))
        except Exception as exc:
            messagebox.showerror("İçe Aktar", f"Dosya okunamadı:\n{exc}")
            return
        if not messagebox.askyesno("İçe Aktar",
                                   "Mevcut soru bankasının yerine bu dosya yüklenecek.\nDevam edilsin mi?"):
            return
        self.data = imported
        save_data(self.data)
        self.current = None
        self.new_question()
        self.refresh_tree()
        self.update_counts()
        self.status_var.set("İçe aktarıldı: " + path)

    def start_task(self, worker, title):
        if self.busy:
            return
        self.busy = True
        self.set_buttons_enabled(False)
        self.status_var.set(title)
        self.progress.configure(value=0, maximum=100)
        threading.Thread(target=self.task_runner, args=(worker,), daemon=True).start()
        self.root.after(80, self.poll_task)

    def task_runner(self, worker):
        try:
            worker(self.task_queue)
        except Exception as exc:
            self.task_queue.put(("error", str(exc)))
        finally:
            self.task_queue.put(("__end__", None))

    def poll_task(self):
        finished = False
        while True:
            try:
                kind, payload = self.task_queue.get_nowait()
            except queue.Empty:
                break
            if kind == "__end__":
                finished = True
            elif kind == "status":
                self.status_var.set(payload)
            elif kind == "progress":
                current, total = payload
                self.progress.configure(maximum=total, value=current)
            elif kind == "run_output":
                self.set_run_output(payload)
            elif kind == "result":
                ok, message = payload
                if message:
                    if ok:
                        messagebox.showinfo("Sonuç", message)
                    else:
                        messagebox.showerror("Sonuç", message)
            elif kind == "error":
                messagebox.showerror("Hata", payload)

        if finished:
            self.busy = False
            self.set_buttons_enabled(True)
            self.progress.configure(value=0)
        else:
            self.root.after(80, self.poll_task)

    def set_buttons_enabled(self, enabled):
        state = "normal" if enabled else "disabled"
        for button in [self.verify_button, self.publish_button, self.save_button,
                       self.delete_button, self.new_button, self.run_button,
                       self.export_button, self.import_button, self.clear_button]:
            button.configure(state=state)

    def run(self):
        self.refresh_topic_box()
        self.new_question()
        self.refresh_tree()
        self.update_counts()
        self.root.mainloop()


def cli_verify():
    data = load_data()
    total, errors, warnings = verify_all(data)
    print(f"Toplam soru: {total}")
    for warning in warnings:
        print("UYARI:", warning)
    for error in errors:
        print("HATA:", error)
    if errors:
        print(f"SONUC: {len(errors)} HATA")
        return 1
    print("SONUC: GECTI")
    return 0


def cli_build():
    data = load_data()
    total, errors, warnings = verify_all(data)
    if errors:
        print("Dogrulama hatalari var, build iptal edildi:")
        for error in errors:
            print("HATA:", error)
        return 1
    write_js(data)
    print(f"questions.js uretildi ({total} soru).")
    return 0


def main():
    args = sys.argv[1:]
    if args and args[0] == "--verify":
        sys.exit(cli_verify())
    if args and args[0] == "--build":
        sys.exit(cli_build())
    root = tk.Tk()
    app = EditorApp(root)
    app.run()


if __name__ == "__main__":
    main()
