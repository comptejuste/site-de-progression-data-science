/* =========================================================
   langues.js — articles en anglais et sujets de note en français
   ---------------------------------------------------------
   Chaque semaine, la page choisit UN article dans cette liste
   (voir Weeks.articleIndex dans js/langues.js). Les 10 premiers sont
   ceux de départ ; les 40 suivants sont rangés du plus facile au plus
   difficile, dans l'ordre où ils arrivent semaine après semaine.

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
  },
  {
    id: "en-billion",
    topic: "Numbers",
    level: "A2",
    title: "How big is a billion?",
    paras: [
      "Here is a trap for French speakers. In English, a billion is a thousand million: 1,000,000,000. In French, that number is \"un milliard\". The French word \"billion\" means a million million, and in English that is a trillion. So when an English newspaper says that a company is worth 3 billion dollars, it means 3 milliards.",
      "Big numbers are hard to imagine, so let's use time. If you count one number every second, without stopping to eat or sleep, you reach one million in about eleven and a half days. To reach one billion, you need almost 32 years.",
      "The same difference appears with money. Imagine you earn 1,000 euros a day. After three years, you have about one million euros. To have one billion, you would have to work every day for more than 2,700 years.",
      "This is why journalists often compare large amounts to something we know. A budget of 10 billion euros is easier to understand as \"about 150 euros per person in France\". Dividing a total by the number of people is a simple habit, and it makes many numbers in the news much clearer.",
      "Next time you read \"billion\", stop for one second and translate it correctly: milliard."
    ],
    glossary: [
      { en: "billion", fr: "milliard (en anglais !)" },
      { en: "trillion", fr: "billion en français (mille milliards)" },
      { en: "worth", fr: "qui vaut" },
      { en: "earn", fr: "gagner (de l'argent)" },
      { en: "amounts", fr: "montants, sommes" },
      { en: "budget", fr: "budget" }
    ],
    questions: [
      { q: "What is \"a billion\" in French?", a: "Un milliard (a thousand million)." },
      { q: "How long does it take to count to one billion, one number per second?", a: "Almost 32 years." },
      { q: "What simple habit makes big numbers in the news clearer?", a: "Dividing the total by the number of people." }
    ],
    note: "Trouve un grand nombre dans l'actualité (budget, salaire d'un sportif, valeur d'une entreprise). Rends-le compréhensible en le divisant ou en le comparant à quelque chose de concret, et explique ce que tu en penses.",
    more: { name: "News in Levels", url: "https://www.newsinlevels.com/", why: "Des nouvelles du jour réécrites en 3 niveaux : parfait pour commencer doucement." }
  },
  {
    id: "en-algorithm",
    topic: "Computing",
    level: "A2",
    title: "An algorithm is just a recipe",
    paras: [
      "People often talk about algorithms as if they were something magical. In fact, you already use algorithms every day. An algorithm is a list of clear steps that solves a problem. A cooking recipe is a good example: take two eggs, beat them, heat the pan, pour the eggs, wait two minutes.",
      "A good algorithm has three qualities. Each step must be precise, so that anyone can follow it. The steps must be in the right order. And the algorithm must stop at some point with a result.",
      "Here is a famous one. You want to find a word in a paper dictionary. You do not read every page from the start. You open the dictionary in the middle, check if your word comes before or after, and keep only that half. Then you repeat. With a dictionary of 1,000 pages, you find the right page in about ten steps. Computer scientists call this a binary search.",
      "Computers are very fast, but they are not clever. They only do exactly what the algorithm says. If a step is badly written, the computer will repeat the mistake millions of times, very quickly.",
      "So when you write a program in Python, you are not talking to a genius. You are writing a recipe for a very fast, very obedient cook."
    ],
    glossary: [
      { en: "algorithms", fr: "algorithmes" },
      { en: "steps", fr: "étapes" },
      { en: "recipe", fr: "recette" },
      { en: "pour", fr: "verser" },
      { en: "binary search", fr: "recherche dichotomique" },
      { en: "obedient", fr: "obéissant" }
    ],
    questions: [
      { q: "What is an algorithm, according to the article?", a: "A list of clear steps that solves a problem." },
      { q: "What are the three qualities of a good algorithm?", a: "Precise steps, in the right order, and it must stop with a result." },
      { q: "How many steps do you need to find a page in a 1,000-page dictionary with a binary search?", a: "About ten." }
    ],
    note: "Écris en français l'algorithme d'une tâche que tu fais souvent (préparer ton sac, réviser un chapitre). Puis explique quelle étape serait la plus difficile à faire comprendre à un ordinateur.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Cherche les épisodes sur la technologie : vocabulaire simple, texte écrit disponible." }
  },
  {
    id: "en-budget",
    topic: "Personal finance",
    level: "A2",
    title: "Your first budget",
    paras: [
      "A budget is not only for governments and companies. It is simply a plan for your money: what comes in, and what goes out. Making one is the first skill of personal finance, and you can start with pocket money.",
      "Step one: write down your income. For a student, this can be pocket money, a birthday present or a small summer job. Step two: write down your expenses for one month. Be honest. Small things count, like snacks, phone credit or a cinema ticket.",
      "Step three: compare the two lists. Many people are surprised. The big expenses are easy to remember, but the small ones add up. Two euros a day for a drink becomes about sixty euros a month.",
      "Some people use a simple rule to organise their money. They split it into three parts: needs (things you must pay), wants (things you enjoy) and savings (money for later). The exact percentages are less important than the habit of deciding before you spend.",
      "A budget is also a good first data project. If you write your expenses in a spreadsheet, you can make a chart, calculate an average per week and see where your money really goes. Real data scientists start with exactly this kind of question."
    ],
    glossary: [
      { en: "income", fr: "revenus, ce qui rentre" },
      { en: "expenses", fr: "dépenses" },
      { en: "pocket money", fr: "argent de poche" },
      { en: "add up", fr: "s'additionnent, finissent par compter" },
      { en: "savings", fr: "épargne, économies" },
      { en: "spreadsheet", fr: "tableur (type Excel)" }
    ],
    questions: [
      { q: "What are the first two steps of making a budget?", a: "Write down your income, then write down your expenses for one month." },
      { q: "Why are people often surprised when they compare the lists?", a: "Because small expenses add up to a lot of money." },
      { q: "What are the three parts of the simple rule?", a: "Needs, wants and savings." }
    ],
    note: "Fais la liste de tes dépenses d'une semaine (même petites). Quelle catégorie t'a surpris ? Propose une règle simple que tu pourrais suivre.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Des histoires courtes sur l'argent du quotidien, racontées simplement." }
  },
  {
    id: "en-prepa",
    topic: "Education",
    level: "A2",
    title: "Explaining French \"prépa\" to a foreign friend",
    paras: [
      "Imagine you meet a student from Canada. She asks what you want to do after high school. You answer \"prépa\", and she looks confused. This system does not exist in most countries, so you need to explain it in English.",
      "You can say: \"After the baccalauréat, some students spend two years in preparatory classes. These classes are very intensive. We study mathematics, economics, languages and general culture for many hours a week, with a lot of homework and regular oral tests.\"",
      "Then explain the goal: \"At the end of the two years, we take competitive exams. The best students get a place in a grande école, a selective school for engineering, business or statistics.\" The key word is competitive: it is not enough to pass, you must be ranked high enough.",
      "Your friend may ask why students accept so much pressure. A good answer is that the grandes écoles offer excellent teaching, small classes and strong links with companies. Many graduates find interesting jobs quickly.",
      "Practise this little speech. In an interview for an exchange program or an internship abroad, you will probably have to explain your studies in English. Being clear and simple will make a good impression."
    ],
    glossary: [
      { en: "high school", fr: "lycée" },
      { en: "preparatory classes", fr: "classes préparatoires" },
      { en: "homework", fr: "devoirs à la maison" },
      { en: "competitive exams", fr: "concours" },
      { en: "ranked", fr: "classé" },
      { en: "graduates", fr: "diplômés" },
      { en: "internship", fr: "stage" }
    ],
    questions: [
      { q: "How long does prépa last?", a: "Two years." },
      { q: "Why is \"competitive\" the key word?", a: "Because passing is not enough: you must be ranked high enough to get a place." },
      { q: "Why do students accept the pressure, according to the article?", a: "Because grandes écoles offer excellent teaching, small classes, links with companies and good jobs." }
    ],
    note: "Explique en français, comme à un ami qui ne connaît rien au système, le parcours que tu vises (prépa, école, métier). Puis note les trois mots anglais qui te manqueraient pour le dire en anglais.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Plusieurs épisodes parlent d'études et de travail : utile pour préparer ce genre de présentation." }
  },
  {
    id: "en-chessboard",
    topic: "Mathematics",
    level: "A2",
    title: "Rice on a chessboard",
    paras: [
      "An old legend tells the story of the inventor of chess. The king loved the game so much that he offered the inventor any reward. The inventor asked for something that seemed very modest: one grain of rice on the first square of the chessboard, two on the second, four on the third, and so on, doubling each time until the 64th square.",
      "The king laughed and accepted. A few grains of rice! But his servants soon stopped laughing. On the 10th square, there were already 512 grains. On the 21st, more than one million. On the last square alone, there were more than nine billion billion grains.",
      "In total, the inventor asked for 2 to the power 64, minus 1, grains. That is about 18 billion billion grains, much more than all the rice that humans have ever grown. The king could never pay.",
      "This story shows how exponential growth works. At the beginning, doubling looks slow and harmless. Then, suddenly, the numbers explode. Our brains are used to things that grow step by step, so we are bad at imagining this kind of growth.",
      "You meet exponential growth in many places: in the spread of a virus, in compound interest, or in the number of people who see a video that goes viral."
    ],
    glossary: [
      { en: "reward", fr: "récompense" },
      { en: "grain", fr: "grain" },
      { en: "square", fr: "case (d'un échiquier)" },
      { en: "doubling", fr: "en doublant" },
      { en: "to the power", fr: "puissance (2 puissance 64)" },
      { en: "exponential growth", fr: "croissance exponentielle" },
      { en: "harmless", fr: "inoffensif" }
    ],
    questions: [
      { q: "How many grains are on the 10th square?", a: "512." },
      { q: "Why could the king never pay?", a: "Because the total (2 to the power 64, minus 1) is more than all the rice humans have ever grown." },
      { q: "Why are we bad at imagining exponential growth?", a: "Because our brains are used to things that grow step by step." }
    ],
    note: "Cherche un exemple de croissance exponentielle (abonnés, épidémie, épargne). Explique avec tes mots pourquoi elle paraît lente au début puis explose, en t'appuyant sur un calcul simple.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Des graphiques sur la population, la santé, l'économie : beaucoup de courbes exponentielles à observer." }
  },
  {
    id: "en-python",
    topic: "Data science",
    level: "A2",
    title: "Why do data scientists love Python?",
    paras: [
      "Python is a programming language created by Guido van Rossum and first released in 1991. Its name does not come from the snake, but from Monty Python, a British comedy group. Today it is one of the most popular languages in the world, especially in data science.",
      "The first reason is that Python is easy to read. A line of Python often looks almost like English. Beginners can write useful programs after a few hours, and experienced programmers can read each other's code quickly.",
      "The second reason is its libraries. A library is a collection of code that other people have already written and shared for free. With pandas, you can open a table with millions of rows. With matplotlib, you can draw a chart in three lines. With scikit-learn, you can train a machine learning model.",
      "The third reason is the community. When you have a problem, someone has probably had the same problem before and explained the solution online. For a beginner, this help is very precious.",
      "Python is not perfect. It is slower than some other languages. But in data science, the time of the programmer is often more expensive than the time of the computer, and that is why Python wins."
    ],
    glossary: [
      { en: "programming language", fr: "langage de programmation" },
      { en: "released", fr: "sorti, publié" },
      { en: "libraries", fr: "bibliothèques (de code)" },
      { en: "rows", fr: "lignes (d'un tableau)" },
      { en: "train", fr: "entraîner" },
      { en: "community", fr: "communauté" }
    ],
    questions: [
      { q: "Where does the name Python come from?", a: "From Monty Python, a British comedy group." },
      { q: "What is a library?", a: "A collection of code that other people have written and shared for free." },
      { q: "Why does Python win in data science even if it is slower?", a: "Because the programmer's time is often more expensive than the computer's time." }
    ],
    note: "Tu as commencé Python dans le carnet. Raconte ce qui t'a paru facile et ce qui t'a bloqué. Qu'est-ce que tu aimerais être capable de programmer dans un an ?",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Écoute régulière, 6 minutes : idéal pour habituer ton oreille au vocabulaire technique simple." }
  },
  {
    id: "en-supply",
    topic: "Economy",
    level: "B1",
    title: "Why concert tickets disappear in minutes",
    paras: [
      "A famous singer announces a tour. On the day the tickets go on sale, millions of fans connect at the same time. Ten minutes later, everything is sold out, and some tickets appear on resale websites at five times the original price. What happened?",
      "Economists explain this with supply and demand. The supply is the number of seats: a stadium has a fixed number, maybe 60,000. The demand is the number of people who want a seat at a given price. When demand is much larger than supply, there is a shortage.",
      "In a free market, a shortage usually pushes the price up until the number of buyers matches the number of seats. But many artists choose a price lower than this level, because they want real fans, not only rich ones, to come. The result: too many buyers for too few tickets.",
      "This gap creates an opportunity for resellers. They buy tickets quickly, sometimes with computer programs, and sell them again at the price the market would accept. Some countries try to limit resale, others accept it.",
      "There is no perfect solution. A high price is efficient but unfair to poorer fans. A low price is fairer but creates queues, frustration and resale. Every economic choice has a cost somewhere."
    ],
    glossary: [
      { en: "sold out", fr: "complet, tout vendu" },
      { en: "resale", fr: "revente" },
      { en: "supply and demand", fr: "l'offre et la demande" },
      { en: "shortage", fr: "pénurie" },
      { en: "resellers", fr: "revendeurs" },
      { en: "efficient", fr: "efficace (économiquement)" },
      { en: "queues", fr: "files d'attente" }
    ],
    questions: [
      { q: "What is the supply in the case of a concert?", a: "The fixed number of seats." },
      { q: "Why do many artists choose a price lower than the market price?", a: "Because they want real fans, not only rich ones, to be able to come." },
      { q: "What is the problem with a low price?", a: "It creates queues, frustration and resale at higher prices." }
    ],
    note: "Prends un objet très demandé (place de concert, console, sneakers). À ton avis, vaut-il mieux le vendre cher ou limiter la revente ? Défends une position avec deux arguments.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Ils expliquent souvent l'économie à partir d'histoires concrètes comme celle-ci." }
  },
  {
    id: "en-bug",
    topic: "History of computing",
    level: "B1",
    title: "The first computer bug was a real insect",
    paras: [
      "On 9 September 1947, engineers working on the Harvard Mark II computer had a problem: the machine was giving wrong results. They searched inside it and found the cause. A moth was trapped in one of the relays, the small switches that the computer used to calculate.",
      "The team removed the insect and taped it into their logbook, with a note: \"First actual case of bug being found.\" The page still exists and is kept at the Smithsonian, a famous museum in Washington.",
      "The joke worked because the word \"bug\" was already used for technical problems. Engineers, including Thomas Edison, had said \"bug\" for small faults in machines since the 19th century. The moth simply made the word perfect.",
      "This story is often told with Grace Hopper, a mathematician and officer in the US Navy who worked on these early computers. She loved telling it, and she helped make the word popular. Later, she played an important role in creating programming languages that look more like English.",
      "Today, programmers spend a large part of their time debugging, which means finding and correcting errors. The bugs are no longer insects, but the method is the same: observe the wrong result, look for the cause, test a correction."
    ],
    glossary: [
      { en: "moth", fr: "papillon de nuit, mite" },
      { en: "relays", fr: "relais (interrupteurs électriques)" },
      { en: "switches", fr: "interrupteurs" },
      { en: "logbook", fr: "journal de bord" },
      { en: "faults", fr: "défauts, pannes" },
      { en: "debugging", fr: "débogage (corriger les erreurs)" }
    ],
    questions: [
      { q: "What did the engineers find inside the Harvard Mark II?", a: "A moth trapped in one of the relays." },
      { q: "Was \"bug\" a new word in 1947?", a: "No, engineers had used it for small technical faults since the 19th century." },
      { q: "What does debugging mean?", a: "Finding and correcting errors in a program." }
    ],
    note: "Raconte la dernière fois qu'une chose n'a pas marché (exercice, programme, objet) et comment tu as trouvé la cause. Ta méthode ressemblait-elle à celle des programmeurs ?",
    more: { name: "Breaking News English", url: "https://breakingnewsenglish.com/", why: "Des articles courts sur la science et la technologie, avec exercices." }
  },
  {
    id: "en-correlation",
    topic: "Statistics",
    level: "B1",
    title: "Ice cream does not cause drowning",
    paras: [
      "If you look at the data for a whole year, you will find something strange: on days when people buy a lot of ice cream, more people drown. Should we ban ice cream to save lives?",
      "Of course not. Ice cream and drowning are correlated: they go up and down together. But one does not cause the other. Both are caused by a third factor, the weather. When it is hot, people buy ice cream, and people also go swimming, so there are more accidents in the water.",
      "Statisticians call this third factor a confounding variable. It is hidden behind the data and creates a link that is not a real cause. Confusing correlation with causation is one of the most common mistakes in the news.",
      "So how can we prove that one thing really causes another? The best method is an experiment. In a randomised trial, we divide people into two groups by chance and change only one thing for one group. If the results differ, the cause is probably that one thing.",
      "Experiments are not always possible: we cannot make some people smoke to study cancer. Then researchers use careful statistical methods. But the first reflex is simple: when you see two things moving together, ask what else could explain it."
    ],
    glossary: [
      { en: "drown", fr: "se noyer" },
      { en: "correlated", fr: "corrélés (varient ensemble)" },
      { en: "confounding variable", fr: "facteur de confusion (variable cachée)" },
      { en: "causation", fr: "causalité" },
      { en: "randomised trial", fr: "essai randomisé (groupes tirés au hasard)" },
      { en: "by chance", fr: "au hasard" }
    ],
    questions: [
      { q: "What third factor explains both ice cream sales and drowning?", a: "The weather (hot days)." },
      { q: "What is a confounding variable?", a: "A hidden factor that creates a link between two things that is not a real cause." },
      { q: "What is the best method to prove a cause?", a: "An experiment, ideally a randomised trial." }
    ],
    note: "Invente ou trouve deux choses qui évoluent ensemble sans que l'une cause l'autre (par exemple au lycée). Quel facteur caché les relie ? Explique comment tu pourrais le vérifier.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Plein de graphiques où l'on peut s'entraîner à se demander : corrélation ou causalité ?" }
  },
  {
    id: "en-bank",
    topic: "Finance",
    level: "B1",
    title: "What does a bank do with your money?",
    paras: [
      "When you put 100 euros in a bank account, you might imagine that your banknotes wait in a safe with your name on them. In reality, the bank does not keep most of the money. It uses it.",
      "A bank's basic job is to connect two groups of people. Savers have money they do not need now. Borrowers need money now: a family that buys a flat, a company that builds a factory. The bank takes deposits from the first group and lends to the second.",
      "The bank earns money on the difference. It pays savers a low interest rate, or sometimes nothing, and it charges borrowers a higher rate. With this margin, it pays its employees, covers the loans that are never repaid, and makes a profit.",
      "But there is a risk. If all the savers come on the same day to take their money back, the bank cannot pay everyone, because the money has been lent. This is called a bank run. To avoid panic, rules require banks to keep reserves, and in the European Union deposits are guaranteed up to 100,000 euros per person and per bank.",
      "So your money is not sleeping. It is helping someone else buy a house or start a business, and the bank is paid for organising this exchange and taking the risk."
    ],
    glossary: [
      { en: "safe", fr: "coffre-fort" },
      { en: "savers", fr: "épargnants" },
      { en: "borrowers", fr: "emprunteurs" },
      { en: "deposits", fr: "dépôts" },
      { en: "lends", fr: "prête (lend)" },
      { en: "margin", fr: "marge" },
      { en: "bank run", fr: "panique bancaire (tout le monde retire en même temps)" }
    ],
    questions: [
      { q: "Which two groups does a bank connect?", a: "Savers, who have money they do not need now, and borrowers, who need money now." },
      { q: "How does a bank earn money?", a: "It pays savers a low interest rate and charges borrowers a higher rate." },
      { q: "Up to what amount are deposits guaranteed in the EU?", a: "100,000 euros per person and per bank." }
    ],
    note: "Si tu étais banquier, à qui prêterais-tu en priorité : un étudiant, une jeune entreprise ou une famille qui achète un appartement ? Explique ton choix en parlant du risque.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Plusieurs épisodes expliquent le fonctionnement des banques de façon très vivante." }
  },
  {
    id: "en-polls",
    topic: "Statistics",
    level: "B1",
    title: "How can 1,000 people speak for 50 million?",
    paras: [
      "Before an election, newspapers publish polls: \"candidate A, 27%; candidate B, 24%\". Usually, only about 1,000 people were asked. How can such a small group tell us what millions of voters think?",
      "Think about cooking soup. To know if it needs salt, you do not eat the whole pot. You stir it well and taste one spoon. If the soup is well mixed, one spoon is enough. A poll works the same way: the important thing is not the size of the sample, but whether it is well mixed.",
      "A good sample must be representative: it should look like the whole population, with the right share of young and old people, men and women, cities and villages, and so on. In France, polling companies often use quotas: they choose people so that these shares match the official statistics.",
      "Even a good poll has a margin of error. With 1,000 people, the result can be wrong by about 3 points in either direction. So if candidate A has 27% and candidate B has 24%, the poll cannot really say who is ahead.",
      "Polls can also fail for other reasons: some people refuse to answer, some change their mind, some do not tell the truth. A poll is a photo of opinion on one day, not a prediction of the result."
    ],
    glossary: [
      { en: "polls", fr: "sondages" },
      { en: "stir", fr: "remuer, mélanger" },
      { en: "sample", fr: "échantillon" },
      { en: "representative", fr: "représentatif" },
      { en: "quotas", fr: "quotas (méthode des quotas)" },
      { en: "margin of error", fr: "marge d'erreur" },
      { en: "ahead", fr: "en tête, devant" }
    ],
    questions: [
      { q: "What does the soup example explain?", a: "That a small sample is enough if it is well mixed, that is, representative." },
      { q: "What is the margin of error for a poll of 1,000 people?", a: "About 3 points in either direction." },
      { q: "Why can't the poll say if candidate A (27%) is ahead of B (24%)?", a: "Because the difference is within the margin of error." }
    ],
    note: "Imagine que tu dois sonder ton lycée sur une question (cantine, horaires). Comment choisirais-tu 50 élèves pour que ton échantillon soit représentatif ? Quels pièges éviter ?",
    more: { name: "Breaking News English", url: "https://breakingnewsenglish.com/", why: "Pour lire l'actualité, y compris les élections, avec un anglais adapté à ton niveau." }
  },
  {
    id: "en-gdp",
    topic: "Economy",
    level: "B1",
    title: "GDP: one number to measure a country",
    paras: [
      "When journalists say that the economy is growing, they usually mean that GDP is growing. GDP stands for gross domestic product. It is the total value of all the goods and services produced in a country during one year.",
      "The idea was developed in the 1930s, during the Great Depression. Governments needed to know how bad the crisis was, and economists like Simon Kuznets in the United States built the first national accounts. France's GDP today is close to 3,000 billion euros per year.",
      "GDP is useful because it allows comparisons. If it rises by 1% compared with last year, the country produced a little more. If it falls for two quarters in a row, people often say the country is in recession. Dividing GDP by the population gives GDP per capita, a rough measure of the average standard of living.",
      "But GDP has limits, and Kuznets himself warned about them. It does not count work that is not paid, like cooking at home or caring for a parent. It does not say how income is shared between rich and poor. And it can rise when we cut down a forest or repair damage after a disaster.",
      "This is why many economists now look at other indicators too: inequality, health, education, pollution. GDP is a powerful tool, but it is not a measure of happiness."
    ],
    glossary: [
      { en: "GDP", fr: "PIB (produit intérieur brut)" },
      { en: "goods and services", fr: "biens et services" },
      { en: "national accounts", fr: "comptabilité nationale" },
      { en: "quarters", fr: "trimestres" },
      { en: "recession", fr: "récession" },
      { en: "per capita", fr: "par habitant" },
      { en: "standard of living", fr: "niveau de vie" }
    ],
    questions: [
      { q: "What does GDP measure?", a: "The total value of all goods and services produced in a country in one year." },
      { q: "When do people often say a country is in recession?", a: "When GDP falls for two quarters in a row." },
      { q: "Give two things that GDP does not measure.", a: "Unpaid work (like cooking at home), how income is shared, pollution, happiness (any two)." }
    ],
    note: "Si tu devais inventer un indicateur pour mesurer si un pays « va bien », que mettrais-tu dedans en plus du PIB ? Choisis trois éléments et justifie-les.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Compare le PIB par habitant, l'espérance de vie et l'éducation de tous les pays." }
  },
  {
    id: "en-smith",
    topic: "History of economics",
    level: "B1",
    title: "Adam Smith and the pin factory",
    paras: [
      "In 1776, a Scottish philosopher named Adam Smith published a book with a very long title, usually shortened to The Wealth of Nations. It is often considered the first great book of modern economics.",
      "Smith begins with a surprising example: a factory that makes pins. If one worker does everything alone, he can maybe make twenty pins a day. But in a factory where the work is divided into about eighteen small operations, one man pulls out the wire, another straightens it, another cuts it, and so on. With this method, ten workers can make about 48,000 pins a day.",
      "This is the division of labour. When each person specialises in one task, they become faster and more skilled, and they lose less time moving from one job to another. For Smith, this explains why some nations become rich.",
      "Smith also asked why markets work at all. The baker does not give us bread out of kindness, he wrote, but because he wants to earn money. By following their own interest, people end up serving others. This idea was later summarised by a famous image from his work: the invisible hand.",
      "Smith was not naive, though. He also saw that very repetitive work could make workers bored and less educated, and he thought the state should pay for schools. Like many great ideas, his are more subtle than the slogans made from them."
    ],
    glossary: [
      { en: "wealth", fr: "richesse" },
      { en: "pins", fr: "épingles" },
      { en: "wire", fr: "fil de fer" },
      { en: "division of labour", fr: "division du travail" },
      { en: "specialises", fr: "se spécialise" },
      { en: "kindness", fr: "gentillesse, bonté" },
      { en: "invisible hand", fr: "main invisible" }
    ],
    questions: [
      { q: "How many pins can ten workers make per day with the division of labour?", a: "About 48,000." },
      { q: "Why, according to Smith, does the baker sell us bread?", a: "Because he wants to earn money, not out of kindness." },
      { q: "What risk of the division of labour did Smith see?", a: "Very repetitive work could make workers bored and less educated." }
    ],
    note: "Trouve un exemple de division du travail dans ta vie (projet de groupe, cuisine, sport). Qu'est-ce qu'elle a amélioré, et qu'est-ce qu'elle a rendu moins intéressant ?",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Les grandes idées de l'économie racontées à travers des histoires." }
  },
  {
    id: "en-pascal",
    topic: "History of mathematics",
    level: "B1",
    title: "The letters that invented probability",
    paras: [
      "In 1654, a French gambler, the Chevalier de Méré, asked the mathematician Blaise Pascal a question that had puzzled people for a long time. Two players bet the same amount of money on a game. The first to win three rounds takes everything. But the game is interrupted when one player has won two rounds and the other only one. How should they share the money fairly?",
      "Pascal wrote to another great mathematician, Pierre de Fermat, who lived in Toulouse. In a series of letters, the two men found the answer. Their idea was simple and new: do not look at what has already happened, look at what could still happen.",
      "If they played one more round, the first player would win the game with a probability of one half. If he lost that round, they would play a last one, and he would still have a one-half chance. In total, the second player can only win by winning two rounds in a row: a chance of one in four. So the fair split is three quarters of the money for the first player and one quarter for the second.",
      "This reasoning introduced the idea of expected value: the average result you can expect if a situation is repeated many times. It is still one of the most important tools in statistics, insurance and finance.",
      "It is a nice story: a question about gambling, two people writing letters, and the birth of a whole branch of mathematics."
    ],
    glossary: [
      { en: "gambler", fr: "joueur (de jeux d'argent)" },
      { en: "puzzled", fr: "laissé perplexe" },
      { en: "bet", fr: "parient (bet)" },
      { en: "rounds", fr: "manches" },
      { en: "fairly", fr: "équitablement" },
      { en: "split", fr: "partage" },
      { en: "expected value", fr: "espérance (mathématique)" }
    ],
    questions: [
      { q: "What was the Chevalier de Méré's question?", a: "How to share the money fairly when a game is interrupted before the end." },
      { q: "What was Pascal and Fermat's new idea?", a: "To look at what could still happen, not at what had already happened." },
      { q: "What is the fair split in the example?", a: "Three quarters for the first player, one quarter for the second." }
    ],
    note: "Refais le raisonnement de Pascal et Fermat avec tes mots, en français, comme si tu l'expliquais à un camarade. Puis invente une situation de partage équitable de ton quotidien.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Des épisodes sur l'histoire et la science, avec le texte complet à lire." }
  },
  {
    id: "en-birthday",
    topic: "Probability",
    level: "B1",
    title: "The birthday surprise",
    paras: [
      "Here is a question to ask your class. How many people do you need in a room for the chance that two of them share the same birthday to be more than 50%? Most people answer around 180, half of 365. The real answer is only 23.",
      "This result is so surprising that it is called the birthday paradox. It is not really a paradox, because the mathematics is correct. It only shows that our intuition is bad at this kind of question.",
      "The trick is to count pairs, not people. With 23 people, there are 253 different pairs. Each pair has a small chance of sharing a birthday, but with so many pairs, the small chances add up. With 70 people, the probability is more than 99.9%.",
      "The easiest way to calculate it is to compute the opposite: the probability that nobody shares a birthday. The second person must avoid one date, the third must avoid two dates, and so on. You multiply all these probabilities, then subtract the result from 1.",
      "This idea is used in computer security. Systems that give a short code to each file must be careful: even if there are millions of possible codes, two files will get the same code much sooner than you think. Engineers call this a collision."
    ],
    glossary: [
      { en: "share", fr: "partager, avoir en commun" },
      { en: "paradox", fr: "paradoxe" },
      { en: "intuition", fr: "intuition" },
      { en: "pairs", fr: "paires" },
      { en: "subtract", fr: "soustraire" },
      { en: "collision", fr: "collision (deux éléments reçoivent le même code)" }
    ],
    questions: [
      { q: "How many people are needed for a more than 50% chance of a shared birthday?", a: "23." },
      { q: "Why is the probability so high with few people?", a: "Because we must count pairs, and 23 people make 253 pairs." },
      { q: "What is the easiest way to calculate it?", a: "Compute the probability that nobody shares a birthday, then subtract it from 1." }
    ],
    note: "Vérifie le paradoxe dans ta classe ou ta famille élargie : combien de personnes, y a-t-il une date commune ? Puis explique en français pourquoi notre intuition se trompe.",
    more: { name: "Breaking News English", url: "https://breakingnewsenglish.com/", why: "Lecture régulière : quelques minutes par jour suffisent pour progresser." }
  },
  {
    id: "en-gambler",
    topic: "Probability",
    level: "B1",
    title: "The night the ball landed on black 26 times",
    paras: [
      "On a summer night in 1913, at the casino of Monte Carlo, something incredible happened at a roulette table: the ball landed on black again and again. After about fifteen blacks, players started to bet huge amounts on red. Surely, they thought, red had to come now.",
      "It did not. The ball landed on black 26 times in a row, and the casino won millions of francs. The players had made a mistake that now has a name: the gambler's fallacy.",
      "The fallacy is the belief that past results change the probability of the next one. But a roulette wheel has no memory. On each spin, the chance of black is the same, a little less than one half, whatever happened before. A long series of blacks is very unlikely before it starts, but once fifteen blacks have happened, the next spin is like any other.",
      "We make this mistake in daily life too. A family with three boys may think the next baby will surely be a girl. A footballer who missed three penalties may be told that he is \"due\" to score. In both cases, the past does not push the future.",
      "Be careful, though: in many real situations, events are not independent. A tired player really does miss more. The lesson is not that the past never matters, but that you must ask whether there is a real link."
    ],
    glossary: [
      { en: "landed", fr: "est tombée (sur)" },
      { en: "in a row", fr: "d'affilée" },
      { en: "fallacy", fr: "erreur de raisonnement" },
      { en: "wheel", fr: "roue (de la roulette)" },
      { en: "spin", fr: "tour (de roue)" },
      { en: "due", fr: "censé, « c'est son tour »" },
      { en: "independent", fr: "indépendants" }
    ],
    questions: [
      { q: "How many times in a row did the ball land on black?", a: "26 times." },
      { q: "What is the gambler's fallacy?", a: "The belief that past results change the probability of the next result." },
      { q: "When can the past really matter?", a: "When events are not independent, for example when a player is tired." }
    ],
    note: "As-tu déjà pensé « ça doit forcément arriver maintenant » ? Raconte la situation. Les événements étaient-ils vraiment indépendants ? Explique.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Pour entendre ce vocabulaire (chance, luck, risk) dans des conversations naturelles." }
  },
  {
    id: "en-insurance",
    topic: "Finance",
    level: "B1",
    title: "Insurance: paying a little to avoid losing a lot",
    paras: [
      "In the late 17th century, merchants and ship owners in London met in a coffee house run by a man called Edward Lloyd. There, they shared news about ships and agreed to cover each other's losses. This was the beginning of Lloyd's of London, still one of the most famous names in insurance.",
      "The principle of insurance is pooling risk. Imagine 1,000 people who each own a phone worth 500 euros. Every year, about 20 of them break or lose their phone. Nobody knows who will be unlucky. If everyone pays 10 euros per year into a common fund, the fund collects 10,000 euros, which is enough to replace 20 phones.",
      "Each person pays a small certain amount, the premium, to avoid a large uncertain loss. The insurance company does not know what will happen to each customer, but thanks to the law of large numbers, it can predict quite precisely what will happen to the whole group.",
      "Of course, the company adds its costs and a profit to the premium. That is why, on average, customers pay more than they receive. Insurance is still rational when the possible loss would be too heavy to support alone, like a fire in your home or a serious car accident.",
      "People who calculate premiums and risks are called actuaries. It is a mathematical profession, and several French grandes écoles, including ENSAE, prepare students for it."
    ],
    glossary: [
      { en: "ship owners", fr: "armateurs (propriétaires de navires)" },
      { en: "losses", fr: "pertes" },
      { en: "pooling risk", fr: "mutualiser le risque" },
      { en: "fund", fr: "fonds, caisse commune" },
      { en: "premium", fr: "prime (d'assurance)" },
      { en: "law of large numbers", fr: "loi des grands nombres" },
      { en: "actuaries", fr: "actuaires" }
    ],
    questions: [
      { q: "Where did Lloyd's of London begin?", a: "In a coffee house run by Edward Lloyd, in the late 17th century." },
      { q: "In the phone example, why are 10 euros per person enough?", a: "Because the fund collects 10,000 euros, enough to replace the 20 phones lost or broken each year." },
      { q: "Why is insurance rational even if customers pay more than they receive on average?", a: "Because it protects against losses too heavy to support alone." }
    ],
    note: "Assurer son téléphone : bonne ou mauvaise idée ? Fais un petit calcul avec des chiffres que tu inventes (prix, probabilité de casse, prime) et conclus.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Ils racontent souvent comment fonctionnent les assurances et le risque." }
  },
  {
    id: "en-euro",
    topic: "Europe",
    level: "B1",
    title: "The day France changed its money",
    paras: [
      "On 1 January 2002, millions of French people went to cash machines just after midnight to see something new: euro banknotes. The franc, used for centuries, was disappearing. For a few weeks, shops accepted both currencies, and everyone did mental calculations: one euro was worth 6.55957 francs.",
      "In fact, the euro already existed. It had been created on 1 January 1999 for banks, financial markets and accounts. In 2002, it simply arrived in people's pockets, in twelve countries at the same time.",
      "Why share a currency? The first reason is trade. When countries use the same money, companies do not need to change currency or worry about exchange rates, so it is easier to sell to neighbours. Tourists also enjoy not changing money at every border.",
      "But there is a price. Countries in the euro area cannot choose their own interest rates any more: the European Central Bank, based in Frankfurt, sets them for everyone. A rate that is good for Germany may be bad for Greece, and the crisis of the 2010s showed how painful this can be.",
      "Today about twenty countries use the euro. Some people still convert big prices into francs in their head, but for young people like you, the franc is only a piece of history."
    ],
    glossary: [
      { en: "cash machines", fr: "distributeurs de billets" },
      { en: "banknotes", fr: "billets de banque" },
      { en: "currencies", fr: "monnaies (devises)" },
      { en: "exchange rates", fr: "taux de change" },
      { en: "border", fr: "frontière" },
      { en: "euro area", fr: "zone euro" },
      { en: "sets", fr: "fixe (set)" }
    ],
    questions: [
      { q: "When did euro banknotes and coins arrive in France?", a: "On 1 January 2002." },
      { q: "How much was one euro worth in francs?", a: "6.55957 francs." },
      { q: "What do euro countries lose by sharing a currency?", a: "The ability to choose their own interest rates." }
    ],
    note: "Interroge un adulte qui a connu le passage à l'euro : quels souvenirs en garde-t-il ? Raconte ce qu'il t'a dit et donne ton avis sur la monnaie commune.",
    more: { name: "News in Levels", url: "https://www.newsinlevels.com/", why: "L'actualité européenne en anglais simple, avec audio." }
  },
  {
    id: "en-snow",
    topic: "History of data",
    level: "B1",
    title: "John Snow and the map that stopped cholera",
    paras: [
      "In the summer of 1854, cholera killed hundreds of people in Soho, a district of London, in just a few days. At the time, most doctors believed that the disease spread through bad air, a \"miasma\" coming from rubbish and dirty rivers.",
      "A doctor named John Snow did not agree. He thought cholera was transmitted by dirty water. To test his idea, he did something that looks very modern: he collected data. He visited the streets, asked where the victims lived and where they took their water, and marked each death on a map.",
      "The map showed a clear pattern. The deaths were grouped around one water pump in Broad Street. Snow also found interesting exceptions. Workers at a nearby brewery did not get sick: they drank beer, not water from the pump. A woman who lived far away died after a relative brought her water from Broad Street because she liked its taste.",
      "Snow convinced the local authorities to remove the handle of the pump, so that nobody could use it. The epidemic was already slowing down, but his work became a famous example of using data to find the cause of a problem.",
      "Today, John Snow is considered one of the founders of epidemiology, the study of how diseases spread in populations. His method is still the same one data scientists use: collect, map, compare and look carefully at the exceptions."
    ],
    glossary: [
      { en: "cholera", fr: "choléra" },
      { en: "spread", fr: "se propageait (spread)" },
      { en: "rubbish", fr: "ordures, déchets" },
      { en: "pattern", fr: "motif, régularité" },
      { en: "pump", fr: "pompe (à eau)" },
      { en: "brewery", fr: "brasserie (où l'on fabrique la bière)" },
      { en: "handle", fr: "manche, poignée" },
      { en: "epidemiology", fr: "épidémiologie" }
    ],
    questions: [
      { q: "What did most doctors believe about cholera in 1854?", a: "That it spread through bad air (a miasma)." },
      { q: "Why did the brewery workers not get sick?", a: "Because they drank beer, not water from the pump." },
      { q: "What did the authorities do after Snow's work?", a: "They removed the handle of the Broad Street pump." }
    ],
    note: "En quoi la méthode de John Snow ressemble-t-elle à celle d'un data scientist ? Prends un problème de ton lycée et imagine quelles données tu collecterais pour en trouver la cause.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Des cartes et données sur les maladies dans le monde, dans l'esprit de John Snow." }
  },
  {
    id: "en-lovelace",
    topic: "History of computing",
    level: "B1",
    title: "Ada Lovelace, the first programmer",
    paras: [
      "Ada Lovelace was born in 1815. She was the daughter of the famous poet Lord Byron, but she never really knew him. Her mother, who was passionate about mathematics, made sure Ada received a scientific education, which was rare for a girl at that time.",
      "As a young woman, Ada met Charles Babbage, an inventor who was designing a mechanical calculating machine called the Analytical Engine. It was never completed, but on paper it had many ideas of a modern computer: a memory, a unit to calculate, and instructions given on punched cards.",
      "In 1843, Ada translated an article about the machine from French into English. She added her own notes, which were three times longer than the article. In one of them, she described step by step how the machine could calculate a sequence of numbers called Bernoulli numbers. Many historians see it as the first computer program ever published.",
      "Ada also had a vision that went further than Babbage's. She imagined that such a machine could work not only with numbers but with any symbols, for example to compose music. In other words, she understood that a computer could be a general machine, more than a calculator.",
      "Ada died young, at 36. A programming language created in 1980 was named Ada in her honour, and she is now a symbol for women in science and technology."
    ],
    glossary: [
      { en: "poet", fr: "poète" },
      { en: "designing", fr: "concevait (design)" },
      { en: "Analytical Engine", fr: "machine analytique (de Babbage)" },
      { en: "punched cards", fr: "cartes perforées" },
      { en: "sequence", fr: "suite (de nombres)" },
      { en: "vision", fr: "vision, idée de l'avenir" },
      { en: "in her honour", fr: "en son honneur" }
    ],
    questions: [
      { q: "Who was Ada Lovelace's father?", a: "The poet Lord Byron." },
      { q: "Why is Ada often called the first programmer?", a: "Because her notes described step by step how the Analytical Engine could calculate Bernoulli numbers." },
      { q: "What did Ada understand that went further than Babbage?", a: "That the machine could work with any symbols, like music, not only numbers." }
    ],
    note: "Ada Lovelace a imaginé un usage des machines que personne ne voyait. Selon toi, quel usage de l'informatique ou de l'IA paraîtra évident dans 50 ans mais semble étrange aujourd'hui ? Argumente.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Des portraits de scientifiques et des sujets de société, en 6 minutes." }
  },
  {
    id: "en-ml",
    topic: "Data science",
    level: "B1",
    title: "How does a computer learn?",
    paras: [
      "Every day, your email service puts dozens of messages in the spam folder. Nobody wrote a rule for each one. The program learned to recognise spam by itself. This is machine learning.",
      "In traditional programming, a human writes the rules: \"if the message contains the word lottery, it is spam\". In machine learning, we give the computer examples instead. We show it thousands of messages that people have already labelled \"spam\" or \"not spam\", and the algorithm looks for the features that separate the two groups.",
      "This first phase is called training. Then comes the important test: we give the model new messages that it has never seen, and we check how many it classifies correctly. A model that is perfect on its training examples but bad on new ones has learned by heart instead of understanding. Data scientists call this overfitting.",
      "The quality of the examples is essential. If the training data is too small, badly labelled or not representative, the model will make mistakes. Data scientists often say \"garbage in, garbage out\": bad data gives bad results, however clever the algorithm is.",
      "Machine learning is now everywhere: translation, medical images, bank fraud detection, recommendations of videos. But behind each of these tools there is the same simple idea: learn from examples, then check on new cases."
    ],
    glossary: [
      { en: "spam folder", fr: "dossier des indésirables" },
      { en: "machine learning", fr: "apprentissage automatique" },
      { en: "labelled", fr: "étiqueté" },
      { en: "features", fr: "caractéristiques, variables" },
      { en: "training", fr: "entraînement" },
      { en: "overfitting", fr: "surapprentissage" },
      { en: "garbage", fr: "déchets (ici : données de mauvaise qualité)" }
    ],
    questions: [
      { q: "What is the difference between traditional programming and machine learning?", a: "In traditional programming a human writes the rules; in machine learning the computer learns them from examples." },
      { q: "What is overfitting?", a: "When a model is perfect on its training examples but bad on new ones: it learned by heart instead of understanding." },
      { q: "What does \"garbage in, garbage out\" mean?", a: "Bad data gives bad results, however clever the algorithm is." }
    ],
    note: "Le « surapprentissage » existe aussi chez les élèves : apprendre par cœur un exercice sans comprendre. Raconte un exemple, et explique comment tu vérifies que tu as vraiment compris un chapitre.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Plusieurs épisodes sur l'intelligence artificielle, avec le vocabulaire expliqué." }
  },
  {
    id: "en-central-bank",
    topic: "Economy",
    level: "B1",
    title: "The bank of the banks",
    paras: [
      "You cannot open an account at the European Central Bank. It does not lend to families or companies. Its customers are other banks, and its mission is the value of our money.",
      "The main tool of a central bank is the interest rate it charges when it lends to commercial banks. This rate influences all the others. When it goes up, loans become more expensive for everyone: families buy fewer houses, companies invest less, and prices rise more slowly. When it goes down, the opposite happens.",
      "So a central bank is like a driver controlling the speed of the economy. If inflation is too high, it brakes by raising rates. If the economy is weak and prices are stable, it accelerates by lowering them. The European Central Bank's target is inflation of 2% over the medium term.",
      "The difficulty is that the effects come slowly, often after one or two years. The driver must decide by looking at the road ahead, through a foggy windscreen. If it brakes too late, inflation runs away; if it brakes too hard, it can cause a recession.",
      "Central banks are usually independent: governments cannot give them orders. The idea is that politicians, who want to be re-elected, might prefer cheap money today even if it causes inflation tomorrow. The Banque de France is now part of this European system, called the Eurosystem."
    ],
    glossary: [
      { en: "central bank", fr: "banque centrale" },
      { en: "commercial banks", fr: "banques commerciales (classiques)" },
      { en: "brakes", fr: "freine (brake)" },
      { en: "medium term", fr: "moyen terme" },
      { en: "foggy windscreen", fr: "pare-brise embué" },
      { en: "runs away", fr: "s'emballe" },
      { en: "re-elected", fr: "réélus" }
    ],
    questions: [
      { q: "Who are the customers of a central bank?", a: "Other banks (commercial banks)." },
      { q: "What does a central bank do when inflation is too high?", a: "It raises interest rates to slow down the economy." },
      { q: "Why are central banks independent from governments?", a: "Because politicians might prefer cheap money today even if it causes inflation later." }
    ],
    note: "L'image du conducteur qui freine ou accélère t'aide-t-elle à comprendre ? Invente ta propre comparaison pour expliquer le rôle d'une banque centrale à un collégien.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Beaucoup d'épisodes sur l'inflation et les taux d'intérêt, très accessibles." }
  },
  {
    id: "en-diversify",
    topic: "Finance",
    level: "B1",
    title: "Don't put all your eggs in one basket",
    paras: [
      "This old saying is probably the most useful advice in finance. If you carry all your eggs in one basket and you drop it, you lose everything. If you use several baskets, one accident only breaks some of them.",
      "In investing, this is called diversification. Imagine two companies: one sells ice cream, the other sells umbrellas. In a sunny summer, the first one earns a lot and the second one suffers. In a rainy summer, it is the opposite. If you own a share of each, your total result is much more stable, whatever the weather.",
      "The key is that the investments must not all move together. Owning ten companies from the same sector in the same country is not really diversified: one bad event can hit all of them. Good diversification mixes sectors, countries and types of assets.",
      "A dramatic example happened in 2001, when the American energy company Enron collapsed after a huge fraud. Many of its employees had put their retirement savings in Enron shares. They lost their jobs and their savings at the same time.",
      "Diversification does not remove all risk. When the whole market falls, almost everything falls. But it removes the risk of one single disaster, and it costs almost nothing. That is why economists sometimes call it the only free lunch in finance."
    ],
    glossary: [
      { en: "saying", fr: "dicton, proverbe" },
      { en: "diversification", fr: "diversification" },
      { en: "share", fr: "action (part d'une entreprise)" },
      { en: "sector", fr: "secteur (d'activité)" },
      { en: "assets", fr: "actifs (ce que l'on possède : actions, obligations...)" },
      { en: "collapsed", fr: "s'est effondrée" },
      { en: "retirement savings", fr: "épargne retraite" },
      { en: "free lunch", fr: "repas gratuit (ici : avantage sans coût)" }
    ],
    questions: [
      { q: "Why is owning ice cream and umbrella companies a good mix?", a: "Because when one does badly because of the weather, the other does well, so the total is more stable." },
      { q: "Why are ten companies of the same sector not really diversified?", a: "Because one bad event can hit all of them at the same time." },
      { q: "What happened to many Enron employees?", a: "They lost their jobs and their retirement savings, which were in Enron shares." }
    ],
    note: "La diversification s'applique aussi à tes études : ne pas tout miser sur une seule voie. Comment pourrais-tu « diversifier » ton projet d'orientation sans te disperser ? Donne des exemples concrets.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Des histoires d'entreprises et de faillites, racontées comme des enquêtes." }
  },
  {
    id: "en-index",
    topic: "Finance",
    level: "B1",
    title: "Buying the whole market",
    paras: [
      "Choosing the best companies to invest in seems like a job for experts. Professional fund managers study companies all day to pick the winners. Yet, year after year, studies show something embarrassing: over long periods, most of them do worse than the market as a whole.",
      "A stock market index is a list that represents a market. The CAC 40 follows 40 large French companies; the S&P 500 follows 500 large American ones. When people say \"the market went up 1% today\", they usually mean the index.",
      "In 1976, an American named John Bogle launched a new kind of fund for ordinary savers. Instead of trying to pick winners, it simply bought all the companies in the index. This is an index fund. Many experts laughed at the idea. Why would anyone accept being only average?",
      "The answer is costs. A team of fund managers is expensive, and their fees are taken from the savers' money every year. An index fund needs almost no analysis, so its fees are tiny. After fees, \"average\" often beats most of the experts. Over decades, a small difference in fees becomes a big difference in money, because of compound interest.",
      "Today, index funds manage enormous amounts of money. They are not magic: when the market falls, they fall too. But they are a good example of a lesson that appears often in finance and in data: simple, cheap and boring can be better than clever and expensive."
    ],
    glossary: [
      { en: "fund managers", fr: "gérants de fonds" },
      { en: "pick the winners", fr: "choisir les gagnants" },
      { en: "stock market index", fr: "indice boursier" },
      { en: "launched", fr: "a lancé" },
      { en: "index fund", fr: "fonds indiciel" },
      { en: "fees", fr: "frais" },
      { en: "decades", fr: "décennies" }
    ],
    questions: [
      { q: "What is the CAC 40?", a: "An index that follows 40 large French companies." },
      { q: "What did John Bogle's fund do differently?", a: "Instead of picking winners, it bought all the companies in the index." },
      { q: "Why do index funds often beat professional managers after fees?", a: "Because their fees are tiny, and small differences in fees grow big over decades." }
    ],
    note: "« Simple, pas cher et ennuyeux peut battre l'intelligent et cher. » Trouve un exemple de cette idée en dehors de la finance (sport, révisions, technologie) et explique-le.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Ils ont fait plusieurs épisodes sur la Bourse et l'investissement expliqués simplement." }
  },
  {
    id: "en-bell",
    topic: "Statistics",
    level: "B1",
    title: "The shape that appears everywhere",
    paras: [
      "In the 1870s, the British scientist Francis Galton built a strange machine. Small balls fall from the top through rows of nails. At each nail, a ball bounces left or right by chance. At the bottom, the balls are collected in columns.",
      "You might expect the balls to spread evenly. They do not. Most of them end up in the middle, fewer on the sides, and very few at the edges. The columns draw a shape like a bell: high in the centre, low on both sides. This is the normal distribution, also called the bell curve or Gaussian curve, after the mathematician Carl Friedrich Gauss.",
      "Why the middle? To reach the far left, a ball must go left at every nail, which is very unlikely. To reach the middle, there are many different paths. When a result is the sum of many small random effects, the bell curve appears.",
      "This is why we find it in so many places: the heights of adults, measurement errors, the results of a large exam. In a normal distribution, about 68% of the values are within one standard deviation of the average, and about 95% within two.",
      "But be careful: not everything follows a bell curve. Incomes, the size of cities or the number of views of videos have long tails, with a few enormous values. Assuming a bell curve where there is none is a classic mistake, especially in finance, where extreme events happen more often than the curve predicts."
    ],
    glossary: [
      { en: "nails", fr: "clous" },
      { en: "bounces", fr: "rebondit" },
      { en: "evenly", fr: "de façon égale, uniformément" },
      { en: "bell", fr: "cloche" },
      { en: "normal distribution", fr: "loi normale" },
      { en: "standard deviation", fr: "écart-type" },
      { en: "long tails", fr: "queues épaisses (valeurs extrêmes fréquentes)" }
    ],
    questions: [
      { q: "Why do most balls end up in the middle?", a: "Because there are many different paths to the middle, but only very unlikely paths to the edges." },
      { q: "When does the bell curve appear?", a: "When a result is the sum of many small random effects." },
      { q: "Give an example of something that does not follow a bell curve.", a: "Incomes, the size of cities, or video views (they have long tails)." }
    ],
    note: "Pense aux notes d'un contrôle dans ta classe : forment-elles une cloche ? Décris la forme que tu imagines, et explique ce qui pourrait la rendre différente d'une loi normale.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Observe la forme des distributions (revenus, tailles, âges) sur de vraies données." }
  },
  {
    id: "en-montecarlo",
    topic: "Mathematics",
    level: "B1",
    title: "Finding pi by throwing darts",
    paras: [
      "Here is a strange way to calculate the number pi. Draw a square on a wall, 2 metres wide, and draw a circle inside it that touches the four sides. Now throw darts at the square completely at random, without aiming, many, many times.",
      "Count how many darts land inside the circle. The area of the square is 4 square metres; the area of the circle is pi times 1 squared, so pi. The proportion of darts inside the circle should therefore be close to pi divided by 4. Multiply this proportion by 4, and you get an estimate of pi.",
      "With 100 darts, your estimate will be rough, maybe 3.0 or 3.3. With a million darts, it will be much closer to 3.14159. Of course, nobody throws a million real darts, but a computer can do it in less than a second by generating random numbers. You could write this program in Python with about ten lines.",
      "This kind of calculation is called a Monte Carlo method, after the famous casino. It was developed in the 1940s by scientists like Stanislaw Ulam and John von Neumann, who needed to solve problems that were too complicated for exact formulas.",
      "Today, Monte Carlo methods are used everywhere: to price complex financial products, to estimate risks for banks, to simulate the weather or the spread of an epidemic. When a problem is too hard to solve exactly, you can often simulate it many times and look at the average."
    ],
    glossary: [
      { en: "darts", fr: "fléchettes" },
      { en: "aiming", fr: "viser" },
      { en: "area", fr: "aire" },
      { en: "squared", fr: "au carré" },
      { en: "estimate", fr: "estimation" },
      { en: "rough", fr: "approximatif" },
      { en: "random numbers", fr: "nombres aléatoires" }
    ],
    questions: [
      { q: "What proportion of darts should land inside the circle?", a: "About pi divided by 4." },
      { q: "Why does the estimate improve with more darts?", a: "Because with more random throws, the proportion gets closer to the true value." },
      { q: "Give two uses of Monte Carlo methods.", a: "Pricing financial products, estimating bank risks, simulating weather or epidemics (any two)." }
    ],
    note: "Explique en français, étape par étape, comment tu écrirais ce programme en Python (sans le coder). Puis essaie vraiment, si tu as le temps, dans la page Python du carnet.",
    more: { name: "Breaking News English", url: "https://breakingnewsenglish.com/", why: "Pour continuer à lire régulièrement, avec des sujets de science." }
  },
  {
    id: "en-privacy",
    topic: "Society",
    level: "B1",
    title: "Your data, your rights",
    paras: [
      "Every time you use an app, you leave traces: what you watch, where you go, who you talk to, how long you look at a picture. For many companies, this information is extremely valuable, because it helps them sell advertising targeted at you.",
      "Since 25 May 2018, a European law protects these personal data. In English it is called the GDPR, the General Data Protection Regulation. In French you will see the letters RGPD. It applies to every company that handles the data of people in the European Union, even if the company is based in another continent.",
      "The GDPR gives you rights. You can ask a company what data it has about you. You can ask it to correct wrong information, and in many cases to delete your data. Companies must explain clearly why they collect data, and they cannot collect more than they need.",
      "The law has teeth: a company that breaks it can be fined up to 4% of its worldwide turnover. In France, the authority that checks these rules is the CNIL, and anyone can send it a complaint.",
      "For data scientists, this is not just a legal detail. Before using data, a professional must ask: do we have the right to use it, is it really necessary, and is it protected? Respecting privacy is part of doing the job well."
    ],
    glossary: [
      { en: "traces", fr: "traces" },
      { en: "advertising", fr: "publicité" },
      { en: "targeted", fr: "ciblé" },
      { en: "handles", fr: "traite, manipule" },
      { en: "delete", fr: "supprimer" },
      { en: "has teeth", fr: "a du mordant (est vraiment appliquée)" },
      { en: "turnover", fr: "chiffre d'affaires" },
      { en: "complaint", fr: "plainte, réclamation" }
    ],
    questions: [
      { q: "Since when has the GDPR applied?", a: "Since 25 May 2018." },
      { q: "Give two rights that the GDPR gives you.", a: "Ask what data a company has, correct wrong data, delete data (any two)." },
      { q: "What is the maximum fine for breaking the GDPR?", a: "Up to 4% of the company's worldwide turnover." }
    ],
    note: "Choisis une appli que tu utilises tous les jours. Quelles données collecte-t-elle sur toi, à ton avis ? Lesquelles accepterais-tu de donner, et lesquelles non ? Justifie.",
    more: { name: "News in Levels", url: "https://www.newsinlevels.com/", why: "Des nouvelles courtes sur la technologie et la société, en 3 niveaux." }
  },
  {
    id: "en-bias",
    topic: "Data science",
    level: "B2",
    title: "When algorithms learn our prejudices",
    paras: [
      "An algorithm has no opinions, so it should be perfectly fair. That is a common belief, and it is wrong. A machine learning model learns from data, and data comes from the past, with all the injustices of the past.",
      "Imagine a company that wants to automate recruitment. It trains a model on the CVs of the people it hired over the last ten years and asks it to find similar candidates. If, during those years, the company mostly hired men, the model will learn that being a man is a sign of a good candidate. It will reproduce the old bias automatically, at a much larger scale, and with an appearance of objectivity.",
      "Problems can also come from data that is not representative. In 2018, a study at MIT showed that several commercial face recognition systems made far more errors with women with dark skin than with men with light skin. The reason was simple: the photos used to train them contained mostly light-skinned men.",
      "These biases are not always easy to see, because a model can use indirect clues. Even if you remove the gender from the data, the algorithm may guess it from a hobby, a first name or a school.",
      "This is why responsible data scientists test their models on different groups, check the data they use, and keep humans involved in important decisions. An algorithm is a mirror of its data: if we do not look carefully, it reflects our mistakes."
    ],
    glossary: [
      { en: "prejudices", fr: "préjugés" },
      { en: "fair", fr: "juste, équitable" },
      { en: "recruitment", fr: "recrutement" },
      { en: "hired", fr: "embauché" },
      { en: "bias", fr: "biais" },
      { en: "face recognition", fr: "reconnaissance faciale" },
      { en: "clues", fr: "indices" },
      { en: "mirror", fr: "miroir" }
    ],
    questions: [
      { q: "Why can a recruitment algorithm be unfair?", a: "Because it learns from past hiring decisions, which may contain biases." },
      { q: "What did the 2018 MIT study show?", a: "Face recognition systems made far more errors with women with dark skin than with men with light skin." },
      { q: "Why does removing gender from the data not solve the problem?", a: "Because the algorithm can guess it from indirect clues like a hobby, a name or a school." }
    ],
    note: "Faut-il laisser un algorithme décider de l'admission dans une école, comme Parcoursup ? Donne un argument pour, un argument contre, et ta position personnelle.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Des épisodes sur l'IA et l'éthique, avec le vocabulaire du débat." }
  },
  {
    id: "en-1929",
    topic: "History of finance",
    level: "B2",
    title: "1929: when the market crashed",
    paras: [
      "In the 1920s, the United States lived through a period of optimism. Cars, radios and electricity were spreading fast, and the stock market seemed to go up forever. Many ordinary people started to buy shares, often with borrowed money. This was called buying on margin: you paid only a small part of the price and borrowed the rest.",
      "Borrowing works well when prices rise. But it is dangerous when they fall, because the lender asks for money back. On Thursday 24 October 1929, prices fell sharply, and panic started. The following Tuesday, 29 October, was even worse. These days are remembered as Black Thursday and Black Tuesday.",
      "The fall did not stop there. By 1932, the main American stock index had lost almost 90% of its value compared with its peak. Thousands of banks failed, and people lost their savings. Companies closed, and around a quarter of American workers were unemployed by 1933.",
      "The crisis spread to Europe and the rest of the world: this was the Great Depression. It had political consequences too: in several countries, poverty and anger helped extremist parties to rise.",
      "Economists still debate the causes, but several lessons were learned. Governments created rules for the stock market, protected bank deposits, and later accepted that the state should act to support the economy during a crisis. Some of these lessons were tested again in 2008."
    ],
    glossary: [
      { en: "crashed", fr: "s'est effondré (krach)" },
      { en: "borrowed", fr: "emprunté" },
      { en: "buying on margin", fr: "acheter à crédit (avec effet de levier)" },
      { en: "lender", fr: "prêteur" },
      { en: "sharply", fr: "fortement, brutalement" },
      { en: "peak", fr: "sommet, pic" },
      { en: "failed", fr: "ont fait faillite" },
      { en: "Great Depression", fr: "Grande Dépression" }
    ],
    questions: [
      { q: "What was buying on margin?", a: "Paying only a small part of the price of shares and borrowing the rest." },
      { q: "How much had the main American stock index lost by 1932?", a: "Almost 90% of its value compared with its peak." },
      { q: "Give two lessons learned after the crisis.", a: "Rules for the stock market, protection of bank deposits, state action to support the economy (any two)." }
    ],
    note: "Pourquoi emprunter pour acheter des actions rend-il une baisse des prix beaucoup plus dangereuse ? Explique-le avec un petit exemple chiffré que tu inventes.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Des épisodes d'histoire et d'économie, pour enrichir ton vocabulaire." }
  },
  {
    id: "en-2008",
    topic: "History of finance",
    level: "B2",
    title: "2008: how a housing crisis became a world crisis",
    paras: [
      "In the early 2000s, American banks lent a lot of money to people who wanted to buy a house, including many who had low or irregular incomes. These risky loans were called subprime mortgages. Banks accepted the risk because house prices were rising: if a borrower could not pay, the bank could sell the house.",
      "Many of these loans were not kept by the banks that made them. They were bundled together and sold to investors all over the world as complex financial products. Rating agencies often gave these products excellent grades, as if they were almost without risk.",
      "From 2006, house prices started to fall. Many borrowers stopped paying, and the houses were worth less than the loans. Suddenly, the complex products lost much of their value, and nobody knew exactly which banks held the worst ones. Banks stopped trusting each other and stopped lending to each other.",
      "On 15 September 2008, the American investment bank Lehman Brothers went bankrupt. Panic spread to the whole financial system. Governments and central banks had to intervene with enormous sums to save other banks and avoid a collapse like in 1929. The world economy still entered a deep recession, and unemployment rose in many countries.",
      "The crisis showed the danger of risks that are hidden, badly measured and spread everywhere. Since then, banks must hold more capital, and regulators test whether they could survive a crisis. Measuring risk correctly is exactly the kind of work that statisticians do in finance."
    ],
    glossary: [
      { en: "housing", fr: "logement, immobilier" },
      { en: "subprime mortgages", fr: "prêts immobiliers à risque (subprimes)" },
      { en: "bundled", fr: "regroupés en lots" },
      { en: "rating agencies", fr: "agences de notation" },
      { en: "trusting", fr: "faire confiance" },
      { en: "went bankrupt", fr: "a fait faillite" },
      { en: "regulators", fr: "autorités de contrôle (régulateurs)" },
      { en: "capital", fr: "fonds propres (capital)" }
    ],
    questions: [
      { q: "What were subprime mortgages?", a: "Risky housing loans to people with low or irregular incomes." },
      { q: "Why did banks stop lending to each other?", a: "Because nobody knew which banks held the worst products, so they stopped trusting each other." },
      { q: "What happened on 15 September 2008?", a: "The investment bank Lehman Brothers went bankrupt." }
    ],
    note: "Compare 1929 et 2008 (si tu as lu l'article sur 1929) : qu'est-ce qui se ressemble, qu'est-ce qui change ? Sinon, explique en quoi un risque « caché » est plus dangereux qu'un risque connu.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "L'émission est née en 2008 pour expliquer cette crise : leurs archives en parlent beaucoup." }
  },
  {
    id: "en-interview",
    topic: "Speaking",
    level: "A2",
    title: "Tell me about yourself",
    paras: [
      "\"So, tell me about yourself.\" This is often the first question in an interview, for a job, an internship or a place in a school abroad. It sounds easy, but many people panic and say everything in disorder. Here is a simple structure in three parts: present, past, future.",
      "Present: who you are now. \"I'm a student in my first year of high school in France. I'm interested in mathematics and economics, and I'm learning to code in Python.\" Keep it short and concrete.",
      "Past: one or two experiences that show something about you. Not a list of everything you have done, but a story. \"Last year, I organised a small survey in my school about the canteen. I collected the answers, made charts and presented the results to the head teacher.\" A specific example is much stronger than an adjective like \"I am motivated\".",
      "Future: what you want and why you are here. \"I would like to study statistics and work in finance. This program would help me improve my English and discover how data is used in companies.\" Finish by connecting yourself to the opportunity.",
      "Prepare your answer, but do not learn it by heart word for word, or you will sound like a robot. Practise it aloud several times, with a timer: one minute is a good length. And smile: in English, a little enthusiasm is expected."
    ],
    glossary: [
      { en: "in disorder", fr: "dans le désordre" },
      { en: "survey", fr: "enquête, sondage" },
      { en: "canteen", fr: "cantine" },
      { en: "head teacher", fr: "proviseur, chef d'établissement" },
      { en: "opportunity", fr: "occasion, opportunité" },
      { en: "by heart", fr: "par cœur" },
      { en: "aloud", fr: "à voix haute" }
    ],
    questions: [
      { q: "What are the three parts of the structure?", a: "Present, past and future." },
      { q: "Why is a specific example better than an adjective?", a: "Because a concrete story shows who you are much more convincingly than \"I am motivated\"." },
      { q: "What is a good length for the answer?", a: "About one minute." }
    ],
    note: "Écris ta propre présentation en français en suivant le plan présent / passé / futur (8 à 10 phrases). Ensuite, essaie de la dire en anglais à voix haute, avec le micro du carnet si tu veux.",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Pour entendre des expressions naturelles de conversation et de présentation." }
  },
  {
    id: "en-unemployment",
    topic: "Economy",
    level: "B1",
    title: "Who counts as unemployed?",
    paras: [
      "\"The unemployment rate fell to 7%.\" Behind this simple sentence there is a difficult question: who exactly is unemployed? A student is not working, a retired person is not working, a parent at home is not working. None of them is counted as unemployed.",
      "To compare countries, statisticians use a definition from the International Labour Organization, the ILO. An unemployed person is someone who did not work at all during a given week, who is available to start a job within two weeks, and who actively looked for a job during the last four weeks.",
      "The unemployment rate is the number of unemployed people divided by the labour force, which is everyone who works or is looking for work. People who are not looking are outside the labour force, so they are not in the calculation at all.",
      "In France, the official rate is measured by INSEE with a large survey of households, not by counting registrations at France Travail, the public employment service. The two numbers are different, which often creates confusion in political debates.",
      "The definition also has limits. Someone who works only two hours a week is not unemployed, even if they want a full-time job. People who have stopped looking because they are discouraged disappear from the rate. This is why economists also look at other indicators, like the employment rate: the share of people of working age who have a job."
    ],
    glossary: [
      { en: "unemployment rate", fr: "taux de chômage" },
      { en: "retired", fr: "retraité" },
      { en: "available", fr: "disponible" },
      { en: "labour force", fr: "population active" },
      { en: "registrations", fr: "inscriptions" },
      { en: "discouraged", fr: "découragés" },
      { en: "employment rate", fr: "taux d'emploi" }
    ],
    questions: [
      { q: "What are the three conditions of the ILO definition?", a: "No work at all during the week, available to start within two weeks, actively looked for a job in the last four weeks." },
      { q: "What is the labour force?", a: "Everyone who works or is looking for work." },
      { q: "Why do discouraged people disappear from the unemployment rate?", a: "Because they stopped looking for work, so they are no longer in the labour force." }
    ],
    note: "Une même réalité peut donner des chiffres très différents selon la définition choisie. Trouve un autre exemple (moyenne au bac, nombre de « joueurs » d'un jeu, pauvreté) et explique le problème.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Compare les taux de chômage et d'emploi entre pays, avec les définitions expliquées." }
  },
  {
    id: "en-prisoner",
    topic: "Game theory",
    level: "B1",
    title: "The prisoner's dilemma",
    paras: [
      "Two thieves are arrested and questioned in separate rooms. The police make each of them the same offer. If you betray your partner and he stays silent, you go free and he gets ten years in prison. If you both stay silent, you both get one year. If you both betray each other, you both get five years.",
      "What should a thief do? Think about it from his point of view. If my partner stays silent, betraying him is better for me: zero years instead of one. If my partner betrays me, betraying him is also better: five years instead of ten. So whatever the other does, betraying is the best choice.",
      "But the other thief reasons in exactly the same way. Both betray, and both get five years, while they could have had only one year each by cooperating. Individual logic leads to a bad collective result. This is the prisoner's dilemma, studied since 1950 in a branch of mathematics called game theory.",
      "The same structure appears in real life: two shops that lower their prices until nobody makes money, countries that refuse to reduce pollution because others might not, students who all decide not to work on a group project.",
      "There is hope, though. In 1980, the political scientist Robert Axelrod organised a tournament where computer programs played the game many times against each other. The winner was a very simple strategy: cooperate first, then copy what the other player did last time. When we meet again and again, cooperation can win."
    ],
    glossary: [
      { en: "thieves", fr: "voleurs" },
      { en: "betray", fr: "trahir, dénoncer" },
      { en: "silent", fr: "silencieux" },
      { en: "dilemma", fr: "dilemme" },
      { en: "game theory", fr: "théorie des jeux" },
      { en: "tournament", fr: "tournoi" },
      { en: "strategy", fr: "stratégie" }
    ],
    questions: [
      { q: "Why is betraying always the best individual choice?", a: "Because whatever the partner does, betraying gives a shorter sentence." },
      { q: "What is the paradox of the dilemma?", a: "Individual logic leads to a worse result for both than cooperation would." },
      { q: "Which strategy won Axelrod's tournament?", a: "Cooperate first, then copy what the other player did last time." }
    ],
    note: "Trouve une situation de « dilemme du prisonnier » dans ta vie (travail de groupe, partage, triche). Qu'est-ce qui aide les gens à coopérer quand même ?",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Des épisodes sur la psychologie et la société pour travailler l'écoute." }
  },
  {
    id: "en-ricardo",
    topic: "History of economics",
    level: "B2",
    title: "Why Portugal should not make its own cloth",
    paras: [
      "In 1817, the British economist David Ricardo published an idea that still surprises students today. He imagined two countries, England and Portugal, and two products, cloth and wine.",
      "In his example, Portugal is more efficient than England at producing both. A given quantity of cloth needs 90 workers in Portugal and 100 in England; a given quantity of wine needs 80 workers in Portugal and 120 in England. Common sense says Portugal has nothing to gain from trading with England. Ricardo showed the opposite.",
      "The key is to look at what each country gives up. When Portugal makes cloth, it uses workers who could have made wine, which it does especially well. England is a little worse at cloth, but much worse at wine. So Portugal should specialise in wine, England in cloth, and they should trade. Together they will produce more of both. This is the principle of comparative advantage.",
      "You can see the same logic in daily life. A brilliant lawyer may type faster than her assistant. It is still better for her to let the assistant type and spend her own time on legal cases, where her advantage is much larger.",
      "Comparative advantage is the basis of most arguments for free trade. But Ricardo's model is simple: it ignores the cost of changing jobs, the workers who lose their factory, and the risk of depending on others. Economists today accept the principle but debate a lot about who wins and who loses from trade."
    ],
    glossary: [
      { en: "cloth", fr: "tissu, drap" },
      { en: "efficient", fr: "efficace, productif" },
      { en: "gives up", fr: "renonce à" },
      { en: "specialise", fr: "se spécialiser" },
      { en: "comparative advantage", fr: "avantage comparatif" },
      { en: "lawyer", fr: "avocat" },
      { en: "free trade", fr: "libre-échange" }
    ],
    questions: [
      { q: "In Ricardo's example, which country is more efficient at producing both goods?", a: "Portugal." },
      { q: "Why should Portugal still specialise in wine?", a: "Because its advantage is much larger in wine, so making cloth would mean giving up a lot of wine." },
      { q: "What does Ricardo's model ignore, according to the article?", a: "The cost of changing jobs, workers who lose their factory, and the risk of dependence." }
    ],
    note: "Applique l'avantage comparatif à un travail de groupe : comment répartir les tâches si une personne est meilleure partout ? Explique avec un exemple.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Ils ont suivi la fabrication d'un T-shirt à travers le monde : le commerce international en action." }
  },
  {
    id: "en-keynes",
    topic: "History of economics",
    level: "B2",
    title: "Keynes and the paradox of saving",
    paras: [
      "John Maynard Keynes was a British economist who changed the way governments think about crises. In the 1930s, during the Great Depression, many economists believed that markets would fix themselves: wages and prices would fall, and employment would come back. Keynes was not convinced. \"In the long run,\" he had written a few years before, \"we are all dead.\"",
      "In his major book, The General Theory, published in 1936, he explained that an economy can stay stuck with high unemployment for a long time. The reason is demand. If people and companies spend less, firms sell less, so they hire fewer workers, who then spend less, and so on.",
      "This leads to a famous paradox. For one family, saving more during a crisis is wise. But if every family saves more at the same time, total spending falls, companies sell less, people lose their jobs, and in the end incomes, and even total savings, can fall. What is good for one is not always good for all.",
      "Keynes's answer was that the state should act when private demand collapses: spend on roads, schools or housing, even if it means borrowing. Once the economy recovers, the state can reduce its spending again.",
      "His ideas dominated economic policy after the Second World War, were strongly criticised in the 1970s, and came back during the 2008 crisis and the pandemic. Agreeing or not with Keynes is still one of the big dividing lines in economic debates."
    ],
    glossary: [
      { en: "wages", fr: "salaires" },
      { en: "in the long run", fr: "à long terme" },
      { en: "stuck", fr: "bloqué, coincé" },
      { en: "firms", fr: "entreprises" },
      { en: "wise", fr: "sage, raisonnable" },
      { en: "recovers", fr: "se redresse, se rétablit" },
      { en: "dividing lines", fr: "lignes de fracture" }
    ],
    questions: [
      { q: "What did many economists believe in the 1930s?", a: "That markets would fix themselves as wages and prices fell." },
      { q: "What is the paradox of saving?", a: "Saving is wise for one family, but if everyone saves more at the same time, spending, incomes and even total savings can fall." },
      { q: "What should the state do in a crisis, according to Keynes?", a: "Spend (on roads, schools, housing), even by borrowing, when private demand collapses." }
    ],
    note: "« Ce qui est bon pour un n'est pas toujours bon pour tous. » Trouve un exemple de ce paradoxe en dehors de l'économie (dans un stade, sur la route, au lycée) et explique-le.",
    more: { name: "NPR — Planet Money", url: "https://www.npr.org/sections/money/", why: "Les débats économiques actuels (dépenses publiques, dette) expliqués clairement." }
  },
  {
    id: "en-kahneman",
    topic: "Psychology and economics",
    level: "B2",
    title: "Why losing hurts more than winning feels good",
    paras: [
      "Imagine I offer you a game. I toss a coin. If it lands on heads, you win 120 euros. If it lands on tails, you lose 100 euros. On average, this bet is good for you. Yet most people refuse it. Why?",
      "The psychologists Daniel Kahneman and Amos Tversky studied this kind of choice in the 1970s. They found that people feel losses much more strongly than gains of the same size, roughly twice as strongly. Losing 100 euros hurts more than winning 100 euros pleases. They called this loss aversion.",
      "Their work challenged an old assumption of economics: that people always make rational decisions to maximise their gains. In reality, our choices depend on how a situation is presented. A medical treatment with \"90% survival\" sounds much better than one with \"10% mortality\", although it is exactly the same.",
      "Loss aversion explains many behaviours in finance. Investors often keep shares that are falling for too long, because selling would make the loss real. They sell winning shares too quickly, to secure a gain. Both habits cost money.",
      "In 2002, Kahneman received the Nobel Prize in economics, although he was a psychologist. Tversky had died a few years earlier. Their research created a new field, behavioural economics, which mixes psychology and economics. Kahneman's book Thinking, Fast and Slow is a good way to discover it."
    ],
    glossary: [
      { en: "toss a coin", fr: "lancer une pièce" },
      { en: "heads", fr: "face" },
      { en: "tails", fr: "pile" },
      { en: "loss aversion", fr: "aversion à la perte" },
      { en: "assumption", fr: "hypothèse, supposition" },
      { en: "survival", fr: "survie" },
      { en: "behavioural economics", fr: "économie comportementale" }
    ],
    questions: [
      { q: "Why do most people refuse the coin game?", a: "Because losing 100 euros hurts more than winning 120 euros pleases them (loss aversion)." },
      { q: "What old assumption of economics did their work challenge?", a: "That people always make rational decisions to maximise their gains." },
      { q: "How does loss aversion affect investors?", a: "They keep falling shares too long and sell winning shares too quickly." }
    ],
    note: "Raconte une décision où la peur de perdre (une note, un objet, une place) a pesé plus lourd que l'envie de gagner. Avec du recul, était-ce le bon choix ?",
    more: { name: "BBC Learning English — 6 Minute English", url: "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english", why: "Plusieurs épisodes sur nos décisions et nos biais : idéal pour ce thème." }
  },
  {
    id: "en-benford",
    topic: "Statistics",
    level: "B2",
    title: "The strange law that catches fraudsters",
    paras: [
      "Take a list of real numbers: the populations of all the towns in France, the prices in a supermarket, the amounts in a company's accounts. Look only at the first digit of each number. You might expect each digit from 1 to 9 to appear about equally often, around 11% of the time. It does not.",
      "In many real data sets, the first digit is 1 about 30% of the time, 2 about 18% of the time, and 9 less than 5% of the time. This pattern is called Benford's law, after the physicist Frank Benford, who studied it in 1938. The astronomer Simon Newcomb had already noticed it in 1881, because the first pages of his books of logarithms were much more worn than the last ones.",
      "The law appears in data that grows by multiplication and covers several orders of magnitude. To go from 100 to 200, a quantity must double; to go from 900 to 1,000, it only needs to grow by about 11%. So numbers spend more \"time\" starting with 1.",
      "This curiosity has a practical use. When people invent numbers, for example in false accounts or fake expense reports, they usually spread the first digits too evenly. Auditors can compare the digits with Benford's law and see which documents deserve a closer look.",
      "It is not proof of fraud: some honest data does not follow the law, like heights of people or prices fixed at 9.99. But it is a nice example of how a simple statistical pattern can help detect something hidden."
    ],
    glossary: [
      { en: "fraudsters", fr: "fraudeurs" },
      { en: "digit", fr: "chiffre" },
      { en: "data sets", fr: "jeux de données" },
      { en: "worn", fr: "usées" },
      { en: "orders of magnitude", fr: "ordres de grandeur" },
      { en: "expense reports", fr: "notes de frais" },
      { en: "auditors", fr: "auditeurs, contrôleurs des comptes" }
    ],
    questions: [
      { q: "How often is the first digit 1 in many real data sets?", a: "About 30% of the time." },
      { q: "What did Simon Newcomb notice in 1881?", a: "The first pages of his books of logarithms were much more worn than the last ones." },
      { q: "Why is the law useful for auditors?", a: "Invented numbers usually have first digits spread too evenly, so documents that do not follow the law deserve a closer look." }
    ],
    note: "Prends une liste de vrais nombres (populations de communes, prix d'un ticket de caisse, abonnés de comptes) et compte les premiers chiffres. Est-ce que la loi de Benford apparaît ? Raconte ce que tu observes.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Beaucoup de jeux de données réels pour tester la loi de Benford toi-même." }
  },
  {
    id: "en-climate",
    topic: "Science",
    level: "B1",
    title: "Taking the temperature of the planet",
    paras: [
      "How do we know that the Earth is getting warmer? It is not as simple as reading one thermometer. The temperature changes every hour, from one city to another, between day and night. To measure the climate, scientists need millions of measurements and careful statistics.",
      "Since the second half of the 19th century, weather stations, ships and later buoys and satellites have recorded temperatures all over the world. Scientists do not average the raw temperatures directly. They compare each place with its own normal temperature over a reference period. The difference is called an anomaly, and anomalies can be compared between a hot desert and a cold mountain.",
      "When all these anomalies are combined, the result is clear: the planet's average surface temperature is now more than 1 °C higher than at the end of the 19th century, and most of this warming happened in the last fifty years. Several independent teams, in different countries and with different methods, find very similar curves.",
      "Another famous curve started in 1958 on a volcano in Hawaii, where the scientist Charles Keeling began measuring carbon dioxide in the air. It shows the CO2 concentration rising every year, from about 315 parts per million at the start to more than 420 today, with a small wave each year due to the seasons.",
      "Climate science is a great example of data work: collecting measurements of different quality, correcting errors, comparing methods and checking that the conclusions remain the same."
    ],
    glossary: [
      { en: "warmer", fr: "plus chaud" },
      { en: "weather stations", fr: "stations météo" },
      { en: "buoys", fr: "bouées" },
      { en: "raw", fr: "brut (non traité)" },
      { en: "anomaly", fr: "anomalie (écart à la normale)" },
      { en: "carbon dioxide", fr: "dioxyde de carbone (CO2)" },
      { en: "parts per million", fr: "parties par million (ppm)" }
    ],
    questions: [
      { q: "What is a temperature anomaly?", a: "The difference between the temperature of a place and its own normal temperature over a reference period." },
      { q: "How much has the average surface temperature risen since the end of the 19th century?", a: "More than 1 °C." },
      { q: "What does the curve started by Charles Keeling show?", a: "CO2 concentration in the air rising every year, from about 315 to more than 420 parts per million." }
    ],
    note: "Pourquoi compare-t-on chaque lieu à sa propre normale plutôt que de faire la moyenne des températures brutes ? Explique-le avec un exemple de ton choix (deux villes, deux saisons).",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Des graphiques clairs sur le climat, le CO2 et l'énergie, avec les sources." }
  },
  {
    id: "en-carbon",
    topic: "Economy and environment",
    level: "B2",
    title: "Should pollution have a price?",
    paras: [
      "When a factory releases smoke, it pays for electricity, raw materials and salaries. But it does not pay for the damage the pollution causes to people's health or to the climate. Economists call this an externality: a cost that falls on others and does not appear in the price.",
      "In 1920, the British economist Arthur Pigou suggested a solution: tax the activity that causes the damage, so that its price includes the real cost to society. This is the idea behind a carbon tax. If burning fuel becomes more expensive, people and companies will look for cheaper ways to produce, heat their homes or travel.",
      "Another approach is a market of permits. Since 2005, the European Union has run an emissions trading system. The authorities fix a maximum amount of CO2 that large factories and power stations can emit, and distribute or sell permits. Companies that reduce their emissions can sell their unused permits to others. Each year, the total number of permits decreases.",
      "Economists generally like these tools because they let each company find the cheapest way to pollute less. But they are politically difficult. In France, a planned rise in fuel taxes was one of the triggers of the \"gilets jaunes\" protests in 2018. People who live far from their work and depend on their car felt the tax was unfair.",
      "The debate is therefore not only technical. A carbon price can be efficient, but it must also be accepted, for example by giving part of the money back to the households that are hit the hardest."
    ],
    glossary: [
      { en: "releases", fr: "rejette" },
      { en: "externality", fr: "externalité" },
      { en: "carbon tax", fr: "taxe carbone" },
      { en: "fuel", fr: "carburant, combustible" },
      { en: "permits", fr: "permis, quotas d'émission" },
      { en: "emissions trading system", fr: "marché du carbone (système d'échange de quotas)" },
      { en: "triggers", fr: "déclencheurs" },
      { en: "hit the hardest", fr: "les plus touchés" }
    ],
    questions: [
      { q: "What is an externality?", a: "A cost that falls on others and does not appear in the price." },
      { q: "How does the European emissions trading system work?", a: "A maximum amount of CO2 is fixed, permits are distributed or sold, and companies can sell unused permits; the total decreases each year." },
      { q: "Why was the fuel tax rise in France difficult to accept?", a: "Because people who depend on their car to go to work felt it was unfair." }
    ],
    note: "Pour ou contre une taxe carbone plus élevée ? Donne un argument économique, un argument social, puis propose une façon de la rendre plus juste.",
    more: { name: "Our World in Data", url: "https://ourworldindata.org/", why: "Les émissions de CO2 par pays et par habitant, pour argumenter avec des chiffres." }
  },
  {
    id: "en-blockchain",
    topic: "Technology",
    level: "B2",
    title: "Blockchain: a notebook that nobody can erase",
    paras: [
      "In 2008, a person or group using the name Satoshi Nakamoto published a short document describing Bitcoin, a digital currency that works without a bank. The network started in January 2009. Nobody knows for sure who Nakamoto is.",
      "The problem Bitcoin had to solve is simple to state. Digital things are easy to copy. If I send you a digital coin, how can we be sure that I do not also send the same coin to someone else? Normally, a bank keeps the accounts and checks this. Bitcoin replaces the bank with a public ledger, a list of all transactions, shared by thousands of computers.",
      "This ledger is organised in blocks, each one containing many transactions. Each new block includes a kind of digital fingerprint of the previous one, so the blocks form a chain: a blockchain. Changing an old transaction would change its fingerprint and break all the following blocks, which the other computers would immediately notice.",
      "To add a block, computers called miners must solve a difficult calculation that requires a lot of electricity. This makes cheating very expensive, but it also makes Bitcoin's energy consumption enormous, comparable to that of some countries.",
      "Is it the future of money? Opinions are divided. Bitcoin's price is extremely volatile, which makes it a poor currency for daily purchases, and it has often been used for speculation. But the idea of a shared, hard-to-falsify register has inspired many projects, and central banks are now studying their own digital currencies."
    ],
    glossary: [
      { en: "erase", fr: "effacer" },
      { en: "digital currency", fr: "monnaie numérique" },
      { en: "ledger", fr: "registre (comptable)" },
      { en: "transactions", fr: "transactions" },
      { en: "fingerprint", fr: "empreinte (digitale)" },
      { en: "miners", fr: "mineurs (ordinateurs qui valident les blocs)" },
      { en: "volatile", fr: "volatil (qui varie beaucoup)" },
      { en: "speculation", fr: "spéculation" }
    ],
    questions: [
      { q: "What problem did Bitcoin have to solve?", a: "Making sure that a digital coin is not spent twice, without a bank to check." },
      { q: "Why is it hard to change an old transaction in a blockchain?", a: "Because it would change its fingerprint and break all the following blocks, and other computers would notice." },
      { q: "Why is Bitcoin a poor currency for daily purchases?", a: "Because its price is extremely volatile." }
    ],
    note: "Faut-il une banque centrale pour avoir confiance dans une monnaie ? Compare l'euro et le Bitcoin en trois points (confiance, stabilité, contrôle) et donne ton avis.",
    more: { name: "News in Levels", url: "https://www.newsinlevels.com/", why: "Les actualités de la tech et de la finance en anglais simplifié." }
  }
];
