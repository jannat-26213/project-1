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
    aiSpenta: "✨ AI: spenta",
    aiAccesa: "✨ AI: accesa",
    aiBadgeAttiva: "✨ AI attiva",
    aiTitolo: "✨ Ricette con l'AI",
    aiIntro: "Con una chiave API di Claude (Anthropic) l'app inventa ricette nuove ogni volta, con quello che hai, rispettando la dieta e le allergie del tuo profilo.",
    aiChiave: "Chiave API di Claude",
    aiRicorda: "Ricorda la chiave su questo dispositivo",
    aiNota: "🔒 La chiave resta nel tuo browser e viene inviata solo ad Anthropic. Non scriverla mai nei file del progetto. Ogni ricerca costa qualche centesimo.",
    aiSalva: "Attiva l'AI",
    aiSpegni: "Spegni e cancella la chiave",
    aiChiaveVuota: "Scrivi la chiave API.",
    aiCaricamento: "✨ Sto inventando 3 ricette per te…",
    aiCaricamentoTesto: "Ci vogliono pochi secondi.",
    aiBadge: "✨ Creata dall'AI",
    erroreAIChiave: "La chiave API non funziona: controllala in “✨ AI”.",
    erroreAILimite: "Troppe richieste all'AI: aspetta un minuto e riprova.",
    erroreAIRete: "Non riesco a contattare l'AI: controlla internet.",
    erroreAIRifiuto: "L'AI non ha potuto rispondere a questa richiesta.",
    erroreAIGenerico: "L'AI non ha funzionato questa volta.",
    avvisoDemoDopoErrore: function (messaggio) { return "⚠️ " + messaggio + " Ecco una ricetta di esempio."; },
    profiloBreve: "Profilo",
    profilo: "Il mio profilo",
    profiloApri: "Apri il mio profilo: allergie e dieta",
    profiloIntro: "Dicci cosa non puoi mangiare: queste ricette non ti verranno mai proposte.",
    profiloDieta: "La mia dieta",
    profiloAllergie: "Allergie e intolleranze",
    allergeneGlutine: "Glutine",
    allergeneLatte: "Latte e latticini",
    allergeneUova: "Uova",
    allergenePesce: "Pesce",
    allergeneCrostacei: "Crostacei",
    allergeneFruttaGuscio: "Frutta a guscio",
    allergeneArachidi: "Arachidi",
    allergeneSoia: "Soia",
    allergeneSesamo: "Sesamo",
    profiloEvita: "Altri ingredienti che non mangi",
    profiloEvitaSegnaposto: "es. melanzane, funghi",
    profiloEvitaAiuto: "Separali con una virgola. Puoi scriverli in italiano, inglese o bengalese.",
    profiloNota: "⚠️ Il profilo è salvato solo su questo dispositivo. Controlla sempre le etichette: questa app non sostituisce il parere del medico.",
    profiloSalva: "Salva",
    profiloCancella: "Cancella tutto",
    profiloChiudi: "Chiudi",
    profiloModifica: "Modifica",
    profiloNiente: "niente",
    adattaProfilo: "🛡️ Ok per il tuo profilo",
    erroreProfilo: "Nessuna ricetta va bene con il tuo profilo e questa dieta. Prova un'altra dieta o modifica il profilo.",
    avvisoProfilo: function (lista) { return "⚠️ Non usiamo " + lista + ": è nel tuo profilo."; },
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
    variantiTitolo: "Altre idee con i tuoi ingredienti",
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
    aiSpenta: "✨ AI: off",
    aiAccesa: "✨ AI: on",
    aiBadgeAttiva: "✨ AI on",
    aiTitolo: "✨ Recipes with AI",
    aiIntro: "With a Claude API key (Anthropic) the app invents new recipes every time, with what you have, following the diet and allergies in your profile.",
    aiChiave: "Claude API key",
    aiRicorda: "Remember the key on this device",
    aiNota: "🔒 The key stays in your browser and is sent only to Anthropic. Never write it in the project files. Each search costs a few cents.",
    aiSalva: "Turn on AI",
    aiSpegni: "Turn off and delete the key",
    aiChiaveVuota: "Please enter the API key.",
    aiCaricamento: "✨ Inventing 3 recipes for you…",
    aiCaricamentoTesto: "It only takes a few seconds.",
    aiBadge: "✨ Made by AI",
    erroreAIChiave: "The API key doesn't work: check it in “✨ AI”.",
    erroreAILimite: "Too many AI requests: wait a minute and try again.",
    erroreAIRete: "Can't reach the AI: check your internet connection.",
    erroreAIRifiuto: "The AI couldn't answer this request.",
    erroreAIGenerico: "The AI didn't work this time.",
    avvisoDemoDopoErrore: function (messaggio) { return "⚠️ " + messaggio + " Here's an example recipe."; },
    profiloBreve: "Profile",
    profilo: "My profile",
    profiloApri: "Open my profile: allergies and diet",
    profiloIntro: "Tell us what you can't eat: those recipes will never be suggested to you.",
    profiloDieta: "My diet",
    profiloAllergie: "Allergies and intolerances",
    allergeneGlutine: "Gluten",
    allergeneLatte: "Milk and dairy",
    allergeneUova: "Eggs",
    allergenePesce: "Fish",
    allergeneCrostacei: "Shellfish",
    allergeneFruttaGuscio: "Tree nuts",
    allergeneArachidi: "Peanuts",
    allergeneSoia: "Soy",
    allergeneSesamo: "Sesame",
    profiloEvita: "Other ingredients you don't eat",
    profiloEvitaSegnaposto: "e.g. aubergine, mushrooms",
    profiloEvitaAiuto: "Separate them with a comma. You can write them in English, Italian or Bengali.",
    profiloNota: "⚠️ Your profile is saved only on this device. Always check the labels: this app doesn't replace a doctor's advice.",
    profiloSalva: "Save",
    profiloCancella: "Clear all",
    profiloChiudi: "Close",
    profiloModifica: "Edit",
    profiloNiente: "no",
    adattaProfilo: "🛡️ Fits your profile",
    erroreProfilo: "No recipe fits your profile and this diet. Try another diet or edit your profile.",
    avvisoProfilo: function (lista) { return "⚠️ We won't use " + lista + ": it's in your profile."; },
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
    variantiTitolo: "More ideas with your ingredients",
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
    aiSpenta: "✨ AI: বন্ধ",
    aiAccesa: "✨ AI: চালু",
    aiBadgeAttiva: "✨ AI চালু",
    aiTitolo: "✨ AI দিয়ে রেসিপি",
    aiIntro: "Claude (Anthropic)-এর API কী দিলে অ্যাপটি প্রতিবার আপনার উপকরণ দিয়ে নতুন রেসিপি বানাবে, আপনার প্রোফাইলের খাদ্যাভ্যাস আর অ্যালার্জি মেনে।",
    aiChiave: "Claude API কী",
    aiRicorda: "এই ডিভাইসে কী মনে রাখুন",
    aiNota: "🔒 কী শুধু আপনার ব্রাউজারে থাকে আর শুধু Anthropic-এ পাঠানো হয়। প্রকল্পের ফাইলে কখনো লিখবেন না। প্রতিটি খোঁজে কয়েক সেন্ট খরচ হয়।",
    aiSalva: "AI চালু করুন",
    aiSpegni: "বন্ধ করুন ও কী মুছুন",
    aiChiaveVuota: "API কী লিখুন।",
    aiCaricamento: "✨ আপনার জন্য ৩টি রেসিপি বানাচ্ছি…",
    aiCaricamentoTesto: "মাত্র কয়েক সেকেন্ড লাগবে।",
    aiBadge: "✨ AI-এর তৈরি",
    erroreAIChiave: "API কী কাজ করছে না: “✨ AI”-তে দেখে নিন।",
    erroreAILimite: "AI-তে অনেক বেশি অনুরোধ: এক মিনিট পর আবার চেষ্টা করুন।",
    erroreAIRete: "AI-এর সাথে যোগাযোগ হচ্ছে না: ইন্টারনেট দেখুন।",
    erroreAIRifiuto: "AI এই অনুরোধের উত্তর দিতে পারেনি।",
    erroreAIGenerico: "এবার AI কাজ করেনি।",
    avvisoDemoDopoErrore: function (messaggio) { return "⚠️ " + messaggio + " এখানে একটি উদাহরণ রেসিপি।"; },
    profiloBreve: "প্রোফাইল",
    profilo: "আমার প্রোফাইল",
    profiloApri: "আমার প্রোফাইল খুলুন: অ্যালার্জি ও খাদ্যাভ্যাস",
    profiloIntro: "আপনি কী খেতে পারেন না বলুন: এমন রেসিপি আর কখনো দেখানো হবে না।",
    profiloDieta: "আমার খাদ্যাভ্যাস",
    profiloAllergie: "অ্যালার্জি ও অসহিষ্ণুতা",
    allergeneGlutine: "গ্লুটেন",
    allergeneLatte: "দুধ ও দুগ্ধজাত",
    allergeneUova: "ডিম",
    allergenePesce: "মাছ",
    allergeneCrostacei: "চিংড়ি ও কাঁকড়া",
    allergeneFruttaGuscio: "বাদাম",
    allergeneArachidi: "চিনাবাদাম",
    allergeneSoia: "সয়া",
    allergeneSesamo: "তিল",
    profiloEvita: "আর যেসব উপকরণ আপনি খান না",
    profiloEvitaSegnaposto: "যেমন বেগুন, মাশরুম",
    profiloEvitaAiuto: "কমা দিয়ে আলাদা করুন। বাংলা, ইংরেজি বা ইতালীয় – যেকোনো ভাষায় লিখতে পারেন।",
    profiloNota: "⚠️ প্রোফাইল শুধু এই ডিভাইসেই সেভ থাকে। সবসময় লেবেল দেখে নিন: এই অ্যাপ ডাক্তারের পরামর্শের বিকল্প নয়।",
    profiloSalva: "সেভ করুন",
    profiloCancella: "সব মুছুন",
    profiloChiudi: "বন্ধ করুন",
    profiloModifica: "বদলান",
    profiloNiente: "বাদ",
    adattaProfilo: "🛡️ আপনার প্রোফাইলের উপযোগী",
    erroreProfilo: "আপনার প্রোফাইল আর এই খাদ্যাভ্যাসের সাথে মেলে এমন কোনো রেসিপি নেই। অন্য খাদ্যাভ্যাস বেছে নিন বা প্রোফাইল বদলান।",
    avvisoProfilo: function (lista) { return "⚠️ " + lista + " ব্যবহার করা হবে না: এটি আপনার প্রোফাইলে আছে।"; },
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
    variantiTitolo: "আপনার উপকরণ দিয়ে আরও আইডিয়া",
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
