// Mantık Testi ekranı. Sorular logic_data.js içinde.

const LOGIC_TEXT = {
  tr: {
    title: "Mantığı gerçekten biliyor musun?",
    intro: [
      "Her kavram iki farklı yüzüyle sorulur. Ezberlenmiş bir cevap birini kurtarır, ikisini birden ancak mantığı bilen çözer.",
      "Her cevapta emin misin, tahmin mi ediyorsun, onu da söylersin. Şansla bilgi böyle ayrılır.",
      "Cevaplar ve nedenleri en sonda açılır, çünkü ilk sorunun açıklaması ikizini ele verir."
    ],
    short: "Kısa test",
    full: "Tam test",
    size: "{c} kavram, {q} soru",
    start: "Teste başla",
    map: "Mantık haritan",
    mapSub: "{a} / {b} kavram oturdu",
    last: "Son sonuç: {a} · En iyi: {b}",
    question: "Soru {a} / {b}",
    pick: "Önce bir şık seç, sonra ne kadar emin olduğunu söyle.",
    sure: "Eminim",
    guess: "Tahmin ediyorum",
    score: "mantık puanı",
    verdicts: [
      [85, "Mantığı oturtmuşsun", "Kavramların çoğunda iki ikizi de bilerek çözdün. Aşağıda kalan küçük boşluklara bakman yeter."],
      [65, "Temelin sağlam", "Çoğu kavramı anlıyorsun ama bazılarında soru yüz değiştirince takılıyorsun. Yarım kalanlara bak."],
      [40, "Çıktıyı görüyorsun, nedeni eksik", "Tanıdık soruyu çözüyorsun, aynı fikir başka kılıkta gelince kaçırıyorsun. Nedenleri okuyup Arena Yolu'ndan ilgili bölüme gir."],
      [0, "Önce temeli kuralım", "Bu normal, sorular bilerek zor. Arena Yolu'nda ilgili bölümleri bitirip yeniden dene, farkı göreceksin."]
    ],
    note: "Bu puan yalnızca bu testteki {n} kavramı ölçer.",
    quad: { sureRight: "Emindin, doğru", guessRight: "Tahmindi, tuttu", sureWrong: "Emindin, yanlış", guessWrong: "Tahmindi, tutmadı" },
    trap: "Emin olup yanıldığın {n} soru var. En değerlileri bunlar, çünkü yanlış bildiğini fark etmiyordun. Listenin başına koydum.",
    skills: "Hangi düşünme biçimi güçlü?",
    concepts: "Kavram kavram",
    status: { solid: "Oturmuş", shaky: "Doğru ama emin değil", half: "Yarım, ezber olabilir", none: "Çalışman gerek" },
    yours: "Senin cevabın:",
    right: "Doğru cevap:",
    study: "Arena Yolu'nda çalış",
    again: "Yeni test",
    home: "Ana sayfa"
  },
  en: {
    title: "Do you really know the logic?",
    intro: [
      "Every concept is asked from two sides. A memorized answer saves one of them; only real understanding solves both.",
      "With each answer you also say whether you are sure or guessing. That separates luck from knowledge.",
      "Answers and reasons appear at the end, because explaining the first question would give away its twin."
    ],
    short: "Short test",
    full: "Full test",
    size: "{c} concepts, {q} questions",
    start: "Start the test",
    map: "Your logic map",
    mapSub: "{a} / {b} concepts solid",
    last: "Last result: {a} · Best: {b}",
    question: "Question {a} / {b}",
    pick: "Pick an option first, then say how sure you are.",
    sure: "I'm sure",
    guess: "I'm guessing",
    score: "logic score",
    verdicts: [
      [85, "You have the logic down", "You solved both twins knowingly in most concepts. Only a few small gaps are left below."],
      [65, "Your foundation is solid", "You understand most concepts, but some slip away when the question changes its face. Look at the half-known ones."],
      [40, "You see the output, not yet the reason", "You solve the familiar question and miss the same idea in another costume. Read the reasons and take the matching chapter on the Arena Path."],
      [0, "Let's build the foundation first", "That's normal, the questions are hard on purpose. Finish the matching chapters on the Arena Path and try again."]
    ],
    note: "This score only measures the {n} concepts in this test.",
    quad: { sureRight: "Sure, right", guessRight: "Guess, right", sureWrong: "Sure, wrong", guessWrong: "Guess, wrong" },
    trap: "You were sure but wrong on {n}. These matter most, because you didn't know you had them wrong. They are at the top of the list.",
    skills: "Which way of thinking is strong?",
    concepts: "Concept by concept",
    status: { solid: "Solid", shaky: "Right but unsure", half: "Half, maybe memorized", none: "Needs work" },
    yours: "Your answer:",
    right: "Correct answer:",
    study: "Study on the Arena Path",
    again: "New test",
    home: "Home"
  }
};

const LOGIC_SIZES = { short: 6, full: 12 };
const LOGIC_POINTS = { solid: 100, shaky: 70, half: 30, none: 0 };
const LOGIC_RANK = { none: 0, half: 1, shaky: 2, solid: 3 };

const logicRoot = document.getElementById("logicRoot");
const logic = { view: "intro", size: "short", queue: [], index: 0, selected: null, answers: [], report: null };

function logicText() {
  return LOGIC_TEXT[state.lang];
}

function logicInProgress() {
  return logic.view === "test";
}

function openLogic() {
  logic.view = "intro";
  renderLogic();
  showScreen("logic");
}

// Az bilinen ve uzun süredir sorulmayan kavramlar öne geçer.
function pickLogicConcepts(count) {
  const saved = state.progress.logic;
  const weight = (c) => {
    const status = saved.concepts[c.id];
    return (status ? LOGIC_RANK[status] * 10 : 15) + (saved.recent.includes(c.id) ? 12 : 0) + Math.random() * 6;
  };
  return LOGIC_CONCEPTS.map((c) => [weight(c), c]).sort((a, b) => a[0] - b[0]).slice(0, count).map((pair) => pair[1]);
}

// İkizler arasında hep "kavram sayısı" kadar soru bulunur, arka arkaya gelmezler.
function startLogic() {
  const concepts = shuffle(pickLogicConcepts(LOGIC_SIZES[logic.size]));
  const firsts = concepts.map(() => (Math.random() < 0.5 ? 0 : 1));
  const build = (concept, twin) => {
    const q = concept.twins[twin];
    return { concept, twin, q, options: shuffle(q.options.map((raw, i) => ({ raw, correct: i === q.answer }))) };
  };
  logic.queue = concepts.map((c, i) => build(c, firsts[i])).concat(concepts.map((c, i) => build(c, 1 - firsts[i])));
  logic.index = 0;
  logic.selected = null;
  logic.answers = [];
  logic.view = "test";
  renderLogic();
  window.scrollTo({ top: 0 });
}

function answerLogic(sure) {
  if (!logicInProgress() || logic.selected === null) {
    return;
  }
  logic.answers.push({ choice: logic.selected, sure, right: logic.queue[logic.index].options[logic.selected].correct });
  logic.selected = null;
  logic.index += 1;
  if (logic.index === logic.queue.length) {
    finishLogic();
  }
  renderLogic();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function logicStatus(answers) {
  const right = answers.filter((a) => a.right).length;
  if (right === 2) {
    return answers.every((a) => a.sure) ? "solid" : "shaky";
  }
  return right === 1 ? "half" : "none";
}

function finishLogic() {
  const groups = new Map();
  logic.queue.forEach((item, i) => {
    const group = groups.get(item.concept.id) || { concept: item.concept, items: [] };
    group.items.push({ ...item, answer: logic.answers[i] });
    groups.set(item.concept.id, group);
  });
  const concepts = [...groups.values()].map((group) => ({
    ...group,
    status: logicStatus(group.items.map((item) => item.answer)),
    trapped: group.items.some((item) => item.answer.sure && !item.answer.right)
  }));
  concepts.sort((a, b) => Number(b.trapped) - Number(a.trapped) || LOGIC_RANK[a.status] - LOGIC_RANK[b.status]);

  const score = Math.round(concepts.reduce((sum, c) => sum + LOGIC_POINTS[c.status], 0) / concepts.length);
  const right = logic.answers.filter((a) => a.right).length;
  const solid = concepts.filter((c) => c.status === "solid").length;

  const p = state.progress;
  p.logic.runs += 1;
  p.logic.last = score;
  p.logic.best = Math.max(p.logic.best, score);
  p.logic.recent = concepts.map((c) => c.concept.id);
  concepts.forEach((c) => {
    p.logic.concepts[c.concept.id] = c.status;
  });
  p.totals.a += logic.answers.length;
  p.totals.c += right;
  const earned = right * 10 + solid * 20;
  p.xp += earned;
  updateStreak(p);
  const badges = grantBadges(["logic_first", score >= 85 ? "logic_solid" : null]);
  saveProgress(p);

  logic.report = { concepts, score, earned, badges };
  logic.view = "report";
}

function codeWindow(code) {
  return `<div class="code-window"><div class="code-head"><span class="dot dot-red"></span><span class="dot dot-yellow"></span><span class="dot dot-green"></span><span class="code-lang">python</span></div><pre class="code"><code>${highlightPython(localizedOption(code))}</code></pre></div>`;
}

function optionButtons(options, selected) {
  return options.map((opt, i) => `
    <button class="option ${typeof opt.raw === "string" ? "" : "option-prose"} ${i === selected ? "selected" : ""}" type="button" data-option="${i}" aria-pressed="${i === selected}">
      <span class="option-key">${LETTERS[i]}</span><span class="option-text">${esc(localizedOption(opt.raw))}</span>
    </button>`).join("");
}

function setBars(root) {
  root.querySelectorAll("[data-width]").forEach((bar) => {
    bar.style.width = `${bar.dataset.width}%`;
  });
}

function renderLogic() {
  if (logic.view === "test") {
    renderLogicQuestion();
  } else if (logic.view === "report") {
    renderLogicReport();
  } else {
    renderLogicIntro();
  }
}

function renderLogicIntro() {
  const d = logicText();
  const saved = state.progress.logic;
  const solid = LOGIC_CONCEPTS.filter((c) => saved.concepts[c.id] === "solid").length;

  logicRoot.innerHTML = `
    <div class="section-head section-left">
      <h1 class="page-title">${esc(d.title)}</h1>
    </div>
    <ol class="logic-intro">${d.intro.map((line) => `<li>${esc(line)}</li>`).join("")}</ol>
    <div class="size-grid">
      ${Object.keys(LOGIC_SIZES).map((key) => `
        <button class="size-card ${logic.size === key ? "active" : ""}" type="button" data-size="${key}" aria-pressed="${logic.size === key}">
          <strong>${esc(d[key])}</strong>
          <span>${esc(fmt(d.size, { c: LOGIC_SIZES[key], q: LOGIC_SIZES[key] * 2 }))}</span>
        </button>`).join("")}
    </div>
    <button class="btn btn-primary btn-wide" id="logicStart" type="button">${esc(d.start)}</button>
    ${saved.runs ? `
      <div class="logic-map">
        <h2 class="block-title">${esc(d.map)}</h2>
        <p class="block-sub">${esc(fmt(d.mapSub, { a: solid, b: LOGIC_CONCEPTS.length }))} · ${esc(fmt(d.last, { a: saved.last, b: saved.best }))}</p>
        <div class="map-chips">${LOGIC_CONCEPTS.map((c) => `<span class="map-chip st-${saved.concepts[c.id] || "new"}">${esc(c.title[state.lang])}</span>`).join("")}</div>
        <p class="map-legend">${Object.keys(LOGIC_POINTS).map((key) => `<span class="map-key st-${key}">${esc(d.status[key])}</span>`).join("")}</p>
      </div>` : ""}`;

  logicRoot.querySelectorAll("[data-size]").forEach((btn) => btn.addEventListener("click", () => {
    logic.size = btn.dataset.size;
    renderLogicIntro();
  }));
  document.getElementById("logicStart").addEventListener("click", startLogic);
}

function renderLogicQuestion() {
  const d = logicText();
  const item = logic.queue[logic.index];

  logicRoot.innerHTML = `
    <div class="progress-wrap">
      <div class="progress"><div class="progress-fill" data-width="${(logic.index / logic.queue.length) * 100}"></div></div>
      <div class="progress-meta">
        <span>${esc(fmt(d.question, { a: logic.index + 1, b: logic.queue.length }))}</span>
        <span>${esc(LOGIC_SKILLS[item.q.skill][state.lang])}</span>
      </div>
    </div>
    <div class="q-card">
      ${codeWindow(item.q.code)}
      <p class="question-text">${esc(item.q.ask[state.lang])}</p>
      <div class="options">${optionButtons(item.options, logic.selected)}</div>
      <p class="confidence-hint">${esc(d.pick)}</p>
      <div class="confidence">
        <button class="btn btn-primary" type="button" data-sure="1" ${logic.selected === null ? "disabled" : ""}>${esc(d.sure)}</button>
        <button class="btn btn-ghost" type="button" data-sure="0" ${logic.selected === null ? "disabled" : ""}>${esc(d.guess)}</button>
      </div>
    </div>`;
  setBars(logicRoot);

  const optionNodes = [...logicRoot.querySelectorAll("[data-option]")];
  optionNodes.forEach((btn) => btn.addEventListener("click", () => selectLogicOption(Number(btn.dataset.option))));
  logicRoot.querySelectorAll("[data-sure]").forEach((btn) => btn.addEventListener("click", () => answerLogic(btn.dataset.sure === "1")));
}

function selectLogicOption(index) {
  if (!logicInProgress() || !logic.queue[logic.index].options[index]) {
    return;
  }
  logic.selected = index;
  logicRoot.querySelectorAll("[data-option]").forEach((btn, i) => {
    btn.classList.toggle("selected", i === index);
    btn.setAttribute("aria-pressed", String(i === index));
  });
  logicRoot.querySelectorAll("[data-sure]").forEach((btn) => {
    btn.disabled = false;
  });
}

function renderLogicReport() {
  const d = logicText();
  const { concepts, score, earned, badges } = logic.report;
  const answers = concepts.flatMap((c) => c.items.map((item) => ({ ...item.answer, skill: item.q.skill })));
  const verdict = d.verdicts.find((v) => score >= v[0]);
  const count = (sure, right) => answers.filter((a) => a.sure === sure && a.right === right).length;
  const trapped = count(true, false);

  const skills = Object.keys(LOGIC_SKILLS).map((key) => {
    const list = answers.filter((a) => a.skill === key);
    if (!list.length) {
      return "";
    }
    const right = list.filter((a) => a.right).length;
    return `
      <div class="skill-row">
        <span class="skill-name">${esc(LOGIC_SKILLS[key][state.lang])}</span>
        <span class="skill-value">${right} / ${list.length}</span>
        <div class="xp-bar"><div class="xp-fill" data-width="${(right / list.length) * 100}"></div></div>
      </div>`;
  }).join("");

  logicRoot.innerHTML = `
    <div class="result-card">
      <div class="logic-score"><strong>${score}</strong><span>/ 100 ${esc(d.score)}</span></div>
      <h2>${esc(verdict[1])}</h2>
      <p class="result-sub">${esc(verdict[2])}</p>
      <p class="result-badges">+${earned} XP${badges.length ? ` · ${esc(dict().newBadges)} ${esc(badges.join(" · "))}` : ""}</p>
      <div class="quad">
        <div class="stat stat-correct"><span class="stat-value">${count(true, true)}</span><span class="stat-label">${esc(d.quad.sureRight)}</span></div>
        <div class="stat"><span class="stat-value">${count(false, true)}</span><span class="stat-label">${esc(d.quad.guessRight)}</span></div>
        <div class="stat stat-wrong"><span class="stat-value">${trapped}</span><span class="stat-label">${esc(d.quad.sureWrong)}</span></div>
        <div class="stat"><span class="stat-value">${count(false, false)}</span><span class="stat-label">${esc(d.quad.guessWrong)}</span></div>
      </div>
      <div class="result-actions">
        <button class="btn btn-primary" id="logicAgain" type="button">${esc(d.again)}</button>
        <button class="btn btn-ghost" id="logicHome" type="button">${esc(d.home)}</button>
      </div>
      <p class="fine-print">${esc(fmt(d.note, { n: concepts.length }))}</p>
    </div>
    <div class="review">
      ${trapped ? `<p class="play-notice">${esc(fmt(d.trap, { n: trapped }))}</p>` : ""}
      <h2 class="block-title">${esc(d.skills)}</h2>
      <div class="skill-list">${skills}</div>
      <h2 class="block-title">${esc(d.concepts)}</h2>
      ${concepts.map((c) => conceptCard(c, d)).join("")}
    </div>`;
  setBars(logicRoot);

  document.getElementById("logicAgain").addEventListener("click", openLogic);
  document.getElementById("logicHome").addEventListener("click", goHome);
  logicRoot.querySelectorAll("[data-chapter]").forEach((btn) => btn.addEventListener("click", () => openQuest(btn.dataset.chapter)));
}

function conceptCard(c, d) {
  const questions = c.items.slice().sort((a, b) => a.twin - b.twin).map((item) => {
    const chosen = item.options[item.answer.choice];
    const correct = item.options.find((opt) => opt.correct);
    const sure = item.answer.sure ? d.sure : d.guess;
    return `
      <div class="twin">
        <pre class="review-code"><code>${highlightPython(localizedOption(item.q.code))}</code></pre>
        <p class="twin-ask">${esc(item.q.ask[state.lang])}</p>
        <div class="review-answers">
          ${chosen.correct ? "" : `<span class="fb-chip fb-wrong">${esc(d.yours)} ${esc(localizedOption(chosen.raw))}</span>`}
          <span class="fb-chip fb-correct">${esc(d.right)} ${esc(localizedOption(correct.raw))}</span>
          <span class="fb-chip">${esc(sure)}</span>
        </div>
        <p class="review-exp">${esc(item.q.why[state.lang])}</p>
      </div>`;
  }).join("");
  const marks = c.items.slice().sort((a, b) => a.twin - b.twin)
    .map((item) => `<i class="${item.answer.right ? "ok" : "no"}">${item.answer.right ? "✓" : "✕"}</i>`).join("");

  return `
    <details class="concept st-${c.status}">
      <summary>
        <span class="concept-name">${esc(c.concept.title[state.lang])}</span>
        <span class="concept-marks" aria-hidden="true">${marks}</span>
        <span class="concept-status">${esc(d.status[c.status])}</span>
      </summary>
      ${questions}
      ${c.status === "solid" ? "" : `<button class="btn btn-ghost btn-sm" type="button" data-chapter="${c.concept.chapter}">${esc(d.study)}</button>`}
    </details>`;
}

document.addEventListener("keydown", (event) => {
  if (currentScreen !== "logic" || !logicInProgress() || document.body.classList.contains("modal-open")
    || event.ctrlKey || event.metaKey || event.altKey || event.repeat) {
    return;
  }
  const key = event.key.toLowerCase();
  const index = Math.max("abcd".indexOf(key), "1234".indexOf(key));
  if (key.length === 1 && index !== -1) {
    selectLogicOption(index);
  }
});

document.getElementById("modeTabLogic").addEventListener("click", openLogic);
document.getElementById("logicBackBtn").addEventListener("click", () => leaveTo(goHome));
