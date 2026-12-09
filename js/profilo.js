/* =========================================================
   Il mio profilo: allergie, dieta e ingredienti da evitare
   ---------------------------------------------------------
   L'utente apre "👤 Profilo" e sceglie una volta sola:
   - la sua dieta (es. vegana)
   - le allergie (glutine, uova, latte...)
   - altri ingredienti che non mangia (es. melanzane)
   Da quel momento le ricette che non vanno bene NON escono mai,
   qualunque cosa scriva nella ricerca.

   Il profilo è salvato con localStorage, quindi resta solo su
   questo dispositivo (non c'è un vero account con password:
   servirebbe un server).

   Usa rispettaDieta, normalizza, radice e corrisponde di app.js:
   vengono chiamate solo dopo, quando la pagina è già caricata.
   ========================================================= */

const CHIAVE_PROFILO = "profilo";
const DIETE_PROFILO = ["qualsiasi", "vegetariana", "vegana", "halal", "senza-glutine"];

// Allergeni: nome del testo in js/lingue.js e parole che li indicano
// nelle 3 lingue. Se l'utente scrive "latte" o "দুধ" tra gli ingredienti
// da evitare, è come se avesse spuntato "Latte e latticini".
const ALLERGENI = {
  "glutine":       { testo: "allergeneGlutine",      parole: ["glutine", "gluten", "frumento", "grano", "wheat", "গ্লুটেন", "গম"] },
  "latte":         { testo: "allergeneLatte",        parole: ["latte", "latticini", "lattosio", "milk", "dairy", "lactose", "দুধ"] },
  "uova":          { testo: "allergeneUova",         parole: ["uova", "uovo", "egg", "ডিম"] },
  "pesce":         { testo: "allergenePesce",        parole: ["pesce", "fish", "মাছ"] },
  "crostacei":     { testo: "allergeneCrostacei",    parole: ["crostacei", "gamberi", "shellfish", "shrimp", "prawn", "চিংড়ি", "কাঁকড়া"] },
  "frutta-guscio": { testo: "allergeneFruttaGuscio", parole: ["frutta a guscio", "noci", "mandorle", "nocciole", "nuts", "walnut", "almond", "hazelnut", "বাদাম"] },
  "arachidi":      { testo: "allergeneArachidi",     parole: ["arachidi", "peanut", "চিনাবাদাম"] },
  "soia":          { testo: "allergeneSoia",         parole: ["soia", "soy", "soya", "সয়া"] },
  "sesamo":        { testo: "allergeneSesamo",       parole: ["sesamo", "sesame", "তিল"] }
};

// ----- Elementi della pagina -----
const finestraProfilo = document.getElementById("profilo");
const moduloProfilo = document.getElementById("modulo-profilo");
const campoEvita = document.getElementById("evita");
const bottoneApriProfilo = document.getElementById("apri-profilo");
const pallinoProfilo = document.getElementById("profilo-pallino");
const boxStatoProfilo = document.getElementById("profilo-stato");
const testoStatoProfilo = document.getElementById("profilo-stato-testo");

/* ---------------------------------------------------------
   Leggere e salvare il profilo
   --------------------------------------------------------- */

function profiloVuoto() {
  return { dieta: "qualsiasi", allergeni: [], evita: [] };
}

// Controlliamo bene i dati salvati: potrebbero essere vecchi o rovinati
function leggiProfilo() {
  try {
    const dati = JSON.parse(localStorage.getItem(CHIAVE_PROFILO));
    if (dati && typeof dati === "object") {
      return {
        dieta: DIETE_PROFILO.includes(dati.dieta) ? dati.dieta : "qualsiasi",
        allergeni: Array.isArray(dati.allergeni)
          ? dati.allergeni.filter(function (a) { return a in ALLERGENI; })
          : [],
        evita: Array.isArray(dati.evita)
          ? dati.evita.filter(function (x) { return typeof x === "string" && x.trim(); })
          : []
      };
    }
  } catch (errore) {
    // Niente profilo salvato (o localStorage bloccato)
  }
  return profiloVuoto();
}

function salvaProfilo() {
  try {
    localStorage.setItem(CHIAVE_PROFILO, JSON.stringify(profilo));
  } catch (errore) {
    // Se non si può salvare, il profilo vale finché la pagina resta aperta
  }
}

let profilo = leggiProfilo();

function profiloAttivo() {
  return profilo.dieta !== "qualsiasi" || profilo.allergeni.length > 0 || profilo.evita.length > 0;
}

/* ---------------------------------------------------------
   La ricetta va bene per il profilo?
   --------------------------------------------------------- */

// Tutte le parole degli ingredienti di una ricetta, in tutte e 3 le lingue.
// Le calcoliamo una volta sola per ricetta e le teniamo da parte.
const testiRicette = new Map();

function testoRicetta(ricetta) {
  if (!testiRicette.has(ricetta.id)) {
    const righe = [];
    for (const lingua of LINGUE) {
      if (ricetta[lingua]) righe.push(...ricetta[lingua].ingredienti.map(normalizza));
    }
    // Ricette dell'AI: un solo testo
    if (ricetta.testo) righe.push(...ricetta.testo.ingredienti.map(normalizza));
    righe.push(...ricetta.parole.map(normalizza));
    const parole = new Set();
    for (const riga of righe) {
      for (const parola of riga.split(/[\s',()./]+/)) {
        if (parola.length > 2) parole.add(parola);
      }
    }
    testiRicette.set(ricetta.id, { righe: righe, parole: [...parole] });
  }
  return testiRicette.get(ricetta.id);
}

// Vero se nella ricetta c'è l'ingrediente "voce" (es. "melanzane")
function contieneIngrediente(ricetta, voce) {
  const testo = testoRicetta(ricetta);
  const v = normalizza(voce);
  if (testo.parole.some(function (parola) { return corrisponde(v, parola); })) {
    return true;
  }
  // Più parole, es. "olio d'oliva": cerchiamo la frase intera
  if (/\s/.test(v)) {
    const inizio = " " + radice(v);
    return testo.righe.some(function (riga) { return (" " + riga).includes(inizio); });
  }
  return false;
}

// Gli allergeni a cui corrisponde una parola (es. "egg" → ["uova"])
function allergeniDellaParola(voce) {
  return Object.keys(ALLERGENI).filter(function (chiave) {
    return ALLERGENI[chiave].parole.some(function (parola) { return corrisponde(voce, parola); });
  });
}

// Allergeni spuntati + quelli scritti tra gli ingredienti da evitare
function allergeniDaEvitare() {
  const tutti = new Set(profilo.allergeni);
  for (const voce of profilo.evita) {
    allergeniDellaParola(voce).forEach(function (a) { tutti.add(a); });
  }
  return tutti;
}

// La regola più importante: per sicurezza, se c'è un dubbio la ricetta NON esce
function rispettaProfilo(ricetta) {
  if (!rispettaDieta(ricetta, profilo.dieta)) return false;
  const daEvitare = allergeniDaEvitare();
  if (ricetta.allergeni.some(function (a) { return daEvitare.has(a); })) return false;
  return !profilo.evita.some(function (voce) { return contieneIngrediente(ricetta, voce); });
}

// Vero se l'ingrediente scritto nella ricerca è vietato dal profilo
// (es. ha scritto "uova" ma è allergico alle uova)
function vietatoDalProfilo(ingrediente) {
  const daEvitare = allergeniDaEvitare();
  if (allergeniDellaParola(ingrediente).some(function (a) { return daEvitare.has(a); })) return true;
  return profilo.evita.some(function (voce) { return corrisponde(ingrediente, voce); });
}

/* ---------------------------------------------------------
   Mostrare il profilo nella pagina
   --------------------------------------------------------- */

// Riga sopra la ricerca: "🛡️ Vegana · niente: uova, melanzane  [Modifica]"
function aggiornaStatoProfilo() {
  const attivo = profiloAttivo();
  boxStatoProfilo.hidden = !attivo;
  pallinoProfilo.hidden = !attivo;
  if (!attivo) return;

  const pezzi = [];
  if (profilo.dieta !== "qualsiasi") pezzi.push(t(CHIAVI_DIETE[profilo.dieta]));
  const evitati = profilo.allergeni
    .map(function (a) { return t(ALLERGENI[a].testo).toLocaleLowerCase(linguaAttuale); })
    .concat(profilo.evita);
  if (evitati.length > 0) pezzi.push(t("profiloNiente") + ": " + evitati.join(", "));
  testoStatoProfilo.textContent = pezzi.join(" · ");
}

// Riempie la finestra con il profilo salvato
function riempiModuloProfilo() {
  moduloProfilo.querySelectorAll('input[name="dieta-profilo"]').forEach(function (radio) {
    radio.checked = radio.value === profilo.dieta;
  });
  moduloProfilo.querySelectorAll('input[name="allergeni"]').forEach(function (casella) {
    casella.checked = profilo.allergeni.includes(casella.value);
  });
  campoEvita.value = profilo.evita.join(", ");
}

function apriProfilo() {
  riempiModuloProfilo();
  finestraProfilo.showModal();
}

// Dopo un cambio del profilo rifacciamo la ricerca (se ce n'era una)
function profiloCambiato() {
  salvaProfilo();
  aggiornaStatoProfilo();
  document.dispatchEvent(new CustomEvent("profilocambiato"));
}

/* ---------------------------------------------------------
   Eventi
   --------------------------------------------------------- */

bottoneApriProfilo.addEventListener("click", apriProfilo);
document.getElementById("modifica-profilo").addEventListener("click", apriProfilo);

document.getElementById("chiudi-profilo").addEventListener("click", function () {
  finestraProfilo.close();
});

// Clic fuori dalla finestra (sullo sfondo scuro): chiude senza salvare
finestraProfilo.addEventListener("click", function (evento) {
  if (evento.target === finestraProfilo) finestraProfilo.close();
});

// "Salva" (il modulo ha method="dialog": la finestra si chiude da sola)
moduloProfilo.addEventListener("submit", function () {
  const dietaScelta = moduloProfilo.querySelector('input[name="dieta-profilo"]:checked');
  profilo = {
    dieta: dietaScelta ? dietaScelta.value : "qualsiasi",
    allergeni: [...moduloProfilo.querySelectorAll('input[name="allergeni"]:checked')].map(function (c) {
      return c.value;
    }),
    evita: leggiIngredienti(campoEvita.value)
  };
  profiloCambiato();
});

document.getElementById("cancella-profilo").addEventListener("click", function () {
  profilo = profiloVuoto();
  profiloCambiato();
  finestraProfilo.close();
});

document.addEventListener("linguacambiata", aggiornaStatoProfilo);

aggiornaStatoProfilo();
