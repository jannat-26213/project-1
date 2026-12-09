/* =========================================================
   Cosa cucino oggi? – Logica principale
   ---------------------------------------------------------
   Per ora l'app è in MODALITÀ DEMO: cerca la ricetta più
   adatta tra quelle in js/ricette-demo.js.
   Più avanti qui collegheremo l'AI (js/ai.js).
   ========================================================= */

// ----- Elementi della pagina -----
const modulo = document.getElementById("modulo-ricerca");
const campoIngredienti = document.getElementById("ingredienti");
const boxErrore = document.getElementById("errore");
const sezioneRisultato = document.getElementById("risultato");
const boxVuoto = document.getElementById("vuoto");
const boxRicetta = document.getElementById("ricetta");
const elFigura = document.getElementById("ricetta-figura");
const elFoto = document.getElementById("ricetta-foto");
const elEmoji = document.getElementById("ricetta-emoji");
const elTempo = document.getElementById("ricetta-tempo");
const elCredito = document.getElementById("ricetta-credito");
const elAvviso = document.getElementById("ricetta-avviso");
const elNome = document.getElementById("ricetta-nome");
const elEtichette = document.getElementById("ricetta-etichette");
const elIngredienti = document.getElementById("ricetta-ingredienti");
const elLegenda = document.getElementById("ricetta-legenda");
const elPassaggi = document.getElementById("ricetta-passaggi");
const bottoneAltraIdea = document.getElementById("altra-idea");

// Nomi delle diete da mostrare nelle etichette
const NOMI_DIETE = {
  "vegetariana": "Vegetariana",
  "vegana": "Vegana",
  "halal": "Halal",
  "senza-glutine": "Senza glutine"
};

// Ricette trovate nell'ultima ricerca (per "Un'altra idea")
let risultati = [];
let posizione = 0;
let ingredientiUtente = [];

/* ---------------------------------------------------------
   Funzioni di aiuto per confrontare gli ingredienti
   --------------------------------------------------------- */

// "Pomodòri " → "pomodori" (minuscolo, senza accenti e spazi in più)
function normalizza(testo) {
  return testo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim();
}

// Toglie l'ultima vocale: "pomodori" e "pomodoro" → "pomodor"
// così singolare e plurale vengono riconosciuti come uguali.
function radice(parola) {
  if (parola.length > 3 && /[aeiou]$/.test(parola)) {
    return parola.slice(0, -1);
  }
  return parola;
}

// Vero se l'ingrediente scritto dall'utente corrisponde alla parola
function corrisponde(ingrediente, parola) {
  const a = radice(normalizza(ingrediente));
  const b = radice(normalizza(parola));
  if (a === b) return true;
  // "petto di pollo" contiene "poll"; "pomodorini" contiene "pomodor"
  if (b.length >= 4 && a.includes(b)) return true;
  if (a.length >= 4 && b.includes(a)) return true;
  return false;
}

// "uova, zucchine\npomodori" → ["uova", "zucchine", "pomodori"]
function leggiIngredienti(testo) {
  const lista = testo
    .split(/[,;\n]+/)
    .map(normalizza)
    .filter(function (voce) { return voce.length > 0; });
  // Togliamo i doppioni
  return [...new Set(lista)];
}

/* ---------------------------------------------------------
   Ricerca delle ricette
   --------------------------------------------------------- */

function rispettaDieta(ricetta, dieta) {
  if (dieta === "qualsiasi") return true;
  if (dieta === "veloce") return ricetta.tempo < 15;
  // Una ricetta vegana è sempre anche vegetariana
  if (dieta === "vegetariana" && ricetta.diete.includes("vegana")) return true;
  return ricetta.diete.includes(dieta);
}

// Quanti ingredienti dell'utente usa questa ricetta?
function contaCorrispondenze(ricetta, ingredienti) {
  let punti = 0;
  for (const ingrediente of ingredienti) {
    const trovato = ricetta.parole.some(function (parola) {
      return corrisponde(ingrediente, parola);
    });
    if (trovato) punti++;
  }
  return punti;
}

// Restituisce le ricette ordinate dalla più adatta alla meno adatta
function cercaRicette(ingredienti, dieta) {
  return RICETTE_DEMO
    .filter(function (ricetta) { return rispettaDieta(ricetta, dieta); })
    .map(function (ricetta) {
      return { ricetta: ricetta, punti: contaCorrispondenze(ricetta, ingredienti) };
    })
    .sort(function (x, y) {
      // Prima chi usa più ingredienti; a parità, la ricetta più semplice
      if (y.punti !== x.punti) return y.punti - x.punti;
      return x.ricetta.parole.length - y.ricetta.parole.length;
    });
}

/* ---------------------------------------------------------
   Mostrare la ricetta nella pagina
   (usiamo textContent e non innerHTML: è più sicuro)
   --------------------------------------------------------- */

function creaElemento(tag, testo, classe) {
  const el = document.createElement(tag);
  el.textContent = testo;
  if (classe) el.className = classe;
  return el;
}

// Scrive "Foto: Autore · Licenza" con il link alla pagina della foto.
// Le foto vengono da Wikimedia Commons: la licenza chiede di citare l'autore.
function scriviCredito(elemento, foto) {
  elemento.replaceChildren();
  if (!foto) return;
  const link = creaElemento("a", foto.autore);
  link.href = foto.link;
  link.target = "_blank";
  link.rel = "noopener";
  elemento.append("Foto: ", link, " · " + foto.licenza);
}

// Mostra la foto del piatto; se manca o non si carica, mostra l'emoji
function mostraFoto(ricetta) {
  elEmoji.textContent = ricetta.emoji;
  if (ricetta.foto) {
    elFigura.classList.remove("senza-foto");
    elFoto.src = ricetta.foto.file;
    elFoto.alt = "Foto del piatto: " + ricetta.nome;
    scriviCredito(elCredito, ricetta.foto);
  } else {
    elFigura.classList.add("senza-foto");
    elFoto.removeAttribute("src");
    elFoto.alt = "";
    scriviCredito(elCredito, null);
  }
}

elFoto.addEventListener("error", function () {
  elFigura.classList.add("senza-foto");
  scriviCredito(elCredito, null);
});

function mostraRicetta(risultato) {
  const ricetta = risultato.ricetta;

  // Avviso se la ricetta non usa nessuno degli ingredienti scritti
  if (risultato.punti === 0) {
    elAvviso.textContent = "Nessuna ricetta usa questi ingredienti, ma ecco comunque un'idea.";
    elAvviso.hidden = false;
  } else {
    elAvviso.hidden = true;
  }

  mostraFoto(ricetta);
  elTempo.textContent = "⏱️ " + ricetta.tempo + " minuti";
  elNome.textContent = ricetta.nome;

  // Badge colorati delle diete (es. classe "badge badge--vegana")
  elEtichette.replaceChildren();
  for (const dieta of ricetta.diete) {
    elEtichette.appendChild(creaElemento("li", NOMI_DIETE[dieta], "badge badge--" + dieta));
  }
  elEtichette.hidden = ricetta.diete.length === 0;

  // Ingredienti: ✓ per quelli che l'utente ha già
  elIngredienti.replaceChildren();
  let quantiNeHai = 0;
  for (const voce of ricetta.ingredienti) {
    const ceLHai = ingredientiUtente.some(function (ingrediente) {
      return voce.split(/[\s',]+/).some(function (parolaVoce) {
        return parolaVoce.length > 2 && corrisponde(ingrediente, parolaVoce);
      });
    });
    if (ceLHai) quantiNeHai++;
    elIngredienti.appendChild(creaElemento("li", voce, ceLHai ? "ce-l-hai" : ""));
  }
  elLegenda.hidden = quantiNeHai === 0;

  // Passaggi
  elPassaggi.replaceChildren();
  for (const passo of ricetta.passaggi) {
    elPassaggi.appendChild(creaElemento("li", passo));
  }

  // Il pulsante "Un'altra idea" serve solo se ci sono altre ricette
  bottoneAltraIdea.hidden = risultati.length < 2;

  // Mostra la ricetta con una piccola animazione
  boxVuoto.hidden = true;
  boxRicetta.hidden = false;
  boxRicetta.classList.remove("appare");
  void boxRicetta.offsetWidth; // fa ripartire l'animazione
  boxRicetta.classList.add("appare");
}

function mostraErrore(messaggio) {
  boxErrore.textContent = messaggio;
  boxErrore.hidden = false;
  campoIngredienti.setAttribute("aria-invalid", "true");
  campoIngredienti.focus();
}

function nascondiErrore() {
  boxErrore.hidden = true;
  campoIngredienti.removeAttribute("aria-invalid");
}

// Su telefono il risultato è sotto il modulo: ci scorriamo sopra
function scorriAlRisultato() {
  if (window.innerWidth < 900) {
    sezioneRisultato.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* ---------------------------------------------------------
   Eventi
   --------------------------------------------------------- */

// Clic su "Trova ricetta"
// Cerca con gli ingredienti e la dieta scelti ADESSO e mostra la prima ricetta.
// Restituisce false se il campo ingredienti è vuoto.
function eseguiRicerca() {
  ingredientiUtente = leggiIngredienti(campoIngredienti.value);
  if (ingredientiUtente.length === 0) {
    mostraErrore("Scrivi almeno un ingrediente.");
    return false;
  }
  nascondiErrore();

  const dieta = modulo.querySelector('input[name="dieta"]:checked').value;
  risultati = cercaRicette(ingredientiUtente, dieta);
  posizione = 0;

  mostraRicetta(risultati[posizione]);
  return true;
}

modulo.addEventListener("submit", function (evento) {
  evento.preventDefault(); // la pagina non si ricarica
  if (eseguiRicerca()) {
    scorriAlRisultato();
  }
});

// Cambio della dieta: se c'è già una ricetta sullo schermo, rifacciamo
// subito la ricerca. Così non resta visibile (né torna con "Un'altra idea")
// una ricetta che non rispetta la nuova dieta.
modulo.querySelectorAll('input[name="dieta"]').forEach(function (filtro) {
  filtro.addEventListener("change", function () {
    if (!boxRicetta.hidden) {
      eseguiRicerca();
    }
  });
});

// Clic su "Un'altra idea": passa alla ricetta successiva
bottoneAltraIdea.addEventListener("click", function () {
  posizione = (posizione + 1) % risultati.length;
  mostraRicetta(risultati[posizione]);
  sezioneRisultato.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Clic su un suggerimento: aggiunge l'ingrediente al campo
document.querySelectorAll(".chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    const nuovo = chip.dataset.ingrediente;
    const attuali = leggiIngredienti(campoIngredienti.value);
    if (!attuali.includes(nuovo)) {
      attuali.push(nuovo);
      campoIngredienti.value = attuali.join(", ");
    }
    nascondiErrore();
    campoIngredienti.focus();
  });
});

// Mentre l'utente scrive, togliamo l'errore
campoIngredienti.addEventListener("input", nascondiErrore);

// Credito della foto del banner, nel piè di pagina
scriviCredito(document.getElementById("credito-banner"), FOTO_BANNER);
