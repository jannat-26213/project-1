/* =========================================================
   Ricette di esempio per la MODALITÀ DEMO
   ---------------------------------------------------------
   Si usano quando non c'è la chiave API (per ora sempre).
   Ogni ricetta ha:
   - nome, emoji, tempo (in minuti)
   - diete: "vegetariana", "vegana", "halal", "senza-glutine"
   - parole: ingredienti principali, usati per la ricerca
     (sale, olio e pepe non servono: li hanno tutti)
   - ingredienti e passaggi da mostrare
   ========================================================= */

const RICETTE_DEMO = [
  {
    nome: "Pasta al pomodoro",
    emoji: "🍝",
    tempo: 20,
    diete: ["vegetariana", "vegana", "halal"],
    parole: ["pasta", "pomodoro", "pelati", "aglio", "basilico"],
    ingredienti: [
      "200 g di pasta",
      "400 g di pomodori pelati",
      "1 spicchio d'aglio",
      "Qualche foglia di basilico",
      "2 cucchiai di olio d'oliva",
      "Sale q.b."
    ],
    passaggi: [
      "Metti a bollire una pentola d'acqua salata.",
      "In una padella scalda l'olio con l'aglio per 1 minuto.",
      "Aggiungi i pomodori pelati, schiacciali con una forchetta e cuoci 10 minuti.",
      "Cuoci la pasta nell'acqua che bolle.",
      "Scola la pasta e mescolala con il sugo e il basilico."
    ]
  },
  {
    nome: "Uova strapazzate con pomodorini",
    emoji: "🍳",
    tempo: 10,
    diete: ["vegetariana", "halal", "senza-glutine"],
    parole: ["uova", "pomodorini", "pomodoro", "basilico"],
    ingredienti: [
      "3 uova",
      "8 pomodorini",
      "1 cucchiaio di olio d'oliva",
      "Basilico, sale e pepe q.b."
    ],
    passaggi: [
      "Taglia i pomodorini a metà.",
      "Sbatti le uova in una ciotola con un pizzico di sale.",
      "Scalda l'olio in padella e cuoci i pomodorini per 2 minuti.",
      "Versa le uova e mescola piano finché sono morbide.",
      "Servi con il basilico e un po' di pepe."
    ]
  },
  {
    nome: "Frittata di zucchine",
    emoji: "🥚",
    tempo: 20,
    diete: ["vegetariana", "halal", "senza-glutine"],
    parole: ["uova", "zucchine", "cipolla"],
    ingredienti: [
      "4 uova",
      "2 zucchine",
      "1/2 cipolla",
      "2 cucchiai di olio d'oliva",
      "Sale e pepe q.b."
    ],
    passaggi: [
      "Taglia le zucchine a rondelle e la cipolla a fettine.",
      "Cuocile in padella con l'olio per 8 minuti.",
      "Sbatti le uova con sale e pepe.",
      "Versa le uova sulle verdure e cuoci a fuoco basso con il coperchio per 5 minuti.",
      "Gira la frittata aiutandoti con un piatto e cuoci ancora 2 minuti."
    ]
  },
  {
    nome: "Insalata di ceci",
    emoji: "🥗",
    tempo: 10,
    diete: ["vegetariana", "vegana", "halal", "senza-glutine"],
    parole: ["ceci", "pomodoro", "cetriolo", "cipolla", "limone", "prezzemolo"],
    ingredienti: [
      "1 scatola di ceci",
      "2 pomodori",
      "1 cetriolo",
      "1/2 cipolla rossa",
      "Succo di 1/2 limone",
      "Prezzemolo, olio e sale q.b."
    ],
    passaggi: [
      "Scola e sciacqua i ceci.",
      "Taglia pomodori, cetriolo e cipolla a pezzetti.",
      "Metti tutto in una ciotola.",
      "Condisci con olio, limone, sale e prezzemolo e mescola."
    ]
  },
  {
    nome: "Dal di lenticchie rosse",
    emoji: "🍛",
    tempo: 30,
    diete: ["vegetariana", "vegana", "halal", "senza-glutine"],
    parole: ["lenticchie", "cipolla", "aglio", "zenzero", "curcuma", "pomodoro"],
    ingredienti: [
      "200 g di lenticchie rosse",
      "1 cipolla",
      "2 spicchi d'aglio",
      "1 pezzetto di zenzero",
      "1 cucchiaino di curcuma",
      "1 pomodoro",
      "2 cucchiai di olio e sale q.b."
    ],
    passaggi: [
      "Sciacqua le lenticchie sotto l'acqua.",
      "Cuoci le lenticchie in 600 ml d'acqua con la curcuma per 15 minuti.",
      "In una padella soffriggi cipolla, aglio e zenzero tritati nell'olio.",
      "Aggiungi il pomodoro a pezzetti e cuoci 3 minuti.",
      "Unisci il soffritto alle lenticchie, sala e mescola. Ottimo con il riso!"
    ]
  },
  {
    nome: "Pollo al limone",
    emoji: "🍗",
    tempo: 25,
    diete: ["halal", "senza-glutine"],
    parole: ["pollo", "limone", "aglio", "rosmarino"],
    ingredienti: [
      "2 petti di pollo (halal, se serve)",
      "1 limone",
      "1 spicchio d'aglio",
      "1 rametto di rosmarino",
      "2 cucchiai di olio e sale q.b."
    ],
    passaggi: [
      "Taglia il pollo a fette sottili.",
      "Scalda l'olio in padella con l'aglio e il rosmarino.",
      "Cuoci il pollo 5 minuti per lato.",
      "Aggiungi il succo del limone e lascia cuocere altri 2 minuti.",
      "Sala e servi con il sughetto."
    ]
  },
  {
    nome: "Bruschetta al pomodoro",
    emoji: "🍅",
    tempo: 10,
    diete: ["vegetariana", "vegana", "halal"],
    parole: ["pane", "pomodoro", "aglio", "basilico"],
    ingredienti: [
      "4 fette di pane",
      "2 pomodori maturi",
      "1 spicchio d'aglio",
      "Basilico, olio e sale q.b."
    ],
    passaggi: [
      "Tosta le fette di pane in padella o nel tostapane.",
      "Strofina l'aglio sul pane caldo.",
      "Taglia i pomodori a cubetti e condiscili con olio, sale e basilico.",
      "Metti i pomodori sul pane e servi subito."
    ]
  },
  {
    nome: "Patate al forno",
    emoji: "🥔",
    tempo: 40,
    diete: ["vegetariana", "vegana", "halal", "senza-glutine"],
    parole: ["patate", "rosmarino", "aglio"],
    ingredienti: [
      "4 patate",
      "1 rametto di rosmarino",
      "2 spicchi d'aglio",
      "3 cucchiai di olio e sale q.b."
    ],
    passaggi: [
      "Accendi il forno a 200 °C.",
      "Sbuccia le patate e tagliale a spicchi.",
      "Mettile in una teglia con olio, sale, aglio e rosmarino e mescola.",
      "Cuoci per 35 minuti, girandole a metà cottura."
    ]
  },
  {
    nome: "Pasta zucchine e tonno",
    emoji: "🐟",
    tempo: 20,
    diete: ["halal"],
    parole: ["pasta", "zucchine", "tonno", "aglio"],
    ingredienti: [
      "200 g di pasta",
      "2 zucchine",
      "1 scatola di tonno",
      "1 spicchio d'aglio",
      "2 cucchiai di olio e sale q.b."
    ],
    passaggi: [
      "Metti a bollire l'acqua salata per la pasta.",
      "Taglia le zucchine a cubetti e cuocile in padella con olio e aglio per 8 minuti.",
      "Aggiungi il tonno sgocciolato e mescola.",
      "Cuoci la pasta, scolala e uniscila al condimento."
    ]
  },
  {
    nome: "Omelette al formaggio",
    emoji: "🧀",
    tempo: 10,
    diete: ["vegetariana", "halal", "senza-glutine"],
    parole: ["uova", "formaggio", "burro"],
    ingredienti: [
      "3 uova",
      "40 g di formaggio grattugiato",
      "1 noce di burro",
      "Sale e pepe q.b."
    ],
    passaggi: [
      "Sbatti le uova con sale e pepe.",
      "Sciogli il burro in una padella antiaderente.",
      "Versa le uova e cuoci a fuoco medio per 2 minuti.",
      "Metti il formaggio su metà omelette, chiudila e cuoci ancora 1 minuto."
    ]
  },
  {
    nome: "Pancake alla banana",
    emoji: "🥞",
    tempo: 10,
    diete: ["vegetariana", "halal", "senza-glutine"],
    parole: ["banana", "uova", "cannella"],
    ingredienti: [
      "1 banana matura",
      "2 uova",
      "Un pizzico di cannella",
      "Un po' d'olio per la padella"
    ],
    passaggi: [
      "Schiaccia la banana con una forchetta.",
      "Aggiungi le uova e la cannella e mescola bene.",
      "Ungi una padella e versa piccole porzioni di impasto.",
      "Cuoci 1-2 minuti per lato finché sono dorati."
    ]
  },
  {
    nome: "Spaghetti aglio, olio e peperoncino",
    emoji: "🌶️",
    tempo: 15,
    diete: ["vegetariana", "vegana", "halal"],
    parole: ["pasta", "spaghetti", "aglio", "peperoncino", "prezzemolo"],
    ingredienti: [
      "200 g di spaghetti",
      "2 spicchi d'aglio",
      "1 peperoncino",
      "4 cucchiai di olio d'oliva",
      "Prezzemolo e sale q.b."
    ],
    passaggi: [
      "Cuoci gli spaghetti in acqua salata.",
      "Nel frattempo scalda l'olio con l'aglio a fettine e il peperoncino, senza bruciarli.",
      "Scola gli spaghetti e saltali in padella con l'olio.",
      "Aggiungi il prezzemolo tritato e servi."
    ]
  },
  {
    nome: "Riso con piselli e carote",
    emoji: "🍚",
    tempo: 25,
    diete: ["vegetariana", "vegana", "halal", "senza-glutine"],
    parole: ["riso", "piselli", "carote", "cipolla"],
    ingredienti: [
      "160 g di riso",
      "100 g di piselli",
      "2 carote",
      "1/2 cipolla",
      "2 cucchiai di olio e sale q.b."
    ],
    passaggi: [
      "Cuoci il riso in acqua salata.",
      "Taglia carote e cipolla a cubetti piccoli.",
      "Cuocile in padella con l'olio per 5 minuti, poi aggiungi i piselli.",
      "Cuoci ancora 8 minuti con un po' d'acqua.",
      "Scola il riso e mescolalo con le verdure."
    ]
  },
  {
    nome: "Pasta alla carbonara",
    emoji: "🥓",
    tempo: 20,
    diete: [],
    parole: ["pasta", "spaghetti", "uova", "guanciale", "pancetta", "pecorino", "formaggio"],
    ingredienti: [
      "200 g di spaghetti",
      "2 uova",
      "80 g di guanciale",
      "40 g di pecorino grattugiato",
      "Pepe nero q.b."
    ],
    passaggi: [
      "Cuoci gli spaghetti in acqua salata.",
      "Taglia il guanciale a listarelle e rosolalo in padella senza olio.",
      "In una ciotola sbatti le uova con il pecorino e tanto pepe.",
      "Scola la pasta, mettila nella padella spenta e versa le uova.",
      "Mescola velocemente: il calore della pasta cuoce la crema."
    ]
  }
];

// Foto del banner in cima alla pagina (per il credito nel piè di pagina)
const FOTO_BANNER = null;
