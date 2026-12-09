/* =========================================================
   Ricette di esempio per la MODALITÀ DEMO
   ---------------------------------------------------------
   Si usano quando non c'è la chiave API (per ora sempre).
   Ogni ricetta ha:
   - id: nome breve (è anche il nome della foto in img/ricette/)
   - emoji: si vede se la foto manca
   - foto: file, autore e licenza (foto da Wikimedia Commons)
   - tempo (in minuti)
   - diete: "vegetariana", "vegana", "halal", "senza-glutine"
   - allergeni: cosa contiene tra glutine, latte, uova, pesce,
     crostacei, frutta a guscio, arachidi, soia, sesamo.
     ATTENZIONE: va scritto con cura, serve a chi ha un'allergia!
   - parole: ingredienti principali per la ricerca, in tutte e 3
     le lingue (sale, olio e pepe non servono: li hanno tutti)
   - it / en / bn: nome, ingredienti e passaggi in
     italiano, inglese e bengalese
   ========================================================= */

const RICETTE_DEMO = [
  {
    id: "pasta-pomodoro",
    emoji: "🍝",
    foto: {
      file: "img/ricette/pasta-pomodoro.jpg",
      autore: "10Rosso",
      licenza: "CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Spaghetti_al_pomodoro_6.jpg"
    },
    tempo: 20,
    diete: ["vegetariana", "vegana", "halal"],
    allergeni: ["glutine"],
    parole: ["pasta", "pomodoro", "pelati", "aglio", "basilico",
             "tomato", "garlic", "basil",
             "পাস্তা", "টমেটো", "রসুন", "বেসিল"],
    it: {
      nome: "Pasta al pomodoro",
      ingredienti: ["200 g di pasta", "400 g di pomodori pelati", "1 spicchio d'aglio", "Qualche foglia di basilico", "2 cucchiai di olio d'oliva", "Sale q.b."],
      passaggi: [
        "Metti a bollire una pentola d'acqua salata.",
        "In una padella scalda l'olio con l'aglio per 1 minuto.",
        "Aggiungi i pomodori pelati, schiacciali con una forchetta e cuoci 10 minuti.",
        "Cuoci la pasta nell'acqua che bolle.",
        "Scola la pasta e mescolala con il sugo e il basilico."
      ]
    },
    en: {
      nome: "Tomato pasta",
      ingredienti: ["200 g pasta", "400 g peeled tomatoes", "1 garlic clove", "A few basil leaves", "2 tbsp olive oil", "Salt to taste"],
      passaggi: [
        "Bring a pot of salted water to the boil.",
        "Heat the oil with the garlic in a pan for 1 minute.",
        "Add the tomatoes, crush them with a fork and cook for 10 minutes.",
        "Cook the pasta in the boiling water.",
        "Drain the pasta and mix it with the sauce and the basil."
      ]
    },
    bn: {
      nome: "টমেটো পাস্তা",
      ingredienti: ["২০০ গ্রাম পাস্তা", "৪০০ গ্রাম খোসা ছাড়ানো টমেটো", "১ কোয়া রসুন", "কয়েকটি বেসিল পাতা", "২ টেবিল চামচ অলিভ অয়েল", "স্বাদমতো লবণ"],
      passaggi: [
        "একটি হাঁড়িতে লবণ দেওয়া পানি ফুটতে দিন।",
        "একটি প্যানে তেল আর রসুন ১ মিনিট গরম করুন।",
        "টমেটো দিয়ে কাঁটাচামচ দিয়ে চটকে নিন, তারপর ১০ মিনিট রান্না করুন।",
        "ফুটন্ত পানিতে পাস্তা সেদ্ধ করুন।",
        "পাস্তা ছেঁকে সস আর বেসিলের সাথে মিশিয়ে নিন।"
      ]
    }
  },
  {
    id: "uova-strapazzate",
    emoji: "🍳",
    foto: {
      file: "img/ricette/uova-strapazzate.jpg",
      autore: "Huangdan2060",
      licenza: "CC BY 3.0",
      link: "https://commons.wikimedia.org/wiki/File:Hunan_cuisine,_stir-fried_tomato_with_eggs.jpg"
    },
    tempo: 10,
    diete: ["vegetariana", "halal", "senza-glutine"],
    allergeni: ["uova"],
    parole: ["uova", "pomodorini", "pomodoro", "basilico",
             "egg", "tomato", "basil",
             "ডিম", "টমেটো", "বেসিল"],
    it: {
      nome: "Uova strapazzate con pomodorini",
      ingredienti: ["3 uova", "8 pomodorini", "1 cucchiaio di olio d'oliva", "Basilico, sale e pepe q.b."],
      passaggi: [
        "Taglia i pomodorini a metà.",
        "Sbatti le uova in una ciotola con un pizzico di sale.",
        "Scalda l'olio in padella e cuoci i pomodorini per 2 minuti.",
        "Versa le uova e mescola piano finché sono morbide.",
        "Servi con il basilico e un po' di pepe."
      ]
    },
    en: {
      nome: "Scrambled eggs with cherry tomatoes",
      ingredienti: ["3 eggs", "8 cherry tomatoes", "1 tbsp olive oil", "Basil, salt and pepper to taste"],
      passaggi: [
        "Cut the cherry tomatoes in half.",
        "Beat the eggs in a bowl with a pinch of salt.",
        "Heat the oil in a pan and cook the tomatoes for 2 minutes.",
        "Pour in the eggs and stir gently until soft.",
        "Serve with basil and a little pepper."
      ]
    },
    bn: {
      nome: "চেরি টমেটো দিয়ে ডিমের ঝুরি",
      ingredienti: ["৩টি ডিম", "৮টি চেরি টমেটো", "১ টেবিল চামচ অলিভ অয়েল", "স্বাদমতো বেসিল, লবণ আর গোলমরিচ"],
      passaggi: [
        "চেরি টমেটোগুলো অর্ধেক করে কাটুন।",
        "একটি বাটিতে এক চিমটি লবণ দিয়ে ডিম ফেটিয়ে নিন।",
        "প্যানে তেল গরম করে টমেটো ২ মিনিট রান্না করুন।",
        "ডিম ঢেলে দিন এবং নরম না হওয়া পর্যন্ত আস্তে আস্তে নাড়ুন।",
        "বেসিল আর একটু গোলমরিচ দিয়ে পরিবেশন করুন।"
      ]
    }
  },
  {
    id: "frittata",
    emoji: "🥚",
    foto: {
      file: "img/ricette/frittata.jpg",
      autore: "Andy Li",
      licenza: "CC0",
      link: "https://commons.wikimedia.org/wiki/File:Frittata_-_Bam%27s_Kitchen_2024-04-02.jpg"
    },
    tempo: 20,
    diete: ["vegetariana", "halal", "senza-glutine"],
    allergeni: ["uova"],
    parole: ["uova", "zucchine", "cipolla",
             "egg", "zucchini", "courgette", "onion",
             "ডিম", "জুকিনি", "পেঁয়াজ"],
    it: {
      nome: "Frittata di zucchine",
      ingredienti: ["4 uova", "2 zucchine", "1/2 cipolla", "2 cucchiai di olio d'oliva", "Sale e pepe q.b."],
      passaggi: [
        "Taglia le zucchine a rondelle e la cipolla a fettine.",
        "Cuocile in padella con l'olio per 8 minuti.",
        "Sbatti le uova con sale e pepe.",
        "Versa le uova sulle verdure e cuoci a fuoco basso con il coperchio per 5 minuti.",
        "Gira la frittata aiutandoti con un piatto e cuoci ancora 2 minuti."
      ]
    },
    en: {
      nome: "Zucchini frittata",
      ingredienti: ["4 eggs", "2 zucchini", "1/2 onion", "2 tbsp olive oil", "Salt and pepper to taste"],
      passaggi: [
        "Slice the zucchini into rounds and the onion into thin strips.",
        "Cook them in a pan with the oil for 8 minutes.",
        "Beat the eggs with salt and pepper.",
        "Pour the eggs over the vegetables and cook on low heat with a lid for 5 minutes.",
        "Flip the frittata using a plate and cook for 2 more minutes."
      ]
    },
    bn: {
      nome: "জুকিনির ফ্রিটাটা",
      ingredienti: ["৪টি ডিম", "২টি জুকিনি", "আধা পেঁয়াজ", "২ টেবিল চামচ অলিভ অয়েল", "স্বাদমতো লবণ আর গোলমরিচ"],
      passaggi: [
        "জুকিনি গোল গোল করে আর পেঁয়াজ পাতলা করে কাটুন।",
        "প্যানে তেল দিয়ে ৮ মিনিট রান্না করুন।",
        "লবণ আর গোলমরিচ দিয়ে ডিম ফেটিয়ে নিন।",
        "সবজির উপর ডিম ঢেলে ঢাকনা দিয়ে কম আঁচে ৫ মিনিট রান্না করুন।",
        "একটি প্লেটের সাহায্যে ফ্রিটাটা উল্টে দিন এবং আরও ২ মিনিট রান্না করুন।"
      ]
    }
  },
  {
    id: "insalata-ceci",
    emoji: "🥗",
    foto: {
      file: "img/ricette/insalata-ceci.jpg",
      autore: "Vegan Feast Catering",
      licenza: "CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Autumn_Chickpea_Salad_(3986173540).jpg"
    },
    tempo: 10,
    diete: ["vegetariana", "vegana", "halal", "senza-glutine"],
    allergeni: [],
    parole: ["ceci", "pomodoro", "cetriolo", "cipolla", "limone", "prezzemolo",
             "chickpea", "tomato", "cucumber", "onion", "lemon", "parsley",
             "ছোলা", "কাবুলি", "টমেটো", "শসা", "পেঁয়াজ", "লেবু"],
    it: {
      nome: "Insalata di ceci",
      ingredienti: ["1 scatola di ceci", "2 pomodori", "1 cetriolo", "1/2 cipolla rossa", "Succo di 1/2 limone", "Prezzemolo, olio e sale q.b."],
      passaggi: [
        "Scola e sciacqua i ceci.",
        "Taglia pomodori, cetriolo e cipolla a pezzetti.",
        "Metti tutto in una ciotola.",
        "Condisci con olio, limone, sale e prezzemolo e mescola."
      ]
    },
    en: {
      nome: "Chickpea salad",
      ingredienti: ["1 can of chickpeas", "2 tomatoes", "1 cucumber", "1/2 red onion", "Juice of 1/2 lemon", "Parsley, oil and salt to taste"],
      passaggi: [
        "Drain and rinse the chickpeas.",
        "Chop the tomatoes, cucumber and onion into small pieces.",
        "Put everything in a bowl.",
        "Dress with oil, lemon, salt and parsley, then mix."
      ]
    },
    bn: {
      nome: "ছোলার সালাদ",
      ingredienti: ["১ ক্যান কাবুলি ছোলা", "২টি টমেটো", "১টি শসা", "আধা লাল পেঁয়াজ", "আধা লেবুর রস", "স্বাদমতো পার্সলে, তেল আর লবণ"],
      passaggi: [
        "ছোলা ছেঁকে পানিতে ধুয়ে নিন।",
        "টমেটো, শসা আর পেঁয়াজ ছোট ছোট টুকরো করে কাটুন।",
        "সবকিছু একটি বাটিতে নিন।",
        "তেল, লেবু, লবণ আর পার্সলে দিয়ে মিশিয়ে নিন।"
      ]
    }
  },
  {
    id: "dal",
    emoji: "🍛",
    foto: {
      file: "img/ricette/dal.jpg",
      autore: "Pelican",
      licenza: "CC BY-SA 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Dal_soup_(Indian_lentil_dish).jpg"
    },
    tempo: 30,
    diete: ["vegetariana", "vegana", "halal", "senza-glutine"],
    allergeni: [],
    parole: ["lenticchie", "cipolla", "aglio", "zenzero", "curcuma", "pomodoro",
             "lentil", "dal", "onion", "garlic", "ginger", "turmeric", "tomato",
             "মসুর", "ডাল", "পেঁয়াজ", "রসুন", "আদা", "হলুদ", "টমেটো"],
    it: {
      nome: "Dal di lenticchie rosse",
      ingredienti: ["200 g di lenticchie rosse", "1 cipolla", "2 spicchi d'aglio", "1 pezzetto di zenzero", "1 cucchiaino di curcuma", "1 pomodoro", "2 cucchiai di olio e sale q.b."],
      passaggi: [
        "Sciacqua le lenticchie sotto l'acqua.",
        "Cuoci le lenticchie in 600 ml d'acqua con la curcuma per 15 minuti.",
        "In una padella soffriggi cipolla, aglio e zenzero tritati nell'olio.",
        "Aggiungi il pomodoro a pezzetti e cuoci 3 minuti.",
        "Unisci il soffritto alle lenticchie, sala e mescola. Ottimo con il riso!"
      ]
    },
    en: {
      nome: "Red lentil dal",
      ingredienti: ["200 g red lentils", "1 onion", "2 garlic cloves", "1 small piece of ginger", "1 tsp turmeric", "1 tomato", "2 tbsp oil and salt to taste"],
      passaggi: [
        "Rinse the lentils under water.",
        "Cook the lentils in 600 ml of water with the turmeric for 15 minutes.",
        "In a pan, fry the chopped onion, garlic and ginger in the oil.",
        "Add the chopped tomato and cook for 3 minutes.",
        "Stir the mixture into the lentils and add salt. Great with rice!"
      ]
    },
    bn: {
      nome: "মসুর ডাল",
      ingredienti: ["২০০ গ্রাম মসুর ডাল", "১টি পেঁয়াজ", "২ কোয়া রসুন", "এক টুকরো আদা", "১ চা চামচ হলুদ", "১টি টমেটো", "২ টেবিল চামচ তেল আর স্বাদমতো লবণ"],
      passaggi: [
        "ডাল পানিতে ধুয়ে নিন।",
        "৬০০ মিলি পানিতে হলুদ দিয়ে ডাল ১৫ মিনিট সেদ্ধ করুন।",
        "একটি প্যানে তেলে কুচানো পেঁয়াজ, রসুন আর আদা ভাজুন।",
        "টমেটো টুকরো করে দিয়ে ৩ মিনিট রান্না করুন।",
        "এই ফোড়ন ডালে ঢেলে লবণ দিয়ে মিশিয়ে নিন। ভাতের সাথে দারুণ!"
      ]
    }
  },
  {
    id: "pollo-limone",
    emoji: "🍗",
    foto: {
      file: "img/ricette/pollo-limone.jpg",
      autore: "Alpha from Melbourne, Australia",
      licenza: "CC BY-SA 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Lemon_Chicken_on_Rice.jpg"
    },
    tempo: 25,
    diete: ["halal", "senza-glutine"],
    allergeni: [],
    parole: ["pollo", "limone", "aglio", "rosmarino",
             "chicken", "lemon", "garlic", "rosemary",
             "মুরগি", "চিকেন", "লেবু", "রসুন"],
    it: {
      nome: "Pollo al limone",
      ingredienti: ["2 petti di pollo (halal, se serve)", "1 limone", "1 spicchio d'aglio", "1 rametto di rosmarino", "2 cucchiai di olio e sale q.b."],
      passaggi: [
        "Taglia il pollo a fette sottili.",
        "Scalda l'olio in padella con l'aglio e il rosmarino.",
        "Cuoci il pollo 5 minuti per lato.",
        "Aggiungi il succo del limone e lascia cuocere altri 2 minuti.",
        "Sala e servi con il sughetto."
      ]
    },
    en: {
      nome: "Lemon chicken",
      ingredienti: ["2 chicken breasts (halal, if needed)", "1 lemon", "1 garlic clove", "1 sprig of rosemary", "2 tbsp oil and salt to taste"],
      passaggi: [
        "Cut the chicken into thin slices.",
        "Heat the oil in a pan with the garlic and rosemary.",
        "Cook the chicken for 5 minutes on each side.",
        "Add the lemon juice and cook for 2 more minutes.",
        "Add salt and serve with the sauce."
      ]
    },
    bn: {
      nome: "লেবু চিকেন",
      ingredienti: ["২টি মুরগির বুকের মাংস (প্রয়োজনে হালাল)", "১টি লেবু", "১ কোয়া রসুন", "১টি রোজমেরির ডাল", "২ টেবিল চামচ তেল আর স্বাদমতো লবণ"],
      passaggi: [
        "মুরগি পাতলা করে কাটুন।",
        "প্যানে রসুন আর রোজমেরি দিয়ে তেল গরম করুন।",
        "মুরগির প্রতিটি পাশ ৫ মিনিট করে রান্না করুন।",
        "লেবুর রস দিয়ে আরও ২ মিনিট রান্না করুন।",
        "লবণ দিয়ে ঝোলসহ পরিবেশন করুন।"
      ]
    }
  },
  {
    id: "bruschetta",
    emoji: "🍅",
    foto: {
      file: "img/ricette/bruschetta.jpg",
      autore: "Missvain",
      licenza: "CC BY 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Bruschetta_at_The_Bar_at_MacArthur_Place_-_Sarah_Stierch.jpg"
    },
    tempo: 10,
    diete: ["vegetariana", "vegana", "halal"],
    allergeni: ["glutine"],
    parole: ["pane", "pomodoro", "aglio", "basilico",
             "bread", "tomato", "garlic", "basil",
             "পাউরুটি", "রুটি", "টমেটো", "রসুন"],
    it: {
      nome: "Bruschetta al pomodoro",
      ingredienti: ["4 fette di pane", "2 pomodori maturi", "1 spicchio d'aglio", "Basilico, olio e sale q.b."],
      passaggi: [
        "Tosta le fette di pane in padella o nel tostapane.",
        "Strofina l'aglio sul pane caldo.",
        "Taglia i pomodori a cubetti e condiscili con olio, sale e basilico.",
        "Metti i pomodori sul pane e servi subito."
      ]
    },
    en: {
      nome: "Tomato bruschetta",
      ingredienti: ["4 slices of bread", "2 ripe tomatoes", "1 garlic clove", "Basil, oil and salt to taste"],
      passaggi: [
        "Toast the bread slices in a pan or toaster.",
        "Rub the garlic on the warm bread.",
        "Dice the tomatoes and season them with oil, salt and basil.",
        "Put the tomatoes on the bread and serve right away."
      ]
    },
    bn: {
      nome: "টমেটো ব্রুসকেটা",
      ingredienti: ["৪ স্লাইস পাউরুটি", "২টি পাকা টমেটো", "১ কোয়া রসুন", "স্বাদমতো বেসিল, তেল আর লবণ"],
      passaggi: [
        "প্যানে বা টোস্টারে পাউরুটি টোস্ট করুন।",
        "গরম পাউরুটিতে রসুন ঘষে নিন।",
        "টমেটো ছোট টুকরো করে তেল, লবণ আর বেসিল দিয়ে মেখে নিন।",
        "পাউরুটির উপর টমেটো দিয়ে সাথে সাথে পরিবেশন করুন।"
      ]
    }
  },
  {
    id: "patate",
    emoji: "🥔",
    foto: {
      file: "img/ricette/patate.jpg",
      autore: "Rooey202",
      licenza: "CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Roasted_Potato_Wedges_with_Shallots_and_Rosemary_(5706897999).jpg"
    },
    tempo: 40,
    diete: ["vegetariana", "vegana", "halal", "senza-glutine"],
    allergeni: [],
    parole: ["patate", "rosmarino", "aglio",
             "potato", "rosemary", "garlic",
             "আলু", "রসুন"],
    it: {
      nome: "Patate al forno",
      ingredienti: ["4 patate", "1 rametto di rosmarino", "2 spicchi d'aglio", "3 cucchiai di olio e sale q.b."],
      passaggi: [
        "Accendi il forno a 200 °C.",
        "Sbuccia le patate e tagliale a spicchi.",
        "Mettile in una teglia con olio, sale, aglio e rosmarino e mescola.",
        "Cuoci per 35 minuti, girandole a metà cottura."
      ]
    },
    en: {
      nome: "Roast potatoes",
      ingredienti: ["4 potatoes", "1 sprig of rosemary", "2 garlic cloves", "3 tbsp oil and salt to taste"],
      passaggi: [
        "Turn the oven on to 200 °C.",
        "Peel the potatoes and cut them into wedges.",
        "Put them in a baking tray with oil, salt, garlic and rosemary and mix.",
        "Bake for 35 minutes, turning them halfway through."
      ]
    },
    bn: {
      nome: "ওভেনে ভাজা আলু",
      ingredienti: ["৪টি আলু", "১টি রোজমেরির ডাল", "২ কোয়া রসুন", "৩ টেবিল চামচ তেল আর স্বাদমতো লবণ"],
      passaggi: [
        "ওভেন ২০০ °C-তে গরম করুন।",
        "আলুর খোসা ছাড়িয়ে লম্বা টুকরো করে কাটুন।",
        "একটি ট্রেতে তেল, লবণ, রসুন আর রোজমেরি দিয়ে মিশিয়ে নিন।",
        "৩৫ মিনিট বেক করুন, মাঝপথে একবার উল্টে দিন।"
      ]
    }
  },
  {
    id: "pasta-tonno",
    emoji: "🐟",
    foto: {
      file: "img/ricette/pasta-tonno.jpg",
      autore: "Luca Nebuloni from Milan, Italy",
      licenza: "CC BY 2.0",
      link: "https://commons.wikimedia.org/wiki/File:Spaghetti_with_tuna_and_pumpkin_(6378917709).jpg"
    },
    tempo: 20,
    diete: ["halal"],
    allergeni: ["glutine", "pesce"],
    parole: ["pasta", "zucchine", "tonno", "aglio",
             "tuna", "zucchini", "garlic",
             "পাস্তা", "টুনা", "মাছ", "জুকিনি", "রসুন"],
    it: {
      nome: "Pasta zucchine e tonno",
      ingredienti: ["200 g di pasta", "2 zucchine", "1 scatola di tonno", "1 spicchio d'aglio", "2 cucchiai di olio e sale q.b."],
      passaggi: [
        "Metti a bollire l'acqua salata per la pasta.",
        "Taglia le zucchine a cubetti e cuocile in padella con olio e aglio per 8 minuti.",
        "Aggiungi il tonno sgocciolato e mescola.",
        "Cuoci la pasta, scolala e uniscila al condimento."
      ]
    },
    en: {
      nome: "Pasta with zucchini and tuna",
      ingredienti: ["200 g pasta", "2 zucchini", "1 can of tuna", "1 garlic clove", "2 tbsp oil and salt to taste"],
      passaggi: [
        "Bring salted water to the boil for the pasta.",
        "Dice the zucchini and cook them in a pan with oil and garlic for 8 minutes.",
        "Add the drained tuna and stir.",
        "Cook the pasta, drain it and mix it with the sauce."
      ]
    },
    bn: {
      nome: "জুকিনি আর টুনা পাস্তা",
      ingredienti: ["২০০ গ্রাম পাস্তা", "২টি জুকিনি", "১ ক্যান টুনা মাছ", "১ কোয়া রসুন", "২ টেবিল চামচ তেল আর স্বাদমতো লবণ"],
      passaggi: [
        "পাস্তার জন্য লবণ দেওয়া পানি ফুটতে দিন।",
        "জুকিনি ছোট টুকরো করে প্যানে তেল আর রসুন দিয়ে ৮ মিনিট রান্না করুন।",
        "টুনার পানি ঝরিয়ে প্যানে দিয়ে মিশিয়ে নিন।",
        "পাস্তা সেদ্ধ করে ছেঁকে সসের সাথে মিশিয়ে নিন।"
      ]
    }
  },
  {
    id: "omelette",
    emoji: "🧀",
    foto: {
      file: "img/ricette/omelette.jpg",
      autore: "Renee Comet (photographer)",
      licenza: "Public domain",
      link: "https://commons.wikimedia.org/wiki/File:FoodOmelete.jpg"
    },
    tempo: 10,
    diete: ["vegetariana", "halal", "senza-glutine"],
    allergeni: ["uova", "latte"],
    parole: ["uova", "formaggio", "burro",
             "egg", "cheese", "butter",
             "ডিম", "চিজ", "পনির", "মাখন"],
    it: {
      nome: "Omelette al formaggio",
      ingredienti: ["3 uova", "40 g di formaggio grattugiato", "1 noce di burro", "Sale e pepe q.b."],
      passaggi: [
        "Sbatti le uova con sale e pepe.",
        "Sciogli il burro in una padella antiaderente.",
        "Versa le uova e cuoci a fuoco medio per 2 minuti.",
        "Metti il formaggio su metà omelette, chiudila e cuoci ancora 1 minuto."
      ]
    },
    en: {
      nome: "Cheese omelette",
      ingredienti: ["3 eggs", "40 g grated cheese", "1 knob of butter", "Salt and pepper to taste"],
      passaggi: [
        "Beat the eggs with salt and pepper.",
        "Melt the butter in a non-stick pan.",
        "Pour in the eggs and cook on medium heat for 2 minutes.",
        "Put the cheese on one half, fold the omelette and cook for 1 more minute."
      ]
    },
    bn: {
      nome: "চিজ অমলেট",
      ingredienti: ["৩টি ডিম", "৪০ গ্রাম কোরানো চিজ", "এক টুকরো মাখন", "স্বাদমতো লবণ আর গোলমরিচ"],
      passaggi: [
        "লবণ আর গোলমরিচ দিয়ে ডিম ফেটিয়ে নিন।",
        "ননস্টিক প্যানে মাখন গলিয়ে নিন।",
        "ডিম ঢেলে মাঝারি আঁচে ২ মিনিট রান্না করুন।",
        "অমলেটের অর্ধেকে চিজ দিয়ে ভাঁজ করুন এবং আরও ১ মিনিট রান্না করুন।"
      ]
    }
  },
  {
    id: "pancake",
    emoji: "🥞",
    foto: {
      file: "img/ricette/pancake.jpg",
      autore: "Andy Li",
      licenza: "CC0",
      link: "https://commons.wikimedia.org/wiki/File:Nutella_Banana_Pancakes_-_Laughing_Dog_2026-08-25.jpg"
    },
    tempo: 10,
    diete: ["vegetariana", "halal", "senza-glutine"],
    allergeni: ["uova"],
    parole: ["banana", "uova", "cannella",
             "egg", "cinnamon",
             "কলা", "ডিম", "দারুচিনি"],
    it: {
      nome: "Pancake alla banana",
      ingredienti: ["1 banana matura", "2 uova", "Un pizzico di cannella", "Un po' d'olio per la padella"],
      passaggi: [
        "Schiaccia la banana con una forchetta.",
        "Aggiungi le uova e la cannella e mescola bene.",
        "Ungi una padella e versa piccole porzioni di impasto.",
        "Cuoci 1-2 minuti per lato finché sono dorati."
      ]
    },
    en: {
      nome: "Banana pancakes",
      ingredienti: ["1 ripe banana", "2 eggs", "A pinch of cinnamon", "A little oil for the pan"],
      passaggi: [
        "Mash the banana with a fork.",
        "Add the eggs and cinnamon and mix well.",
        "Grease a pan and pour in small portions of batter.",
        "Cook for 1–2 minutes on each side until golden."
      ]
    },
    bn: {
      nome: "কলার প্যানকেক",
      ingredienti: ["১টি পাকা কলা", "২টি ডিম", "এক চিমটি দারুচিনি গুঁড়ো", "প্যানের জন্য একটু তেল"],
      passaggi: [
        "কাঁটাচামচ দিয়ে কলা চটকে নিন।",
        "ডিম আর দারুচিনি দিয়ে ভালো করে মেশান।",
        "প্যানে তেল মাখিয়ে অল্প অল্প করে মিশ্রণ ঢালুন।",
        "প্রতিটি পাশ ১–২ মিনিট করে সোনালি হওয়া পর্যন্ত রান্না করুন।"
      ]
    }
  },
  {
    id: "aglio-olio",
    emoji: "🌶️",
    foto: {
      file: "img/ricette/aglio-olio.jpg",
      autore: "Bairuilong",
      licenza: "CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Spaghetti_aglio_e_olio_KB.jpg"
    },
    tempo: 15,
    diete: ["vegetariana", "vegana", "halal"],
    allergeni: ["glutine"],
    parole: ["pasta", "spaghetti", "aglio", "peperoncino", "prezzemolo",
             "garlic", "chili", "chilli", "parsley",
             "পাস্তা", "স্প্যাগেটি", "রসুন", "মরিচ", "লঙ্কা"],
    it: {
      nome: "Spaghetti aglio, olio e peperoncino",
      ingredienti: ["200 g di spaghetti", "2 spicchi d'aglio", "1 peperoncino", "4 cucchiai di olio d'oliva", "Prezzemolo e sale q.b."],
      passaggi: [
        "Cuoci gli spaghetti in acqua salata.",
        "Nel frattempo scalda l'olio con l'aglio a fettine e il peperoncino, senza bruciarli.",
        "Scola gli spaghetti e saltali in padella con l'olio.",
        "Aggiungi il prezzemolo tritato e servi."
      ]
    },
    en: {
      nome: "Spaghetti with garlic, oil and chili",
      ingredienti: ["200 g spaghetti", "2 garlic cloves", "1 chili pepper", "4 tbsp olive oil", "Parsley and salt to taste"],
      passaggi: [
        "Cook the spaghetti in salted water.",
        "Meanwhile, heat the oil with the sliced garlic and the chili, without burning them.",
        "Drain the spaghetti and toss it in the pan with the oil.",
        "Add the chopped parsley and serve."
      ]
    },
    bn: {
      nome: "রসুন, তেল আর মরিচের স্প্যাগেটি",
      ingredienti: ["২০০ গ্রাম স্প্যাগেটি", "২ কোয়া রসুন", "১টি শুকনো মরিচ", "৪ টেবিল চামচ অলিভ অয়েল", "স্বাদমতো পার্সলে আর লবণ"],
      passaggi: [
        "লবণ দেওয়া পানিতে স্প্যাগেটি সেদ্ধ করুন।",
        "এর মধ্যে তেলে রসুন কুচি আর মরিচ গরম করুন, পুড়তে দেবেন না।",
        "স্প্যাগেটি ছেঁকে প্যানের তেলে নেড়েচেড়ে নিন।",
        "পার্সলে কুচি ছড়িয়ে পরিবেশন করুন।"
      ]
    }
  },
  {
    id: "riso-piselli",
    emoji: "🍚",
    foto: {
      file: "img/ricette/riso-piselli.jpg",
      autore: "Daderot",
      licenza: "CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Rice,_carrots,_peas,_and_chive,_stir-fried_-_Massachusetts.jpg"
    },
    tempo: 25,
    diete: ["vegetariana", "vegana", "halal", "senza-glutine"],
    allergeni: [],
    parole: ["riso", "piselli", "carote", "cipolla",
             "rice", "peas", "carrot", "onion",
             "চাল", "ভাত", "মটরশুঁটি", "গাজর", "পেঁয়াজ"],
    it: {
      nome: "Riso con piselli e carote",
      ingredienti: ["160 g di riso", "100 g di piselli", "2 carote", "1/2 cipolla", "2 cucchiai di olio e sale q.b."],
      passaggi: [
        "Cuoci il riso in acqua salata.",
        "Taglia carote e cipolla a cubetti piccoli.",
        "Cuocile in padella con l'olio per 5 minuti, poi aggiungi i piselli.",
        "Cuoci ancora 8 minuti con un po' d'acqua.",
        "Scola il riso e mescolalo con le verdure."
      ]
    },
    en: {
      nome: "Rice with peas and carrots",
      ingredienti: ["160 g rice", "100 g peas", "2 carrots", "1/2 onion", "2 tbsp oil and salt to taste"],
      passaggi: [
        "Cook the rice in salted water.",
        "Dice the carrots and onion into small cubes.",
        "Cook them in a pan with oil for 5 minutes, then add the peas.",
        "Cook for 8 more minutes with a little water.",
        "Drain the rice and mix it with the vegetables."
      ]
    },
    bn: {
      nome: "মটরশুঁটি আর গাজরের ভাত",
      ingredienti: ["১৬০ গ্রাম চাল", "১০০ গ্রাম মটরশুঁটি", "২টি গাজর", "আধা পেঁয়াজ", "২ টেবিল চামচ তেল আর স্বাদমতো লবণ"],
      passaggi: [
        "লবণ দেওয়া পানিতে চাল সেদ্ধ করুন।",
        "গাজর আর পেঁয়াজ ছোট ছোট কিউব করে কাটুন।",
        "প্যানে তেল দিয়ে ৫ মিনিট রান্না করুন, তারপর মটরশুঁটি দিন।",
        "একটু পানি দিয়ে আরও ৮ মিনিট রান্না করুন।",
        "ভাত ছেঁকে সবজির সাথে মিশিয়ে নিন।"
      ]
    }
  },
  {
    id: "carbonara",
    emoji: "🥓",
    foto: {
      file: "img/ricette/carbonara.jpg",
      autore: "Javier Somoza",
      licenza: "CC BY-SA 4.0",
      link: "https://commons.wikimedia.org/wiki/File:Espaguetis_carbonara.jpg"
    },
    tempo: 20,
    diete: [],
    allergeni: ["glutine", "uova", "latte"],
    parole: ["pasta", "spaghetti", "uova", "guanciale", "pancetta", "pecorino", "formaggio",
             "egg", "bacon", "pork", "cheese",
             "পাস্তা", "স্প্যাগেটি", "ডিম", "বেকন", "চিজ"],
    it: {
      nome: "Pasta alla carbonara",
      ingredienti: ["200 g di spaghetti", "2 uova", "80 g di guanciale", "40 g di pecorino grattugiato", "Pepe nero q.b."],
      passaggi: [
        "Cuoci gli spaghetti in acqua salata.",
        "Taglia il guanciale a listarelle e rosolalo in padella senza olio.",
        "In una ciotola sbatti le uova con il pecorino e tanto pepe.",
        "Scola la pasta, mettila nella padella spenta e versa le uova.",
        "Mescola velocemente: il calore della pasta cuoce la crema."
      ]
    },
    en: {
      nome: "Spaghetti carbonara",
      ingredienti: ["200 g spaghetti", "2 eggs", "80 g guanciale (cured pork cheek)", "40 g grated pecorino", "Black pepper to taste"],
      passaggi: [
        "Cook the spaghetti in salted water.",
        "Cut the guanciale into strips and brown it in a pan without oil.",
        "In a bowl, beat the eggs with the pecorino and plenty of pepper.",
        "Drain the pasta, put it in the pan off the heat and pour in the eggs.",
        "Stir quickly: the heat of the pasta cooks the cream."
      ]
    },
    bn: {
      nome: "স্প্যাগেটি কার্বোনারা",
      ingredienti: ["২০০ গ্রাম স্প্যাগেটি", "২টি ডিম", "৮০ গ্রাম গুয়ানচালে (শূকরের মাংস)", "৪০ গ্রাম কোরানো পেকোরিনো চিজ", "স্বাদমতো গোলমরিচ"],
      passaggi: [
        "লবণ দেওয়া পানিতে স্প্যাগেটি সেদ্ধ করুন।",
        "গুয়ানচালে লম্বা ফালি করে কেটে তেল ছাড়া প্যানে ভাজুন।",
        "একটি বাটিতে ডিম, পেকোরিনো আর অনেকটা গোলমরিচ ফেটিয়ে নিন।",
        "পাস্তা ছেঁকে চুলা বন্ধ করা প্যানে দিন, তারপর ডিম ঢেলে দিন।",
        "তাড়াতাড়ি নাড়ুন: পাস্তার গরমেই ক্রিম তৈরি হবে।"
      ]
    }
  }
];
