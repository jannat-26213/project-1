/* =========================================================
   Ricette create dall'AI (Claude di Anthropic)
   ---------------------------------------------------------
   - L'utente scrive la SUA chiave API nella finestra "✨ Ricette AI".
     La chiave NON va mai scritta nei file del progetto: resta solo
     nel browser (sessionStorage, o localStorage se sceglie
     "Ricorda") e viene inviata solo ad Anthropic.
   - Con la chiave, ogni ricerca chiede a Claude 3 ricette diverse,
     nella lingua scelta, con gli ingredienti dell'utente, rispettando
     dieta, allergie e ingredienti da evitare (js/profilo.js).
   - Per sicurezza le ricette dell'AI passano comunque dai controlli
     rispettaDieta e rispettaProfilo, come quelle demo.
   - Se l'AI non funziona (chiave sbagliata, niente internet...)
     l'app mostra una ricetta demo con un avviso.

   Usa l'SDK ufficiale di Anthropic per JavaScript, caricato da un CDN
   solo quando serve (la prima volta che si cerca con l'AI).
   ========================================================= */

const SDK_ANTHROPIC = "https://cdn.jsdelivr.net/npm/@anthropic-ai/sdk@1.14.0/+esm";
const MODELLO_AI = "claude-opus-5-5";
const CHIAVE_STORAGE_AI = "chiaveClaude";

const NOMI_LINGUE = { it: "italiano", en: "English", bn: "বাংলা (Bengali)" };
const DIETE_AI = ["vegetariana", "vegana", "halal", "senza-glutine"];

// La forma esatta della risposta: Claude deve rispettarla (structured outputs)
const SCHEMA_RICETTE = {
  type: "object",
  additionalProperties: false,
  required: ["ricette"],
  properties: {
    ricette: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["nome", "emoji", "tempo", "diete", "allergeni", "ingredienti", "passaggi"],
        properties: {
          nome: { type: "string" },
          emoji: { type: "string" },
          tempo: { type: "integer" },
          diete: { type: "array", items: { type: "string", enum: DIETE_AI } },
          allergeni: { type: "array", items: { type: "string", enum: Object.keys(ALLERGENI) } },
          ingredienti: { type: "array", items: { type: "string" } },
          passaggi: { type: "array", items: { type: "string" } }
        }
      }
    }
  }
};

// ----- Elementi della pagina -----
const finestraAI = document.getElementById("finestra-ai");
const moduloAI = document.getElementById("modulo-ai");
const campoChiaveAI = document.getElementById("chiave-ai");
const casellaRicordaAI = document.getElementById("ricorda-ai");
const bottoneAI = document.getElementById("apri-ai");
const testoBottoneAI = document.getElementById("apri-ai-testo");
const boxCaricamento = document.getElementById("caricamento");
const badgeModalita = document.querySelector(".badge-demo");

/* ---------------------------------------------------------
   La chiave API
   --------------------------------------------------------- */

let chiaveAI = leggiChiaveAI();

function leggiChiaveAI() {
  try {
    return localStorage.getItem(CHIAVE_STORAGE_AI) || sessionStorage.getItem(CHIAVE_STORAGE_AI) || "";
  } catch (errore) {
    return "";
  }
}

function salvaChiaveAI(chiave, ricorda) {
  chiaveAI = chiave;
  clientAI = null;   // nuova chiave → nuovo client
  try {
    localStorage.removeItem(CHIAVE_STORAGE_AI);
    sessionStorage.removeItem(CHIAVE_STORAGE_AI);
    if (chiave) (ricorda ? localStorage : sessionStorage).setItem(CHIAVE_STORAGE_AI, chiave);
  } catch (errore) {
    // Se non si può salvare, la chiave vale finché la pagina resta aperta
  }
}

function aiAttiva() {
  return chiaveAI.length > 0;
}

/* ---------------------------------------------------------
   Chiedere le ricette a Claude
   --------------------------------------------------------- */

let clientAI = null;

async function prendiClientAI() {
  if (!clientAI) {
    const modulo = await import(SDK_ANTHROPIC);
    const Anthropic = modulo.default;
    // dangerouslyAllowBrowser: la chiave è dell'utente stesso e resta nel suo browser
    clientAI = new Anthropic({ apiKey: chiaveAI, dangerouslyAllowBrowser: true });
  }
  return clientAI;
}

// Nomi delle ricette AI già proposte: chiediamo di non ripeterle
let nomiAIVisti = [];

function istruzioniAI() {
  return [
    "Sei il cuoco dell'app \"Cosa cucino oggi?\", un progetto scolastico.",
    "Inventa 3 ricette DIVERSE tra loro (piatti, cucine o cotture diverse) che usino soprattutto gli ingredienti dell'utente.",
    "Puoi aggiungere solo ingredienti di base che quasi tutti hanno: sale, pepe, olio, acqua, spezie comuni, cipolla, aglio.",
    "Le ricette sono per principianti: passaggi brevi e chiari (da 4 a 7), quantità per 2 persone.",
    "Scrivi nome, ingredienti e passaggi nella lingua richiesta. Una sola emoji per ricetta. \"tempo\" è in minuti.",
    "Nel campo \"diete\" metti solo le diete che la ricetta rispetta davvero; in \"allergeni\" TUTTI gli allergeni che contiene, anche quelli nascosti (es. glutine in pane, pasta e salsa di soia; latte in burro e formaggio).",
    "Regole di sicurezza: se l'utente ha allergie o ingredienti da evitare, le ricette NON devono contenerli in nessuna forma. Se una dieta è richiesta, tutte le ricette devono rispettarla.",
    "Se un ingrediente dell'utente non è adatto alla sua dieta o al suo profilo, non usarlo."
  ].join("\n");
}

function richiestaAI(ingredienti, dieta) {
  const righe = [
    "Lingua: " + NOMI_LINGUE[linguaAttuale],
    "Ingredienti che ho: " + ingredienti.join(", ")
  ];
  const diete = [dieta, profilo.dieta].filter(function (d) { return DIETE_AI.includes(d); });
  if (diete.length > 0) righe.push("Dieta obbligatoria: " + [...new Set(diete)].join(" + "));
  if (dieta === "veloce") righe.push("Ogni ricetta deve essere pronta in meno di 15 minuti.");
  const allergie = [...allergeniDaEvitare()];
  if (allergie.length > 0) righe.push("Allergie (vietato in qualsiasi forma): " + allergie.join(", "));
  if (profilo.evita.length > 0) righe.push("Ingredienti che non mangio: " + profilo.evita.join(", "));
  if (nomiAIVisti.length > 0) righe.push("Non ripetere queste ricette che ho già visto: " + nomiAIVisti.join("; "));
  return righe.join("\n");
}

// Un errore con il nome del testo da mostrare (vedi js/lingue.js)
function erroreAI(chiave) {
  const errore = new Error(chiave);
  errore.chiaveTesto = chiave;
  return errore;
}

async function chiediRicette(ingredienti, dieta) {
  const client = await prendiClientAI();
  const risposta = await client.beta.messages.create({
    model: MODELLO_AI,
    max_tokens: 16000,
    // Se il modello rifiuta, l'API riprova da sola con un altro modello
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: {
      effort: "low",   // ricette semplici: risposta più veloce ed economica
      format: { type: "json_schema", schema: SCHEMA_RICETTE }
    },
    system: istruzioniAI(),
    messages: [{ role: "user", content: richiestaAI(ingredienti, dieta) }]
  });

  if (risposta.stop_reason === "refusal") throw erroreAI("erroreAIRifiuto");
  if (risposta.stop_reason === "max_tokens") throw erroreAI("erroreAIGenerico");
  const blocco = risposta.content.find(function (b) { return b.type === "text"; });
  if (!blocco) throw erroreAI("erroreAIGenerico");

  let dati;
  try {
    dati = JSON.parse(blocco.text);
  } catch (errore) {
    throw erroreAI("erroreAIGenerico");
  }
  const numero = Date.now();
  return dati.ricette.map(function (r, i) {
    const testo = { nome: r.nome, ingredienti: r.ingredienti, passaggi: r.passaggi };
    return {
      id: "ai-" + numero + "-" + i,
      ai: true,
      emoji: r.emoji || "🍽️",
      foto: null,
      tempo: r.tempo,
      diete: r.diete.filter(function (d) { return DIETE_AI.includes(d); }),
      allergeni: r.allergeni,
      // Per la ricerca e i ✓: le parole degli ingredienti
      parole: r.ingredienti.join(" ").split(/[\s',()./]+/).filter(function (p) { return p.length > 2; }),
      testo: testo
    };
  });
}

// Da un errore dell'SDK al messaggio giusto per l'utente
function chiaveErroreAI(errore) {
  if (errore.chiaveTesto) return errore.chiaveTesto;
  const Anthropic = clientAI && clientAI.constructor;
  if (Anthropic && errore instanceof Anthropic.AuthenticationError) return "erroreAIChiave";
  if (Anthropic && errore instanceof Anthropic.PermissionDeniedError) return "erroreAIChiave";
  if (Anthropic && errore instanceof Anthropic.RateLimitError) return "erroreAILimite";
  if (Anthropic && errore instanceof Anthropic.APIConnectionError) return "erroreAIRete";
  if (Anthropic && errore instanceof Anthropic.APIError) return "erroreAIGenerico";
  // L'SDK non si è caricato (niente internet)
  return "erroreAIRete";
}

/* ---------------------------------------------------------
   Ricerca con l'AI (chiamata da eseguiRicerca in app.js)
   --------------------------------------------------------- */

let numeroRichiestaAI = 0;

function mostraCaricamento(attivo) {
  boxCaricamento.hidden = !attivo;
  if (attivo) {
    boxVuoto.hidden = true;
    boxRicetta.hidden = true;
  }
}

async function cercaConAI(ingredienti, dieta) {
  // Se l'utente cerca di nuovo prima della risposta, vale solo l'ultima ricerca
  const numero = ++numeroRichiestaAI;
  mostraCaricamento(true);
  try {
    const ricette = await chiediRicette(ingredienti, dieta);
    if (numero !== numeroRichiestaAI) return;
    // Doppio controllo di sicurezza, come per le ricette demo
    const sicure = ricette.filter(function (r) { return rispettaDieta(r, dieta) && rispettaProfilo(r); });
    mostraCaricamento(false);
    if (sicure.length === 0) {
      mostraRisultatiDemo(dieta, "erroreAIGenerico");
      return;
    }
    nomiAIVisti = sicure.map(function (r) { return r.testo.nome; }).concat(nomiAIVisti).slice(0, 12);
    avvisoAI = null;
    risultati = sicure.map(function (r) {
      return { ricetta: r, punti: contaCorrispondenze(r, ingredienti) };
    });
    posizione = 0;
    mostraRicetta(risultati[posizione]);
  } catch (errore) {
    if (numero !== numeroRichiestaAI) return;
    mostraCaricamento(false);
    mostraRisultatiDemo(dieta, chiaveErroreAI(errore));
  }
}

/* ---------------------------------------------------------
   Mostrare lo stato dell'AI nella pagina
   --------------------------------------------------------- */

function aggiornaStatoAI() {
  const attiva = aiAttiva();
  testoBottoneAI.textContent = t(attiva ? "aiAccesa" : "aiSpenta");
  bottoneAI.classList.toggle("ai-bottone--attiva", attiva);
  // Badge in alto: "Modalità demo" oppure "✨ AI attiva"
  badgeModalita.dataset.testo = attiva ? "aiBadgeAttiva" : "demo";
  badgeModalita.textContent = t(badgeModalita.dataset.testo);
  badgeModalita.classList.toggle("badge-demo--ai", attiva);
}

bottoneAI.addEventListener("click", function () {
  campoChiaveAI.value = chiaveAI;
  let ricordata = false;
  try { ricordata = Boolean(localStorage.getItem(CHIAVE_STORAGE_AI)); } catch (errore) { /* niente */ }
  casellaRicordaAI.checked = ricordata;
  document.getElementById("errore-ai").hidden = true;
  finestraAI.showModal();
});

document.getElementById("chiudi-ai").addEventListener("click", function () {
  finestraAI.close();
});

finestraAI.addEventListener("click", function (evento) {
  if (evento.target === finestraAI) finestraAI.close();
});

moduloAI.addEventListener("submit", function (evento) {
  const chiave = campoChiaveAI.value.trim();
  if (!chiave) {
    evento.preventDefault();   // la finestra resta aperta
    const box = document.getElementById("errore-ai");
    box.textContent = t("aiChiaveVuota");
    box.hidden = false;
    campoChiaveAI.focus();
    return;
  }
  salvaChiaveAI(chiave, casellaRicordaAI.checked);
  aggiornaStatoAI();
});

document.getElementById("spegni-ai").addEventListener("click", function () {
  salvaChiaveAI("", false);
  aggiornaStatoAI();
  finestraAI.close();
});

document.addEventListener("linguacambiata", aggiornaStatoAI);

aggiornaStatoAI();
