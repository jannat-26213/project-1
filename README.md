# 🍳 Cosa cucino oggi?

Una web app per chi non sa cosa cucinare o come prepararlo: scrivi gli ingredienti che hai in casa e l'app propone una ricetta con passaggi semplici.

## Come provarla

Non serve installare niente:

- apri `index.html` nel browser, oppure
- in VS Code usa l'estensione **Live Server** (tasto destro su `index.html` → *Open with Live Server*).

## Struttura dei file

```
├── index.html            → la pagina: copertina, ricerca e risultato
├── css/style.css         → grafica della pagina (anche tema scuro)
├── css/copertina.css     → copertina animata in cima
├── js/tema.js            → tema chiaro/scuro 🌙/☀️
├── js/ricette-demo.js    → 14 ricette di esempio in 3 lingue
├── js/lingue.js          → testi della pagina in IT / EN / BN
├── js/app.js             → ricerca e risultato
├── js/copertina.js       → animazione della copertina
└── img/ricette/          → foto dei piatti
```

## Tecnologie

HTML, CSS e JavaScript puro, senza server. localStorage ricorda la lingua e il tema scelti. In futuro: API di Claude per generare le ricette, Web Speech API per la lettura vocale, GitHub Pages per la pubblicazione.

## Stato del progetto

Per ora l'app funziona in **modalità demo**: cerca la ricetta più adatta tra 14 ricette di esempio, in base agli ingredienti e alla dieta scelta.

- [x] Copertina animata, colori caldi, modalità scura
- [x] Layout responsive: una colonna su telefono, due su computer
- [x] Ricerca per ingredienti (modalità demo), in qualsiasi delle 3 lingue
- [x] Filtri dieta: qualsiasi, vegetariana, vegana, halal, senza glutine, veloce
- [x] Foto del piatto (con emoji se la foto manca)
- [x] Più lingue: italiano, inglese, bengalese
- [ ] Ricette generate dall'AI (API di Claude)
- [ ] Ricette preferite (localStorage) e pagina Preferiti
- [ ] Pulsante "Ascolta" (lettura vocale)

## Crediti delle foto

Le foto dei piatti vengono da [Wikimedia Commons](https://commons.wikimedia.org/) e hanno licenze libere (CC0, CC BY, CC BY-SA o pubblico dominio). Autore e licenza di ogni foto sono in `js/ricette-demo.js` e compaiono sotto la foto nell'app, con il link alla pagina originale.
