# 🍳 Cosa cucino oggi?

Una web app per chi non sa cosa cucinare o come prepararlo: scrivi gli ingredienti che hai in casa e l'app propone una ricetta con passaggi semplici.

## Come provarla

Non serve installare niente:

- apri `index.html` nel browser, oppure
- in VS Code usa l'estensione **Live Server** (tasto destro su `index.html` → *Open with Live Server*).

## Struttura dei file

```
├── index.html            → pagina di ricerca e risultato
├── css/style.css         → tutta la grafica
├── js/ricette-demo.js    → ricette di esempio (modalità demo)
└── js/app.js             → logica principale
```

## Tecnologie

HTML, CSS e JavaScript puro, senza server. In futuro: API di Claude per generare le ricette, localStorage per i preferiti, Web Speech API per la lettura vocale, GitHub Pages per la pubblicazione.

## Stato del progetto

Per ora l'app funziona in **modalità demo**: cerca la ricetta più adatta tra 14 ricette di esempio, in base agli ingredienti e alla dieta scelta.

- [x] Grafica fresca e moderna (verde, bianco, font Poppins)
- [x] Layout responsive: una colonna su telefono, due su computer
- [x] Ricerca per ingredienti (modalità demo)
- [x] Filtri dieta: qualsiasi, vegetariana, vegana, halal, senza glutine, veloce
- [x] Emoji del piatto
- [ ] Ricette generate dall'AI (API di Claude)
- [ ] Più lingue: italiano, inglese, bengalese
- [ ] Ricette preferite (localStorage) e pagina Preferiti
- [ ] Pulsante "Ascolta" (lettura vocale)
- [ ] Pubblicazione su GitHub Pages
