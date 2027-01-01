"""ArenaPy'deki bütün soruların cevaplarını gerçek Python ile doğrular.

Çalıştırma (repo kökünde):  python tests/test_data.py
JS veri dosyalarını okumak için Node.js gerekir.
"""
import ast
import contextlib
import io
import itertools
import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
LANGS = ("tr", "en")
problems = []


def check(ok, where, detail=""):
    if not ok:
        problems.append(f"{where}: {detail}")


def load_js():
    files = ["questions.js", "debug_questions.js", "logic_data.js", "quest_data.js"]
    source = "\n".join((ROOT / f).read_text(encoding="utf-8") for f in files)
    names = "QUESTIONS, TOPICS, TOPIC_LABELS, DEBUG_QUESTIONS, DEBUG_TOPICS, LOGIC_SKILLS, LOGIC_CONCEPTS, QUEST_CHAPTERS"
    source += f"\nprocess.stdout.write(JSON.stringify({{ {names} }}));"
    done = subprocess.run(["node", "-"], input=source, capture_output=True, text=True, encoding="utf-8", check=True)
    return flatten_code(json.loads(done.stdout))


def flatten_code(node):
    """Yorumu iki dilde yazılmış kodların Türkçesini kullanır; iki dilde de kodun aynı olduğunu kontrol eder."""
    if isinstance(node, list):
        return [flatten_code(item) for item in node]
    if not isinstance(node, dict):
        return node
    result = {}
    for key, value in node.items():
        if key in ("code", "starter") and isinstance(value, dict):
            bare = {lang: re.sub(r"#.*", "", value[lang]) for lang in LANGS}
            check(re.sub(r"\s", "", bare["tr"]) == re.sub(r"\s", "", bare["en"]), value["tr"], "kod iki dilde farklı")
            value = value["tr"]
        result[key] = flatten_code(value)
    return result


def run(code, scope=None):
    """Kodu çalıştırır, (çıktı, hata adı) döndürür."""
    out = io.StringIO()
    error = None
    with contextlib.redirect_stdout(out):
        try:
            exec(compile(code, "<soru>", "exec"), {"__name__": "__main__", **(scope or {})})
        except Exception as exc:
            error = type(exc).__name__
    return out.getvalue().strip(), error


def text(option, lang="tr"):
    return option if isinstance(option, str) else option[lang]


def check_texts(where, *items):
    for item in items:
        if isinstance(item, str):
            continue
        for lang in LANGS:
            check(item.get(lang), where, f"{lang} metni eksik")
            check("\u2014" not in item.get(lang, ""), where, "uzun çizgi var")


def check_options(where, item):
    options = item["options"]
    check(len(options) == 4, where, "4 şık olmalı")
    check(0 <= item["answer"] < len(options), where, "answer sınır dışında")
    for lang in LANGS:
        check(len({text(o, lang) for o in options}) == len(options), where, "aynı şık iki kez var")


# ---------------------------------------------------------------- Quiz + Debug

def test_quiz(data):
    described = {
        "Önce B, sonra 1": "B\n1",
        "Önce X, sonra Y": "X\nY",
    }
    for level, questions in data["QUESTIONS"].items():
        check(len(questions) == len(data["TOPICS"][level]), level, "TOPICS uzunluğu farklı")
        for i, q in enumerate(questions):
            where = f"quiz {level}:{i}"
            check_options(where, q)
            check_texts(where, q["explanation"], *q["options"])
            out, error = run(q["code"])
            answer = text(q["options"][q["answer"]])
            if error:
                check(answer in (error, "Hata verir"), where, f"{error} oluştu, cevap {answer!r}")
            else:
                check(out == described.get(answer, answer), where, f"çıktı {out!r}, cevap {answer!r}")


def test_debug(data):
    for level, questions in data["DEBUG_QUESTIONS"].items():
        check(len(questions) == len(data["DEBUG_TOPICS"][level]), level, "DEBUG_TOPICS uzunluğu farklı")
        for i, q in enumerate(questions):
            where = f"debug {level}:{i}"
            check_options(where, q)
            check_texts(where, q["explanation"], *q["options"])
            out, error = run(q["code"])
            if q.get("bugError"):
                check(error == q["bugError"], where, f"beklenen {q['bugError']}, oluşan {error}")
            else:
                check(error is None and out == q.get("bugOutput"), where, f"çıktı {out!r} {error}")
                check(q.get("goal"), where, "hata vermeyen kodda amaç yazılmalı")
                check_texts(where, q.get("goal", {}))


def test_json_in_sync(data):
    for name, key, topics in (("questions", "QUESTIONS", "TOPICS"), ("debug_questions", "DEBUG_QUESTIONS", "DEBUG_TOPICS")):
        source = json.loads((ROOT / f"{name}.json").read_text(encoding="utf-8"))["questions"]
        for level, questions in source.items():
            js = [{**q, "topic": t} for q, t in zip(data[key][level], data[topics][level])]
            check(js == questions, name, f"{level}: JSON ile JS farklı")


# ---------------------------------------------------------------- Mantık Testi
# Çıktı sorusu olmayan her soru için bir kanıt: şık metni -> bu şık doğru mu?
# Kanıt dört şıkkı da dener; tam olarak işaretli cevap True olmalıdır.

RANGE = range(-25, 26)
PAIRS = [(a, b) for a in RANGE for b in RANGE if b]


def always(expr, scopes):
    """İfade bütün durumlarda True mu? Hata da yanlış sayılır."""
    for scope in scopes:
        try:
            if eval(expr, {}, dict(scope)) is not True:
                return False
        except Exception:
            return False
    return True


def proof_short_circuit(option, q):
    scope = {}
    exec(option.replace(", ", "; "), scope)
    return (scope["a"] and scope["b"]) != []


def proof_default_arg(option, q):
    return run(q["code"].replace("________", option))[0] == "[1, 2, 3]"


def proof_alias_argument(option, q):
    target = ast.literal_eval(option)

    def f(x):
        x[:] = target

    x = [1, 2]
    f(x)
    return repr(x) != option


def proof_slicing_0(option, q):
    return run(q["code"].replace("____", option))[0] == "edc"


def proof_slicing_1(option, q):
    return always(option, [{"s": s, "n": n} for s in ("", "a", "ab", "abcdef") for n in range(-9, 10)])


def proof_nested_list(option, q):
    scope = {}
    exec(q["code"], scope)
    objects = [scope["a"], scope["b"], *scope["a"], *scope["b"]]
    return len({id(o) for o in objects}) == int(option)


def proof_chained_compare(option, q):
    values = range(-3, 4)
    return all(eval(option) == (a < b > c) for a in values for b in values for c in values)


def proof_negation_0(option, q):
    return all(eval(option) == (not (x > 3 or y == 0)) for x in RANGE for y in (-1, 0, 1))


def proof_loop_bounds_0(option, q):
    results = []
    for start in range(-40, 10):
        scope = {"n": start}
        exec(q["code"], scope)
        results.append({"n": scope["n"]})
    return always(option, results)


def proof_loop_bounds_1(option, q):
    fits = [b for b in range(-5, 60) if len(range(2, b, 3)) == 4]
    return int(option) == max(fits)


def proof_mutate(option, q):
    x = ast.literal_eval(option)
    want = [n for n in x if n >= 4]
    exec(q["code"], {"x": x})
    return x == want


def proof_sorting(option, q):
    names, scores = "abc", (1, 2)
    for rows in itertools.permutations([(n, s) for n in names for s in scores], 4):
        want = sorted(sorted(rows, key=lambda t: t[0]), key=lambda t: t[1], reverse=True)
        if eval(option, {"p": list(rows)}) != want:
            return False
    return True


def proof_dict_keys(option, q):
    return run(q["code"], {"k": eval(option)})[1] == "TypeError"


def proof_floor_mod_0(option, q):
    return int(option) % 5 == 3


def proof_floor_mod_1(option, q):
    return always(option, [{"a": a, "b": b} for a, b in PAIRS])


def proof_class_attribute(option, q):
    scope = {}
    exec(q["code"].replace("________", option), scope)
    a, b = scope["Box"](), scope["Box"]()
    a.add(1)
    a.add(2)
    b.add(3)
    return a.items == [1, 2] and b.items == [3]


def proof_truthiness(option, q):
    scope = {}
    exec(q["code"], scope)
    return eval(option, scope) != ast.literal_eval(option[len("price("):-1])


def proof_edge_0(option, q):
    scope = {}
    exec(q["code"], scope)
    nums = ast.literal_eval(option)
    return scope["biggest"](nums) != max(nums)


def proof_edge_1(option, q):
    scope = {}
    exec(q["code"], scope)
    nums = ast.literal_eval(option)
    return scope["second"](nums) != sorted(set(nums))[-2]


def proof_for_else(option, q):
    return run(q["code"], {"data": ast.literal_eval(option)})[0] == "ok"


def proof_shallow_0(option, q):
    scope = {}
    exec(q["code"].replace("________", option), scope)
    return scope["a"] != [1, [2, 3]]


def proof_shallow_1(option, q):
    scopes = [{"a": a, "b": a[:]} for a in ([1], [[1]], ["x", []], [1000.5], [None, 2])]
    return always(option, scopes)


def proof_tuple_assignment(option, q):
    for a, b in PAIRS:
        scope = {"a": a, "b": b}
        exec(option, scope)
        if (scope["a"], scope["b"]) != (b, a + b):
            return False
    return True


# Şıkları cümle olan sorular: doğru cevabın dayandığı gerçekler.

def fact_late_binding(q):
    return run(q["code"])[0] == "3 1"


def fact_generator(q):
    eager = run("data = [1, 2]\ng = [x * m for x in data]")[1]
    return run(q["code"])[0] == "[10, 20]" and eager == "NameError"


def fact_negation(q):
    return all(run(q["code"], {"x": x})[0] == "A" for x in RANGE)


def fact_recursion(q):
    scope = {}
    exec(q["code"], scope)

    def stops(n):
        try:
            scope["f"](n)
            return True
        except RecursionError:
            return False

    return all(stops(n) == (n >= 0 and n % 2 == 0) for n in range(-8, 20))


def fact_scope(q):
    return run(q["code"])[1] == "UnboundLocalError"


def fact_immutability(q):
    return run(q["code"])[0] == "(1,) [1, 2]"


def fact_try_finally(q):
    return all("C" in run(q["code"] + f"\nf({x})")[0] for x in ("0", "5", "'a'"))


def fact_truthiness(q):
    return run(q["code"])[0] == "ok" and (2 == True) is False and bool(2)


def fact_loop_variable(q):
    seen = []

    class Stop(Exception):
        pass

    def tracer(frame, event, arg):
        if event == "line":
            seen.append(frame.f_globals.get("i"))
            if len(seen) > 300:
                raise Stop
        return tracer

    out = io.StringIO()
    with contextlib.redirect_stdout(out):
        sys.settrace(tracer)
        try:
            exec(compile(q["code"], "<soru>", "exec"), {"__name__": "x"})
        except Stop:
            pass
        finally:
            sys.settrace(None)
    return out.getvalue() == "0\n1\n" and set(seen[-50:]) == {2}


PROOFS = {
    ("short_circuit", 1): proof_short_circuit,
    ("default_arg", 1): proof_default_arg,
    ("alias_argument", 1): proof_alias_argument,
    ("slicing", 0): proof_slicing_0,
    ("slicing", 1): proof_slicing_1,
    ("nested_list", 1): proof_nested_list,
    ("chained_compare", 1): proof_chained_compare,
    ("negation", 0): proof_negation_0,
    ("loop_bounds", 0): proof_loop_bounds_0,
    ("loop_bounds", 1): proof_loop_bounds_1,
    ("mutate_while_iterating", 1): proof_mutate,
    ("sorting", 1): proof_sorting,
    ("dict_keys", 1): proof_dict_keys,
    ("floor_mod", 0): proof_floor_mod_0,
    ("floor_mod", 1): proof_floor_mod_1,
    ("class_attribute", 1): proof_class_attribute,
    ("truthiness", 1): proof_truthiness,
    ("edge_cases", 0): proof_edge_0,
    ("edge_cases", 1): proof_edge_1,
    ("for_else", 1): proof_for_else,
    ("shallow_copy", 0): proof_shallow_0,
    ("shallow_copy", 1): proof_shallow_1,
    ("tuple_assignment", 1): proof_tuple_assignment,
}

FACTS = {
    ("late_binding", 1): fact_late_binding,
    ("generator", 1): fact_generator,
    ("negation", 1): fact_negation,
    ("recursion", 1): fact_recursion,
    ("scope", 1): fact_scope,
    ("immutability", 1): fact_immutability,
    ("try_finally", 1): fact_try_finally,
    ("truthiness", 0): fact_truthiness,
    ("loop_variable", 1): fact_loop_variable,
}


def test_logic(data):
    chapters = {c["id"] for c in data["QUEST_CHAPTERS"]}
    ids = [c["id"] for c in data["LOGIC_CONCEPTS"]]
    check(len(ids) == len(set(ids)), "mantık", "aynı id iki kez var")
    for concept in data["LOGIC_CONCEPTS"]:
        check(concept["chapter"] in chapters, concept["id"], "bölüm yok")
        check(len(concept["twins"]) == 2, concept["id"], "ikiz sayısı 2 olmalı")
        check_texts(concept["id"], concept["title"])
        for i, q in enumerate(concept["twins"]):
            where = f"mantık {concept['id']}:{i}"
            check(q["skill"] in data["LOGIC_SKILLS"], where, "skill yok")
            check_options(where, q)
            check_texts(where, q["ask"], q["why"], *q["options"])
            key = (concept["id"], i)
            if q["skill"] == "trace":
                out, error = run(q["code"])
                check(not error and out == q["options"][q["answer"]], where, f"çıktı {out!r} {error}")
            elif key in PROOFS:
                verdicts = [PROOFS[key](option, q) for option in q["options"]]
                want = [n == q["answer"] for n in range(4)]
                check(verdicts == want, where, f"şık sonuçları {verdicts}")
            elif key in FACTS:
                check(FACTS[key](q), where, "dayandığı gerçek tutmadı")
            else:
                check(False, where, "kanıtı yok")


# ---------------------------------------------------------------- Arena Yolu

def passes(code, tests):
    for test in tests:
        scope = {name: ast.literal_eval(v) for name, v in test.get("set", {}).items()}
        with contextlib.redirect_stdout(io.StringIO()):
            try:
                exec(code, scope)
                got = eval(test["expr"], scope)
            except Exception:
                return False
        want = ast.literal_eval(test["want"])
        if type(got) is not type(want) or got != want:
            return False
    return True


def test_quest(data):
    for chapter in data["QUEST_CHAPTERS"]:
        cid = chapter["id"]
        check_texts(cid, chapter["title"], chapter["taunt"], chapter["rival"]["name"])
        check(chapter["steps"][-1]["t"] == "code", cid, "son adım kod yazma olmalı")
        for i, s in enumerate(chapter["steps"]):
            where = f"arena {cid}:{i} ({s['t']})"
            check_texts(where, *[s[k] for k in ("title", "text", "ask", "why", "hint") if k in s])
            if s["t"] == "teach":
                check(run(s["code"])[1] is None, where, "örnek kod hata veriyor")
            elif s["t"] == "trace":
                scope = {}
                exec(s["code"], scope)
                for name, want in s["asks"]:
                    check(str(scope[name]) == want, where, f"{name} = {scope[name]!r}, beklenen {want}")
            elif s["t"] == "fill":
                good = [t for t in s["tokens"] if run(s["code"].replace("___", t)) == (s["out"], None)]
                check(good == [s["answer"]], where, f"uyan parçalar {good}")
            elif s["t"] == "order":
                def solves(lines):
                    for case in s["cases"]:
                        pre = case.get("pre", s["pre"])
                        if run("\n".join([pre, *lines])) != (case["out"], None):
                            return False
                    return True
                good = [p for p in itertools.permutations(s["lines"]) if solves(p)]
                check(good == [tuple(s["lines"])], where, f"{len(good)} farklı sıra geçerli: {good[:3]}")
            elif s["t"] == "pick":
                check_options(where, s)
                check_pick(where, s)
            elif s["t"] == "code":
                check(passes(s["solution"], s["tests"]), where, "örnek çözüm testleri geçmiyor")
                check(not passes(s["starter"], s["tests"]), where, "başlangıç kodu zaten geçiyor")


def check_pick(where, s):
    answer = text(s["options"][s["answer"]])
    asks_output = s["ask"]["tr"] == "Bu kod ne yazdırır?"
    if asks_output:
        out, error = run(s["code"])
        check(not error and out == answer, where, f"çıktı {out!r} {error}")
    elif "____" in s["code"]:
        good = [o for o in s["options"] if run(s["code"].replace("____", o))[0] != "5"]
        check(good == [answer], where, f"5 yazmayanlar {good}")
    elif "x % 2" in s["code"]:
        good = [o for o in s["options"] if run(s["code"], {"x": int(o)})[0] == "ok"]
        check(good == [answer], where, f"ok yazanlar {good}")
    elif s["code"].startswith("#"):
        scopes = [{"s": v} for v in ("a", "ab", "abc", "arena")]
        good = [o for o in s["options"] if always(f"({o}) == s", scopes)]
        check(good == [answer], where, f"hep s verenler {good}")
    else:
        check(where.startswith("arena loops"), where, "kanıtı yok")
        check(0 not in range(10, -50, -3), where, "döngü 0'a uğruyor")


if __name__ == "__main__":
    sys.setrecursionlimit(1000)
    everything = load_js()
    for test in (test_quiz, test_debug, test_json_in_sync, test_logic, test_quest):
        before = len(problems)
        test(everything)
        print(f"{'TAMAM' if len(problems) == before else 'HATA '}  {test.__name__}")
    for problem in problems:
        print(" -", problem)
    sys.exit(1 if problems else 0)
