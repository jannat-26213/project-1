/* =========================================================
   Ingredienti a voce 🎤
   ---------------------------------------------------------
   Usa il riconoscimento vocale del browser (Web Speech API):
   è gratis e non serve una chiave. Funziona in Chrome, Edge
   e Safari; dove non c'è (es. Firefox) il pulsante resta nascosto.
   Nota: serve internet, e la pagina deve essere su https
   (GitHub Pages va bene) o aperta con Live Server.
   ========================================================= */

const Riconoscimento = window.SpeechRecognition || window.webkitSpeechRecognition;
const bottoneMicrofono = document.getElementById("microfono");
const statoVoce = document.getElementById("stato-voce");

// Lingua del riconoscimento per ogni lingua dell'app
const LINGUE_VOCE = { it: "it-IT", en: "en-US", bn: "bn-BD" };

// Parole che non sono ingredienti: "uova E pomodori", "I have eggs AND bread"
const PAROLE_INUTILI = [
  // italiano
  "e", "ed", "di", "del", "della", "dei", "delle", "il", "lo", "la", "i", "gli", "le",
  "un", "una", "uno", "con", "ho", "poi", "anche", "po", "qualche", "un'", "dell'",
  // inglese
  "and", "the", "a", "an", "some", "of", "with", "i", "have", "got", "also", "few",
  // bengalese
  "আর", "এবং", "ও", "আছে", "আমার", "কিছু", "দিয়ে", "একটু"
];

let ascoltoInCorso = null;

// "uova pomodori e pane" → ["uova", "pomodori", "pane"]
function vocaleInIngredienti(testo) {
  return testo
    .toLowerCase()
    .split(/[\s,.;!?।]+/)
    .filter(function (parola) {
      return parola.length > 0 && !PAROLE_INUTILI.includes(parola);
    });
}

function mostraAscolto(attivo) {
  bottoneMicrofono.setAttribute("aria-pressed", String(attivo));
  statoVoce.hidden = !attivo;
  if (attivo) statoVoce.textContent = t("ascolto");
}

function iniziaAscolto() {
  const ascolto = new Riconoscimento();
  ascolto.lang = LINGUE_VOCE[linguaAttuale];
  ascolto.interimResults = true;   // mostra le parole mentre parli
  ascolto.maxAlternatives = 1;

  let testoFinale = "";
  let erroreVoce = null;

  ascolto.addEventListener("start", function () {
    nascondiErrore();
    mostraAscolto(true);
  });

  // Mentre parli, scriviamo sotto il campo quello che sentiamo
  ascolto.addEventListener("result", function (evento) {
    let provvisorio = "";
    for (let i = evento.resultIndex; i < evento.results.length; i++) {
      const frase = evento.results[i][0].transcript;
      if (evento.results[i].isFinal) {
        testoFinale += frase + " ";
      } else {
        provvisorio += frase;
      }
    }
    statoVoce.textContent = "🎙️ " + (testoFinale + provvisorio).trim();
  });

  ascolto.addEventListener("error", function (evento) {
    erroreVoce = evento.error;
  });

  // Fine dell'ascolto: aggiungiamo gli ingredienti e cerchiamo subito
  ascolto.addEventListener("end", function () {
    ascoltoInCorso = null;
    mostraAscolto(false);

    const nuovi = vocaleInIngredienti(testoFinale);
    if (nuovi.length > 0) {
      const tutti = leggiIngredienti(campoIngredienti.value);
      for (const ingrediente of nuovi) {
        if (!tutti.includes(ingrediente)) tutti.push(ingrediente);
      }
      campoIngredienti.value = tutti.join(", ");
      if (eseguiRicerca()) scorriAlRisultato();
      return;
    }

    // Niente testo: spieghiamo perché (senza aprire la tastiera sul telefono)
    if (erroreVoce === "aborted") return;
    if (erroreVoce === "not-allowed" || erroreVoce === "service-not-allowed") {
      mostraErrore("erroreMicrofono", false);
    } else if (erroreVoce === null || erroreVoce === "no-speech") {
      mostraErrore("erroreNienteVoce", false);
    } else {
      mostraErrore("erroreVoce", false);
    }
  });

  ascoltoInCorso = ascolto;
  try {
    ascolto.start();
  } catch (errore) {
    ascoltoInCorso = null;
    mostraErrore("erroreVoce", false);
  }
}

if (Riconoscimento) {
  // Il browser sa ascoltare: mostriamo il pulsante e cambiamo il suggerimento
  bottoneMicrofono.hidden = false;
  const aiuto = document.querySelector(".aiuto");
  aiuto.dataset.testo = "aiutoVoce";
  aiuto.textContent = t("aiutoVoce");

  bottoneMicrofono.addEventListener("click", function () {
    if (ascoltoInCorso) {
      ascoltoInCorso.stop();   // secondo clic: smetti di ascoltare
    } else {
      iniziaAscolto();
    }
  });

  // Se cambia la lingua mentre ascoltiamo, fermiamo l'ascolto
  document.addEventListener("linguacambiata", function () {
    if (ascoltoInCorso) ascoltoInCorso.abort();
  });
}
