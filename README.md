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
├── js/ricette-demo.js    → 22 ricette di esempio in 3 lingue (con allergeni)
├── js/lingue.js          → testi della pagina in IT / EN / BN
├── js/app.js             → ricerca, risultato e "altre idee"
├── js/profilo.js         → il mio profilo: allergie, dieta, ingredienti da evitare
├── js/ai.js              → ricette create dall'AI (Claude), con la chiave dell'utente
├── js/voce.js            → ricerca a voce 🎤
├── js/copertina.js       → animazione della copertina
└── img/ricette/          → foto dei piatti
```

## Tecnologie

HTML, CSS e JavaScript puro, senza server. localStorage ricorda la lingua, il tema, il profilo e le ricette già viste. Web Speech API per dettare gli ingredienti. In futuro: API di Claude per generare le ricette, lettura vocale, GitHub Pages per la pubblicazione.

## Stato del progetto

Per ora l'app funziona in **modalità demo**: cerca la ricetta più adatta tra 22 ricette di esempio, in base agli ingredienti e alla dieta scelta.

- [x] Copertina animata, colori caldi, modalità scura
- [x] Layout responsive: una colonna su telefono, due su computer
- [x] Ricerca per ingredienti (modalità demo), in qualsiasi delle 3 lingue
- [x] Filtri dieta: qualsiasi, vegetariana, vegana, halal, senza glutine, veloce
- [x] Foto del piatto (con emoji se la foto manca)
- [x] Più lingue: italiano, inglese, bengalese
- [x] Ricerca a voce 🎤 (Chrome, Edge, Safari)
- [x] Il mio profilo: allergie, dieta e ingredienti da evitare (le ricette non adatte non escono mai)
- [x] Più idee per lo stesso ingrediente, senza riproporre sempre la stessa ricetta
- [ ] Foto del frigo → ingredienti (serve l'AI)
- [x] Ricette generate dall'AI (API di Claude), con la chiave scritta dall'utente nella pagina
- [ ] Test con 20–30 utenti (vedi `docs/test-utenti.md`)
- [ ] Ricette preferite (localStorage) e pagina Preferiti
- [ ] Pulsante "Ascolta" (lettura vocale)

## Crediti delle foto

Le foto dei piatti vengono da [Wikimedia Commons](https://commons.wikimedia.org/) e hanno licenze libere (CC0, CC BY, CC BY-SA o pubblico dominio). Autore e licenza di ogni foto sono in `js/ricette-demo.js` e compaiono sotto la foto nell'app, con il link alla pagina originale.

## Ricette con l'AI

Senza chiave l'app usa le 22 ricette demo. Per avere ricette nuove ogni volta:

1. Crea una chiave API nella Claude Console di Anthropic (platform.claude.com → API Keys).
2. Nell'app premi **✨ AI**, incolla la chiave e premi **Attiva l'AI**.

La chiave **non va mai scritta nei file del progetto** (finirebbe pubblica su GitHub): resta solo nel browser di chi la usa e viene inviata solo ad Anthropic. Ogni ricerca costa qualche centesimo. L'AI riceve dieta, allergie e ingredienti da evitare del profilo, e le sue ricette passano comunque dagli stessi controlli di sicurezza delle ricette demo.
