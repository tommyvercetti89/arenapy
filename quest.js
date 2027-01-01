// Arena Yolu: Python'ı rakipleri yenerek öğreten bölüm oyunu. İçerik quest_data.js içinde.

const QUEST_TEXT = {
  tr: {
    title: "Arena Yolu",
    intro: "Her bölümde yeni bir konu ve onu koruyan bir rakip var. Dersi oku, doğru hamleyle vur, son vuruşu kendi yazdığın kodla yap.",
    stars: "{a} / {b} yıldız",
    chapter: "Bölüm {n}",
    locked: "Önce {name} yenilmeli",
    fight: "Arenaya gir",
    replay: "Tekrar dövüş",
    back: "← Harita",
    lives: "{n} can",
    hp: "Rakibin canı: {a} / {b}",
    got: "Anladım",
    checkOrder: "Sırayı kontrol et",
    checkTrace: "Kontrol et",
    traceAsk: "Kod bitince değişkenlerin son değeri ne olur?",
    fillAsk: "Boşluğa hangisi gelirse çıktı {out} olur?",
    orderPool: "Satırlara sırayla dokun",
    orderEmpty: "Seçtiğin satırlar buraya dizilir. Geri almak için üstüne dokun.",
    hit: "İsabet!",
    miss: "Iskaladın, bir can gitti",
    missAgain: "Bu hamle birazdan yeniden gelecek.",
    answer: "Doğrusu:",
    next: "Devam",
    finisher: "Son vuruş",
    strike: "Kodu çalıştır",
    running: "Çalışıyor...",
    loading: "Python yükleniyor, ilk seferde biraz sürebilir...",
    hint: "İpucu",
    reveal: "Çözümü göster",
    revealNote: "Çözümü gördüğün için bu bölümden en fazla 2 yıldız alırsın.",
    passed: "Bütün testler geçti!",
    failed: "{given}beklenen {want}, seninki {got}.",
    given: "{vars} iken ",
    errored: "{given}hata çıktı: {error}",
    timeout: "Kod çok uzun sürdü. Bitmeyen bir döngü olabilir.",
    offline: "Python yüklenemedi, internet gerekiyor. İstersen bu adımı atlayabilirsin.",
    skip: "Adımı atla",
    won: "{name} yenildi!",
    wonSub: "{title} bölümü tamam.",
    lost: "{name} bu turu aldı",
    lostSub: "Dersleri bir daha oku, hamleler aynı.",
    nextChapter: "Sıradaki rakip",
    retry: "Yeniden dövüş",
    toMap: "Haritaya dön",
    allDone: "Bütün rakipler yenildi. Mantığın oturdu mu, Mantık Testi'nde gör.",
    toLogic: "Mantık Testi"
  },
  en: {
    title: "Arena Path",
    intro: "Every chapter has a new topic and a rival guarding it. Read the lesson, strike with the right move, and land the final blow with code you write yourself.",
    stars: "{a} / {b} stars",
    chapter: "Chapter {n}",
    locked: "Beat {name} first",
    fight: "Enter the arena",
    replay: "Fight again",
    back: "← Map",
    lives: "{n} lives",
    hp: "Rival health: {a} / {b}",
    got: "Got it",
    checkOrder: "Check the order",
    checkTrace: "Check",
    traceAsk: "What are the final values of the variables?",
    fillAsk: "What goes in the blank to print {out}?",
    orderPool: "Tap the lines in order",
    orderEmpty: "The lines you pick line up here. Tap one to take it back.",
    hit: "Hit!",
    miss: "Missed, you lost a life",
    missAgain: "This move will come back shortly.",
    answer: "Correct:",
    next: "Continue",
    finisher: "Final blow",
    strike: "Run the code",
    running: "Running...",
    loading: "Loading Python, the first time may take a while...",
    hint: "Hint",
    reveal: "Show the solution",
    revealNote: "You saw the solution, so this chapter gives 2 stars at most.",
    passed: "All tests passed!",
    failed: "{given}expected {want}, yours was {got}.",
    given: "With {vars}: ",
    errored: "{given}there was an error: {error}",
    timeout: "The code took too long. It may be a loop that never ends.",
    offline: "Python could not be loaded, it needs internet. You can skip this step.",
    skip: "Skip this step",
    won: "{name} is beaten!",
    wonSub: "Chapter complete: {title}.",
    lost: "{name} took this round",
    lostSub: "Read the lessons once more; the moves are the same.",
    nextChapter: "Next rival",
    retry: "Fight again",
    toMap: "Back to the map",
    allDone: "Every rival is beaten. See how solid your logic is in the Logic Test.",
    toLogic: "Logic Test"
  }
};

const QUEST_LIVES = 3;
const QUEST_KEYS = ["Tab", "=", ":", "(", ")", "[", "]", "\"", "+", "*", "/", "%"];

const questRoot = document.getElementById("questRoot");
const questBackBtn = document.getElementById("questBackBtn");

const quest = { view: "map", chapter: null, queue: [], index: 0, hp: 0, maxHp: 0, lives: 0, step: null, outcome: null };
let questWorker = null;
let questTimer = null;

function questText() {
  return QUEST_TEXT[state.lang];
}

function questStars(id) {
  return state.progress.quest.stars[id] || 0;
}

function isChapterOpen(index) {
  return index === 0 || questStars(QUEST_CHAPTERS[index].id) > 0 || questStars(QUEST_CHAPTERS[index - 1].id) > 0;
}

// Rakipler: her biri konusunun şeklini taşıyan bir böcek.
function rivalSvg(rival) {
  const eye = (x, y, r) => `<circle class="rv-white" cx="${x}" cy="${y}" r="${r}"/><circle class="rv-dark" cx="${x}" cy="${y}" r="${r * 0.45}"/>`;
  const legs = '<path class="rv-line" d="M34 92l-10 14M60 98v14M86 92l10 14"/>';
  const looks = {
    1: `<path class="rv-line" d="M60 24c0-12 14-18 22-10"/>${legs}<path class="rv-body" d="M60 20l34 28v42a8 8 0 0 1-8 8H34a8 8 0 0 1-8-8V48z"/><circle class="rv-hole" cx="60" cy="38" r="5"/>${eye(46, 62, 9)}${eye(74, 62, 9)}<path class="rv-line" d="M48 82h24"/>`,
    2: `<path class="rv-body" d="M58 18c22-4 40 14 38 32-1 12 12 18 6 34-6 15-24 10-38 16-16 6-40 6-46-12-5-15 8-22 8-36 0-18 14-31 32-34z"/>${eye(60, 54, 16)}<path class="rv-line" d="M44 84c8-8 14 6 22-2s10 2 14-2"/>`,
    3: `${legs}<path class="rv-line" d="M40 24L30 8M80 24L90 8"/><path class="rv-body" d="M60 22H44a22 22 0 0 0-22 22v34a20 20 0 0 0 20 20h18z"/><path class="rv-alt" d="M60 22h16a22 22 0 0 1 22 22v34a20 20 0 0 1-20 20H60z"/>${eye(42, 54, 10)}${eye(78, 54, 10)}<path class="rv-line" d="M36 82c6-8 16-8 22 0M64 78c6 8 16 8 22 0"/>`,
    4: `${legs}<circle class="rv-body" cx="60" cy="60" r="40"/><path class="rv-line" d="M60 76a8 8 0 1 1 8-8c0 12-8 18-18 16-12-2-18-12-16-24 3-16 20-22 34-16 14 7 20 22 14 38"/>${eye(46, 34, 9)}${eye(74, 34, 9)}`,
    5: `<path class="rv-line" d="M30 62L14 38M90 62l16-24"/><path class="rv-alt" d="M14 40L2 18l14 8 2-16 10 20-6 12zM106 40l12-22-14 8-2-16-10 20 6 12z"/>${legs}<ellipse class="rv-body" cx="60" cy="74" rx="38" ry="26"/>${eye(46, 62, 9)}${eye(74, 62, 9)}<path class="rv-line" d="M50 86l5-5 5 5 5-5 5 5"/>`,
    6: `<path class="rv-alt" d="M52 20a30 30 0 0 1 60 0v62l-10-8-10 8-10-8-10 8-10-8-10 8z" transform="translate(-2 12)"/><path class="rv-body" d="M8 46a30 30 0 0 1 60 0v62l-10-8-10 8-10-8-10 8-10-8-10 8z"/>${eye(28, 48, 8)}${eye(50, 48, 8)}<path class="rv-line" d="M32 68h14"/>${eye(86, 34, 6)}`,
    7: `<path class="rv-line" d="M44 20L36 6M76 20l8-14"/><path class="rv-body" d="M60 14a34 34 0 0 1 12 66v34H60v-8h-10V94h10V82A34 34 0 0 1 60 14z"/>${eye(47, 44, 8)}${eye(73, 44, 8)}<path class="rv-dark" d="M60 56a5 5 0 0 1 3 9l2 7H55l2-7a5 5 0 0 1 3-9z"/>`,
    8: `<path class="rv-line rv-wave" d="M18 42c-8 12-8 24 0 36M6 34c-12 18-12 34 0 52M102 42c8 12 8 24 0 36M114 34c12 18 12 34 0 52"/><path class="rv-body" d="M34 34L28 12l20 12h24l20-12-6 22a36 36 0 0 1-8 60H42a36 36 0 0 1-8-60z"/>${eye(48, 46, 8)}${eye(72, 46, 8)}<ellipse class="rv-dark" cx="60" cy="76" rx="14" ry="11"/>`
  };
  return `<svg class="rival rv-${rival.color}" viewBox="-12 0 144 120" aria-hidden="true">${looks[rival.look]}</svg>`;
}

function starRow(count) {
  return `<span class="stars" aria-hidden="true">${[1, 2, 3].map((n) => `<i class="${n <= count ? "on" : ""}">★</i>`).join("")}</span>`;
}

// Mantık Testi'nden gelen bölüm kilitli olsa da açılır: eksik kavram hemen çalışılabilsin.
function openQuest(chapterId) {
  quest.view = "map";
  renderQuest();
  showScreen("quest");
  const index = QUEST_CHAPTERS.findIndex((c) => c.id === chapterId);
  if (index !== -1) {
    startChapter(index);
  }
}

function startChapter(index) {
  const chapter = QUEST_CHAPTERS[index];
  const moves = chapter.steps.filter((s) => s.t !== "teach").length;
  Object.assign(quest, {
    view: "battle",
    chapter,
    chapterIndex: index,
    queue: chapter.steps.slice(),
    index: 0,
    hp: moves,
    maxHp: moves,
    lives: QUEST_LIVES,
    revealed: false,
    outcome: null
  });
  enterStep();
}

function enterStep() {
  const s = quest.queue[quest.index];
  const step = { s, done: null };
  if (s.t === "pick") {
    step.options = shuffle(s.options.map((raw, i) => ({ raw, correct: i === s.answer })));
  } else if (s.t === "fill") {
    step.tokens = shuffle(s.tokens);
  } else if (s.t === "order") {
    do {
      step.pool = shuffle(s.lines);
    } while (step.pool.every((line, i) => line === s.lines[i]));
    step.picked = [];
  } else if (s.t === "code") {
    step.code = localizedOption(s.starter);
    step.fails = 0;
    step.message = null;
  }
  quest.step = step;
  // Son vuruşa iki adım kala Python'ı arkada indirmeye başla.
  if (quest.queue.length - quest.index <= 3) {
    getQuestWorker();
  }
  renderQuest();
  window.scrollTo({ top: 0 });
}

function resolveStep(right, shown) {
  if (quest.step.done) {
    return;
  }
  quest.step.done = { right, shown };
  if (right) {
    quest.hp -= 1;
  } else {
    quest.lives -= 1;
    quest.queue.splice(quest.queue.length - 1, 0, quest.step.s);
  }
  renderQuest();
  const rival = questRoot.querySelector(".battle-rival");
  if (rival) {
    rival.classList.add(right ? "is-hit" : "is-attacking");
  }
  const feedback = questRoot.querySelector(".feedback");
  if (feedback) {
    setTimeout(() => feedback.scrollIntoView({ behavior: "smooth", block: "nearest" }), 60);
  }
}

function nextStep() {
  if (quest.lives <= 0) {
    quest.view = "lost";
    renderQuest();
    window.scrollTo({ top: 0 });
    return;
  }
  if (quest.index === quest.queue.length - 1) {
    winChapter();
    return;
  }
  quest.index += 1;
  enterStep();
}

function winChapter() {
  const p = state.progress;
  const id = quest.chapter.id;
  const before = questStars(id);
  const stars = quest.revealed ? Math.min(2, quest.lives) : quest.lives;
  const earned = (before ? 0 : 60) + Math.max(0, stars - before) * 20;
  p.quest.stars[id] = Math.max(before, stars);
  p.xp += earned;
  updateStreak(p);
  const all = QUEST_CHAPTERS.every((c) => questStars(c.id) > 0);
  const badges = grantBadges(["quest_first", all ? "quest_all" : null]);
  saveProgress(p);
  quest.outcome = { stars, earned, badges, all };
  quest.view = "won";
  renderQuest();
  window.scrollTo({ top: 0 });
}

// ---------------------------------------------------------------- Çizim

function renderQuest() {
  const d = questText();
  questBackBtn.textContent = quest.view === "map" ? dict().backHome : d.back;
  if (quest.view === "battle") {
    renderBattle(d);
  } else if (quest.view === "won" || quest.view === "lost") {
    renderOutcome(d);
  } else {
    renderQuestMap(d);
  }
}

function renderQuestMap(d) {
  const total = QUEST_CHAPTERS.reduce((sum, c) => sum + questStars(c.id), 0);
  questRoot.innerHTML = `
    <div class="section-head section-left">
      <h1 class="page-title">${esc(d.title)}</h1>
      <p>${esc(d.intro)}</p>
      <p class="quest-total">★ ${esc(fmt(d.stars, { a: total, b: QUEST_CHAPTERS.length * 3 }))}</p>
    </div>
    <ol class="quest-path">
      ${QUEST_CHAPTERS.map((c, i) => {
        const open = isChapterOpen(i);
        const stars = questStars(c.id);
        const sub = open ? (stars ? d.replay : d.fight) : fmt(d.locked, { name: QUEST_CHAPTERS[i - 1].rival.name[state.lang] });
        return `
        <li>
          <button class="quest-node ${open ? "" : "locked"} ${stars ? "beaten" : ""} ${open && !stars ? "current" : ""}" type="button" data-index="${i}" ${open ? "" : "disabled"}>
            <span class="quest-face">${rivalSvg(c.rival)}</span>
            <span class="quest-info">
              <span class="quest-chapter">${esc(fmt(d.chapter, { n: i + 1 }))} · ${esc(c.rival.name[state.lang])}</span>
              <span class="quest-name">${esc(c.title[state.lang])}</span>
              <span class="quest-sub">${esc(sub)}</span>
            </span>
            ${starRow(stars)}
          </button>
        </li>`;
      }).join("")}
    </ol>`;
  questRoot.querySelectorAll("[data-index]").forEach((btn) => btn.addEventListener("click", () => startChapter(Number(btn.dataset.index))));
}

function renderBattle(d) {
  const { chapter, step, lives, hp, maxHp } = quest;
  const quiet = step.s.t === "teach";
  questRoot.innerHTML = `
    <div class="battle-bar">
      <div class="battle-rival">${rivalSvg(chapter.rival)}</div>
      <div class="battle-info">
        <div class="battle-names">
          <strong>${esc(chapter.rival.name[state.lang])}</strong>
          <span class="hearts" role="img" aria-label="${esc(fmt(d.lives, { n: lives }))}">${[1, 2, 3].map((n) => `<i class="${n <= lives ? "on" : ""}">♥</i>`).join("")}</span>
        </div>
        <div class="hp-bar" role="img" aria-label="${esc(fmt(d.hp, { a: hp, b: maxHp }))}"><div class="hp-fill" data-width="${(hp / maxHp) * 100}"></div></div>
        ${quest.index === 0 ? `<p class="battle-taunt">“${esc(chapter.taunt[state.lang])}”</p>` : ""}
      </div>
    </div>
    <div class="q-card ${quiet ? "lesson-card" : ""}" id="questStep"></div>`;
  setBars(questRoot);
  const box = document.getElementById("questStep");
  ({ teach: drawTeach, pick: drawPick, fill: drawFill, order: drawOrder, trace: drawTrace, code: drawCode })[step.s.t](box, step, d);
  if (step.done) {
    drawFeedback(box, step, d);
  }
}

function drawTeach(box, step, d) {
  box.innerHTML = `
    <h2 class="lesson-title">${esc(step.s.title[state.lang])}</h2>
    <p class="lesson-text">${esc(step.s.text[state.lang])}</p>
    ${codeWindow(step.s.code)}
    <div class="feedback-actions"><button class="btn btn-primary" id="questNext" type="button">${esc(d.got)}</button></div>`;
  document.getElementById("questNext").addEventListener("click", nextStep);
}

function drawFeedback(box, step, d) {
  const { right, shown } = step.done;
  const panel = document.createElement("div");
  panel.className = `feedback ${right ? "correct" : "wrong"}`;
  panel.innerHTML = `
    <div class="feedback-head"><span class="feedback-icon">${right ? "✓" : "✕"}</span><strong class="feedback-title">${esc(right ? d.hit : d.miss)}</strong></div>
    ${shown ? `<div class="feedback-answer"><span class="fb-chip fb-correct fb-code">${esc(d.answer)} ${esc(shown)}</span></div>` : ""}
    <p class="feedback-text">${esc(step.s.why ? step.s.why[state.lang] : d.passed)}${!right && quest.lives > 0 ? ` ${esc(d.missAgain)}` : ""}</p>
    <div class="feedback-actions"><button class="btn btn-primary" id="questNext" type="button">${esc(d.next)}</button></div>`;
  box.appendChild(panel);
  document.getElementById("questNext").addEventListener("click", nextStep);
}

function drawPick(box, step, d) {
  const { s, options, done } = step;
  box.innerHTML = `
    ${codeWindow(s.code)}
    <p class="question-text">${esc(s.ask[state.lang])}</p>
    <div class="options">${optionButtons(options, null)}</div>`;
  box.querySelectorAll("[data-option]").forEach((btn, i) => {
    if (done) {
      btn.disabled = true;
      btn.classList.toggle("correct", options[i].correct);
      btn.classList.toggle("wrong", i === step.chosen && !options[i].correct);
    } else {
      btn.addEventListener("click", () => {
        step.chosen = i;
        resolveStep(options[i].correct, "");
      });
    }
  });
}

function drawFill(box, step, d) {
  const { s, tokens, done } = step;
  const filled = done ? s.code.replace("___", done.right ? s.answer : step.chosen) : s.code;
  box.innerHTML = `
    ${codeWindow(filled)}
    <p class="question-text">${esc(fmt(d.fillAsk, { out: s.out.replace(/ /g, "\u00a0") }))}</p>
    <div class="tokens">${tokens.map((t) => `<button class="token" type="button" ${done ? "disabled" : ""}>${esc(t)}</button>`).join("")}</div>`;
  box.querySelectorAll(".token").forEach((btn, i) => {
    if (done) {
      btn.classList.toggle("correct", tokens[i] === s.answer);
      btn.classList.toggle("wrong", tokens[i] === step.chosen && tokens[i] !== s.answer);
      return;
    }
    btn.addEventListener("click", () => {
      step.chosen = tokens[i];
      resolveStep(tokens[i] === s.answer, tokens[i] === s.answer ? "" : s.answer);
    });
  });
}

function drawOrder(box, step, d) {
  const { s, pool, picked, done } = step;
  const line = (text, kind, i) => `<button class="code-line" type="button" data-${kind}="${i}" ${done ? "disabled" : ""}>${highlightPython(text)}</button>`;
  box.innerHTML = `
    <p class="question-text question-first">${esc(s.ask[state.lang])}</p>
    <div class="order-target">
      ${s.pre ? `<div class="code-line fixed">${highlightPython(s.pre)}</div>` : ""}
      ${picked.map((text, i) => line(text, "picked", i)).join("")}
      ${picked.length ? "" : `<p class="order-empty">${esc(d.orderEmpty)}</p>`}
    </div>
    ${pool.length ? `<p class="order-label">${esc(d.orderPool)}</p><div class="order-pool">${pool.map((text, i) => line(text, "pool", i)).join("")}</div>` : ""}
    ${done ? "" : `<div class="feedback-actions"><button class="btn btn-primary" id="orderCheck" type="button" ${pool.length ? "disabled" : ""}>${esc(d.checkOrder)}</button></div>`}`;
  if (done) {
    return;
  }
  const move = (from, to, i) => {
    to.push(from.splice(i, 1)[0]);
    drawOrder(box, step, d);
  };
  box.querySelectorAll("[data-pool]").forEach((btn) => btn.addEventListener("click", () => move(pool, picked, Number(btn.dataset.pool))));
  box.querySelectorAll("[data-picked]").forEach((btn) => btn.addEventListener("click", () => move(picked, pool, Number(btn.dataset.picked))));
  document.getElementById("orderCheck").addEventListener("click", () => {
    const right = picked.every((text, i) => text === s.lines[i]);
    resolveStep(right, right ? "" : `\n${s.lines.join("\n")}`);
  });
}

function drawTrace(box, step, d) {
  const { s, done } = step;
  box.innerHTML = `
    ${codeWindow(s.code)}
    <p class="question-text">${esc(d.traceAsk)}</p>
    <form class="trace" id="traceForm" autocomplete="off">
      ${s.asks.map(([name], i) => `
        <label class="trace-row"><span>${esc(name)} =</span>
          <input class="trace-input" type="text" autocapitalize="off" autocorrect="off" spellcheck="false" data-trace="${i}" ${done ? "disabled" : ""} />
        </label>`).join("")}
      ${done ? "" : `<button class="btn btn-primary" type="submit">${esc(d.checkTrace)}</button>`}
    </form>`;
  const inputs = [...box.querySelectorAll("[data-trace]")];
  const clean = (text) => text.trim().replace(/^["'“”‘’]|["'“”‘’]$/g, "").replace(/^[−–]/, "-");
  inputs.forEach((input, i) => {
    input.value = (step.values || [])[i] || "";
    if (done) {
      input.classList.add(clean(input.value) === s.asks[i][1] ? "ok" : "no");
    }
    input.addEventListener("input", () => {
      step.values = inputs.map((node) => node.value);
    });
  });
  document.getElementById("traceForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const empty = inputs.find((input) => !input.value.trim());
    if (empty) {
      empty.focus();
      return;
    }
    step.values = inputs.map((input) => input.value);
    const right = inputs.every((input, i) => clean(input.value) === s.asks[i][1]);
    resolveStep(right, right ? "" : s.asks.map(([name, value]) => `${name} = ${value}`).join(", "));
  });
}

// ---------------------------------------------------------------- Son vuruş: kod yazma

function drawCode(box, step, d) {
  const { s, done } = step;
  box.innerHTML = `
    <p class="finisher">${esc(d.finisher)}</p>
    <p class="question-text question-first">${esc(s.ask[state.lang])}</p>
    <div class="code-window">
      <div class="code-head"><span class="dot dot-red"></span><span class="dot dot-yellow"></span><span class="dot dot-green"></span><span class="code-lang">python</span></div>
      <textarea class="play-editor quest-editor" id="questEditor" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="Python" ${done ? "readonly" : ""}></textarea>
      ${done ? "" : `<div class="key-row">${QUEST_KEYS.map((key) => `<button class="key" type="button" data-key="${esc(key).replace(/"/g, "&quot;")}">${esc(key)}</button>`).join("")}</div>`}
    </div>
    ${step.message && !done ? `<p class="strike-note ${step.message.bad ? "bad" : ""}" role="status">${esc(step.message.text)}</p>` : ""}
    ${step.hintOpen ? `<p class="play-notice">${esc(s.hint[state.lang])}</p>` : ""}
    ${done ? "" : `
      <div class="play-actions">
        <button class="btn btn-primary" id="strikeBtn" type="button" ${step.busy ? "disabled" : ""}>${esc(d.strike)}</button>
        ${step.hintOpen ? "" : `<button class="btn btn-ghost" id="hintBtn" type="button">${esc(d.hint)}</button>`}
        ${step.fails >= 3 && !quest.revealed ? `<button class="btn btn-ghost" id="revealBtn" type="button">${esc(d.reveal)}</button>` : ""}
        ${step.offline ? `<button class="btn btn-ghost" id="skipBtn" type="button">${esc(d.skip)}</button>` : ""}
      </div>`}`;

  const editor = document.getElementById("questEditor");
  editor.value = step.code;
  if (done) {
    return;
  }
  editor.addEventListener("input", () => {
    step.code = editor.value;
  });
  editor.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.isComposing) {
      event.preventDefault();
      const line = editor.value.slice(0, editor.selectionStart).split("\n").pop();
      insertInto(editor, `\n${line.match(/^ */)[0]}${/:\s*$/.test(line) ? "    " : ""}`);
    }
  });
  box.querySelectorAll("[data-key]").forEach((btn) => {
    btn.addEventListener("pointerdown", (event) => event.preventDefault());
    btn.addEventListener("click", () => insertInto(editor, btn.dataset.key === "Tab" ? "    " : btn.dataset.key));
  });
  document.getElementById("strikeBtn").addEventListener("click", strike);
  const on = (id, handler) => {
    const node = document.getElementById(id);
    if (node) {
      node.addEventListener("click", handler);
    }
  };
  on("hintBtn", () => {
    step.hintOpen = true;
    renderQuest();
  });
  on("revealBtn", () => {
    quest.revealed = true;
    step.code = s.solution;
    step.message = { text: d.revealNote };
    renderQuest();
  });
  on("skipBtn", () => {
    quest.revealed = true;
    resolveStep(true, "");
  });
}

function insertInto(editor, text) {
  editor.focus();
  editor.setRangeText(text, editor.selectionStart, editor.selectionEnd, "end");
  editor.dispatchEvent(new Event("input"));
}

function closeQuestWorker() {
  clearTimeout(questTimer);
  if (questWorker) {
    questWorker.terminate();
    questWorker = null;
  }
}

function getQuestWorker() {
  if (!questWorker) {
    try {
      questWorker = new Worker("playground-worker.js");
    } catch (e) {
      return null;
    }
    questWorker.onmessage = handleStrike;
    questWorker.onerror = () => strikeOffline();
  }
  return questWorker;
}

function strike() {
  const step = quest.step;
  const d = questText();
  const worker = getQuestWorker();
  if (!worker) {
    strikeOffline();
    return;
  }
  step.busy = true;
  step.message = { text: d.loading };
  renderQuest();
  worker.postMessage({ type: "check", code: step.code, tests: step.s.tests, lang: state.lang });
}

function strikeOffline() {
  closeQuestWorker();
  const step = quest.step;
  if (quest.view !== "battle" || !step.busy) {
    return;
  }
  step.busy = false;
  step.offline = true;
  step.message = { text: questText().offline, bad: true };
  renderQuest();
}

function strikeMissed(text) {
  quest.step.busy = false;
  quest.step.fails += 1;
  quest.step.message = { text, bad: true };
  renderQuest();
}

function handleStrike(event) {
  const data = event.data || {};
  const step = quest.step;
  if (quest.view !== "battle" || !step || step.s.t !== "code" || !step.busy) {
    return;
  }
  const d = questText();

  if (data.type === "started") {
    const note = questRoot.querySelector(".strike-note");
    if (note) {
      note.textContent = d.running;
    }
    questTimer = setTimeout(() => {
      closeQuestWorker();
      strikeMissed(d.timeout);
    }, PLAY_TIMEOUT_MS);
  } else if (data.type === "failed") {
    strikeOffline();
  } else if (data.type === "checked") {
    clearTimeout(questTimer);
    if (data.ok) {
      step.busy = false;
      resolveStep(true, "");
      return;
    }
    const test = step.s.tests[data.index];
    const vars = Object.entries(test.set || {}).map(([name, value]) => `${name} = ${value}`).join(", ");
    const given = vars ? fmt(d.given, { vars }) : `${test.expr}: `;
    strikeMissed(data.error
      ? fmt(d.errored, { given, error: data.error })
      : fmt(d.failed, { given, want: test.want, got: data.got }));
  }
}

// ---------------------------------------------------------------- Dövüş sonu

function renderOutcome(d) {
  const { chapter, chapterIndex, outcome } = quest;
  const won = quest.view === "won";
  const name = chapter.rival.name[state.lang];
  const next = QUEST_CHAPTERS[chapterIndex + 1];
  questRoot.innerHTML = `
    <div class="result-card outcome ${won ? "won" : "lost"}">
      <div class="outcome-rival">${rivalSvg(chapter.rival)}</div>
      ${won ? starRow(outcome.stars) : ""}
      <h2>${esc(fmt(won ? d.won : d.lost, { name }))}</h2>
      <p class="result-sub">${esc(won ? (outcome.all ? d.allDone : fmt(d.wonSub, { title: chapter.title[state.lang] })) : d.lostSub)}</p>
      ${won ? `<p class="result-badges">+${outcome.earned} XP${outcome.badges.length ? ` · ${esc(dict().newBadges)} ${esc(outcome.badges.join(" · "))}` : ""}</p>` : ""}
      <div class="result-actions">
        ${won && outcome.all ? `<button class="btn btn-primary" type="button" data-go="logic">${esc(d.toLogic)}</button>` : ""}
        ${won && !outcome.all && next ? `<button class="btn btn-primary" type="button" data-go="next">${esc(d.nextChapter)}</button>` : ""}
        <button class="btn ${won ? "btn-ghost" : "btn-primary"}" type="button" data-go="retry">${esc(d.retry)}</button>
        <button class="btn btn-ghost" type="button" data-go="map">${esc(d.toMap)}</button>
      </div>
    </div>`;
  const go = { logic: openLogic, next: () => startChapter(chapterIndex + 1), retry: () => startChapter(chapterIndex), map: () => openQuest() };
  questRoot.querySelectorAll("[data-go]").forEach((btn) => btn.addEventListener("click", go[btn.dataset.go]));
}

document.getElementById("modeTabQuest").addEventListener("click", () => openQuest());
questBackBtn.addEventListener("click", () => {
  closeQuestWorker();
  if (quest.view === "map") {
    goHome();
  } else {
    openQuest();
  }
});

// Doğrudan bağlantı: .../arenapy/#mantik ve .../arenapy/#ogren
if (location.hash === "#mantik") {
  openLogic();
} else if (location.hash === "#ogren") {
  openQuest();
}
