/* =========================================================
   Cosa cucino oggi? – Logica principale
   ---------------------------------------------------------
   Per ora l'app è in MODALITÀ DEMO: cerca la ricetta più
   adatta tra quelle in js/ricette-demo.js.
   I testi nelle 3 lingue arrivano da js/lingue.js (funzione t).
   Il profilo (allergie, dieta, ingredienti da evitare) è in
   js/profilo.js (funzione rispettaProfilo).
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
const boxVarianti = document.getElementById("varianti");
const listaVarianti = document.getElementById("varianti-lista");

// Ricette trovate nell'ultima ricerca (per "Un'altra idea")
let risultati = [];
let posizione = 0;
let ingredientiUtente = [];
// Ingredienti scritti ma vietati dal profilo (es. "uova" per chi è allergico)
let ingredientiVietati = [];
// Se l'AI non ha funzionato: nome del messaggio da mostrare sopra la ricetta demo
let avvisoAI = null;

// Ricette viste di recente (le ultime prima). A parità di punti
// proponiamo prima quelle NON viste, così non esce sempre la stessa.
const MAX_VISTE = 10;
let ricetteViste = leggiViste();

function leggiViste() {
  try {
    const dati = JSON.parse(localStorage.getItem("ricetteViste"));
    return Array.isArray(dati) ? dati.filter(function (id) { return typeof id === "string"; }) : [];
  } catch (errore) {
    return [];
  }
}

function segnaComeVista(id) {
  ricetteViste = [id].concat(ricetteViste.filter(function (x) { return x !== id; })).slice(0, MAX_VISTE);
  try {
    localStorage.setItem("ricetteViste", JSON.stringify(ricetteViste));
  } catch (errore) {
    // Non importa: vale finché la pagina resta aperta
  }
}

// 0 = mai vista (o vista tanto tempo fa), più alto = vista più di recente
function quantoRecente(id) {
  const i = ricetteViste.indexOf(id);
  return i === -1 ? 0 : MAX_VISTE - i;
}

// Chiave del messaggio di errore mostrato (per tradurlo se cambia la lingua)
let erroreMostrato = null;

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

// Riduce la parola alla sua "radice", così singolare e plurale
// vengono riconosciuti come uguali:
// "pomodori" e "pomodoro" → "pomodor", "eggs" e "egg" → "egg"
function radice(parola) {
  // Plurale inglese con la "s" finale (ma non "ss")
  if (parola.length > 3 && parola.endsWith("s") && !parola.endsWith("ss")) {
    parola = parola.slice(0, -1);
  }
  // Ultima vocale (italiano e inglese)
  if (parola.length > 3 && /[aeiou]$/.test(parola)) {
    parola = parola.slice(0, -1);
  }
  return parola;
}

// Quante lettere bisogna cambiare per passare da una parola all'altra?
// "chiken" → "chicken" = 1 (manca una "c"). Serve per perdonare i piccoli errori.
function distanza(a, b) {
  let riga = Array.from({ length: b.length + 1 }, function (_, j) { return j; });
  for (let i = 1; i <= a.length; i++) {
    const nuova = [i];
    for (let j = 1; j <= b.length; j++) {
      const costo = a[i - 1] === b[j - 1] ? 0 : 1;
      nuova[j] = Math.min(riga[j] + 1, nuova[j - 1] + 1, riga[j - 1] + costo);
    }
    riga = nuova;
  }
  return riga[b.length];
}

// Vero se una delle parole di "testo" comincia con "pezzo"
// es. ("petto di poll", "poll") → vero; ("cipoll", "poll") → falso
function iniziaUnaParola(testo, pezzo) {
  return testo.split(/\s+/).some(function (parola) {
    return parola.startsWith(pezzo);
  });
}

// Vero se l'ingrediente scritto dall'utente corrisponde alla parola
function corrisponde(ingrediente, parola) {
  const a = radice(normalizza(ingrediente));
  const b = radice(normalizza(parola));
  if (a === b) return true;
  // "petto di pollo" contiene "poll"; "pomodorini" comincia con "pomodor".
  // Solo all'inizio di una parola: "cipolla" NON contiene il pollo!
  if (b.length >= 4 && iniziaUnaParola(a, b)) return true;
  if (a.length >= 4 && iniziaUnaParola(b, a)) return true;
  // Piccoli errori di battitura: 1 lettera sbagliata nelle parole lunghe
  // (es. "chiken" = "chicken", "মুরগী" = "মুরগি"), 2 in quelle molto lunghe.
  // Le parole corte devono essere esatte, sennò "pollo" e "polpo" sarebbero uguali.
  const corta = Math.min(a.length, b.length);
  if (corta >= 5 && distanza(a, b) <= (corta >= 8 ? 2 : 1)) return true;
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

// Ingredienti "principali" (carne, pesce, uova, legumi): sono quelli attorno
// a cui si sceglie il piatto, quindi valgono di più degli altri.
// Così con "pollo, pane" esce una ricetta con il pollo, non la bruschetta.
const INGREDIENTI_PRINCIPALI = [
  "pollo", "chicken", "মুরগি", "চিকেন",
  "tonno", "tuna", "টুনা", "pesce", "fish", "মাছ",
  "guanciale", "pancetta", "bacon", "pork", "বেকন",
  "uova", "egg", "ডিম",
  "ceci", "chickpea", "ছোলা", "কাবুলি",
  "lenticchie", "lentil", "মসুর"
];
const PESO_PRINCIPALE = 3;   // un ingrediente principale vale 3 punti, gli altri 1

function eIngredientePrincipale(ingrediente) {
  return INGREDIENTI_PRINCIPALI.some(function (parola) {
    return corrisponde(ingrediente, parola);
  });
}

// Quanti punti fa questa ricetta con gli ingredienti dell'utente?
function contaCorrispondenze(ricetta, ingredienti) {
  let punti = 0;
  for (const ingrediente of ingredienti) {
    const trovato = ricetta.parole.some(function (parola) {
      return corrisponde(ingrediente, parola);
    });
    if (trovato) {
      punti += eIngredientePrincipale(ingrediente) ? PESO_PRINCIPALE : 1;
    }
  }
  return punti;
}

// Restituisce le ricette ordinate dalla più adatta alla meno adatta.
// Le ricette che non vanno bene per il profilo (allergie!) non entrano mai.
function cercaRicette(ingredienti, dieta) {
  return RICETTE_DEMO
    .filter(function (ricetta) { return rispettaDieta(ricetta, dieta) && rispettaProfilo(ricetta); })
    .map(function (ricetta) {
      return { ricetta: ricetta, punti: contaCorrispondenze(ricetta, ingredienti) };
    })
    .sort(function (x, y) {
      // 1) Prima chi usa più ingredienti
      if (y.punti !== x.punti) return y.punti - x.punti;
      // 2) A parità di punti, prima quelle che non hai visto di recente
      const vista = quantoRecente(x.ricetta.id) - quantoRecente(y.ricetta.id);
      if (vista !== 0) return vista;
      // 3) Poi la ricetta più semplice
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
  elemento.append(t("foto"), link, " · " + foto.licenza);
}

// Mostra la foto del piatto; se manca o non si carica, mostra l'emoji
function mostraFoto(ricetta, nome) {
  elEmoji.textContent = ricetta.emoji;
  if (ricetta.foto) {
    elFigura.classList.remove("senza-foto");
    elFoto.src = ricetta.foto.file;
    elFoto.alt = t("fotoAlt") + nome;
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

// animazione = false quando cambia solo la lingua
function mostraRicetta(risultato, animazione = true) {
  const ricetta = risultato.ricetta;
  // Nome, ingredienti e passaggi nella lingua scelta
  // (le ricette dell'AI hanno un solo testo, nella lingua della ricerca)
  const testo = ricetta[linguaAttuale] || ricetta.testo || ricetta.it;

  // Avvisi: ingredienti vietati dal profilo, oppure nessun ingrediente usato
  const avvisi = [];
  if (avvisoAI) {
    avvisi.push(t("avvisoDemoDopoErrore", t(avvisoAI)));
  }
  if (ingredientiVietati.length > 0) {
    avvisi.push(t("avvisoProfilo", ingredientiVietati.join(", ")));
  }
  if (risultato.punti === 0) {
    avvisi.push(t("avvisoNessuna"));
  }
  elAvviso.textContent = avvisi.join(" ");
  elAvviso.hidden = avvisi.length === 0;

  mostraFoto(ricetta, testo.nome);
  elTempo.textContent = "⏱️ " + t("minuti", ricetta.tempo);
  elNome.textContent = testo.nome;

  // Badge colorati delle diete (es. classe "badge badge--vegana")
  elEtichette.replaceChildren();
  for (const dieta of ricetta.diete) {
    elEtichette.appendChild(creaElemento("li", t(CHIAVI_DIETE[dieta]), "badge badge--" + dieta));
  }
  // Badge in più: ricetta inventata dall'AI
  if (ricetta.ai) {
    elEtichette.appendChild(creaElemento("li", t("aiBadge"), "badge badge--ai"));
  }
  // Badge in più: la ricetta è stata controllata con il profilo
  if (profiloAttivo()) {
    elEtichette.appendChild(creaElemento("li", t("adattaProfilo"), "badge badge--profilo"));
  }
  elEtichette.hidden = elEtichette.children.length === 0;

  // Ingredienti: ✓ per quelli che l'utente ha già
  elIngredienti.replaceChildren();
  let quantiNeHai = 0;
  for (const voce of testo.ingredienti) {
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
  for (const passo of testo.passaggi) {
    elPassaggi.appendChild(creaElemento("li", passo));
  }

  // Il pulsante "Un'altra idea" serve solo se ci sono altre ricette
  bottoneAltraIdea.hidden = risultati.length < 2;
  mostraVarianti();
  if (!ricetta.ai) segnaComeVista(ricetta.id);

  // Mostra la ricetta con una piccola animazione
  boxVuoto.hidden = true;
  boxRicetta.hidden = false;
  if (animazione) {
    boxRicetta.classList.remove("appare");
    void boxRicetta.offsetWidth; // fa ripartire l'animazione
    boxRicetta.classList.add("appare");
  }
}

// Le altre ricette che usano almeno uno degli ingredienti scritti,
// come piccole schede con foto: un clic e si apre quella ricetta.
function mostraVarianti() {
  listaVarianti.replaceChildren();
  risultati.forEach(function (risultato, indice) {
    if (indice === posizione || risultato.punti === 0) return;
    const ricetta = risultato.ricetta;
    const testo = ricetta[linguaAttuale] || ricetta.testo || ricetta.it;

    const bottone = document.createElement("button");
    bottone.type = "button";
    bottone.className = "variante";
    if (ricetta.foto) {
      const img = document.createElement("img");
      img.src = ricetta.foto.file;
      img.alt = "";
      img.loading = "lazy";
      img.width = 320;
      img.height = 200;
      img.className = "variante__foto";
      bottone.appendChild(img);
    } else {
      bottone.appendChild(creaElemento("span", ricetta.emoji, "variante__foto variante__foto--emoji"));
    }
    bottone.appendChild(creaElemento("span", testo.nome, "variante__nome"));
    bottone.appendChild(creaElemento("span", "⏱️ " + t("minuti", ricetta.tempo), "variante__tempo"));
    bottone.addEventListener("click", function () {
      posizione = indice;
      mostraRicetta(risultati[posizione]);
      sezioneRisultato.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const voce = document.createElement("li");
    voce.appendChild(bottone);
    listaVarianti.appendChild(voce);
  });
  boxVarianti.hidden = listaVarianti.children.length === 0;
}

// chiave = nome del testo in js/lingue.js, es. "erroreVuoto"
// conFocus = false per non aprire la tastiera del telefono (es. errori della voce)
function mostraErrore(chiave, conFocus = true) {
  erroreMostrato = chiave;
  boxErrore.textContent = t(chiave);
  boxErrore.hidden = false;
  campoIngredienti.setAttribute("aria-invalid", "true");
  if (conFocus) campoIngredienti.focus();
}

function nascondiErrore() {
  erroreMostrato = null;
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
  const scritti = leggiIngredienti(campoIngredienti.value);
  if (scritti.length === 0) {
    mostraErrore("erroreVuoto");
    return false;
  }
  nascondiErrore();

  // Gli ingredienti vietati dal profilo non contano nella ricerca
  ingredientiVietati = scritti.filter(vietatoDalProfilo);
  ingredientiUtente = scritti.filter(function (i) { return !ingredientiVietati.includes(i); });

  const dieta = modulo.querySelector('input[name="dieta"]:checked').value;

  // Con la chiave API: ricette nuove dall'AI (js/ai.js). La risposta arriva
  // dopo qualche secondo; intanto si vede "Sto inventando...".
  if (typeof aiAttiva === "function" && aiAttiva()) {
    cercaConAI(ingredientiUtente, dieta);
    return true;
  }
  return mostraRisultatiDemo(dieta, null);
}

// Ricerca tra le ricette demo. chiaveAvviso: errore dell'AI da mostrare
// sopra la ricetta (null se stiamo usando la demo e basta)
function mostraRisultatiDemo(dieta, chiaveAvviso) {
  avvisoAI = chiaveAvviso;
  risultati = cercaRicette(ingredientiUtente, dieta);
  posizione = 0;

  // Nessuna ricetta va bene per il profilo e la dieta scelti
  if (risultati.length === 0) {
    boxRicetta.hidden = true;
    boxVuoto.hidden = false;
    mostraErrore("erroreProfilo", false);
    return false;
  }

  mostraRicetta(risultati[posizione]);
  return true;
}

// Vero se sullo schermo c'è una ricerca da rifare (ricetta o "nessuna ricetta")
function ricercaInCorso() {
  return !boxRicetta.hidden || erroreMostrato === "erroreProfilo" ||
    !document.getElementById("caricamento").hidden;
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
    if (ricercaInCorso()) {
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

// Cambio di lingua: riscriviamo la ricetta e l'errore nella nuova lingua
document.addEventListener("linguacambiata", function () {
  if (!boxRicetta.hidden && risultati.length > 0) {
    mostraRicetta(risultati[posizione], false);
  }
  if (erroreMostrato) {
    boxErrore.textContent = t(erroreMostrato);
  }
});

// Il profilo è cambiato (js/profilo.js): rifacciamo la ricerca, così
// non resta sullo schermo una ricetta con un ingrediente vietato
document.addEventListener("profilocambiato", function () {
  if (ricercaInCorso()) {
    eseguiRicerca();
  }
});
