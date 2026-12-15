/* =========================================================
   langues.js — articles en anglais et sujets de note en français
   ---------------------------------------------------------
   Chaque semaine, la page choisit UN article dans cette liste
   (on tourne en boucle : semaine 1 → article 1, semaine 2 → article 2...).

   Un article :
     id        identifiant unique
     topic     thème affiché en petit
     level     niveau européen (A2, B1, B2)
     title     titre
     paras     paragraphes (texte simple, pas de HTML)
     glossary  [{ en, fr }] : les mots "en" sont repérés dans le texte
               et deviennent cliquables pour voir la traduction
     questions [{ q, a }] : compréhension, réponse cachée
     note      sujet de la note en français de la semaine
     more      { name, url, why } : un vrai site en anglais pour aller plus loin

   Tous les textes sont écrits pour ce carnet. Les liens "more" pointent
   vers des rubriques de sites stables, pas vers un article précis
   (un article précis peut disparaître, une rubrique beaucoup moins).
   ========================================================= */

window.LANGUES_ARTICLES = [
  {
    id: "en-inflation",
    topic: "Economy",
    level: "B1",
    title: "Why does a baguette cost more every year?",
    paras: [
      "Ask your grandparents how much a baguette cost when they were young. The answer will probably surprise you. Over time, the price of almost everything goes up. Economists call this general rise in prices inflation.",
      "To measure inflation, a statistics office does not look at one product. It follows a \"basket\" of goods and services that a typical household buys: food, rent, energy, clothes, transport, haircuts. Every month, it checks the prices in this basket. If the whole basket costs 2% more than one year before, inflation is 2%.",
      "A little inflation is considered normal. The European Central Bank, which manages the euro, aims for inflation of about 2% per year. When prices rise much faster, people lose purchasing power: their salary buys fewer things than before, unless it rises too.",
      "Inflation also changes the value of savings. If you keep 100 euros under your bed for ten years, you still have 100 euros, but they buy less. This is one reason why people put their money in a bank account that pays interest, or invest it.",
      "So the next time a baguette costs a few cents more, remember: it is not only the baker. It is the whole basket moving."
    ],
    glossary: [
      { en: "inflation", fr: "inflation (hausse générale des prix)" },
      { en: "basket", fr: "panier" },
      { en: "household", fr: "ménage, foyer" },
      { en: "purchasing power", fr: "pouvoir d'achat" },
      { en: "savings", fr: "épargne, économies" },
      { en: "interest", fr: "intérêts (ce que rapporte un placement)" }
    ],
    questions: [
      { q: "How do statistics offices measure inflation?", a: "They follow the prices of a basket of goods and services that a typical household buys, and compare its cost with one year before." },
      { q: "What inflation rate does the European Central Bank aim for?", a: "About 2% per year." },
      { q: "Why is it a bad idea to keep cash under your bed for ten years?", a: "Because of inflation, the same amount of money buys fewer things after ten years." }
    ],
    note: "Raconte un achat dont le prix a nettement augmenté autour de toi (cantine, transport, jeu vidéo...). Explique ce que ça change concrètement pour ceux qui le paient.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Des émissions de 6 minutes avec le texte écrit, sur des sujets variés dont l'économie." }
  },
  {
    id: "en-voc",
    topic: "History of finance",
    level: "B1",
    title: "1602: the birth of the stock market",
    paras: [
      "In the early 1600s, ships left Amsterdam for Asia to bring back pepper, nutmeg and other spices. These trips were extremely profitable, but also very risky: a ship could sink, be attacked or simply never come back.",
      "In 1602, Dutch merchants created the Dutch East India Company, known by its initials VOC. Instead of financing one trip at a time, the company raised money from many investors for many years. In exchange, each investor received shares: small pieces of the company.",
      "The clever part was this: if an investor needed their money back, they did not have to wait for the company to close. They could sell their shares to someone else. People began to meet in Amsterdam to buy and sell these shares, and the price changed every day depending on news from the ships. Many historians see this as the first modern stock exchange.",
      "Four centuries later, the idea is the same. When a company is listed on the stock market, anyone can buy a share of it. The price goes up when people believe the company will make more profit, and goes down when they are worried.",
      "The tools have changed, from paper and handshakes to computers that trade in microseconds. But the basic question is still the one Amsterdam merchants asked: how much is a piece of the future worth today?"
    ],
    glossary: [
      { en: "merchants", fr: "marchands, négociants" },
      { en: "raised money", fr: "a levé des fonds" },
      { en: "shares", fr: "actions (parts d'une entreprise)" },
      { en: "stock exchange", fr: "Bourse" },
      { en: "listed", fr: "coté (en Bourse)" },
      { en: "profit", fr: "bénéfice" }
    ],
    questions: [
      { q: "Why were trips to Asia risky?", a: "A ship could sink, be attacked or never come back." },
      { q: "What did investors receive in exchange for their money?", a: "Shares, small pieces of the company." },
      { q: "What was new about these shares?", a: "Investors could sell them to someone else at any time, so a market for shares appeared." }
    ],
    note: "Si tu pouvais acheter une part d'une seule entreprise, laquelle choisirais-tu et pourquoi ? Pense à ce qui pourrait faire monter ou baisser sa valeur.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Des histoires d'économie racontées simplement, en anglais américain." }
  },
  {
    id: "en-tulips",
    topic: "History of finance",
    level: "B2",
    title: "Tulip mania: a bubble, or a good story?",
    paras: [
      "Tulips arrived in the Netherlands in the late 16th century and quickly became a luxury. Some rare bulbs produced flowers with spectacular stripes of colour, and wealthy collectors were ready to pay a lot for them.",
      "In the winter of 1636–1637, the trade went wild. People bought and sold contracts for bulbs that were still in the ground, often hoping to resell them quickly at a higher price. Then, in February 1637, buyers suddenly disappeared and prices collapsed.",
      "For a long time, this episode was told as the perfect example of a speculative bubble: a situation where prices rise far above any reasonable value, simply because everyone expects them to keep rising. Popular books described ruined families and people trading their houses for a single bulb.",
      "More recently, historians have looked at the archives again. The historian Anne Goldgar, for example, found few traces of the widespread ruin described in the famous stories. The crash was real, but it seems to have hit a relatively small group of traders, and the Dutch economy was not destroyed.",
      "The lesson is double. Bubbles do exist, and they usually end badly for the last buyers. But a good story can also spread like a bubble, and it is worth checking the sources before believing it."
    ],
    glossary: [
      { en: "bulbs", fr: "bulbes" },
      { en: "wealthy", fr: "riches" },
      { en: "resell", fr: "revendre" },
      { en: "collapsed", fr: "se sont effondrés" },
      { en: "speculative bubble", fr: "bulle spéculative" },
      { en: "widespread", fr: "généralisé, répandu" }
    ],
    questions: [
      { q: "When did tulip prices collapse?", a: "In February 1637." },
      { q: "What is a speculative bubble, according to the text?", a: "A situation where prices rise far above any reasonable value because everyone expects them to keep rising." },
      { q: "What did more recent research show?", a: "The crash was real but probably hit a small group of traders; the stories of widespread ruin were exaggerated." }
    ],
    note: "As-tu déjà vu un objet devenir à la mode puis perdre tout son prix (cartes, baskets, cryptos, objets de collection) ? Raconte et dis si, selon toi, c'était une bulle.",
    more: { name: "Breaking News English", url: "https://breakingnewsenglish.com/", why: "L'actualité réécrite à plusieurs niveaux de difficulté, avec exercices." }
  },
  {
    id: "en-datasci",
    topic: "Careers",
    level: "A2",
    title: "A day in the life of a data scientist",
    paras: [
      "Lina works as a data scientist for a bank. People often imagine her writing complicated code all day. In reality, her day is more varied.",
      "In the morning, she meets the team that manages credit cards. They have a question: why are more customers closing their cards this year? Lina listens and asks many questions. A good data scientist first needs to understand the problem.",
      "Then she looks for the data. It is in several databases, and it is not clean: some dates are missing, some amounts are negative by mistake. She spends a lot of time cleaning it. Many data scientists say this part takes most of their time.",
      "In the afternoon, she writes a program in Python to compare customers who left with customers who stayed. She makes graphs and finds a pattern: many people who left had a problem with the mobile app in the weeks before.",
      "At the end of the day, she prepares a short presentation. She cannot show complicated equations to the managers, so she tells a clear story with two graphs. The next week, the app team starts fixing the bug.",
      "Maths, programming and communication: Lina uses all three every day."
    ],
    glossary: [
      { en: "customers", fr: "clients" },
      { en: "databases", fr: "bases de données" },
      { en: "missing", fr: "manquant" },
      { en: "cleaning", fr: "nettoyage (des données)" },
      { en: "pattern", fr: "tendance, motif récurrent" },
      { en: "managers", fr: "responsables, dirigeants" }
    ],
    questions: [
      { q: "What is the first thing Lina does when a team has a question?", a: "She listens and asks questions to understand the problem." },
      { q: "Which part of the job takes a lot of time?", a: "Cleaning the data." },
      { q: "What did Lina discover?", a: "Many customers who left had a problem with the mobile app shortly before." }
    ],
    note: "Décris une journée de ton métier idéal dans dix ans. Qu'est-ce qui te plairait le plus, et qu'est-ce qui te fait un peu peur ?",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Des graphiques et des articles en anglais sur l'économie, la santé, l'environnement : du vrai travail de data." }
  },
  {
    id: "en-median",
    topic: "Statistics",
    level: "B1",
    title: "When the average lies",
    paras: [
      "Imagine a small café with ten customers. Each of them earns about 2,000 euros a month. The average income in the café is therefore about 2,000 euros. Now a billionaire walks in and orders a coffee.",
      "Suddenly the average income in the room jumps to millions of euros a month. Nobody in the café has become richer, except that one person was already very rich. The average, also called the mean, is very sensitive to extreme values.",
      "This is why statisticians often prefer the median. To find it, you put all the values in order and take the one in the middle. With eleven people in the café, the median is the income of the sixth person: still about 2,000 euros. The billionaire hardly changes it.",
      "You meet this problem everywhere. When a newspaper writes about the \"average salary\" in a country, a few very high salaries can pull the number up. The median salary is usually lower, and it gives a better idea of what a typical person earns.",
      "Neither number is wrong. They answer different questions. A good habit, when you read a statistic, is to ask: is this a mean or a median, and are there extreme values that could change the picture?"
    ],
    glossary: [
      { en: "income", fr: "revenu" },
      { en: "billionaire", fr: "milliardaire" },
      { en: "mean", fr: "moyenne" },
      { en: "extreme values", fr: "valeurs extrêmes" },
      { en: "median", fr: "médiane" },
      { en: "salary", fr: "salaire" }
    ],
    questions: [
      { q: "Why does the average change so much when the billionaire arrives?", a: "Because the mean is very sensitive to extreme values." },
      { q: "How do you find the median?", a: "You put the values in order and take the one in the middle." },
      { q: "Why is the median salary usually lower than the average salary?", a: "A few very high salaries pull the average up, but they hardly change the median." }
    ],
    note: "Trouve un exemple de ta vie (notes de classe, temps de trajet, argent de poche) où la moyenne donnerait une idée fausse. Explique pourquoi la médiane serait plus juste.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Regarde comment ils présentent les revenus : ils précisent toujours s'il s'agit d'une moyenne ou d'une médiane." }
  },
  {
    id: "en-compound",
    topic: "Personal finance",
    level: "B1",
    title: "The snowball effect of compound interest",
    paras: [
      "Put 1,000 euros in a savings account that pays 5% interest per year. After one year, you have 1,050 euros. So far, nothing magical.",
      "The interesting part starts in year two. The bank now pays 5% on 1,050 euros, not on 1,000. You earn 52.50 euros instead of 50. Each year, you earn interest on your interest. This is called compound interest, and it works like a snowball rolling down a hill: the bigger it gets, the faster it grows.",
      "After ten years, your 1,000 euros have become about 1,629 euros. Without the snowball effect, with only 50 euros per year, you would have 1,500. The difference looks small at first, but it grows quickly with time. After thirty years, compound interest gives you more than 4,300 euros, against 2,500 without it.",
      "Bankers use a quick trick called the rule of 72: divide 72 by the interest rate to estimate how many years it takes to double your money. At 5%, that gives about 14 years.",
      "The snowball also works in the other direction. If you borrow money on a credit card and do not pay it back, the interest is added to your debt, and you pay interest on that too. Time is your friend when you save, and your enemy when you owe."
    ],
    glossary: [
      { en: "savings account", fr: "compte d'épargne, livret" },
      { en: "compound interest", fr: "intérêts composés" },
      { en: "rate", fr: "taux" },
      { en: "double", fr: "doubler" },
      { en: "borrow", fr: "emprunter" },
      { en: "debt", fr: "dette" }
    ],
    questions: [
      { q: "Why do you earn 52.50 euros in the second year instead of 50?", a: "Because the 5% is now calculated on 1,050 euros: you earn interest on your interest." },
      { q: "What is the rule of 72?", a: "Divide 72 by the interest rate to estimate the number of years needed to double your money." },
      { q: "Why can compound interest be dangerous?", a: "When you owe money, interest is added to your debt and you pay interest on it too." }
    ],
    note: "Si tu recevais 1 000 € aujourd'hui, que ferais-tu : les dépenser, les épargner, les investir ? Justifie ton choix avec au moins un argument chiffré.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Beaucoup d'épisodes sur l'argent du quotidien : épargne, crédit, taux." }
  },
  {
    id: "en-nightingale",
    topic: "History of data",
    level: "B1",
    title: "Florence Nightingale, nurse and statistician",
    paras: [
      "Florence Nightingale is famous as a nurse. During the Crimean War, in the 1850s, she worked in a British military hospital in Turkey and visited the wounded soldiers at night with a lamp. But her most powerful weapon was not the lamp. It was data.",
      "Nightingale kept careful records of how soldiers died. She discovered something shocking: far more soldiers died from diseases such as cholera and typhus, often caused by dirty water and crowded rooms, than from wounds received in battle.",
      "Numbers alone did not convince the politicians in London, so she drew them. She created a circular diagram, often called a \"rose\" diagram, where each month was a slice. The colours showed the causes of death. At a glance, anyone could see that most deaths could have been prevented.",
      "Her work helped change how hospitals were built and cleaned. In 1858 she became the first woman elected to the Royal Statistical Society.",
      "Today, data scientists still follow her method: collect reliable data, find what really matters, and present it so clearly that people cannot ignore it."
    ],
    glossary: [
      { en: "nurse", fr: "infirmière" },
      { en: "wounded", fr: "blessés" },
      { en: "records", fr: "registres, relevés" },
      { en: "crowded", fr: "surpeuplé, bondé" },
      { en: "prevented", fr: "évité" },
      { en: "reliable", fr: "fiable" }
    ],
    questions: [
      { q: "What did Nightingale discover in her records?", a: "Many more soldiers died from diseases than from battle wounds." },
      { q: "Why did she draw a diagram?", a: "Because numbers alone did not convince the politicians; a picture made the problem obvious." },
      { q: "What honour did she receive in 1858?", a: "She became the first woman elected to the Royal Statistical Society." }
    ],
    note: "Pense à un graphique (cours, journal, réseau social) qui t'a fait comprendre quelque chose d'un coup. Décris-le et explique pourquoi il marchait mieux qu'un tableau de chiffres.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "L'héritier moderne de Nightingale : des données sérieuses présentées pour être comprises." }
  },
  {
    id: "en-cashless",
    topic: "Society",
    level: "A2",
    title: "Do we still need cash?",
    paras: [
      "In many shops today, people pay with a card or a phone. In some countries, like Sweden, cash has become rare: a lot of small shops, cafés and even some churches prefer payments by phone.",
      "Paying without cash has advantages. It is fast. You do not need to find coins. Shops do not have to count money at night or transport it to the bank. It is also harder to steal money that you cannot touch.",
      "But there are problems too. Some people do not have a bank card or a smartphone, for example some elderly people. If cash disappears, they can be excluded. Electronic payments also need electricity and a working network: during a power cut, a card is useless.",
      "There is also the question of privacy. Every time you pay with a card, a record is created: where, when, how much. Cash leaves no trace.",
      "Because of these problems, several governments want to make sure that people can still use cash. Central banks are also studying digital versions of their currency. The debate is not finished, and your generation will probably decide how it ends."
    ],
    glossary: [
      { en: "cash", fr: "argent liquide" },
      { en: "coins", fr: "pièces de monnaie" },
      { en: "elderly", fr: "âgées" },
      { en: "power cut", fr: "coupure de courant" },
      { en: "privacy", fr: "vie privée" },
      { en: "currency", fr: "monnaie, devise" }
    ],
    questions: [
      { q: "Give two advantages of paying without cash.", a: "It is fast, you do not need coins, shops do not have to count or transport money, it is harder to steal." },
      { q: "Who could be excluded if cash disappears?", a: "People without a bank card or a smartphone, for example some elderly people." },
      { q: "Why is privacy a problem with card payments?", a: "Every payment creates a record of where, when and how much you paid." }
    ],
    note: "Pour ou contre une société sans argent liquide ? Donne ton avis en t'appuyant sur deux arguments, et réponds à une objection.",
    more: { name: "News in Levels", url: "https://www.newsinlevels.com/", why: "L'actualité du monde en trois niveaux de difficulté, avec audio." }
  },
  {
    id: "en-turing",
    topic: "Science",
    level: "B2",
    title: "Can machines think? Alan Turing's question",
    paras: [
      "In 1950, the British mathematician Alan Turing published an article that began with a simple question: \"Can machines think?\" He quickly decided that the question was too vague, because nobody agrees on what \"thinking\" means.",
      "So he replaced it with a game. A human judge has a written conversation with two hidden partners: one is a person, the other is a machine. If the judge cannot reliably tell which is which, Turing suggested, we should accept that the machine behaves intelligently. He called it the imitation game; today it is known as the Turing test.",
      "Turing was not only a philosopher. During the Second World War, he worked at Bletchley Park, in England, where he played a central role in breaking German coded messages. His ideas about a universal computing machine also helped lay the foundations of computer science.",
      "Seventy years later, chatbots can hold conversations that many people find convincing. Does this mean that Turing's question has been answered? Not really. Many researchers argue that imitating a conversation is not the same as understanding it.",
      "Turing's real legacy may be his method: when a question is too vague to answer, turn it into something you can test."
    ],
    glossary: [
      { en: "vague", fr: "flou, imprécis" },
      { en: "judge", fr: "juge, arbitre" },
      { en: "reliably", fr: "de façon fiable" },
      { en: "coded messages", fr: "messages chiffrés" },
      { en: "foundations", fr: "fondations, bases" },
      { en: "legacy", fr: "héritage" }
    ],
    questions: [
      { q: "Why did Turing replace the question \"Can machines think?\"", a: "Because it was too vague: nobody agrees on what thinking means." },
      { q: "How does the imitation game work?", a: "A judge talks in writing with a hidden human and a hidden machine; if he cannot tell which is which, the machine passes." },
      { q: "What did Turing do during the Second World War?", a: "He worked at Bletchley Park and helped break German coded messages." }
    ],
    note: "Une IA qui discute comme un humain « pense »-t-elle vraiment ? Donne ton avis en une vingtaine de lignes, avec un exemple tiré de ce que tu as déjà vu ou utilisé.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Plusieurs épisodes parlent de technologie et d'intelligence artificielle." }
  },
  {
    id: "en-forecast",
    topic: "Probability",
    level: "B1",
    title: "What does \"70% chance of rain\" really mean?",
    paras: [
      "You check the weather app before going out: \"70% chance of rain\". Should you take an umbrella? Most people would say yes. But what does that number actually mean?",
      "It does not mean that it will rain 70% of the day, or over 70% of the city. It means that, on days with conditions like today's, it rains on about seven days out of ten. Forecasters use computer models that simulate the atmosphere many times with slightly different starting points, and they count how often rain appears.",
      "This leads to a strange situation. If the forecast says 70% and it stays dry, the forecaster was not necessarily wrong. Three days out of ten, it is supposed to stay dry. To judge a forecaster, you must look at many forecasts: on all the days announced at 70%, did it rain about 70% of the time? If yes, the forecasts are well calibrated.",
      "The same idea is used in finance. A bank may estimate that a borrower has a 5% probability of not paying back a loan. For one person, the event happens or it does not. The estimate becomes meaningful when you look at thousands of loans.",
      "So take the umbrella. And remember that a probability is not a promise; it is a statement about many similar situations."
    ],
    glossary: [
      { en: "umbrella", fr: "parapluie" },
      { en: "forecasters", fr: "prévisionnistes" },
      { en: "simulate", fr: "simuler" },
      { en: "calibrated", fr: "bien calibré (fiable en moyenne)" },
      { en: "borrower", fr: "emprunteur" },
      { en: "loan", fr: "prêt" }
    ],
    questions: [
      { q: "What does \"70% chance of rain\" mean?", a: "On days with similar conditions, it rains about seven days out of ten." },
      { q: "If it does not rain, was the forecast wrong?", a: "Not necessarily: you have to check many forecasts to see if they are well calibrated." },
      { q: "How is the same idea used in finance?", a: "Banks estimate the probability that a borrower will not pay back a loan, and the estimate makes sense over thousands of loans." }
    ],
    note: "Trouve une situation où tu as pris une décision en fonction d'une probabilité (météo, contrôle surprise, match). Explique ton raisonnement et si tu le referais.",
    more: { name: "Breaking News English", url: "https://breakingnewsenglish.com/", why: "Pratique : chaque leçon existe en plusieurs niveaux, tu peux monter progressivement." }
  }
];
