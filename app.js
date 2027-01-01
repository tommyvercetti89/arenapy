const QUESTIONS_PER_ROUND = 10;
const XP_PER_LEVEL = 250;
const PLAY_TIMEOUT_MS = 10000;
const DEFAULT_SETUP = { mode: "classic", count: 10, time: 0, topic: "all" };
const DEBUG_DEFAULT_SETUP = { level: "beginner", mode: "classic", count: 10, time: 0 };
const VALID_COUNTS = [5, 10, 15, "all"];
const VALID_TIMES = [0, 120, 300, 600];
const ORDER = ["beginner", "intermediate", "advanced", "expert"];
const CARD_KEYS = ["beginner", "intermediate", "advanced", "expert", "mixed"];
const BADGE_ORDER = ["first_step", "sharp_eye", "expert_ace", "century", "five_hundred", "streak_3", "streak_7", "timed_hero", "exam_master", "daily_done", "mistake_fixer", "debug_first", "debug_perfect", "debug_expert", "logic_first", "logic_solid", "quest_first", "quest_all", "level_5"];
const LETTERS = ["A", "B", "C", "D"];
const RING_CIRC = 2 * Math.PI * 86;

const I18N = {
  tr: {
    documentTitle: "ArenaPy · Python Mantık Testi",
    brandTag: "python · mantık · quiz",
    heroBadge: "PYTHON MANTIK TESTİ",
    heroTitleA: "Kodun çıktısını ",
    heroTitleB: "tahmin edebilir misin?",
    heroText: "Her soruda küçük bir Python kodu var. Çalıştırınca ne olacağını bul, mantığını konuştur. Yanlış yapsan da sorun değil, doğru cevabı ve detaylı açıklamasını anında göreceksin.",
    heroMetaPool: "<b>{n}</b> soruluk havuz",
    heroMetaPerRound: "Test başına <b>{n}</b> soru",
    heroMetaKbd: "A–D klavye desteği",
    homeSectionTitle: "Zorluk seviyesi seç",
    homeSectionSub: "Sorular her seferinde karıştırılır, her deneme farklı bir testtir.",
    quizBack: "← Seviye Seç",
    quizBadge: "QUIZ MODU",
    debugBadge: "DEBUGGING MODU",
    debugMode: "Debugging",
    debugDesc: "Kodlardaki kasıtlı hataları bul",
    debugSetupTitle: "Debugging Testi",
    setupLevel: "Seviye",
    qDebug: "Bu koddaki hata nedir?",
    goalLabel: "Amaç:",
    debugModeShort: "Debug",
    questTab: "Arena Yolu",
    questTabSub: "Oynayarak Python öğren",
    logicTab: "Mantık Testi",
    logicTabSub: "Ezber mi, bilgi mi?",
    backHome: "← Ana Sayfa",
    helpQuest: "Python'ı sıfırdan öğreten bölümler. Dersi oku, doğru cevaplarla rakibin canını düşür, son vuruşu kod yazarak yap. 3 canın var.",
    helpLogic: "Her kavram iki farklı soruyla ölçülür ve emin olup olmadığın sorulur. Sonunda neyi gerçekten bildiğini, neyi ezberlediğini görürsün.",
    quizTabSub: "Kod çıktısı soruları",
    debugTabSub: "Kasıtlı hataları bul",
    debugSectionTitle: "Debug seviyesi seç",
    confirmExitTitle: "Testten çıkılsın mı?",
    confirmExitText: "Bu testin sonucu kaydedilmeyecek. Şimdiye kadar verdiğin cevaplar istatistiklerinde kalır.",
    confirmStay: "Devam Et",
    confirmExit: "Çık",
    helpIntro: "ArenaPy, Python mantığını test eden bir oyun. İşte tüm modlar ve özellikler:",
    helpQuiz: "Kodun çıktısını tahmin et. Seviye ve konu seç; modu (klasik/sınav), soru sayısını ve süreyi ayarla.",
    helpDebug: "Kodda kasıtlı bir hata var. Doğru hatayı şıklardan bul; cevaptan sonra hatanın nedeni ve çözümü gösterilir.",
    helpDaily: "Herkes aynı 10 soruyu çözer, günde bir kez. Seriyi büyütmek için her gün uğra.",
    helpProgressName: "İlerleme ve Rozetler",
    helpProgress: "Doğru cevaplar XP kazandırır, seviye atlarsın. Rozetler açılır; yanlışların \"Yanlışlarımı Çalış\" ile tekrar sorulur.",
    helpCodeName: "Kod Modu",
    helpCode: "Üst bardaki kod simgesiyle kendi Python kodunu tarayıcında çalıştırabilirsin. İzole alanda çalışır; ağ erişimi kapalıdır.",
    heroMetaDebug: "<b>{n}</b> debug sorusu",
    kbdHint: "Klavye: <kbd>A</kbd>–<kbd>D</kbd> veya <kbd>1</kbd>–<kbd>4</kbd> ile cevapla, <kbd>Enter</kbd> ile devam et",
    reviewTitle: "Yanlışlarını incele",
    reviewSub: "Doğru cevaplar ve açıklamaları burada.",
    helpTitle: "Nasıl oynanır?",
    footerText: "ArenaPy · mantık sorularıyla Python pratiği.",
    settingsTitle: "Ayarlar",
    settingsTheme: "Tema",
    settingsThemeDesc: "Koyu veya açık tema kullan",
    themeDark: "Koyu",
    themeLight: "Açık",
    settingsLanguage: "Dil",
    settingsLanguageDesc: "Arayüzü Türkçe veya İngilizce kullan",
    settingsFullscreen: "Tam Ekran",
    settingsFullscreenDesc: "Tarayıcıyı tam ekran moduna geçir",
    settingsReset: "En İyi Skorlar",
    settingsResetDesc: "Kaydedilmiş tüm rekorları sil",
    resetBtn: "Sıfırla",
    settingsResetDone: "En iyi skorlar sıfırlandı.",
    fullscreenEnter: "Tam ekran",
    fullscreenExit: "Tam ekrandan çık",
    close: "Kapat",
    setupTitle: "Testi Ayarla",
    setupMode: "Mod",
    modeClassic: "Klasik",
    modeExam: "Sınav",
    modeClassicDesc: "Her sorudan sonra doğru cevabı ve açıklamayı görürsün.",
    modeExamDesc: "Sonuçları ve açıklamaları testin sonunda görürsün.",
    setupTopic: "Konu",
    topicAll: "Tüm konular",
    setupCount: "Soru Sayısı",
    countAll: "Tümü",
    setupTime: "Süre",
    timeOff: "Kapalı",
    time2: "2 dk",
    time5: "5 dk",
    time10: "10 dk",
    startTest: "Teste Başla",
    savedTitle: "Cevap kaydedildi",
    examNote: "Sonuçları testin sonunda göreceksin. Sonraki Soru'ya basana kadar cevabını değiştirebilirsin.",
    playgroundUnavailable: "Kod Modu bu ortamda çalışamıyor. Dosyayı doğrudan açtığında (file://) tarayıcı worker'ları engeller; GitHub Pages'te veya yerel sunucuda sorunsuz çalışır.",
    unanswered: "Boş bırakıldı",
    timeUp: "Süre doldu! ",
    dailyChallenge: "Günlük Meydan Okuma",
    dailyDone: "Bugün tamamlandı",
    dailyChip: "Günlük",
    installApp: "Uygulamayı Yükle",
    installIntro: "ArenaPy'yi ana ekranına uygulama gibi ekleyebilirsin; çevrimdışı da çalışır.",
    installAndroidTitle: "Android (Chrome)",
    installAndroidDesc: "Tarayıcı menüsünü (üç nokta) aç ve \"Uygulamayı yükle\" veya \"Ana ekrana ekle\" seçeneğine dokun.",
    installIosTitle: "iPhone / iPad (Safari)",
    installIosDesc: "Paylaş düğmesine dokun ve \"Ana Ekrana Ekle\" seçeneğini seç.",
    installNote: "İpucu: Sayfayı WhatsApp gibi bir uygulamanın içinden değil, doğrudan tarayıcıda (adres çubuğuna yazarak) açmalısın.",
    statLevelLabel: "Seviye",
    statStreakLabel: "Gün Serisi",
    statsTitle: "İstatistikler",
    statsAnswered: "Çözülen",
    statsAccuracy: "Doğruluk",
    statsByLevel: "Seviyeye göre",
    statsWeakTopics: "En çok zorlandığın konular",
    statsBadges: "Rozetler",
    statsNoData: "Henüz veri yok, birkaç test çöz!",
    mistakesTest: "Yanlışlarımı Çalış",
    mistakesChip: "Yanlışlarım",
    newBadges: "Yeni rozet:",
    playgroundTitle: "Kod Modu",
    runCode: "Çalıştır",
    clearCode: "Temizle",
    outputLabel: "Çıktı",
    playgroundHint: "Kod tarayıcında çalışır; ilk çalıştırmada Python indirilir, birkaç saniye sürebilir.",
    playgroundNotice: "Bu modda kod izole bir alanda çalışır; ağ erişimi ve tarayıcı köprüsü güvenlik için devre dışıdır. Yalnızca kaynağına güvendiğin kodu çalıştır.",
    loadingPython: "Python yükleniyor...",
    noOutput: "(çıktı yok)",
    playgroundError: "Python yüklenemedi. İnternet bağlantını kontrol et.",
    stopCode: "Durdur",
    playStopped: "Çalıştırma durduruldu.",
    playTimeout: "Süre sınırı aşıldı, çalıştırma durduruldu.",
    playLimit: "Çıktı sınırı aşıldı, çalıştırma durduruldu.",
    qOutput: "Bu kodun çıktısı nedir?",
    qRun: "Bu kodu çalıştırınca ne olur?",
    qScreen: "Ekrana ne yazdırılır?",
    diff: {
      beginner: { label: "Başlangıç", desc: "Değişkenler, tipler ve temel operatörler" },
      intermediate: { label: "Orta", desc: "Listeler, string metotları ve sözlükler" },
      advanced: { label: "İleri", desc: "Referanslar, kapsam kuralları ve generator'lar" },
      expert: { label: "Uzman", desc: "Gizli tuzaklar ve gerçek mantık soruları" },
      mixed: { label: "Karışık", desc: "Tüm seviyelerden rastgele sorular" }
    },
    level: "Seviye {n}",
    levelAll: "Tüm seviyeler",
    questionCount: "{n} soru",
    best: "En iyi: {a}/{b}",
    notAttempted: "Henüz denenmedi",
    progressQuestion: "Soru {a} / {b}",
    progressCorrect: "Doğru: {n}",
    correctTitle: "Doğru!",
    wrongTitle: "Yanlış",
    yourAnswer: "Senin cevabın:",
    correctAnswer: "Doğru cevap:",
    nextQuestion: "Sonraki Soru",
    finishTest: "Testi Bitir",
    newRecord: "Yeni rekor! ",
    result: [
      { title: "Kusursuz!", sub: "Tüm soruları doğru bildin. Bu seviye sana küçük geliyor, bir üst seviyeyi dene." },
      { title: "Efsane!", sub: "Konulara hâkim olduğun belli. Bir üst seviyede şansını denemeye ne dersin?" },
      { title: "İyi iş!", sub: "Sağlam bir temelin var. Aşağıdaki açıklamaları okuyup eksikleri kolayca kapatabilirsin." },
      { title: "Fena değil", sub: "Yanlışlarının açıklamaları aşağıda. Bir tur daha çözmek çok şey değiştirir." },
      { title: "Başlangıç hep zordur", sub: "Açıklamaları oku, kodu zihninde çalıştır ve tekrar dene. Hızla gelişeceksin." }
    ],
    statCorrect: "Doğru",
    statWrong: "Yanlış",
    statLevel: "Seviye",
    retry: "Tekrar Dene",
    chooseLevel: "Seviye Seç",
    reviewItem: "Soru {n}",
    badges: {
      first_step: { name: "İlk Adım", desc: "İlk testini tamamla" },
      sharp_eye: { name: "Keskin Göz", desc: "Bir testi %100 ile bitir" },
      expert_ace: { name: "Uzman Ustası", desc: "Uzman seviyesinde %100 yap" },
      century: { name: "Yüz Kulübü", desc: "Toplam 100 soru çöz" },
      five_hundred: { name: "Beş Yüz", desc: "Toplam 500 soru çöz" },
      streak_3: { name: "Alev Aldı", desc: "3 gün üst üste oyna" },
      streak_7: { name: "Haftalık Seri", desc: "7 gün üst üste oyna" },
      timed_hero: { name: "Zaman Kahramanı", desc: "Süreli testte %80+ yap" },
      exam_master: { name: "Sınav Ustası", desc: "Sınav modunda %80+ yap" },
      daily_done: { name: "Günlük Görev", desc: "Günlük meydan okumayı bitir" },
      mistake_fixer: { name: "Hata Avcısı", desc: "Yanlışlarım testini %80+ ile bitir" },
      debug_first: { name: "İlk Debug", desc: "İlk debugging testini tamamla" },
      debug_perfect: { name: "Kusursuz Dedektif", desc: "Bir debug testini %100 ile bitir" },
      debug_expert: { name: "Kod Dedektifi", desc: "Uzman debug seviyesinde %100 yap" },
      logic_first: { name: "Aynaya Bakış", desc: "İlk mantık testini bitir" },
      logic_solid: { name: "Mantık Ustası", desc: "Mantık testinden 85+ puan al" },
      quest_first: { name: "İlk Zafer", desc: "Arena Yolu'nda ilk rakibi yen" },
      quest_all: { name: "Arena Şampiyonu", desc: "Bütün rakipleri yen" },
      level_5: { name: "Yıldız Oyuncu", desc: "5. seviyeye ulaş" }
    }
  },
  en: {
    documentTitle: "ArenaPy · Python Logic Quiz",
    brandTag: "python · logic · quiz",
    heroBadge: "PYTHON LOGIC QUIZ",
    heroTitleA: "Can you predict the ",
    heroTitleB: "output of the code?",
    heroText: "Every question shows a short piece of Python code. Figure out what it does and put your logic to the test. It's fine to get it wrong; you'll see the correct answer and a full explanation right away.",
    heroMetaPool: "<b>{n}</b> question pool",
    heroMetaPerRound: "<b>{n}</b> questions per test",
    heroMetaKbd: "A–D keyboard support",
    homeSectionTitle: "Choose a difficulty",
    homeSectionSub: "Questions are shuffled every time, each attempt is a different test.",
    quizBack: "← Choose Level",
    quizBadge: "QUIZ MODE",
    debugBadge: "DEBUGGING MODE",
    debugMode: "Debugging",
    debugDesc: "Find the intentional bugs in the code",
    debugSetupTitle: "Debugging Test",
    setupLevel: "Level",
    qDebug: "What is the bug in this code?",
    goalLabel: "Goal:",
    debugModeShort: "Debug",
    questTab: "Arena Path",
    questTabSub: "Learn Python by playing",
    logicTab: "Logic Test",
    logicTabSub: "Memory or knowledge?",
    backHome: "← Home",
    helpQuest: "Chapters that teach Python from scratch. Read the lesson, lower the rival's health with right answers and land the final blow by writing code. You have 3 lives.",
    helpLogic: "Every concept is measured with two different questions, and you say how sure you are. At the end you see what you really know and what you memorized.",
    quizTabSub: "Code output questions",
    debugTabSub: "Find the bugs",
    debugSectionTitle: "Choose a debug level",
    confirmExitTitle: "Quit the test?",
    confirmExitText: "The result of this test will not be saved. Answers you already gave stay in your statistics.",
    confirmStay: "Keep Going",
    confirmExit: "Quit",
    helpIntro: "ArenaPy is a game that tests your Python logic. Here are all the modes and features:",
    helpQuiz: "Predict the output of the code. Pick a level and topic; set the mode (classic/exam), question count and time.",
    helpDebug: "The code contains an intentional bug. Find the correct one; after answering you see the cause and the fix.",
    helpDaily: "Everyone solves the same 10 questions, once a day. Come back daily to grow your streak.",
    helpProgressName: "Progress and Badges",
    helpProgress: "Correct answers earn XP and level you up. Unlock badges; your mistakes come back with \"Practice My Mistakes\".",
    helpCodeName: "Code Mode",
    helpCode: "Run your own Python code in the browser via the code icon in the top bar. It runs in an isolated sandbox with no network access.",
    heroMetaDebug: "<b>{n}</b> debug questions",
    kbdHint: "Keyboard: answer with <kbd>A</kbd>–<kbd>D</kbd> or <kbd>1</kbd>–<kbd>4</kbd>, continue with <kbd>Enter</kbd>",
    reviewTitle: "Review your mistakes",
    reviewSub: "The correct answers and explanations are here.",
    helpTitle: "How to play",
    footerText: "ArenaPy · Python practice with logic questions.",
    settingsTitle: "Settings",
    settingsTheme: "Theme",
    settingsThemeDesc: "Use the dark or light theme",
    themeDark: "Dark",
    themeLight: "Light",
    settingsLanguage: "Language",
    settingsLanguageDesc: "Use the interface in Turkish or English",
    settingsFullscreen: "Fullscreen",
    settingsFullscreenDesc: "Switch the browser to fullscreen mode",
    settingsReset: "Best Scores",
    settingsResetDesc: "Delete all saved high scores",
    resetBtn: "Reset",
    settingsResetDone: "Best scores have been reset.",
    fullscreenEnter: "Fullscreen",
    fullscreenExit: "Exit fullscreen",
    close: "Close",
    setupTitle: "Set Up Test",
    setupMode: "Mode",
    modeClassic: "Classic",
    modeExam: "Exam",
    modeClassicDesc: "You see the correct answer and explanation after each question.",
    modeExamDesc: "You see the results and explanations at the end of the test.",
    setupTopic: "Topic",
    topicAll: "All topics",
    setupCount: "Questions",
    countAll: "All",
    setupTime: "Time",
    timeOff: "Off",
    time2: "2 min",
    time5: "5 min",
    time10: "10 min",
    startTest: "Start Test",
    savedTitle: "Answer saved",
    examNote: "You'll see the results at the end of the test. You can change your answer until you move to the next question.",
    playgroundUnavailable: "Code Mode can't run in this environment. Browsers block workers when the file is opened directly (file://); it works on GitHub Pages or a local server.",
    unanswered: "Left blank",
    timeUp: "Time's up! ",
    dailyChallenge: "Daily Challenge",
    dailyDone: "Completed today",
    dailyChip: "Daily",
    installApp: "Install App",
    installIntro: "Add ArenaPy to your home screen like an app; it also works offline.",
    installAndroidTitle: "Android (Chrome)",
    installAndroidDesc: "Open the browser menu (three dots) and tap \"Install app\" or \"Add to Home screen\".",
    installIosTitle: "iPhone / iPad (Safari)",
    installIosDesc: "Tap the Share button and choose \"Add to Home Screen\".",
    installNote: "Tip: Open the page directly in the browser (by typing the address), not inside an app like WhatsApp.",
    statLevelLabel: "Level",
    statStreakLabel: "Day Streak",
    statsTitle: "Statistics",
    statsAnswered: "Answered",
    statsAccuracy: "Accuracy",
    statsByLevel: "By difficulty",
    statsWeakTopics: "Your weakest topics",
    statsBadges: "Badges",
    statsNoData: "No data yet, solve a few tests!",
    mistakesTest: "Practice My Mistakes",
    mistakesChip: "My Mistakes",
    newBadges: "New badge:",
    playgroundTitle: "Code Mode",
    runCode: "Run",
    clearCode: "Clear",
    outputLabel: "Output",
    playgroundHint: "The code runs in your browser; the first run downloads Python and may take a few seconds.",
    playgroundNotice: "Code runs in an isolated sandbox; network access and the browser bridge are disabled for security. Only run code you trust.",
    loadingPython: "Loading Python...",
    noOutput: "(no output)",
    playgroundError: "Python could not be loaded. Check your internet connection.",
    stopCode: "Stop",
    playStopped: "Execution stopped.",
    playTimeout: "Time limit exceeded, execution stopped.",
    playLimit: "Output limit exceeded, execution stopped.",
    qOutput: "What is the output of this code?",
    qRun: "What happens when you run this code?",
    qScreen: "What gets printed to the screen?",
    diff: {
      beginner: { label: "Beginner", desc: "Variables, types and basic operators" },
      intermediate: { label: "Intermediate", desc: "Lists, string methods and dictionaries" },
      advanced: { label: "Advanced", desc: "References, scoping rules and generators" },
      expert: { label: "Expert", desc: "Hidden traps and real logic puzzles" },
      mixed: { label: "Mixed", desc: "Random questions from all levels" }
    },
    level: "Level {n}",
    levelAll: "All levels",
    questionCount: "{n} questions",
    best: "Best: {a}/{b}",
    notAttempted: "Not attempted yet",
    progressQuestion: "Question {a} / {b}",
    progressCorrect: "Correct: {n}",
    correctTitle: "Correct!",
    wrongTitle: "Wrong",
    yourAnswer: "Your answer:",
    correctAnswer: "Correct answer:",
    nextQuestion: "Next Question",
    finishTest: "Finish Test",
    newRecord: "New record! ",
    result: [
      { title: "Flawless!", sub: "You answered every question correctly. This level is too easy for you, try the next one." },
      { title: "Legendary!", sub: "You clearly know your stuff. Why not test yourself one level higher?" },
      { title: "Good job!", sub: "You have a solid foundation. Read the explanations below and close the gaps easily." },
      { title: "Not bad", sub: "The explanations for your mistakes are below. One more round will make a big difference." },
      { title: "Everyone starts somewhere", sub: "Read the explanations, run the code in your head, and try again. You'll improve fast." }
    ],
    statCorrect: "Correct",
    statWrong: "Wrong",
    statLevel: "Level",
    retry: "Try Again",
    chooseLevel: "Choose Level",
    reviewItem: "Question {n}",
    badges: {
      first_step: { name: "First Step", desc: "Complete your first test" },
      sharp_eye: { name: "Sharp Eye", desc: "Finish a test with 100%" },
      expert_ace: { name: "Expert Ace", desc: "Score 100% in Expert" },
      century: { name: "Century Club", desc: "Answer 100 questions" },
      five_hundred: { name: "Five Hundred", desc: "Answer 500 questions" },
      streak_3: { name: "On Fire", desc: "Play 3 days in a row" },
      streak_7: { name: "Weekly Streak", desc: "Play 7 days in a row" },
      timed_hero: { name: "Timed Hero", desc: "Score 80%+ in a timed test" },
      exam_master: { name: "Exam Master", desc: "Score 80%+ in exam mode" },
      daily_done: { name: "Daily Duty", desc: "Complete a daily challenge" },
      mistake_fixer: { name: "Mistake Fixer", desc: "Finish a mistakes test with 80%+" },
      debug_first: { name: "First Debug", desc: "Complete your first debugging test" },
      debug_perfect: { name: "Perfect Detective", desc: "Finish a debugging test with 100%" },
      debug_expert: { name: "Code Detective", desc: "Score 100% in Expert debugging" },
      logic_first: { name: "Look in the Mirror", desc: "Finish your first logic test" },
      logic_solid: { name: "Logic Master", desc: "Score 85+ in a logic test" },
      quest_first: { name: "First Victory", desc: "Beat the first rival on the Arena Path" },
      quest_all: { name: "Arena Champion", desc: "Beat every rival" },
      level_5: { name: "Star Player", desc: "Reach level 5" }
    }
  }
};

const PY_KEYWORDS = new Set(["False", "None", "True", "and", "as", "assert", "async", "await", "break", "class", "continue", "def", "del", "elif", "else", "except", "finally", "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal", "not", "or", "pass", "raise", "return", "try", "while", "with", "yield"]);

const PY_BUILTINS = new Set(["abs", "add", "all", "any", "append", "bool", "chr", "clear", "copy", "count", "dict", "discard", "endswith", "enumerate", "extend", "filter", "float", "format", "get", "index", "input", "insert", "int", "intersection", "isinstance", "items", "iter", "join", "keys", "len", "list", "lower", "map", "max", "min", "next", "open", "pop", "print", "range", "remove", "replace", "repr", "reverse", "round", "set", "setdefault", "sort", "sorted", "split", "startswith", "str", "strip", "sum", "super", "tuple", "type", "union", "update", "upper", "values", "zip"]);

const PY_SPECIALS = new Set(["self", "cls"]);

const els = {
  diffGrid: document.getElementById("diffGrid"),
  heroMetaPool: document.getElementById("heroMetaPool"),
  heroMetaDebug: document.getElementById("heroMetaDebug"),
  heroMetaPerRound: document.getElementById("heroMetaPerRound"),
  screenHome: document.getElementById("screenHome"),
  screenQuiz: document.getElementById("screenQuiz"),
  screenResult: document.getElementById("screenResult"),
  screenPlay: document.getElementById("screenPlay"),
  screenLogic: document.getElementById("screenLogic"),
  screenQuest: document.getElementById("screenQuest"),
  brandHome: document.getElementById("brandHome"),
  helpBtn: document.getElementById("helpBtn"),
  helpModal: document.getElementById("helpModal"),
  helpClose: document.getElementById("helpClose"),
  quizBackBtn: document.getElementById("quizBackBtn"),
  quizDiffChip: document.getElementById("quizDiffChip"),
  progressFill: document.getElementById("progressFill"),
  progressQuestion: document.getElementById("progressQuestion"),
  progressScore: document.getElementById("progressScore"),
  timerChip: document.getElementById("timerChip"),
  codeBlock: document.getElementById("codeBlock"),
  questionText: document.getElementById("questionText"),
  questionGoal: document.getElementById("questionGoal"),
  optionsGrid: document.getElementById("optionsGrid"),
  kbdHint: document.getElementById("kbdHint"),
  feedback: document.getElementById("feedback"),
  feedbackIcon: document.getElementById("feedbackIcon"),
  feedbackTitle: document.getElementById("feedbackTitle"),
  feedbackAnswer: document.getElementById("feedbackAnswer"),
  feedbackText: document.getElementById("feedbackText"),
  nextBtn: document.getElementById("nextBtn"),
  ringFill: document.getElementById("ringFill"),
  ringPercent: document.getElementById("ringPercent"),
  ringScore: document.getElementById("ringScore"),
  resultTitle: document.getElementById("resultTitle"),
  resultSubtitle: document.getElementById("resultSubtitle"),
  resultBadges: document.getElementById("resultBadges"),
  statCorrect: document.getElementById("statCorrect"),
  statWrong: document.getElementById("statWrong"),
  statDiff: document.getElementById("statDiff"),
  retryBtn: document.getElementById("retryBtn"),
  homeBtn: document.getElementById("homeBtn"),
  review: document.getElementById("review"),
  reviewList: document.getElementById("reviewList"),
  fullscreenBtn: document.getElementById("fullscreenBtn"),
  fsIconEnter: document.getElementById("fsIconEnter"),
  fsIconExit: document.getElementById("fsIconExit"),
  settingsBtn: document.getElementById("settingsBtn"),
  settingsModal: document.getElementById("settingsModal"),
  settingsClose: document.getElementById("settingsClose"),
  themeDarkBtn: document.getElementById("themeDarkBtn"),
  themeLightBtn: document.getElementById("themeLightBtn"),
  langTrBtn: document.getElementById("langTrBtn"),
  langEnBtn: document.getElementById("langEnBtn"),
  fsToggleBtn: document.getElementById("fsToggleBtn"),
  resetBestBtn: document.getElementById("resetBestBtn"),
  settingsFeedback: document.getElementById("settingsFeedback"),
  setupModal: document.getElementById("setupModal"),
  setupClose: document.getElementById("setupClose"),
  setupDiffLabel: document.getElementById("setupDiffLabel"),
  setupModeDesc: document.getElementById("setupModeDesc"),
  modeClassicBtn: document.getElementById("modeClassicBtn"),
  modeExamBtn: document.getElementById("modeExamBtn"),
  topicSelect: document.getElementById("topicSelect"),
  count5Btn: document.getElementById("count5Btn"),
  count10Btn: document.getElementById("count10Btn"),
  count15Btn: document.getElementById("count15Btn"),
  countAllBtn: document.getElementById("countAllBtn"),
  timeOffBtn: document.getElementById("timeOffBtn"),
  time2Btn: document.getElementById("time2Btn"),
  time5Btn: document.getElementById("time5Btn"),
  time10Btn: document.getElementById("time10Btn"),
  setupStartBtn: document.getElementById("setupStartBtn"),
  homePanel: document.getElementById("homePanel"),
  levelValue: document.getElementById("levelValue"),
  xpValue: document.getElementById("xpValue"),
  xpFill: document.getElementById("xpFill"),
  streakValue: document.getElementById("streakValue"),
  dailyBtn: document.getElementById("dailyBtn"),
  statsBtn: document.getElementById("statsBtn"),
  mistakesBtn: document.getElementById("mistakesBtn"),
  statsModal: document.getElementById("statsModal"),
  statsClose: document.getElementById("statsClose"),
  statsContent: document.getElementById("statsContent"),
  installBtn: document.getElementById("installBtn"),
  installModal: document.getElementById("installModal"),
  installClose: document.getElementById("installClose"),
  modeTabQuiz: document.getElementById("modeTabQuiz"),
  modeTabDebug: document.getElementById("modeTabDebug"),
  quizSection: document.getElementById("quizSection"),
  debugSection: document.getElementById("debugSection"),
  debugGrid: document.getElementById("debugGrid"),
  debugModal: document.getElementById("debugModal"),
  debugClose: document.getElementById("debugClose"),
  debugPoolLabel: document.getElementById("debugPoolLabel"),
  debugModeDesc: document.getElementById("debugModeDesc"),
  debugLvlBeginner: document.getElementById("debugLvlBeginner"),
  debugLvlIntermediate: document.getElementById("debugLvlIntermediate"),
  debugLvlAdvanced: document.getElementById("debugLvlAdvanced"),
  debugLvlExpert: document.getElementById("debugLvlExpert"),
  debugModeClassicBtn: document.getElementById("debugModeClassicBtn"),
  debugModeExamBtn: document.getElementById("debugModeExamBtn"),
  debugCount5Btn: document.getElementById("debugCount5Btn"),
  debugCount10Btn: document.getElementById("debugCount10Btn"),
  debugCount15Btn: document.getElementById("debugCount15Btn"),
  debugCountAllBtn: document.getElementById("debugCountAllBtn"),
  debugTimeOffBtn: document.getElementById("debugTimeOffBtn"),
  debugTime2Btn: document.getElementById("debugTime2Btn"),
  debugTime5Btn: document.getElementById("debugTime5Btn"),
  debugTime10Btn: document.getElementById("debugTime10Btn"),
  debugStartBtn: document.getElementById("debugStartBtn"),
  confirmModal: document.getElementById("confirmModal"),
  confirmStayBtn: document.getElementById("confirmStayBtn"),
  confirmExitBtn: document.getElementById("confirmExitBtn"),
  playgroundBtn: document.getElementById("playgroundBtn"),
  playBackBtn: document.getElementById("playBackBtn"),
  playEditor: document.getElementById("playEditor"),
  playRunBtn: document.getElementById("playRunBtn"),
  playStopBtn: document.getElementById("playStopBtn"),
  playClearBtn: document.getElementById("playClearBtn"),
  playOutput: document.getElementById("playOutput"),
  playOutputWrap: document.getElementById("playOutputWrap")
};

const state = {
  lang: "tr",
  theme: "dark",
  setup: { ...DEFAULT_SETUP },
  debugSetup: { ...DEBUG_DEFAULT_SETUP },
  homeMode: null,
  pendingDifficulty: null,
  isDebug: false,
  debugLevel: null,
  lastConfig: null,
  difficulty: null,
  track: null,
  isDaily: false,
  isMistakes: false,
  lastSession: null,
  lastNewBadges: [],
  config: { ...DEFAULT_SETUP },
  mode: "classic",
  queue: [],
  index: 0,
  correctCount: 0,
  answers: [],
  answered: false,
  selectedIndex: null,
  bestBefore: 0,
  timeLimit: 0,
  timeLeft: 0,
  timerId: null,
  finishedReason: "done",
  answerEffect: null,
  progress: null
};

let currentScreen = "home";
let feedbackTimer = null;
let playRunning = false;
let playPhase = "idle";
let playWorker = null;
let playTimer = null;
let deferredInstallPrompt = null;
let afterExit = null;

function dict() {
  return I18N[state.lang];
}

function fmt(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (values[key] !== undefined ? values[key] : match));
}

function shuffle(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function hashString(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededShuffle(items, rng) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function span(cls, text) {
  return `<span class="${cls}">${esc(text)}</span>`;
}

function highlightPython(code) {
  let out = "";
  let i = 0;

  while (i < code.length) {
    const rest = code.slice(i);
    let m;

    m = /^#[^\n]*/.exec(rest);
    if (m) {
      out += span("tok-comment", m[0]);
      i += m[0].length;
      continue;
    }

    m = /^([fFbBrRuU]{0,3})("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*')/.exec(rest);
    if (m) {
      out += span("tok-string", m[0]);
      i += m[0].length;
      continue;
    }

    m = /^\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?/.exec(rest);
    if (m) {
      out += span("tok-number", m[0]);
      i += m[0].length;
      continue;
    }

    m = /^[A-Za-z_]\w*/.exec(rest);
    if (m) {
      const word = m[0];
      if (PY_KEYWORDS.has(word)) {
        out += span("tok-keyword", word);
      } else if (PY_BUILTINS.has(word)) {
        out += span("tok-builtin", word);
      } else if (PY_SPECIALS.has(word)) {
        out += span("tok-special", word);
      } else {
        out += esc(word);
      }
      i += word.length;
      continue;
    }

    m = /^(==|!=|<=|>=|\/\/|\*\*|<<|>>|->|:=|[-+*/%<>=!&|^~])/.exec(rest);
    if (m) {
      out += span("tok-op", m[0]);
      i += m[0].length;
      continue;
    }

    out += esc(rest[0]);
    i++;
  }

  return out;
}

function localizedQuestion(q) {
  const d = dict();
  if (q.isDebug) {
    return d.qDebug;
  }
  if (q.q === "run") {
    return d.qRun;
  }
  if (q.q === "screen") {
    return d.qScreen;
  }
  return d.qOutput;
}

function localizedOption(raw) {
  return typeof raw === "string" ? raw : raw[state.lang];
}

function topicLabel(topic) {
  const entry = TOPIC_LABELS[topic];
  if (!entry) {
    return topic;
  }
  return entry[state.lang];
}

function totalQuestions() {
  return ORDER.reduce((sum, key) => sum + (QUESTIONS[key] || []).length, 0);
}

function totalDebugQuestions() {
  if (typeof DEBUG_QUESTIONS === "undefined") {
    return 0;
  }
  return ORDER.reduce((sum, key) => sum + (DEBUG_QUESTIONS[key] || []).length, 0);
}

function getBest(difficulty) {
  try {
    return Number(localStorage.getItem("arenapy:best:" + difficulty)) || 0;
  } catch (e) {
    return 0;
  }
}

function setBest(difficulty, value) {
  try {
    localStorage.setItem("arenapy:best:" + difficulty, String(value));
  } catch (e) {
    return;
  }
}

function getSavedLang() {
  try {
    return localStorage.getItem("arenapy:lang");
  } catch (e) {
    return null;
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem("arenapy:lang", lang);
  } catch (e) {
    return;
  }
}

function getSavedTheme() {
  try {
    return localStorage.getItem("arenapy:theme");
  } catch (e) {
    return null;
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("arenapy:theme", theme);
  } catch (e) {
    return;
  }
}

function getSavedDebugSetup() {
  try {
    const raw = localStorage.getItem("arenapy:debugsetup");
    if (!raw) {
      return { ...DEBUG_DEFAULT_SETUP };
    }
    const parsed = JSON.parse(raw);
    return {
      level: ORDER.includes(parsed.level) ? parsed.level : DEBUG_DEFAULT_SETUP.level,
      mode: parsed.mode === "exam" ? "exam" : "classic",
      count: VALID_COUNTS.includes(parsed.count) ? parsed.count : DEBUG_DEFAULT_SETUP.count,
      time: VALID_TIMES.includes(parsed.time) ? parsed.time : DEBUG_DEFAULT_SETUP.time
    };
  } catch (e) {
    return { ...DEBUG_DEFAULT_SETUP };
  }
}

function saveDebugSetup() {
  try {
    localStorage.setItem("arenapy:debugsetup", JSON.stringify(state.debugSetup));
  } catch (e) {
    return;
  }
}

function applyHomeMode() {
  els.modeTabQuiz.classList.toggle("active", state.homeMode === "quiz");
  els.modeTabDebug.classList.toggle("active", state.homeMode === "debug");
  els.quizSection.classList.toggle("hidden", state.homeMode !== "quiz");
  els.debugSection.classList.toggle("hidden", state.homeMode !== "debug");
}

function toggleHomeMode(mode) {
  state.homeMode = state.homeMode === mode ? null : mode;
  applyHomeMode();
}

function getSavedSetup() {
  try {
    const raw = localStorage.getItem("arenapy:setup");
    if (!raw) {
      return { ...DEFAULT_SETUP };
    }
    const parsed = JSON.parse(raw);
    return {
      mode: parsed.mode === "exam" ? "exam" : "classic",
      count: VALID_COUNTS.includes(parsed.count) ? parsed.count : DEFAULT_SETUP.count,
      time: VALID_TIMES.includes(parsed.time) ? parsed.time : DEFAULT_SETUP.time,
      topic: typeof parsed.topic === "string" ? parsed.topic : "all"
    };
  } catch (e) {
    return { ...DEFAULT_SETUP };
  }
}

function saveSetup() {
  try {
    localStorage.setItem("arenapy:setup", JSON.stringify(state.setup));
  } catch (e) {
    return;
  }
}

function getSeen(key) {
  try {
    const raw = localStorage.getItem("arenapy:seen:" + key);
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveSeen(key, refs) {
  try {
    localStorage.setItem("arenapy:seen:" + key, JSON.stringify(refs));
  } catch (e) {
    return;
  }
}

function defaultProgress() {
  return {
    xp: 0,
    streak: 0,
    lastDay: null,
    daily: null,
    totals: { a: 0, c: 0 },
    byDiff: {},
    byTopic: {},
    mistakes: {},
    badges: [],
    tests: 0,
    logic: { runs: 0, last: 0, best: 0, concepts: {}, recent: [] },
    quest: { stars: {} }
  };
}

function getProgress() {
  try {
    const raw = localStorage.getItem("arenapy:progress");
    if (!raw) {
      return defaultProgress();
    }
    const parsed = JSON.parse(raw);
    const base = defaultProgress();
    return {
      ...base,
      ...parsed,
      totals: { ...base.totals, ...(parsed.totals || {}) },
      byDiff: parsed.byDiff || {},
      byTopic: parsed.byTopic || {},
      mistakes: parsed.mistakes || {},
      logic: { ...base.logic, ...(parsed.logic || {}) },
      quest: { ...base.quest, ...(parsed.quest || {}) },
      badges: Array.isArray(parsed.badges) ? parsed.badges : []
    };
  } catch (e) {
    return defaultProgress();
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem("arenapy:progress", JSON.stringify(progress));
  } catch (e) {
    return;
  }
}

// Gün, kullanıcının saatine göre değişir (UTC kullanılırsa Türkiye'de gün 03.00'te dönüyordu).
function dayString(offset) {
  const d = new Date();
  d.setDate(d.getDate() + (offset || 0));
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}

function currentStreak(p) {
  return p.lastDay === dayString() || p.lastDay === dayString(-1) ? p.streak || 0 : 0;
}

function percentText(value) {
  return state.lang === "en" ? `${value}%` : `%${value}`;
}

function isDailyDone() {
  return Boolean(state.progress.daily && state.progress.daily.date === dayString());
}

function levelFromXp(xp) {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

function applyTheme(theme) {
  state.theme = theme;
  saveTheme(theme);
  document.documentElement.dataset.theme = theme;
  els.themeDarkBtn.classList.toggle("active", theme === "dark");
  els.themeLightBtn.classList.toggle("active", theme === "light");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "light" ? "#ffffff" : "#000000");
  }
}

function showScreen(name) {
  const map = { home: els.screenHome, quiz: els.screenQuiz, result: els.screenResult, play: els.screenPlay, logic: els.screenLogic, quest: els.screenQuest };
  Object.keys(map).forEach((key) => {
    map[key].classList.toggle("active", key === name);
  });
  currentScreen = name;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function refreshModalOpen() {
  const open = !els.settingsModal.classList.contains("hidden")
    || !els.helpModal.classList.contains("hidden")
    || !els.setupModal.classList.contains("hidden")
    || !els.statsModal.classList.contains("hidden")
    || !els.installModal.classList.contains("hidden")
    || !els.debugModal.classList.contains("hidden")
    || !els.confirmModal.classList.contains("hidden");
  document.body.classList.toggle("modal-open", open);
}

function applyLanguage(lang) {
  state.lang = lang;
  saveLang(lang);

  const d = dict();
  document.documentElement.lang = lang;
  document.title = d.documentTitle;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (d[key] !== undefined) {
      node.textContent = d[key];
    }
  });

  els.heroMetaPool.innerHTML = fmt(d.heroMetaPool, { n: totalQuestions() });
  els.heroMetaDebug.innerHTML = fmt(d.heroMetaDebug, { n: totalDebugQuestions() });
  els.heroMetaPerRound.innerHTML = fmt(d.heroMetaPerRound, { n: QUESTIONS_PER_ROUND });
  els.kbdHint.innerHTML = d.kbdHint;
  els.settingsClose.setAttribute("title", d.close);
  els.settingsClose.setAttribute("aria-label", d.close);
  els.helpClose.setAttribute("title", d.close);
  els.helpClose.setAttribute("aria-label", d.close);
  els.setupClose.setAttribute("title", d.close);
  els.setupClose.setAttribute("aria-label", d.close);
  els.statsClose.setAttribute("title", d.close);
  els.statsClose.setAttribute("aria-label", d.close);
  els.installClose.setAttribute("title", d.close);
  els.installClose.setAttribute("aria-label", d.close);
  els.debugClose.setAttribute("title", d.close);
  els.debugClose.setAttribute("aria-label", d.close);
  els.helpBtn.setAttribute("title", d.helpTitle);
  els.helpBtn.setAttribute("aria-label", d.helpTitle);
  els.settingsBtn.setAttribute("title", d.settingsTitle);
  els.settingsBtn.setAttribute("aria-label", d.settingsTitle);
  els.playgroundBtn.setAttribute("title", d.playgroundTitle);
  els.playgroundBtn.setAttribute("aria-label", d.playgroundTitle);

  els.langTrBtn.classList.toggle("active", lang === "tr");
  els.langEnBtn.classList.toggle("active", lang === "en");

  renderSetupControls();
  renderDebugSetupControls();
  renderHomePanel();
  if (!els.statsModal.classList.contains("hidden")) {
    renderStats();
  }
  if (playPhase === "loading") {
    els.playOutput.textContent = d.loadingPython;
  }
  updateFullscreenUI();
  refreshCurrentView();
}

function refreshCurrentView() {
  if (currentScreen === "home") {
    renderHome();
  } else if (currentScreen === "quiz") {
    renderQuestion();
  } else if (currentScreen === "result") {
    renderResult();
  } else if (currentScreen === "logic") {
    renderLogic();
  } else if (currentScreen === "quest") {
    renderQuest();
  }
}

function buildPool(difficulty, topic) {
  let pool;
  if (difficulty === "mixed") {
    pool = [];
    ORDER.forEach((key) => {
      (QUESTIONS[key] || []).forEach((q, idx) => {
        pool.push({ ...q, source: key, ref: key + ":" + idx, topic: (TOPICS[key] || [])[idx] || "builtins" });
      });
    });
  } else {
    pool = (QUESTIONS[difficulty] || []).map((q, idx) => ({
      ...q,
      source: difficulty,
      ref: difficulty + ":" + idx,
      topic: (TOPICS[difficulty] || [])[idx] || "builtins"
    }));
  }
  if (topic && topic !== "all") {
    return pool.filter((q) => q.topic === topic);
  }
  return pool;
}

function buildDebugPool(level) {
  if (typeof DEBUG_QUESTIONS === "undefined") {
    return [];
  }
  return (DEBUG_QUESTIONS[level] || []).map((q, idx) => ({
    ...q,
    source: "debug",
    ref: "debug:" + level + ":" + idx,
    topic: (typeof DEBUG_TOPICS !== "undefined" && (DEBUG_TOPICS[level] || [])[idx]) || "builtins",
    isDebug: true,
    debugLevel: level
  }));
}

function buildAllDebugPool() {
  return ORDER.flatMap((level) => buildDebugPool(level));
}

function makeQueue(pool, count, rng, seenKey) {
  let picked;

  if (rng) {
    picked = seededShuffle(pool, rng).slice(0, count);
  } else if (seenKey) {
    const seenSet = new Set(getSeen(seenKey));
    const unseen = shuffle(pool.filter((q) => !seenSet.has(q.ref)));
    const rest = shuffle(pool.filter((q) => seenSet.has(q.ref)));
    picked = unseen.concat(rest).slice(0, count);

    const usedRefs = picked.map((q) => q.ref);
    const remaining = getSeen(seenKey).filter((ref) => !usedRefs.includes(ref));
    saveSeen(seenKey, remaining.concat(usedRefs).slice(-80));
  } else {
    picked = shuffle(pool).slice(0, count);
  }

  return picked.map((q) => {
    const options = q.options.map((opt, idx) => ({ raw: opt, correct: idx === q.answer }));
    return { ...q, options: rng ? seededShuffle(options, rng) : shuffle(options) };
  });
}

function renderHomePanel() {
  const p = state.progress;
  const d = dict();
  const level = levelFromXp(p.xp);
  const inLevel = p.xp % XP_PER_LEVEL;

  els.levelValue.textContent = String(level);
  els.xpValue.textContent = `${inLevel} / ${XP_PER_LEVEL} XP`;
  els.xpFill.style.width = `${Math.round((inLevel / XP_PER_LEVEL) * 100)}%`;
  els.streakValue.textContent = String(currentStreak(p));

  const done = isDailyDone();
  els.dailyBtn.disabled = done;
  els.dailyBtn.textContent = done ? d.dailyDone : d.dailyChallenge;

  const mistakesCount = Object.keys(p.mistakes).filter((ref) => p.mistakes[ref] > 0).length;
  els.mistakesBtn.disabled = mistakesCount === 0;
}

function renderHome() {
  const d = dict();
  els.diffGrid.innerHTML = "";

  CARD_KEYS.forEach((key) => {
    const meta = d.diff[key];
    const count = key === "mixed" ? totalQuestions() : (QUESTIONS[key] || []).length;
    const best = getBest(key);
    const level = key === "mixed" ? 4 : ORDER.indexOf(key) + 1;
    const badgeText = key === "mixed" ? d.levelAll : fmt(d.level, { n: level });

    const card = document.createElement("button");
    card.type = "button";
    card.className = "diff-card";
    card.dataset.diff = key;
    card.innerHTML = `
      <div class="diff-top">
        <span class="diff-badge">${esc(badgeText)}</span>
        <span class="level-bars">${[1, 2, 3, 4].map((n) => `<i class="${n <= level ? "on" : ""}"></i>`).join("")}</span>
      </div>
      <h3 class="diff-title">${esc(meta.label)}</h3>
      <p class="diff-desc">${esc(meta.desc)}</p>
      <div class="diff-foot">
        <span class="diff-count">${esc(fmt(d.questionCount, { n: count }))}</span>
        <span class="diff-best">${best ? esc(fmt(d.best, { a: best, b: Math.min(QUESTIONS_PER_ROUND, count) })) : esc(d.notAttempted)}</span>
        <span class="diff-arrow" aria-hidden="true">→</span>
      </div>`;

    card.addEventListener("click", () => openSetup(key));
    els.diffGrid.appendChild(card);
  });

  renderDebugGrid();
  applyHomeMode();
  renderHomePanel();
}

function renderDebugGrid() {
  const d = dict();
  els.debugGrid.innerHTML = "";

  ORDER.forEach((key, index) => {
    const count = buildDebugPool(key).length;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "diff-card";
    card.dataset.diff = key;
    card.innerHTML = `
      <div class="diff-top">
        <span class="diff-badge">${esc(fmt(d.level, { n: index + 1 }))}</span>
        <span class="level-bars">${[1, 2, 3, 4].map((n) => `<i class="${n <= index + 1 ? "on" : ""}"></i>`).join("")}</span>
      </div>
      <h3 class="diff-title">${esc(d.diff[key].label)}</h3>
      <p class="diff-desc">${esc(d.debugDesc)}</p>
      <div class="diff-foot">
        <span class="diff-count">${esc(fmt(d.questionCount, { n: count }))}</span>
        <span class="diff-arrow" aria-hidden="true">→</span>
      </div>`;

    card.addEventListener("click", () => {
      state.debugSetup.level = key;
      saveDebugSetup();
      openDebugSetup();
    });
    els.debugGrid.appendChild(card);
  });
}

function updateSetupLabel() {
  if (!state.pendingDifficulty) {
    return;
  }
  const d = dict();
  const count = state.pendingDifficulty === "mixed" ? totalQuestions() : (QUESTIONS[state.pendingDifficulty] || []).length;
  els.setupDiffLabel.textContent = `${d.diff[state.pendingDifficulty].label} · ${fmt(d.questionCount, { n: count })}`;
}

function renderSetupControls() {
  const d = dict();

  els.modeClassicBtn.classList.toggle("active", state.setup.mode === "classic");
  els.modeExamBtn.classList.toggle("active", state.setup.mode === "exam");
  els.count5Btn.classList.toggle("active", state.setup.count === 5);
  els.count10Btn.classList.toggle("active", state.setup.count === 10);
  els.count15Btn.classList.toggle("active", state.setup.count === 15);
  els.countAllBtn.classList.toggle("active", state.setup.count === "all");
  els.timeOffBtn.classList.toggle("active", state.setup.time === 0);
  els.time2Btn.classList.toggle("active", state.setup.time === 120);
  els.time5Btn.classList.toggle("active", state.setup.time === 300);
  els.time10Btn.classList.toggle("active", state.setup.time === 600);
  els.setupModeDesc.textContent = state.setup.mode === "exam" ? d.modeExamDesc : d.modeClassicDesc;

  const difficulty = state.pendingDifficulty || "beginner";
  const pool = buildPool(difficulty, "all");
  const counts = {};
  pool.forEach((q) => {
    counts[q.topic] = (counts[q.topic] || 0) + 1;
  });

  if (state.setup.topic !== "all" && !counts[state.setup.topic]) {
    state.setup.topic = "all";
    saveSetup();
  }

  els.topicSelect.innerHTML = "";
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = d.topicAll;
  els.topicSelect.appendChild(allOption);

  Object.keys(counts)
    .sort((a, b) => topicLabel(a).localeCompare(topicLabel(b), state.lang))
    .forEach((topic) => {
      const option = document.createElement("option");
      option.value = topic;
      option.textContent = `${topicLabel(topic)} (${counts[topic]})`;
      els.topicSelect.appendChild(option);
    });

  els.topicSelect.value = state.setup.topic;
  updateSetupLabel();
}

function openSetup(difficulty) {
  state.pendingDifficulty = difficulty;
  renderSetupControls();
  els.setupModal.classList.remove("hidden");
  refreshModalOpen();
}

function closeSetup() {
  els.setupModal.classList.add("hidden");
  refreshModalOpen();
}

function renderDebugSetupControls() {
  const d = dict();
  const level = state.debugSetup.level;

  els.debugLvlBeginner.textContent = d.diff.beginner.label;
  els.debugLvlIntermediate.textContent = d.diff.intermediate.label;
  els.debugLvlAdvanced.textContent = d.diff.advanced.label;
  els.debugLvlExpert.textContent = d.diff.expert.label;

  els.debugLvlBeginner.classList.toggle("active", level === "beginner");
  els.debugLvlIntermediate.classList.toggle("active", level === "intermediate");
  els.debugLvlAdvanced.classList.toggle("active", level === "advanced");
  els.debugLvlExpert.classList.toggle("active", level === "expert");

  els.debugModeClassicBtn.classList.toggle("active", state.debugSetup.mode === "classic");
  els.debugModeExamBtn.classList.toggle("active", state.debugSetup.mode === "exam");
  els.debugCount5Btn.classList.toggle("active", state.debugSetup.count === 5);
  els.debugCount10Btn.classList.toggle("active", state.debugSetup.count === 10);
  els.debugCount15Btn.classList.toggle("active", state.debugSetup.count === 15);
  els.debugCountAllBtn.classList.toggle("active", state.debugSetup.count === "all");
  els.debugTimeOffBtn.classList.toggle("active", state.debugSetup.time === 0);
  els.debugTime2Btn.classList.toggle("active", state.debugSetup.time === 120);
  els.debugTime5Btn.classList.toggle("active", state.debugSetup.time === 300);
  els.debugTime10Btn.classList.toggle("active", state.debugSetup.time === 600);
  els.debugModeDesc.textContent = state.debugSetup.mode === "exam" ? d.modeExamDesc : d.modeClassicDesc;

  const count = buildDebugPool(level).length;
  els.debugPoolLabel.textContent = `${d.diff[level].label} · ${fmt(d.questionCount, { n: count })}`;
}

// Testin ortasındaysa önce sorar, değilse doğrudan gider.
function leaveTo(action) {
  const logicRunning = currentScreen === "logic" && logicInProgress();
  if (currentScreen === "quiz" || logicRunning) {
    afterExit = action;
    openConfirmExit();
    return;
  }
  action();
}

function openConfirmExit() {
  els.confirmModal.classList.remove("hidden");
  refreshModalOpen();
}

function closeConfirmExit() {
  els.confirmModal.classList.add("hidden");
  refreshModalOpen();
}

function openDebugSetup() {
  renderDebugSetupControls();
  els.debugModal.classList.remove("hidden");
  refreshModalOpen();
}

function closeDebugSetup() {
  els.debugModal.classList.add("hidden");
  refreshModalOpen();
}

function startSession(pool, config, meta) {
  if (!pool.length) {
    return;
  }

  state.config = { ...DEFAULT_SETUP, ...config };
  state.difficulty = meta.difficulty;
  state.track = meta.track || meta.difficulty;
  state.isDaily = Boolean(meta.daily);
  state.isMistakes = Boolean(meta.mistakes);
  state.isDebug = Boolean(meta.debugLevel);
  state.debugLevel = meta.debugLevel || null;
  state.lastSession = meta.retry || null;
  state.lastNewBadges = [];
  state.mode = state.config.mode === "exam" ? "exam" : "classic";
  state.index = 0;
  state.correctCount = 0;
  state.answers = [];
  state.answered = false;
  state.selectedIndex = null;
  state.finishedReason = "done";
  state.bestBefore = getBest(meta.difficulty);

  const count = state.config.count === "all" ? pool.length : Math.min(state.config.count, pool.length);
  state.queue = makeQueue(pool, count, meta.rng || null, meta.rng ? null : (meta.seenKey || null));
  state.timeLimit = state.config.time || 0;

  els.quizDiffChip.textContent = meta.chipLabel;
  showScreen("quiz");
  renderQuestion();
  startTimer();
}

function updateQuizChip() {
  const d = dict();
  let label = "";

  if (state.difficulty === "debug") {
    label = d.debugMode;
  } else if (state.difficulty === "daily") {
    label = d.dailyChip;
  } else if (state.difficulty === "mistakes") {
    label = d.mistakesChip;
  } else if (state.difficulty) {
    const base = d.diff[state.difficulty] ? d.diff[state.difficulty].label : state.difficulty;
    const topic = state.config ? state.config.topic : "all";
    label = topic && topic !== "all" ? `${base} · ${topicLabel(topic)}` : base;
  }

  els.quizDiffChip.textContent = label;
}

function startQuiz(difficulty, config) {
  const conf = { ...DEFAULT_SETUP, ...(config || {}) };
  let pool = buildPool(difficulty, conf.topic);
  if (!pool.length) {
    pool = buildPool(difficulty, "all");
  }
  const d = dict();
  const baseLabel = d.diff[difficulty] ? d.diff[difficulty].label : difficulty;
  const chipLabel = conf.topic && conf.topic !== "all"
    ? `${baseLabel} · ${topicLabel(conf.topic)}`
    : baseLabel;

  startSession(pool, conf, {
    difficulty,
    track: difficulty,
    seenKey: difficulty,
    chipLabel,
    retry: () => startQuiz(difficulty, conf)
  });
}

function startDebugQuiz(config) {
  const conf = { ...DEBUG_DEFAULT_SETUP, ...(config || {}) };
  const pool = buildDebugPool(conf.level);
  if (!pool.length) {
    return;
  }
  startSession(pool, { mode: conf.mode, count: conf.count, time: conf.time, topic: "all" }, {
    difficulty: "debug",
    track: "debug",
    debugLevel: conf.level,
    seenKey: "debug:" + conf.level,
    chipLabel: dict().debugMode,
    retry: () => startDebugQuiz(conf)
  });
}

function startDaily(force) {
  if (!force && isDailyDone()) {
    return;
  }
  const seed = hashString("arenapy-daily-" + dayString());
  const rng = mulberry32(seed);
  const pool = buildPool("mixed", "all");
  startSession(pool, { mode: "classic", count: 10, time: 0, topic: "all" }, {
    difficulty: "daily",
    track: "daily",
    daily: true,
    rng,
    chipLabel: dict().dailyChip,
    retry: () => startDaily(true)
  });
}

function startMistakes() {
  const p = state.progress;
  const refs = Object.keys(p.mistakes).filter((ref) => p.mistakes[ref] > 0);
  if (!refs.length) {
    goHome();
    return;
  }
  const all = buildPool("mixed", "all").concat(buildAllDebugPool());
  const byRef = new Map(all.map((q) => [q.ref, q]));
  const pool = refs
    .map((ref) => byRef.get(ref))
    .filter(Boolean)
    .sort((a, b) => p.mistakes[b.ref] - p.mistakes[a.ref])
    .slice(0, 10);

  startSession(pool, { mode: "classic", count: 10, time: 0, topic: "all" }, {
    difficulty: "mistakes",
    track: "mistakes",
    mistakes: true,
    chipLabel: dict().mistakesChip,
    retry: () => startMistakes()
  });
}

function startTimer() {
  stopTimer();
  if (!state.timeLimit) {
    els.timerChip.classList.add("hidden");
    return;
  }
  // Sekme arka plandayken setInterval yavaşlar; kalan süre bitiş anından hesaplanır.
  const deadline = Date.now() + state.timeLimit * 1000;
  state.timeLeft = state.timeLimit;
  els.timerChip.classList.remove("hidden");
  updateTimerDisplay();
  state.timerId = setInterval(() => {
    state.timeLeft = Math.ceil((deadline - Date.now()) / 1000);
    updateTimerDisplay();
    if (state.timeLeft <= 0) {
      finishQuiz("timeout");
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function updateTimerDisplay() {
  const remaining = Math.max(0, state.timeLeft);
  const minutes = String(Math.floor(remaining / 60)).padStart(2, "0");
  const seconds = String(remaining % 60).padStart(2, "0");
  els.timerChip.textContent = `${minutes}:${seconds}`;
  els.timerChip.classList.toggle("danger", remaining <= 10);
}

function renderQuestion() {
  const d = dict();
  const q = state.queue[state.index];

  updateQuizChip();
  els.progressQuestion.textContent = fmt(d.progressQuestion, { a: state.index + 1, b: state.queue.length });
  els.progressScore.classList.toggle("hidden", state.mode === "exam");
  if (state.mode === "classic") {
    els.progressScore.textContent = fmt(d.progressCorrect, { n: state.correctCount });
  }
  els.progressFill.style.width = `${(state.index / state.queue.length) * 100}%`;

  els.codeBlock.innerHTML = highlightPython(q.code);
  els.questionText.textContent = localizedQuestion(q);
  els.questionGoal.classList.toggle("hidden", !q.goal);
  els.questionGoal.textContent = q.goal ? `${d.goalLabel} ${q.goal[state.lang]}` : "";

  els.optionsGrid.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.innerHTML = `<span class="option-key">${LETTERS[idx]}</span><span class="option-text">${esc(localizedOption(opt.raw))}</span>`;
    btn.addEventListener("click", () => selectOption(idx));
    els.optionsGrid.appendChild(btn);
  });

  els.feedback.className = "feedback hidden";
  els.feedbackIcon.textContent = "";
  els.feedbackTitle.textContent = "";
  els.feedbackAnswer.innerHTML = "";
  els.feedbackText.textContent = "";

  if (state.answered) {
    if (state.mode === "exam") {
      showExamSaved(state.selectedIndex);
    } else {
      showFeedback(state.selectedIndex);
    }
  }
}

function recordAnswer(question, isCorrect) {
  const p = state.progress;
  p.totals.a += 1;
  if (isCorrect) {
    p.totals.c += 1;
  }

  const diffStats = p.byDiff[question.source] || { a: 0, c: 0 };
  diffStats.a += 1;
  if (isCorrect) {
    diffStats.c += 1;
  }
  p.byDiff[question.source] = diffStats;

  const topicStats = p.byTopic[question.topic] || { a: 0, c: 0 };
  topicStats.a += 1;
  if (isCorrect) {
    topicStats.c += 1;
  }
  p.byTopic[question.topic] = topicStats;

  if (isCorrect) {
    if (p.mistakes[question.ref]) {
      p.mistakes[question.ref] -= 1;
      if (p.mistakes[question.ref] <= 0) {
        delete p.mistakes[question.ref];
      }
      return { mistakesDelta: -1 };
    }
    return { mistakesDelta: 0 };
  }

  p.mistakes[question.ref] = (p.mistakes[question.ref] || 0) + 1;
  return { mistakesDelta: 1 };
}

function unrecordAnswer(question, wasCorrect, effect) {
  const p = state.progress;
  p.totals.a -= 1;
  if (wasCorrect) {
    p.totals.c -= 1;
  }

  const diffStats = p.byDiff[question.source];
  if (diffStats) {
    diffStats.a -= 1;
    if (wasCorrect) {
      diffStats.c -= 1;
    }
  }

  const topicStats = p.byTopic[question.topic];
  if (topicStats) {
    topicStats.a -= 1;
    if (wasCorrect) {
      topicStats.c -= 1;
    }
  }

  if (effect && effect.mistakesDelta) {
    const next = (p.mistakes[question.ref] || 0) - effect.mistakesDelta;
    if (next > 0) {
      p.mistakes[question.ref] = next;
    } else {
      delete p.mistakes[question.ref];
    }
  }
}

function selectOption(selected) {
  if (currentScreen !== "quiz") {
    return;
  }

  const q = state.queue[state.index];

  if (state.answered) {
    if (state.mode !== "exam" || selected === state.selectedIndex) {
      return;
    }
    const previous = state.selectedIndex;
    const previousCorrect = q.options[previous].correct;
    if (previousCorrect) {
      state.correctCount -= 1;
      state.progress.xp -= 10;
    }
    unrecordAnswer(q, previousCorrect, state.answerEffect);
  }

  state.answered = true;
  state.selectedIndex = selected;
  state.answers[state.index] = selected;

  const isCorrect = q.options[selected].correct;
  if (isCorrect) {
    state.correctCount += 1;
    state.progress.xp += 10;
  }
  state.answerEffect = recordAnswer(q, isCorrect);
  saveProgress(state.progress);

  if (state.mode === "exam") {
    showExamSaved(selected);
  } else {
    showFeedback(selected);
  }
}

function showFeedback(selected) {
  const d = dict();
  const q = state.queue[state.index];
  const buttons = Array.from(els.optionsGrid.querySelectorAll(".option"));
  const correctIndex = q.options.findIndex((opt) => opt.correct);
  const isCorrect = q.options[selected].correct;

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correctIndex) {
      btn.classList.add("correct");
    }
    if (idx === selected && !isCorrect) {
      btn.classList.add("wrong");
    }
  });

  els.feedback.className = `feedback ${isCorrect ? "correct" : "wrong"}`;
  els.feedbackIcon.textContent = isCorrect ? "✓" : "✕";
  els.feedbackTitle.textContent = isCorrect ? d.correctTitle : d.wrongTitle;
  els.feedbackAnswer.innerHTML = isCorrect
    ? `<span class="fb-chip fb-correct">${LETTERS[correctIndex]}) ${esc(localizedOption(q.options[correctIndex].raw))}</span>`
    : `<span class="fb-chip fb-wrong">${esc(d.yourAnswer)} ${LETTERS[selected]}) ${esc(localizedOption(q.options[selected].raw))}</span>
       <span class="fb-chip fb-correct">${esc(d.correctAnswer)} ${LETTERS[correctIndex]}) ${esc(localizedOption(q.options[correctIndex].raw))}</span>`;
  els.feedbackText.textContent = q.explanation[state.lang];
  if (q.bugError) {
    els.feedbackAnswer.insertAdjacentHTML("beforeend", `<span class="fb-chip">${esc(q.bugError)}</span>`);
  }
  els.nextBtn.textContent = state.index === state.queue.length - 1 ? d.finishTest : d.nextQuestion;

  els.progressScore.textContent = fmt(d.progressCorrect, { n: state.correctCount });
  els.progressFill.style.width = `${((state.index + 1) / state.queue.length) * 100}%`;

  setTimeout(() => {
    els.feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 60);
}

function showExamSaved(selected) {
  const d = dict();
  const buttons = Array.from(els.optionsGrid.querySelectorAll(".option"));

  buttons.forEach((btn, idx) => {
    btn.disabled = false;
    btn.classList.toggle("selected", idx === selected);
  });

  els.feedback.className = "feedback saved";
  els.feedbackIcon.textContent = "✓";
  els.feedbackTitle.textContent = d.savedTitle;
  els.feedbackAnswer.innerHTML = "";
  els.feedbackText.textContent = d.examNote;
  els.nextBtn.textContent = state.index === state.queue.length - 1 ? d.finishTest : d.nextQuestion;

  els.progressFill.style.width = `${((state.index + 1) / state.queue.length) * 100}%`;

  setTimeout(() => {
    els.feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, 60);
}

function nextQuestion() {
  if (!state.answered) {
    return;
  }

  if (state.index === state.queue.length - 1) {
    finishQuiz("done");
    return;
  }

  state.index += 1;
  state.answered = false;
  state.selectedIndex = null;
  state.answerEffect = null;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateStreak(p) {
  const today = dayString();
  if (p.lastDay === today) {
    return;
  }
  p.streak = p.lastDay === dayString(-1) ? (p.streak || 0) + 1 : 1;
  p.lastDay = today;
}

// Mantık Testi ve Arena Yolu rozetleri; yeni açılanların adını döndürür.
function grantBadges(ids) {
  const p = state.progress;
  const unlocked = [];
  const grant = (id) => {
    if (id && !p.badges.includes(id)) {
      p.badges.push(id);
      p.xp += 50;
      unlocked.push(dict().badges[id].name);
    }
  };
  ids.forEach(grant);
  grant(p.totals.a >= 100 ? "century" : null);
  grant(p.totals.a >= 500 ? "five_hundred" : null);
  grant(currentStreak(p) >= 3 ? "streak_3" : null);
  grant(currentStreak(p) >= 7 ? "streak_7" : null);
  grant(levelFromXp(p.xp) >= 5 ? "level_5" : null);
  return unlocked;
}

function evaluateBadges(p, percent) {
  const unlocked = [];
  const total = state.queue.length;

  function unlock(id) {
    if (!p.badges.includes(id)) {
      p.badges.push(id);
      p.xp += 50;
      unlocked.push(id);
    }
  }

  unlock("first_step");
  if (percent === 100 && total >= 5) {
    unlock("sharp_eye");
  }
  if (percent === 100 && total >= 5 && state.difficulty === "expert") {
    unlock("expert_ace");
  }
  if (p.totals.a >= 100) {
    unlock("century");
  }
  if (p.totals.a >= 500) {
    unlock("five_hundred");
  }
  if (p.streak >= 3) {
    unlock("streak_3");
  }
  if (p.streak >= 7) {
    unlock("streak_7");
  }
  if (state.config.time > 0 && total >= 5 && percent >= 80) {
    unlock("timed_hero");
  }
  if (state.mode === "exam" && total >= 5 && percent >= 80) {
    unlock("exam_master");
  }
  if (state.isDaily) {
    unlock("daily_done");
  }
  if (state.isMistakes && percent >= 80) {
    unlock("mistake_fixer");
  }
  if (state.isDebug) {
    unlock("debug_first");
    if (percent === 100 && total >= 5) {
      unlock("debug_perfect");
    }
    if (percent === 100 && total >= 5 && state.debugLevel === "expert") {
      unlock("debug_expert");
    }
  }
  if (levelFromXp(p.xp) >= 5) {
    unlock("level_5");
  }

  return unlocked;
}

function finishQuiz(reason) {
  if (currentScreen !== "quiz") {
    return;
  }
  state.finishedReason = reason || "done";
  stopTimer();
  if (!els.confirmModal.classList.contains("hidden")) {
    closeConfirmExit();
  }

  const p = state.progress;
  const total = state.queue.length;
  const percent = total ? Math.round((state.correctCount / total) * 100) : 0;

  p.tests += 1;
  if (percent === 100 && total >= 5) {
    p.xp += 25;
  }
  if (state.isDaily && !isDailyDone()) {
    p.daily = { date: dayString(), score: state.correctCount };
    p.xp += 30;
  }
  updateStreak(p);
  const newBadges = evaluateBadges(p, percent);
  state.lastNewBadges = newBadges;
  saveProgress(p);

  renderHomePanel();
  renderResult(newBadges);
}

function buildReviewItem(question, chosenIndex, position) {
  const d = dict();
  const wrap = document.createElement("div");
  wrap.className = "review-item";

  const head = document.createElement("div");
  head.className = "review-head";
  head.textContent = `${fmt(d.reviewItem, { n: position + 1 })} · ${localizedQuestion(question)} · ${topicLabel(question.topic)}`;

  const pre = document.createElement("pre");
  pre.className = "review-code";
  const code = document.createElement("code");
  code.innerHTML = highlightPython(question.code);
  pre.appendChild(code);

  const correctIndex = question.options.findIndex((opt) => opt.correct);
  const correctRaw = question.options[correctIndex].raw;

  let chips;
  if (chosenIndex === null) {
    chips = `<span class="fb-chip fb-blank">${esc(d.unanswered)}</span>
             <span class="fb-chip fb-correct">${esc(d.correctAnswer)} ${esc(localizedOption(correctRaw))}</span>`;
  } else if (question.options[chosenIndex].correct) {
    chips = `<span class="fb-chip fb-correct">${esc(d.correctAnswer)} ${esc(localizedOption(correctRaw))}</span>`;
  } else {
    chips = `<span class="fb-chip fb-wrong">${esc(d.yourAnswer)} ${esc(localizedOption(question.options[chosenIndex].raw))}</span>
             <span class="fb-chip fb-correct">${esc(d.correctAnswer)} ${esc(localizedOption(correctRaw))}</span>`;
  }

  const answers = document.createElement("div");
  answers.className = "review-answers";
  answers.innerHTML = chips;

  if (question.goal) {
    const goal = document.createElement("p");
    goal.className = "question-goal";
    goal.textContent = `${d.goalLabel} ${question.goal[state.lang]}`;
    wrap.appendChild(goal);
  }

  const exp = document.createElement("p");
  exp.className = "review-exp";
  exp.textContent = question.explanation[state.lang];

  wrap.prepend(head, pre);
  wrap.appendChild(answers);
  wrap.appendChild(exp);
  return wrap;
}

function animatePercent(target) {
  const start = performance.now();
  const duration = 900;

  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    els.ringPercent.textContent = percentText(Math.round(target * eased));
    if (t < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

function renderResult(newBadges) {
  const d = dict();
  const total = state.queue.length;
  const percent = total ? Math.round((state.correctCount / total) * 100) : 0;
  const badges = newBadges || state.lastNewBadges || [];

  els.statCorrect.textContent = String(state.correctCount);
  els.statWrong.textContent = String(total - state.correctCount);
  els.statDiff.textContent = state.difficulty === "daily"
    ? d.dailyChip
    : state.difficulty === "mistakes"
      ? d.mistakesChip
      : state.difficulty === "debug"
        ? d.debugModeShort
        : d.diff[state.difficulty].label;
  els.ringScore.textContent = `${state.correctCount} / ${total}`;

  let tier;
  let color;

  if (percent === 100) {
    tier = 0;
    color = "var(--green)";
  } else if (percent >= 80) {
    tier = 1;
    color = "var(--green)";
  } else if (percent >= 60) {
    tier = 2;
    color = "var(--yellow)";
  } else if (percent >= 40) {
    tier = 3;
    color = "var(--yellow)";
  } else {
    tier = 4;
    color = "var(--red)";
  }

  let subtitle = d.result[tier].sub;
  if (state.finishedReason === "timeout") {
    subtitle = d.timeUp + subtitle;
  }

  const conf = state.config || DEFAULT_SETUP;
  const recordable = ["beginner", "intermediate", "advanced", "expert", "mixed"].includes(state.difficulty);
  const isDefaultRun = state.mode === "classic" && conf.count === 10 && !conf.time && conf.topic === "all" && recordable;
  const isRecord = isDefaultRun && state.correctCount > state.bestBefore;
  if (isRecord) {
    setBest(state.difficulty, state.correctCount);
    if (state.bestBefore > 0) {
      subtitle = d.newRecord + subtitle;
    }
  }

  els.resultTitle.textContent = d.result[tier].title;
  els.resultSubtitle.textContent = subtitle;

  if (badges.length) {
    els.resultBadges.classList.remove("hidden");
    els.resultBadges.textContent = `${d.newBadges} ${badges.map((id) => d.badges[id].name).join(" · ")} (+${badges.length * 50} XP)`;
  } else {
    els.resultBadges.classList.add("hidden");
    els.resultBadges.textContent = "";
  }

  els.ringFill.style.stroke = color;
  els.ringFill.style.transition = "none";
  els.ringFill.style.strokeDashoffset = String(RING_CIRC);
  void els.ringFill.getBoundingClientRect();
  els.ringFill.style.transition = "";
  requestAnimationFrame(() => {
    els.ringFill.style.strokeDashoffset = String(RING_CIRC * (1 - percent / 100));
  });
  animatePercent(percent);

  const items = state.queue
    .map((question, idx) => ({ question, chosenIndex: idx in state.answers ? state.answers[idx] : null }))
    .filter(({ question, chosenIndex }) => state.mode === "exam" || chosenIndex === null || !question.options[chosenIndex].correct);

  if (items.length) {
    els.review.classList.remove("hidden");
    els.reviewList.innerHTML = "";
    items.forEach(({ question, chosenIndex }, idx) => {
      els.reviewList.appendChild(buildReviewItem(question, chosenIndex, idx));
    });
  } else {
    els.review.classList.add("hidden");
    els.reviewList.innerHTML = "";
  }

  showScreen("result");
}

function renderStats() {
  const d = dict();
  const p = state.progress;
  const level = levelFromXp(p.xp);
  const inLevel = p.xp % XP_PER_LEVEL;
  const xpPct = Math.round((inLevel / XP_PER_LEVEL) * 100);
  const accuracy = p.totals.a ? Math.round((p.totals.c / p.totals.a) * 100) : 0;

  const diffRows = ORDER.concat(["debug"]).map((key) => {
    const stats = p.byDiff[key] || { a: 0, c: 0 };
    const value = stats.a ? `${stats.c}/${stats.a} · ${percentText(Math.round((stats.c / stats.a) * 100))}` : "-";
    const label = key === "debug" ? d.debugModeShort : d.diff[key].label;
    return `<div class="stat-row"><span class="stat-row-label">${esc(label)}</span><span class="stat-row-value">${value}</span></div>`;
  }).join("");

  const weak = Object.keys(p.byTopic)
    .map((topic) => ({ topic, stats: p.byTopic[topic] }))
    .filter((item) => item.stats.a >= 3)
    .sort((a, b) => (a.stats.c / a.stats.a) - (b.stats.c / b.stats.a))
    .slice(0, 3)
    .map((item) => `<div class="stat-row"><span class="stat-row-label">${esc(topicLabel(item.topic))}</span><span class="stat-row-value">${percentText(Math.round((item.stats.c / item.stats.a) * 100))}</span></div>`)
    .join("");

  const badgeGrid = BADGE_ORDER.map((id) => {
    const earned = p.badges.includes(id);
    const badge = d.badges[id];
    return `<div class="badge ${earned ? "earned" : "locked"}"><span class="badge-name">${esc(badge.name)}</span><span class="badge-desc">${esc(badge.desc)}</span></div>`;
  }).join("");

  els.statsContent.innerHTML = `
    <div class="stats-level">
      <div class="stat-row"><span class="stat-row-label">${esc(d.statLevelLabel)}</span><span class="stat-row-value">${level}</span></div>
      <div class="xp-bar"><div class="xp-fill" id="statsXpFill"></div></div>
      <span class="home-panel-sub">${inLevel} / ${XP_PER_LEVEL} XP</span>
    </div>
    <div class="stat-grid">
      <div class="stat"><span class="stat-value">${p.totals.a}</span><span class="stat-label">${esc(d.statsAnswered)}</span></div>
      <div class="stat"><span class="stat-value">${percentText(accuracy)}</span><span class="stat-label">${esc(d.statsAccuracy)}</span></div>
      <div class="stat"><span class="stat-value">${currentStreak(p)}</span><span class="stat-label">${esc(d.statStreakLabel)}</span></div>
    </div>
    <h4 class="stats-sub">${esc(d.statsByLevel)}</h4>
    <div class="stat-rows">${diffRows}</div>
    <h4 class="stats-sub">${esc(d.statsWeakTopics)}</h4>
    <div class="stat-rows">${weak || `<p class="modal-text">${esc(d.statsNoData)}</p>`}</div>
    <h4 class="stats-sub">${esc(d.statsBadges)}</h4>
    <div class="badge-grid">${badgeGrid}</div>`;

  const statsXpFill = document.getElementById("statsXpFill");
  if (statsXpFill) {
    statsXpFill.style.width = `${xpPct}%`;
  }
}

function openStats() {
  renderStats();
  els.statsModal.classList.remove("hidden");
  refreshModalOpen();
}

function closeStats() {
  els.statsModal.classList.add("hidden");
  refreshModalOpen();
}

function openInstall() {
  els.installModal.classList.remove("hidden");
  refreshModalOpen();
}

function closeInstall() {
  els.installModal.classList.add("hidden");
  refreshModalOpen();
}

function teardownPlayWorker() {
  if (playWorker) {
    playWorker.terminate();
    playWorker = null;
  }
  if (playTimer) {
    clearTimeout(playTimer);
    playTimer = null;
  }
}

function finishPlayRun() {
  playRunning = false;
  playPhase = "idle";
  els.playRunBtn.disabled = false;
  els.playStopBtn.classList.add("hidden");
  if (playTimer) {
    clearTimeout(playTimer);
    playTimer = null;
  }
}

function handlePlayMessage(event) {
  const data = event.data || {};
  const d = dict();

  if (data.type === "started") {
    playPhase = "running";
    els.playOutput.textContent = "";
    els.playOutput.classList.remove("error");
    playTimer = setTimeout(() => {
      teardownPlayWorker();
      els.playOutput.textContent = d.playTimeout;
      els.playOutput.classList.add("error");
      finishPlayRun();
    }, PLAY_TIMEOUT_MS);
  } else if (data.type === "output") {
    const incoming = typeof data.text === "string" ? data.text : "";
    if (els.playOutput.textContent.length + incoming.length <= 120000) {
      els.playOutput.textContent += incoming;
    } else {
      teardownPlayWorker();
      els.playOutput.textContent += "\n" + d.playLimit;
      els.playOutput.classList.add("error");
      finishPlayRun();
    }
  } else if (data.type === "done") {
    if (data.result) {
      const current = els.playOutput.textContent;
      els.playOutput.textContent += (current && !current.endsWith("\n") ? "\n" : "") + data.result + "\n";
    }
    if (!els.playOutput.textContent) {
      els.playOutput.textContent = d.noOutput;
    }
    finishPlayRun();
  } else if (data.type === "error") {
    els.playOutput.textContent += (data.message || d.playgroundError) + "\n";
    els.playOutput.classList.add("error");
    finishPlayRun();
  } else if (data.type === "failed") {
    teardownPlayWorker();
    els.playOutput.textContent = d.playgroundError;
    els.playOutput.classList.add("error");
    finishPlayRun();
  } else if (data.type === "limit") {
    els.playOutput.textContent += d.playLimit;
    els.playOutput.classList.add("error");
    teardownPlayWorker();
    finishPlayRun();
  }
}

function getPlayWorker() {
  if (!playWorker) {
    playWorker = new Worker("playground-worker.js");
    playWorker.onmessage = handlePlayMessage;
    playWorker.onerror = () => {
      els.playOutput.textContent = dict().playgroundError;
      els.playOutput.classList.add("error");
      teardownPlayWorker();
      finishPlayRun();
    };
  }
  return playWorker;
}

function runPlayground() {
  if (playRunning) {
    return;
  }
  const d = dict();
  els.playOutputWrap.classList.remove("hidden");

  if (!window.Worker) {
    els.playOutput.textContent = d.playgroundUnavailable;
    els.playOutput.classList.add("error");
    return;
  }

  playRunning = true;
  playPhase = "loading";
  els.playRunBtn.disabled = true;
  els.playStopBtn.classList.remove("hidden");
  els.playOutput.classList.remove("error");
  els.playOutput.textContent = d.loadingPython;

  try {
    getPlayWorker().postMessage({ type: "run", code: els.playEditor.value, lang: state.lang });
  } catch (e) {
    teardownPlayWorker();
    playRunning = false;
    playPhase = "idle";
    els.playRunBtn.disabled = false;
    els.playStopBtn.classList.add("hidden");
    els.playOutput.textContent = d.playgroundUnavailable;
    els.playOutput.classList.add("error");
  }
}

function stopPlayground() {
  if (!playRunning) {
    return;
  }
  teardownPlayWorker();
  els.playOutput.textContent = dict().playStopped;
  els.playOutput.classList.remove("error");
  finishPlayRun();
}

function goHome() {
  stopTimer();
  stopPlayground();
  closeQuestWorker();
  renderHome();
  showScreen("home");
}

function isFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

function toggleFullscreen() {
  const root = document.documentElement;
  if (!isFullscreen()) {
    const request = root.requestFullscreen || root.webkitRequestFullscreen;
    if (request) {
      const result = request.call(root);
      if (result && typeof result.catch === "function") {
        result.catch(() => {});
      }
    }
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) {
      const result = exit.call(document);
      if (result && typeof result.catch === "function") {
        result.catch(() => {});
      }
    }
  }
}

function updateFullscreenUI() {
  const active = isFullscreen();
  const d = dict();
  const label = active ? d.fullscreenExit : d.fullscreenEnter;

  els.fsIconEnter.classList.toggle("hidden", active);
  els.fsIconExit.classList.toggle("hidden", !active);
  els.fullscreenBtn.setAttribute("title", label);
  els.fullscreenBtn.setAttribute("aria-label", label);
  els.fsToggleBtn.textContent = label;
}

function openSettings() {
  els.settingsModal.classList.remove("hidden");
  refreshModalOpen();
}

function closeSettings() {
  els.settingsModal.classList.add("hidden");
  refreshModalOpen();
}

function openHelp() {
  els.helpModal.classList.remove("hidden");
  refreshModalOpen();
}

function closeHelp() {
  els.helpModal.classList.add("hidden");
  refreshModalOpen();
}

function showSettingsFeedback(message) {
  els.settingsFeedback.textContent = message;
  els.settingsFeedback.classList.remove("hidden");
  if (feedbackTimer) {
    clearTimeout(feedbackTimer);
  }
  feedbackTimer = setTimeout(() => {
    els.settingsFeedback.classList.add("hidden");
  }, 2400);
}

els.brandHome.addEventListener("click", () => leaveTo(goHome));
els.quizBackBtn.addEventListener("click", () => leaveTo(goHome));
els.playBackBtn.addEventListener("click", goHome);
els.nextBtn.addEventListener("click", nextQuestion);
els.retryBtn.addEventListener("click", () => {
  if (state.lastSession) {
    state.lastSession();
  }
});
els.homeBtn.addEventListener("click", goHome);

els.fullscreenBtn.addEventListener("click", toggleFullscreen);
els.fsToggleBtn.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", updateFullscreenUI);
document.addEventListener("webkitfullscreenchange", updateFullscreenUI);

els.settingsBtn.addEventListener("click", openSettings);
els.settingsClose.addEventListener("click", closeSettings);
els.settingsModal.addEventListener("click", (event) => {
  if (event.target === els.settingsModal) {
    closeSettings();
  }
});

els.helpBtn.addEventListener("click", openHelp);
els.helpClose.addEventListener("click", closeHelp);
els.helpModal.addEventListener("click", (event) => {
  if (event.target === els.helpModal) {
    closeHelp();
  }
});

els.setupClose.addEventListener("click", closeSetup);
els.setupModal.addEventListener("click", (event) => {
  if (event.target === els.setupModal) {
    closeSetup();
  }
});

els.statsBtn.addEventListener("click", openStats);
els.statsClose.addEventListener("click", closeStats);
els.statsModal.addEventListener("click", (event) => {
  if (event.target === els.statsModal) {
    closeStats();
  }
});

els.installBtn.addEventListener("click", async () => {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    try {
      await deferredInstallPrompt.userChoice;
    } catch (e) {
      // ignore
    }
    deferredInstallPrompt = null;
    return;
  }
  openInstall();
});

els.installClose.addEventListener("click", closeInstall);
els.installModal.addEventListener("click", (event) => {
  if (event.target === els.installModal) {
    closeInstall();
  }
});

els.modeTabQuiz.addEventListener("click", () => toggleHomeMode("quiz"));
els.modeTabDebug.addEventListener("click", () => toggleHomeMode("debug"));
els.debugClose.addEventListener("click", closeDebugSetup);
els.debugModal.addEventListener("click", (event) => {
  if (event.target === els.debugModal) {
    closeDebugSetup();
  }
});

function bindDebugChoice(button, key, value) {
  button.addEventListener("click", () => {
    state.debugSetup[key] = value;
    saveDebugSetup();
    renderDebugSetupControls();
  });
}

bindDebugChoice(els.debugLvlBeginner, "level", "beginner");
bindDebugChoice(els.debugLvlIntermediate, "level", "intermediate");
bindDebugChoice(els.debugLvlAdvanced, "level", "advanced");
bindDebugChoice(els.debugLvlExpert, "level", "expert");
bindDebugChoice(els.debugModeClassicBtn, "mode", "classic");
bindDebugChoice(els.debugModeExamBtn, "mode", "exam");
bindDebugChoice(els.debugCount5Btn, "count", 5);
bindDebugChoice(els.debugCount10Btn, "count", 10);
bindDebugChoice(els.debugCount15Btn, "count", 15);
bindDebugChoice(els.debugCountAllBtn, "count", "all");
bindDebugChoice(els.debugTimeOffBtn, "time", 0);
bindDebugChoice(els.debugTime2Btn, "time", 120);
bindDebugChoice(els.debugTime5Btn, "time", 300);
bindDebugChoice(els.debugTime10Btn, "time", 600);

els.debugStartBtn.addEventListener("click", () => {
  const config = { ...state.debugSetup };
  closeDebugSetup();
  startDebugQuiz(config);
});

els.confirmStayBtn.addEventListener("click", closeConfirmExit);
els.confirmExitBtn.addEventListener("click", () => {
  closeConfirmExit();
  (afterExit || goHome)();
  afterExit = null;
});
els.confirmModal.addEventListener("click", (event) => {
  if (event.target === els.confirmModal) {
    closeConfirmExit();
  }
});

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
});

els.dailyBtn.addEventListener("click", () => startDaily(false));
els.mistakesBtn.addEventListener("click", () => startMistakes());

els.playgroundBtn.addEventListener("click", () => leaveTo(() => {
  stopTimer();
  showScreen("play");
}));
els.playRunBtn.addEventListener("click", runPlayground);
els.playStopBtn.addEventListener("click", stopPlayground);
els.playClearBtn.addEventListener("click", () => {
  if (playRunning) {
    stopPlayground();
  }
  els.playEditor.value = "";
  els.playOutput.textContent = "";
  els.playOutputWrap.classList.add("hidden");
  els.playOutput.classList.remove("error");
});
els.playEditor.addEventListener("keydown", (event) => {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = els.playEditor.selectionStart;
    const end = els.playEditor.selectionEnd;
    els.playEditor.value = `${els.playEditor.value.slice(0, start)}    ${els.playEditor.value.slice(end)}`;
    els.playEditor.selectionStart = start + 4;
    els.playEditor.selectionEnd = start + 4;
  }
});

els.themeDarkBtn.addEventListener("click", () => applyTheme("dark"));
els.themeLightBtn.addEventListener("click", () => applyTheme("light"));
els.langTrBtn.addEventListener("click", () => applyLanguage("tr"));
els.langEnBtn.addEventListener("click", () => applyLanguage("en"));

function bindSetupChoice(button, key, value) {
  button.addEventListener("click", () => {
    state.setup[key] = value;
    saveSetup();
    renderSetupControls();
  });
}

bindSetupChoice(els.modeClassicBtn, "mode", "classic");
bindSetupChoice(els.modeExamBtn, "mode", "exam");
bindSetupChoice(els.count5Btn, "count", 5);
bindSetupChoice(els.count10Btn, "count", 10);
bindSetupChoice(els.count15Btn, "count", 15);
bindSetupChoice(els.countAllBtn, "count", "all");
bindSetupChoice(els.timeOffBtn, "time", 0);
bindSetupChoice(els.time2Btn, "time", 120);
bindSetupChoice(els.time5Btn, "time", 300);
bindSetupChoice(els.time10Btn, "time", 600);

els.topicSelect.addEventListener("change", () => {
  state.setup.topic = els.topicSelect.value;
  saveSetup();
  updateSetupLabel();
});

els.setupStartBtn.addEventListener("click", () => {
  const difficulty = state.pendingDifficulty;
  closeSetup();
  startQuiz(difficulty, state.setup);
});

els.resetBestBtn.addEventListener("click", () => {
  CARD_KEYS.forEach((key) => {
    try {
      localStorage.removeItem("arenapy:best:" + key);
    } catch (e) {
      return;
    }
  });
  showSettingsFeedback(dict().settingsResetDone);
  if (currentScreen === "home") {
    renderHome();
  }
});

document.addEventListener("keydown", (event) => {
  const modalOpen = !els.settingsModal.classList.contains("hidden")
    || !els.helpModal.classList.contains("hidden")
    || !els.setupModal.classList.contains("hidden")
    || !els.statsModal.classList.contains("hidden")
    || !els.installModal.classList.contains("hidden")
    || !els.debugModal.classList.contains("hidden")
    || !els.confirmModal.classList.contains("hidden");

  if (event.key === "Escape") {
    if (!els.confirmModal.classList.contains("hidden")) {
      closeConfirmExit();
    } else if (!els.debugModal.classList.contains("hidden")) {
      closeDebugSetup();
    } else if (!els.installModal.classList.contains("hidden")) {
      closeInstall();
    } else if (!els.statsModal.classList.contains("hidden")) {
      closeStats();
    } else if (!els.setupModal.classList.contains("hidden")) {
      closeSetup();
    } else if (!els.settingsModal.classList.contains("hidden")) {
      closeSettings();
    } else if (!els.helpModal.classList.contains("hidden")) {
      closeHelp();
    }
    return;
  }

  // Ctrl+C gibi kısayollar "C şıkkı" sayılmasın; basılı tutulan tuş soru atlatmasın.
  if (currentScreen !== "quiz" || modalOpen || event.ctrlKey || event.metaKey || event.altKey || event.repeat) {
    return;
  }

  const key = event.key.toLowerCase();

  if (!state.answered || state.mode === "exam") {
    let idx = ["a", "b", "c", "d"].indexOf(key);
    if (idx === -1) {
      idx = ["1", "2", "3", "4"].indexOf(key);
    }
    if (idx !== -1 && idx < state.queue[state.index].options.length) {
      selectOption(idx);
      return;
    }
    if (!state.answered) {
      return;
    }
  }

  if (key === "enter" || key === " ") {
    const button = event.target instanceof Element ? event.target.closest("button") : null;
    if (button && !button.classList.contains("option")) {
      return;
    }
    event.preventDefault();
    nextQuestion();
  }
});

state.progress = getProgress();
state.setup = getSavedSetup();
state.debugSetup = getSavedDebugSetup();
applyTheme(getSavedTheme() === "light" ? "light" : "dark");
applyLanguage(getSavedLang() === "en" ? "en" : "tr");
showScreen("home");

if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").then((registration) => {
      registration.addEventListener("updatefound", () => {
        const installing = registration.installing;
        if (!installing) {
          return;
        }
        installing.addEventListener("statechange", () => {
          if (installing.state === "activated" && navigator.serviceWorker.controller) {
            if (!sessionStorage.getItem("arenapy:reloaded")) {
              sessionStorage.setItem("arenapy:reloaded", "1");
              window.location.reload();
            } else {
              sessionStorage.removeItem("arenapy:reloaded");
            }
          }
        });
      });
    }).catch(() => {});
  });
}
