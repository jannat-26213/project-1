/* =========================================================
   Più lingue: italiano, inglese, bengalese
   ---------------------------------------------------------
   - TESTI contiene tutte le scritte della pagina.
   - Nell'HTML, data-testo="chiave" dice quale testo mettere.
     Esistono anche data-testo-placeholder, data-testo-aria-label
     e data-testo-title per gli attributi.
   - Le ricette hanno i loro testi in js/ricette-demo.js.
   - La lingua scelta viene ricordata con localStorage.
   ========================================================= */

const LINGUE = ["it", "en", "bn"];

// Numeri in cifre bengalesi: 15 → ১৫
function numeroBn(n) {
  return new Intl.NumberFormat("bn-BD").format(n);
}

const TESTI = {
  it: {
    titoloApp: "Cosa cucino oggi?",
    demo: "Modalità demo",
    demoInfo: "Per ora l'app usa ricette di esempio, senza AI",
    lingua: "Lingua",
    temaScuro: "Attiva la modalità scura",
    temaChiaro: "Attiva la modalità chiara",
    rivedi: "Rivedi",
    rivediInfo: "Rivedi l'animazione",
    salta: "Salta",
    saltaInfo: "Salta l'animazione",
    sottotitolo: "Scrivi cosa hai in frigo, al resto pensiamo noi.",
    vaiCerca: "Trova la tua ricetta",
    cercaTitolo: "Cerca una ricetta",
    domandaIngredienti: "Che ingredienti hai?",
    segnaposto: "es. uova, zucchine, pomodori",
    aiuto: "Separa gli ingredienti con una virgola.",
    aiutoVoce: "Separa gli ingredienti con una virgola, oppure premi 🎤 e dilli a voce.",
    microfono: "Detta gli ingredienti a voce",
    ascolto: "🎙️ Ti ascolto… di' gli ingredienti che hai",
    erroreMicrofono: "Il microfono è bloccato: permetti al browser di usarlo e riprova.",
    erroreNienteVoce: "Non ho sentito niente. Premi 🎤 e riprova!",
    erroreVoce: "La voce non funziona in questo momento. Scrivi gli ingredienti.",
    suggeriti: "Ingredienti suggeriti",
    chip: { uova: "uova", pasta: "pasta", pomodori: "pomodori", zucchine: "zucchine", ceci: "ceci", pollo: "pollo" },
    dieta: "Dieta",
    dietaQualsiasi: "Qualsiasi",
    dietaVegetariana: "Vegetariana",
    dietaVegana: "Vegana",
    dietaHalal: "Halal",
    dietaSenzaGlutine: "Senza glutine",
    dietaVeloce: "Veloce (meno di 15 min)",
    trova: "Trova ricetta",
    vuotoTitolo: "La tua ricetta apparirà qui",
    vuotoTesto: "Scrivi qualche ingrediente e premi “Trova ricetta”.",
    risultato: "Ricetta proposta",
    ingredienti: "Ingredienti",
    passaggi: "Passaggi",
    legenda: "✓ = ingredienti che hai già",
    altraIdea: "🔄 Un'altra idea",
    minuti: function (n) { return n + " minuti"; },
    fotoAlt: "Foto del piatto: ",
    foto: "Foto: ",
    erroreVuoto: "Scrivi almeno un ingrediente.",
    avvisoNessuna: "Nessuna ricetta usa questi ingredienti, ma ecco comunque un'idea.",
    comeFunziona: "Come funziona",
    passo1Titolo: "Scrivi",
    passo1: "gli ingredienti che hai in casa.",
    passo2Titolo: "Scegli",
    passo2: "la tua dieta.",
    passo3Titolo: "Cucina",
    passo3: "seguendo i passaggi. Buon appetito!",
    nota: "Per ora l'app usa ricette di esempio (modalità demo). Presto le ricette saranno create dall'intelligenza artificiale.",
    piede: "Cosa cucino oggi? · Progetto scolastico 2026"
  },

  en: {
    titoloApp: "What should I cook?",
    demo: "Demo mode",
    demoInfo: "For now the app uses sample recipes, without AI",
    lingua: "Language",
    temaScuro: "Switch to dark mode",
    temaChiaro: "Switch to light mode",
    rivedi: "Replay",
    rivediInfo: "Replay the animation",
    salta: "Skip",
    saltaInfo: "Skip the animation",
    sottotitolo: "Tell us what's in your fridge, we'll take care of the rest.",
    vaiCerca: "Find your recipe",
    cercaTitolo: "Search for a recipe",
    domandaIngredienti: "What ingredients do you have?",
    segnaposto: "e.g. eggs, zucchini, tomatoes",
    aiuto: "Separate the ingredients with a comma.",
    aiutoVoce: "Separate the ingredients with a comma, or press 🎤 and say them.",
    microfono: "Say your ingredients",
    ascolto: "🎙️ Listening… say the ingredients you have",
    erroreMicrofono: "The microphone is blocked: allow the browser to use it and try again.",
    erroreNienteVoce: "I didn't hear anything. Press 🎤 and try again!",
    erroreVoce: "Voice isn't working right now. Please type the ingredients.",
    suggeriti: "Suggested ingredients",
    chip: { uova: "eggs", pasta: "pasta", pomodori: "tomatoes", zucchine: "zucchini", ceci: "chickpeas", pollo: "chicken" },
    dieta: "Diet",
    dietaQualsiasi: "Any",
    dietaVegetariana: "Vegetarian",
    dietaVegana: "Vegan",
    dietaHalal: "Halal",
    dietaSenzaGlutine: "Gluten-free",
    dietaVeloce: "Quick (under 15 min)",
    trova: "Find recipe",
    vuotoTitolo: "Your recipe will appear here",
    vuotoTesto: "Type a few ingredients and press “Find recipe”.",
    risultato: "Suggested recipe",
    ingredienti: "Ingredients",
    passaggi: "Steps",
    legenda: "✓ = ingredients you already have",
    altraIdea: "🔄 Another idea",
    minuti: function (n) { return n + " minutes"; },
    fotoAlt: "Photo of the dish: ",
    foto: "Photo: ",
    erroreVuoto: "Type at least one ingredient.",
    avvisoNessuna: "No recipe uses these ingredients, but here's an idea anyway.",
    comeFunziona: "How it works",
    passo1Titolo: "Write",
    passo1: "the ingredients you have at home.",
    passo2Titolo: "Choose",
    passo2: "your diet.",
    passo3Titolo: "Cook",
    passo3: "following the steps. Enjoy your meal!",
    nota: "For now the app uses sample recipes (demo mode). Soon the recipes will be created by artificial intelligence.",
    piede: "What should I cook? · School project 2026"
  },

  bn: {
    titoloApp: "আজ কী রান্না করব?",
    demo: "ডেমো মোড",
    demoInfo: "এখন অ্যাপটি AI ছাড়া উদাহরণ রেসিপি দেখাচ্ছে",
    lingua: "ভাষা",
    temaScuro: "ডার্ক মোড চালু করুন",
    temaChiaro: "লাইট মোড চালু করুন",
    rivedi: "আবার দেখুন",
    rivediInfo: "অ্যানিমেশন আবার দেখুন",
    salta: "বাদ দিন",
    saltaInfo: "অ্যানিমেশন বাদ দিন",
    sottotitolo: "ফ্রিজে কী আছে লিখুন, বাকিটা আমরা দেখছি।",
    vaiCerca: "আপনার রেসিপি খুঁজুন",
    cercaTitolo: "রেসিপি খুঁজুন",
    domandaIngredienti: "আপনার কাছে কী কী উপকরণ আছে?",
    segnaposto: "যেমন: ডিম, টমেটো, আলু",
    aiuto: "উপকরণগুলো কমা দিয়ে আলাদা করুন।",
    aiutoVoce: "উপকরণগুলো কমা দিয়ে আলাদা করুন, অথবা 🎤 চেপে মুখে বলুন।",
    microfono: "মুখে উপকরণ বলুন",
    ascolto: "🎙️ শুনছি… আপনার কাছে থাকা উপকরণগুলো বলুন",
    erroreMicrofono: "মাইক্রোফোন বন্ধ আছে: ব্রাউজারকে মাইক্রোফোন ব্যবহারের অনুমতি দিয়ে আবার চেষ্টা করুন।",
    erroreNienteVoce: "কিছু শুনতে পাইনি। 🎤 চেপে আবার চেষ্টা করুন!",
    erroreVoce: "এখন ভয়েস কাজ করছে না। উপকরণগুলো লিখে দিন।",
    suggeriti: "প্রস্তাবিত উপকরণ",
    chip: { uova: "ডিম", pasta: "পাস্তা", pomodori: "টমেটো", zucchine: "জুকিনি", ceci: "ছোলা", pollo: "মুরগি" },
    dieta: "ডায়েট",
    dietaQualsiasi: "যেকোনো",
    dietaVegetariana: "নিরামিষ",
    dietaVegana: "ভিগান",
    dietaHalal: "হালাল",
    dietaSenzaGlutine: "গ্লুটেন-মুক্ত",
    dietaVeloce: "দ্রুত (১৫ মিনিটের কম)",
    trova: "রেসিপি খুঁজুন",
    vuotoTitolo: "আপনার রেসিপি এখানে দেখা যাবে",
    vuotoTesto: "কয়েকটি উপকরণ লিখে “রেসিপি খুঁজুন” চাপুন।",
    risultato: "প্রস্তাবিত রেসিপি",
    ingredienti: "উপকরণ",
    passaggi: "রান্নার ধাপ",
    legenda: "✓ = যে উপকরণ আপনার কাছে আছে",
    altraIdea: "🔄 আরেকটি আইডিয়া",
    minuti: function (n) { return numeroBn(n) + " মিনিট"; },
    fotoAlt: "খাবারের ছবি: ",
    foto: "ছবি: ",
    erroreVuoto: "অন্তত একটি উপকরণ লিখুন।",
    avvisoNessuna: "এই উপকরণ দিয়ে কোনো রেসিপি পাওয়া যায়নি, তবে এখানে একটি আইডিয়া রইল।",
    comeFunziona: "কীভাবে কাজ করে",
    passo1Titolo: "লিখুন",
    passo1: "ঘরে থাকা উপকরণগুলো।",
    passo2Titolo: "বেছে নিন",
    passo2: "আপনার ডায়েট।",
    passo3Titolo: "রান্না করুন",
    passo3: "ধাপগুলো অনুসরণ করে। খাবার উপভোগ করুন!",
    nota: "এখন অ্যাপটি উদাহরণ রেসিপি দেখাচ্ছে (ডেমো মোড)। শীঘ্রই রেসিপি তৈরি করবে কৃত্রিম বুদ্ধিমত্তা (AI)।",
    piede: "আজ কী রান্না করব? · স্কুল প্রকল্প ২০২৬"
  }
};

// Nome del testo per ogni dieta (per i badge delle ricette)
const CHIAVI_DIETE = {
  "vegetariana": "dietaVegetariana",
  "vegana": "dietaVegana",
  "halal": "dietaHalal",
  "senza-glutine": "dietaSenzaGlutine"
};

/* ---------------------------------------------------------
   Lingua attuale
   --------------------------------------------------------- */

function leggiLinguaSalvata() {
  try {
    return localStorage.getItem("lingua");
  } catch (errore) {
    return null;
  }
}

function salvaLingua(lingua) {
  try {
    localStorage.setItem("lingua", lingua);
  } catch (errore) {
    // Se non si può salvare, la lingua resta scelta fino alla chiusura
  }
}

// Prima volta: la lingua del browser, se è una delle nostre; altrimenti italiano
function linguaIniziale() {
  const salvata = leggiLinguaSalvata();
  if (LINGUE.includes(salvata)) return salvata;
  const browser = (navigator.language || "it").slice(0, 2).toLowerCase();
  return LINGUE.includes(browser) ? browser : "it";
}

let linguaAttuale = linguaIniziale();

// t("chiave") restituisce il testo nella lingua attuale.
// Se il testo è una funzione (es. minuti), le passa gli argomenti.
function t(chiave, valore) {
  const testo = TESTI[linguaAttuale][chiave] ?? TESTI.it[chiave];
  return typeof testo === "function" ? testo(valore) : testo;
}

/* ---------------------------------------------------------
   Scrivere i testi nella pagina
   --------------------------------------------------------- */

function applicaLingua(lingua) {
  linguaAttuale = lingua;
  document.documentElement.lang = lingua;
  document.title = t("titoloApp");

  // data-emoji (facoltativo) mette un'emoji prima del testo, es. "🌱 Vegana"
  document.querySelectorAll("[data-testo]").forEach(function (el) {
    const emoji = el.dataset.emoji ? el.dataset.emoji + " " : "";
    el.textContent = emoji + t(el.dataset.testo);
  });
  document.querySelectorAll("[data-testo-placeholder]").forEach(function (el) {
    el.placeholder = t(el.dataset.testoPlaceholder);
  });
  document.querySelectorAll("[data-testo-aria-label]").forEach(function (el) {
    el.setAttribute("aria-label", t(el.dataset.testoAriaLabel));
  });
  document.querySelectorAll("[data-testo-title]").forEach(function (el) {
    el.title = t(el.dataset.testoTitle);
  });

  // Suggerimenti rapidi: emoji + nome nella lingua scelta
  document.querySelectorAll(".chip").forEach(function (chip) {
    const nome = TESTI[lingua].chip[chip.dataset.chiave];
    chip.dataset.ingrediente = nome;
    chip.textContent = chip.dataset.emoji + " " + nome;
  });

  // Titolo della copertina (copertina.js lo divide in lettere)
  const titolo = document.querySelector("#copertina [data-split]");
  if (titolo) titolo.setAttribute("data-split", t("titoloApp"));

  // Pulsanti IT / EN / BN: quello attivo è "premuto"
  document.querySelectorAll("[data-lingua]").forEach(function (bottone) {
    bottone.setAttribute("aria-pressed", String(bottone.dataset.lingua === lingua));
  });

  // Avvisiamo gli altri file (app.js, copertina.js, tema.js)
  document.dispatchEvent(new CustomEvent("linguacambiata", { detail: lingua }));
}

// Clic su IT / EN / BN
document.querySelectorAll("[data-lingua]").forEach(function (bottone) {
  bottone.addEventListener("click", function () {
    const lingua = bottone.dataset.lingua;
    if (lingua === linguaAttuale) return;
    salvaLingua(lingua);
    applicaLingua(lingua);
  });
});

// Testi iniziali (prima che copertina.js divida il titolo)
applicaLingua(linguaAttuale);
