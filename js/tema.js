/* =========================================================
   Tema chiaro / scuro
   ---------------------------------------------------------
   Questo file viene caricato nel <head>, prima della pagina:
   così il tema giusto è attivo subito, senza "lampi".
   La scelta viene ricordata con localStorage.
   ========================================================= */

// Il tema scelto in questa visita (serve se localStorage non funziona)
let temaScelto = null;

// Legge il tema salvato ("chiaro", "scuro" oppure niente)
function leggiTemaSalvato() {
  if (temaScelto) return temaScelto;
  try {
    return localStorage.getItem("tema");
  } catch (errore) {
    return null; // es. navigazione privata: pazienza, si usa il tema del sistema
  }
}

function salvaTema(tema) {
  temaScelto = tema;
  try {
    localStorage.setItem("tema", tema);
  } catch (errore) {
    // Se non si può salvare, il tema funziona lo stesso fino alla chiusura
  }
}

// Il tema attuale: quello salvato, altrimenti quello del sistema
function temaAttuale() {
  const salvato = leggiTemaSalvato();
  if (salvato === "chiaro" || salvato === "scuro") return salvato;
  const sistemaScuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return sistemaScuro ? "scuro" : "chiaro";
}

// Applica il tema alla pagina (il CSS legge l'attributo data-theme)
function applicaTema(tema) {
  document.documentElement.setAttribute("data-theme", tema === "scuro" ? "dark" : "light");

  const bottone = document.getElementById("cambia-tema");
  if (bottone) {
    const scuro = tema === "scuro";
    bottone.setAttribute("aria-pressed", String(scuro));
    // t() arriva da js/lingue.js (caricato dopo): se non c'è ancora, usiamo l'italiano
    const etichetta = typeof t === "function"
      ? t(scuro ? "temaChiaro" : "temaScuro")
      : (scuro ? "Attiva la modalità chiara" : "Attiva la modalità scura");
    bottone.setAttribute("aria-label", etichetta);
  }
}

// 1) Subito, prima che la pagina venga disegnata
applicaTema(temaAttuale());

// 2) Quando la pagina è pronta, colleghiamo il pulsante 🌙 / ☀️
document.addEventListener("DOMContentLoaded", function () {
  applicaTema(temaAttuale());

  document.getElementById("cambia-tema").addEventListener("click", function () {
    const nuovo = temaAttuale() === "scuro" ? "chiaro" : "scuro";
    salvaTema(nuovo);
    applicaTema(nuovo);
  });

  // Cambio di lingua: l'etichetta del pulsante va tradotta
  document.addEventListener("linguacambiata", function () {
    applicaTema(temaAttuale());
  });
});
