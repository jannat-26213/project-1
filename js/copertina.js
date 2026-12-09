/* =========================================================
   Copertina animata: titolo lettera per lettera,
   pulsanti "Rivedi" e "Salta"
   ========================================================= */

// Divide il titolo in lettere per farle salire una alla volta
(function () {
  var i = 0;
  document.querySelectorAll("[data-split]").forEach(function (el) {
    var text = el.getAttribute("data-split");
    el.setAttribute("aria-label", text);
    el.textContent = "";
    text.split(" ").forEach(function (word, n, arr) {
      var w = document.createElement("span");
      w.className = "w";
      w.setAttribute("aria-hidden", "true");
      word.split("").forEach(function (ch) {
        var lw = document.createElement("span");
        lw.className = "lw";
        var l = document.createElement("span");
        l.className = "l";
        l.style.setProperty("--i", i++);
        l.textContent = ch;
        lw.appendChild(l);
        w.appendChild(lw);
      });
      el.appendChild(w);
      if (n < arr.length - 1) el.appendChild(document.createTextNode(" "));
    });
  });
})();

var copertina = document.getElementById("copertina");

function rivediCopertina() {
  copertina.classList.remove("done", "run");
  void copertina.offsetWidth;          // riavvia le animazioni
  copertina.classList.add("run");
}

function saltaCopertina() {
  copertina.classList.add("done");
}

document.getElementById("rivedi").addEventListener("click", rivediCopertina);
document.getElementById("salta").addEventListener("click", saltaCopertina);

// Il pulsante "Trova la tua ricetta" porta al modulo e mette il cursore nel campo
document.getElementById("vai-cerca").addEventListener("click", function (evento) {
  evento.preventDefault();
  document.getElementById("cerca").scrollIntoView({ behavior: "smooth", block: "start" });
  document.getElementById("ingredienti").focus({ preventScroll: true });
});

// Rispetta chi preferisce meno movimento
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  saltaCopertina();
}
