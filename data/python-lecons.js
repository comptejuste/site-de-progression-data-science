/* =========================================================
   python-lecons.js — les leçons Python
   ---------------------------------------------------------
   Chaque leçon :
   {
     id, title, part,             // part : "Bases" ou "Données"
     content,                     // explication en HTML
     exercise: {
       prompt,                    // consigne (HTML)
       starter,                   // code de départ dans l'éditeur
       tests: [{ desc, check }],  // check = expression Python qui doit valoir True
       hint, solution,
     },
     packages: ["pandas"]         // (facultatif) paquets à charger
   }

   Dans un test, on peut utiliser :
     - toutes les variables et fonctions créées par le code ;
     - _out  : le texte affiché par print() ;
     - _code : le code écrit (pour vérifier qu'on a bien utilisé "for", etc.).

   Attention : dans le HTML, écris &lt; pour le signe "<".
   ========================================================= */

window.PYTHON_LESSONS = [
  /* ===================================================== */
  {
    id: "py-01", part: "Bases", title: "Afficher et calculer",
    content: String.raw`
<p>Un programme Python est une suite d'instructions exécutées de haut en bas. La plus simple : <code>print()</code>, qui affiche quelque chose.</p>
<pre><code>print("Bonjour")
print(3 + 4)      # affiche 7
# Tout ce qui suit un # est un commentaire : Python l'ignore.</code></pre>
<p>Les opérations :</p>
<table>
<tr><th>Écriture</th><th>Sens</th><th>Exemple</th></tr>
<tr><td><code>+ - *</code></td><td>addition, soustraction, multiplication</td><td><code>6 * 7</code> → 42</td></tr>
<tr><td><code>/</code></td><td>division (résultat décimal)</td><td><code>7 / 2</code> → 3.5</td></tr>
<tr><td><code>//</code></td><td>quotient de la division entière</td><td><code>7 // 2</code> → 3</td></tr>
<tr><td><code>%</code></td><td>reste de la division entière</td><td><code>7 % 2</code> → 1</td></tr>
<tr><td><code>**</code></td><td>puissance</td><td><code>2 ** 3</code> → 8</td></tr>
</table>
<p>Les priorités sont celles des maths : <code>2 + 3 * 4</code> vaut 14. En Python, la virgule décimale est un <strong>point</strong> : <code>3.5</code>.</p>`,
    exercise: {
      prompt: String.raw`Affiche sur une première ligne le résultat de $17 \times 23$, puis sur une deuxième ligne $2^{10}$. Fais calculer Python, n'écris pas les résultats toi-même.`,
      starter: "# Ligne 1 : 17 × 23\n\n# Ligne 2 : 2 puissance 10\n",
      tests: [
        { desc: "La 1re ligne affichée est 391", check: "_out.strip().splitlines()[0].strip() == '391'" },
        { desc: "La 2e ligne affichée est 1024", check: "_out.strip().splitlines()[1].strip() == '1024'" },
        { desc: "Le calcul est fait par Python (on voit ** dans le code)", check: "'**' in _code" },
      ],
      hint: "Deux instructions print(), une par ligne. La puissance s'écrit **.",
      solution: "print(17 * 23)\nprint(2 ** 10)",
    },
  },

  /* ===================================================== */
  {
    id: "py-02", part: "Bases", title: "Variables et types",
    content: String.raw`
<p>Une <strong>variable</strong> est une étiquette posée sur une valeur. Le signe <code>=</code> ne veut pas dire « égal » : il veut dire « range cette valeur sous ce nom ».</p>
<pre><code>age = 15
taux = 0.03
ville = "Lyon"
age = age + 1     # on reprend l'ancienne valeur et on ajoute 1 : age vaut 16</code></pre>
<p>Chaque valeur a un <strong>type</strong> :</p>
<ul>
<li><code>int</code> : nombre entier (<code>15</code>) ;</li>
<li><code>float</code> : nombre décimal (<code>0.03</code>) ;</li>
<li><code>str</code> : texte, entre guillemets (<code>"Lyon"</code>) ;</li>
<li><code>bool</code> : vrai ou faux (<code>True</code>, <code>False</code>).</li>
</ul>
<p><code>type(x)</code> donne le type de <code>x</code>. On convertit avec <code>int()</code>, <code>float()</code>, <code>str()</code> : <code>int("42")</code> donne le nombre 42.</p>
<p>Règles pour les noms : lettres, chiffres et <code>_</code>, sans espace ni accent conseillé, sans commencer par un chiffre. Choisis des noms qui disent ce qu'ils contiennent : <code>prix_ttc</code> plutôt que <code>p</code>.</p>`,
    exercise: {
      prompt: String.raw`Crée une variable <code>prix_ht</code> valant 50 et une variable <code>tva</code> valant 0.2. Calcule ensuite <code>prix_ttc</code> <strong>à partir de ces deux variables</strong>, puis affiche-le.`,
      starter: "prix_ht = \ntva = \n\n# prix_ttc = ...\n",
      tests: [
        { desc: "prix_ht vaut 50", check: "prix_ht == 50" },
        { desc: "tva vaut 0.2", check: "tva == 0.2" },
        { desc: "prix_ttc vaut 60", check: "abs(prix_ttc - 60) < 1e-9" },
        { desc: "Le résultat est affiché", check: "'60' in _out" },
      ],
      hint: "Prix TTC = prix HT × (1 + taux de TVA).",
      solution: "prix_ht = 50\ntva = 0.2\nprix_ttc = prix_ht * (1 + tva)\nprint(prix_ttc)",
    },
  },

  /* ===================================================== */
  {
    id: "py-03", part: "Bases", title: "Le texte (chaînes de caractères)",
    content: String.raw`
<p>Un texte s'appelle une <strong>chaîne</strong> (<code>str</code>). Quelques outils :</p>
<pre><code>mot = "Bourse"
len(mot)          # 6 : nombre de caractères
mot[0]            # "B" : on compte à partir de 0 !
mot[-1]           # "e" : -1 = le dernier
mot[0:3]          # "Bou" : du caractère 0 inclus au 3 exclu
mot.upper()       # "BOURSE"
"Salut " + mot    # "Salut Bourse" : on colle deux textes</code></pre>
<p>Pour mélanger texte et nombres, la meilleure méthode est la <strong>f-string</strong> : un <code>f</code> devant les guillemets, et les variables entre accolades.</p>
<pre><code>age = 15
print(f"J'ai {age} ans")      # J'ai 15 ans</code></pre>
<p>Sans f-string, <code>"J'ai " + age</code> provoque une erreur : on ne peut pas additionner un texte et un nombre.</p>`,
    exercise: {
      prompt: String.raw`Avec les variables données, crée :
<ul><li><code>phrase</code>, qui vaut exactement <code>J'ai visité Paris 3 fois.</code> (utilise une f-string) ;</li>
<li><code>code</code>, qui vaut les 3 premières lettres de la ville en majuscules : <code>PAR</code>.</li></ul>`,
      starter: "ville = \"Paris\"\nnombre = 3\n\nphrase = \ncode = \n\nprint(phrase)\nprint(code)\n",
      tests: [
        { desc: "phrase est correcte", check: "phrase == \"J'ai visité Paris 3 fois.\"" },
        { desc: "phrase est construite avec les variables (f-string)", check: "'{ville}' in _code and '{nombre}' in _code" },
        { desc: "code vaut 'PAR'", check: "code == 'PAR'" },
      ],
      hint: "f\"J'ai visité {ville} {nombre} fois.\" pour la phrase ; ville[0:3] puis .upper() pour le code.",
      solution: "ville = \"Paris\"\nnombre = 3\n\nphrase = f\"J'ai visité {ville} {nombre} fois.\"\ncode = ville[0:3].upper()\n\nprint(phrase)\nprint(code)",
    },
  },

  /* ===================================================== */
  {
    id: "py-04", part: "Bases", title: "Les conditions",
    content: String.raw`
<p>Pour faire des choix, on utilise <code>if</code> (si), <code>elif</code> (sinon si) et <code>else</code> (sinon).</p>
<pre><code>solde = 120
if solde &lt; 0:
    print("Découvert !")
elif solde &lt; 100:
    print("Attention, solde faible")
else:
    print("Tout va bien")</code></pre>
<p>Deux règles de syntaxe très importantes :</p>
<ol><li>la ligne se termine par <strong>deux-points</strong> <code>:</code> ;</li>
<li>le bloc qui suit est <strong>décalé de 4 espaces</strong> (l'indentation). C'est elle qui dit à Python ce qui fait partie du bloc.</li></ol>
<p>Comparaisons : <code>==</code> (égal, avec deux signes !), <code>!=</code> (différent), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. On combine avec <code>and</code>, <code>or</code>, <code>not</code>.</p>
<p>Python teste les conditions dans l'ordre et s'arrête à la première vraie.</p>`,
    exercise: {
      prompt: String.raw`Une place de cinéma coûte 12 €, mais 8 € pour les moins de 18 ans <strong>ou</strong> les étudiants. Avec les valeurs données, calcule <code>prix</code> à l'aide d'un <code>if</code>. Change ensuite les valeurs de <code>age</code> et <code>etudiant</code> pour vérifier que ton code marche dans tous les cas.`,
      starter: "age = 16\netudiant = False\n\n# prix = ...\n\nprint(prix)\n",
      tests: [
        { desc: "Il y a bien un if dans le code", check: "'if' in _code" },
        { desc: "prix vaut 8 si age < 18 ou étudiant, sinon 12", check: "prix == (8 if (age < 18 or etudiant) else 12)" },
      ],
      hint: "if age < 18 or etudiant: … else: …",
      solution: "age = 16\netudiant = False\n\nif age < 18 or etudiant:\n    prix = 8\nelse:\n    prix = 12\n\nprint(prix)",
    },
  },

  /* ===================================================== */
  {
    id: "py-05", part: "Bases", title: "La boucle for",
    content: String.raw`
<p>Une <strong>boucle</strong> répète des instructions. <code>for</code> sert quand on sait combien de fois répéter.</p>
<pre><code>for i in range(5):
    print(i)          # affiche 0, 1, 2, 3, 4 (5 exclu !)</code></pre>
<p><code>range(a, b)</code> va de <code>a</code> inclus à <code>b</code> <strong>exclu</strong> ; <code>range(a, b, pas)</code> avance de <code>pas</code> en <code>pas</code>.</p>
<p>Le schéma le plus utile : l'<strong>accumulateur</strong>. On part d'une variable à 0, et on lui ajoute quelque chose à chaque tour.</p>
<pre><code>total = 0
for mois in range(12):
    total = total + 50      # on épargne 50 € par mois
print(total)                # 600</code></pre>
<p>On peut aussi écrire <code>total += 50</code>, qui veut dire la même chose.</p>`,
    exercise: {
      prompt: String.raw`Avec une boucle <code>for</code>, calcule dans <code>total</code> la somme des entiers de 1 à 100 ($1+2+\dots+100$), puis affiche-la.`,
      starter: "total = 0\n\n# ta boucle ici\n\nprint(total)\n",
      tests: [
        { desc: "Une boucle for est utilisée", check: "'for' in _code" },
        { desc: "total vaut 5050", check: "total == 5050" },
        { desc: "Le total est affiché", check: "'5050' in _out" },
      ],
      hint: "range(1, 101) va de 1 à 100.",
      solution: "total = 0\nfor i in range(1, 101):\n    total += i\n\nprint(total)",
    },
  },

  /* ===================================================== */
  {
    id: "py-06", part: "Bases", title: "La boucle while",
    content: String.raw`
<p><code>while</code> (« tant que ») répète tant qu'une condition est vraie. On l'utilise quand on <strong>ne sait pas</strong> à l'avance combien de tours il faudra.</p>
<pre><code>dette = 1000
mois = 0
while dette > 0:
    dette = dette - 150
    mois = mois + 1
print(mois)       # 7 mois pour rembourser</code></pre>
<p><strong>Danger</strong> : si la condition ne devient jamais fausse, la boucle tourne à l'infini. Ici, le site arrête le programme au bout de 5 secondes. Vérifie toujours que quelque chose dans la boucle fait évoluer la condition.</p>`,
    exercise: {
      prompt: String.raw`On place 1 000 € à 5 % par an (intérêts composés : chaque année, le capital est multiplié par 1,05). Avec une boucle <code>while</code>, calcule <code>annees</code>, le nombre d'années nécessaires pour que <code>capital</code> <strong>dépasse</strong> 2 000 €.`,
      starter: "capital = 1000\nannees = 0\n\n# ta boucle while ici\n\nprint(annees, capital)\n",
      tests: [
        { desc: "Une boucle while est utilisée", check: "'while' in _code" },
        { desc: "annees vaut 15", check: "annees == 15" },
        { desc: "capital a bien dépassé 2000 €", check: "2078 < capital < 2079" },
      ],
      hint: "while capital <= 2000: … multiplie capital par 1.05 et ajoute 1 à annees.",
      solution: "capital = 1000\nannees = 0\n\nwhile capital <= 2000:\n    capital = capital * 1.05\n    annees = annees + 1\n\nprint(annees, capital)",
    },
  },

  /* ===================================================== */
  {
    id: "py-07", part: "Bases", title: "Les fonctions",
    content: String.raw`
<p>Une <strong>fonction</strong> est un morceau de code auquel on donne un nom, pour le réutiliser. Elle reçoit des <strong>paramètres</strong> et <strong>renvoie</strong> un résultat avec <code>return</code>.</p>
<pre><code>def prix_ttc(prix_ht, taux):
    return prix_ht * (1 + taux)

a = prix_ttc(50, 0.2)     # 60.0
b = prix_ttc(10, 0.055)   # 10.55</code></pre>
<p><code>return</code> ≠ <code>print</code> : <code>print</code> affiche à l'écran, <code>return</code> rend la valeur au programme, qui peut la réutiliser dans un calcul. Une fonction s'arrête dès qu'elle rencontre un <code>return</code>.</p>
<p>C'est comme une fonction en maths : <code>def f(x): return 3*x + 1</code> correspond à $f(x)=3x+1$.</p>`,
    exercise: {
      prompt: String.raw`Écris une fonction <code>mention(note)</code> qui <strong>renvoie</strong> la mention correspondant à une note sur 20 :
<ul><li>moins de 10 : <code>"Insuffisant"</code></li><li>de 10 à moins de 12 : <code>"Passable"</code></li>
<li>de 12 à moins de 14 : <code>"Assez bien"</code></li><li>de 14 à moins de 16 : <code>"Bien"</code></li><li>16 ou plus : <code>"Très bien"</code></li></ul>
Cette fois, les tests appellent ta fonction avec plusieurs notes.`,
      starter: "def mention(note):\n    # ...\n    pass\n\n\nprint(mention(13.5))\n",
      tests: [
        { desc: "mention(8) → Insuffisant", check: "mention(8) == 'Insuffisant'" },
        { desc: "mention(10) → Passable (10 est inclus)", check: "mention(10) == 'Passable'" },
        { desc: "mention(13.5) → Assez bien", check: "mention(13.5) == 'Assez bien'" },
        { desc: "mention(14) → Bien", check: "mention(14) == 'Bien'" },
        { desc: "mention(17) → Très bien", check: "mention(17) == 'Très bien'" },
      ],
      hint: "Teste du plus petit au plus grand : if note < 10: return … elif note < 12: return … etc.",
      solution: "def mention(note):\n    if note < 10:\n        return \"Insuffisant\"\n    elif note < 12:\n        return \"Passable\"\n    elif note < 14:\n        return \"Assez bien\"\n    elif note < 16:\n        return \"Bien\"\n    else:\n        return \"Très bien\"\n\n\nprint(mention(13.5))",
    },
  },

  /* ===================================================== */
  {
    id: "py-08", part: "Bases", title: "Les listes",
    content: String.raw`
<p>Une <strong>liste</strong> range plusieurs valeurs dans l'ordre, entre crochets.</p>
<pre><code>prix = [12.5, 8, 30]
prix[0]            # 12.5 : premier élément (on compte à partir de 0)
prix[-1]           # 30 : dernier élément
len(prix)          # 3 : nombre d'éléments
prix.append(4)     # ajoute 4 à la fin : [12.5, 8, 30, 4]
prix[1] = 9        # remplace le 2e élément
8 in prix          # True ou False : 8 est-il dans la liste ?</code></pre>
<p>On parcourt une liste avec <code>for</code>, directement sur ses éléments :</p>
<pre><code>for p in prix:
    print(p * 2)</code></pre>`,
    exercise: {
      prompt: String.raw`On part de <code>notes = [12, 8, 15, 11]</code>.
<ol><li>Ajoute la note 14 à la fin avec <code>append</code>.</li>
<li>Crée <code>nb</code>, le nombre de notes (avec <code>len</code>).</li>
<li>Crée <code>derniere</code>, la dernière note (avec un indice négatif).</li></ol>`,
      starter: "notes = [12, 8, 15, 11]\n\n\nprint(notes, nb, derniere)\n",
      tests: [
        { desc: "notes vaut [12, 8, 15, 11, 14]", check: "notes == [12, 8, 15, 11, 14]" },
        { desc: "append est utilisé", check: "'append' in _code" },
        { desc: "nb vaut 5", check: "nb == 5" },
        { desc: "derniere vaut 14", check: "derniere == 14" },
      ],
      hint: "notes.append(14), puis len(notes) et notes[-1].",
      solution: "notes = [12, 8, 15, 11]\nnotes.append(14)\nnb = len(notes)\nderniere = notes[-1]\n\nprint(notes, nb, derniere)",
    },
  },

  /* ===================================================== */
  {
    id: "py-09", part: "Bases", title: "Calculer sur une liste",
    content: String.raw`
<p>Python a des fonctions toutes prêtes pour les listes de nombres :</p>
<pre><code>notes = [12, 8, 15, 11]
sum(notes)               # 46
min(notes), max(notes)   # 8 et 15
sum(notes) / len(notes)  # 11.5 : la moyenne
sorted(notes)            # [8, 11, 12, 15] : une copie triée</code></pre>
<p>Pour fabriquer une nouvelle liste à partir d'une autre, il existe une écriture très courte, la <strong>liste en compréhension</strong> :</p>
<pre><code>doubles = [n * 2 for n in notes]           # [24, 16, 30, 22]
bonnes  = [n for n in notes if n >= 12]    # [12, 15] : on filtre</code></pre>
<p>Elle se lit comme en français : « n pour chaque n dans notes, si n ≥ 12 ».</p>`,
    exercise: {
      prompt: String.raw`Écris deux fonctions :
<ul><li><code>moyenne(liste)</code> qui renvoie la moyenne d'une liste de nombres ;</li>
<li><code>au_dessus(liste, seuil)</code> qui renvoie la liste des valeurs <strong>supérieures ou égales</strong> au seuil, dans le même ordre.</li></ul>`,
      starter: "def moyenne(liste):\n    pass\n\n\ndef au_dessus(liste, seuil):\n    pass\n\n\nprint(moyenne([10, 12, 14]))\nprint(au_dessus([8, 12, 15, 9], 10))\n",
      tests: [
        { desc: "moyenne([10, 12, 14]) → 12", check: "moyenne([10, 12, 14]) == 12" },
        { desc: "moyenne([5]) → 5", check: "moyenne([5]) == 5" },
        { desc: "au_dessus([8, 12, 15, 9], 10) → [12, 15]", check: "au_dessus([8, 12, 15, 9], 10) == [12, 15]" },
        { desc: "au_dessus([10, 3], 10) → [10] (le seuil est inclus)", check: "au_dessus([10, 3], 10) == [10]" },
        { desc: "au_dessus([], 10) → []", check: "au_dessus([], 10) == []" },
      ],
      hint: "return sum(liste) / len(liste) ; et une liste en compréhension avec if v >= seuil.",
      solution: "def moyenne(liste):\n    return sum(liste) / len(liste)\n\n\ndef au_dessus(liste, seuil):\n    return [v for v in liste if v >= seuil]\n\n\nprint(moyenne([10, 12, 14]))\nprint(au_dessus([8, 12, 15, 9], 10))",
    },
  },

  /* ===================================================== */
  {
    id: "py-10", part: "Bases", title: "Les dictionnaires",
    content: String.raw`
<p>Un <strong>dictionnaire</strong> associe des <strong>clés</strong> à des <strong>valeurs</strong>, comme un vrai dictionnaire associe un mot à sa définition.</p>
<pre><code>cours = {"AAPL": 190.5, "MSFT": 410.2}
cours["AAPL"]            # 190.5
cours["TSLA"] = 250.0    # ajoute une clé
"MSFT" in cours          # True
for action, prix in cours.items():
    print(action, prix)</code></pre>
<p>Usage classique en analyse de données : <strong>compter</strong>.</p>
<pre><code>couleurs = ["rouge", "bleu", "rouge"]
compte = {}
for c in couleurs:
    if c in compte:
        compte[c] += 1
    else:
        compte[c] = 1
# compte vaut {"rouge": 2, "bleu": 1}</code></pre>
<p>Raccourci : <code>compte[c] = compte.get(c, 0) + 1</code>. <code>get(c, 0)</code> renvoie la valeur, ou 0 si la clé n'existe pas encore.</p>`,
    exercise: {
      prompt: String.raw`Écris une fonction <code>compter(mots)</code> qui reçoit une liste de mots et renvoie un dictionnaire donnant le nombre d'apparitions de chaque mot.`,
      starter: "def compter(mots):\n    compte = {}\n    # ...\n    return compte\n\n\nprint(compter([\"achat\", \"vente\", \"achat\", \"achat\"]))\n",
      tests: [
        { desc: "compter(['a', 'b', 'a']) → {'a': 2, 'b': 1}", check: "compter(['a', 'b', 'a']) == {'a': 2, 'b': 1}" },
        { desc: "compter([]) → {}", check: "compter([]) == {}" },
        { desc: "compter(['x'] * 5) → {'x': 5}", check: "compter(['x'] * 5) == {'x': 5}" },
      ],
      hint: "Pour chaque mot : compte[mot] = compte.get(mot, 0) + 1.",
      solution: "def compter(mots):\n    compte = {}\n    for mot in mots:\n        compte[mot] = compte.get(mot, 0) + 1\n    return compte\n\n\nprint(compter([\"achat\", \"vente\", \"achat\", \"achat\"]))",
    },
  },

  /* ===================================================== */
  {
    id: "py-11", part: "Données", title: "Données (1) : un tableau de ventes",
    content: String.raw`
<p>Un jeu de données, c'est souvent un <strong>tableau</strong> : une ligne par observation, une colonne par information (comme un tableur ou un fichier CSV). En Python pur, on le représente par une <strong>liste de dictionnaires</strong> : chaque dictionnaire est une ligne.</p>
<pre><code>ventes = [
    {"produit": "cahier", "categorie": "papeterie", "prix": 3.5, "quantite": 40},
    {"produit": "stylo",  "categorie": "papeterie", "prix": 1.2, "quantite": 150},
]</code></pre>
<p>Les trois gestes de base de l'analyse de données :</p>
<ul>
<li><strong>filtrer</strong> : garder certaines lignes — <code>[v for v in ventes if v["prix"] > 2]</code> ;</li>
<li><strong>calculer</strong> une nouvelle valeur par ligne — <code>v["prix"] * v["quantite"]</code> ;</li>
<li><strong>agréger</strong> : résumer par groupe, avec un dictionnaire comme dans la leçon précédente.</li>
</ul>
<p>Les données de l'exercice sont <strong>fictives</strong> (une petite boutique de fournitures).</p>`,
    exercise: {
      prompt: String.raw`Le chiffre d'affaires (CA) d'une ligne est prix × quantité. Écris :
<ul><li><code>chiffre_affaires(ventes)</code> : le CA total de toutes les lignes ;</li>
<li><code>ca_par_categorie(ventes)</code> : un dictionnaire {catégorie : CA de la catégorie}.</li></ul>`,
      starter: `ventes = [
    {"produit": "cahier",       "categorie": "papeterie",    "prix": 3.5,  "quantite": 40},
    {"produit": "stylo",        "categorie": "papeterie",    "prix": 1.2,  "quantite": 150},
    {"produit": "calculatrice", "categorie": "électronique", "prix": 25.0, "quantite": 12},
    {"produit": "clé USB",      "categorie": "électronique", "prix": 8.0,  "quantite": 30},
    {"produit": "sac",          "categorie": "bagagerie",    "prix": 30.0, "quantite": 5},
]


def chiffre_affaires(ventes):
    pass


def ca_par_categorie(ventes):
    pass


print(chiffre_affaires(ventes))
print(ca_par_categorie(ventes))
`,
      tests: [
        { desc: "CA total = 1010 €", check: "abs(chiffre_affaires(ventes) - 1010) < 1e-6" },
        { desc: "CA d'une liste vide = 0", check: "chiffre_affaires([]) == 0" },
        { desc: "CA par catégorie correct", check: "{k: round(v, 2) for k, v in ca_par_categorie(ventes).items()} == {'papeterie': 320, 'électronique': 540, 'bagagerie': 150}" },
      ],
      hint: "Accumulateur : total += v[\"prix\"] * v[\"quantite\"]. Pour les catégories : resultat[cat] = resultat.get(cat, 0) + ca.",
      solution: `ventes = [
    {"produit": "cahier",       "categorie": "papeterie",    "prix": 3.5,  "quantite": 40},
    {"produit": "stylo",        "categorie": "papeterie",    "prix": 1.2,  "quantite": 150},
    {"produit": "calculatrice", "categorie": "électronique", "prix": 25.0, "quantite": 12},
    {"produit": "clé USB",      "categorie": "électronique", "prix": 8.0,  "quantite": 30},
    {"produit": "sac",          "categorie": "bagagerie",    "prix": 30.0, "quantite": 5},
]


def chiffre_affaires(ventes):
    total = 0
    for v in ventes:
        total += v["prix"] * v["quantite"]
    return total


def ca_par_categorie(ventes):
    resultat = {}
    for v in ventes:
        cat = v["categorie"]
        resultat[cat] = resultat.get(cat, 0) + v["prix"] * v["quantite"]
    return resultat


print(chiffre_affaires(ventes))
print(ca_par_categorie(ventes))`,
    },
  },

  /* ===================================================== */
  {
    id: "py-12", part: "Données", title: "Données (2) : rendement et risque d'une action",
    content: String.raw`
<p>Voici le cours de clôture (fictif) d'une action sur 6 jours : <code>[100, 102, 99, 101, 104, 103]</code>.</p>
<p>En finance, on ne regarde pas les prix mais les <strong>rendements</strong> : la variation en pourcentage d'un jour à l'autre.</p>
$$r_t=\frac{p_t-p_{t-1}}{p_{t-1}}$$
<p>De 100 à 102, le rendement est $\frac{2}{100}=0{,}02$, soit +2 %. Avec 6 prix, on obtient 5 rendements.</p>
<p>Deux chiffres résument une action :</p>
<ul>
<li>le <strong>rendement moyen</strong> : ce qu'elle rapporte en moyenne ;</li>
<li>la <strong>volatilité</strong> : l'<strong>écart-type</strong> des rendements, qui mesure à quel point ils s'écartent de leur moyenne. C'est la mesure du <strong>risque</strong> la plus utilisée.</li>
</ul>
$$\sigma=\sqrt{\frac{1}{n}\sum_{i=1}^{n}(x_i-m)^2}$$
<p>En mots : on calcule la moyenne $m$, puis la moyenne des carrés des écarts à $m$, puis la racine. Pour la racine : <code>import math</code> puis <code>math.sqrt(x)</code>.</p>
<p>Ce couple rendement / risque est au cœur de la gestion de portefeuille. Tu le retrouveras à l'ENSAE ou à l'ENSAI.</p>`,
    exercise: {
      prompt: String.raw`Écris :
<ul><li><code>rendements(prix)</code> : la liste des rendements journaliers (une valeur de moins que <code>prix</code>) ;</li>
<li><code>ecart_type(valeurs)</code> : l'écart-type d'une liste, avec la formule ci-dessus.</li></ul>`,
      starter: "import math\n\nprix = [100, 102, 99, 101, 104, 103]\n\n\ndef rendements(prix):\n    pass\n\n\ndef ecart_type(valeurs):\n    pass\n\n\nr = rendements(prix)\nprint(\"Rendements :\", r)\nprint(\"Volatilité :\", ecart_type(r))\n",
      tests: [
        { desc: "rendements([100, 110, 99]) → [0.1, -0.1]", check: "all(abs(a - b) < 1e-9 for a, b in zip(rendements([100, 110, 99]), [0.1, -0.1])) and len(rendements([100, 110, 99])) == 2" },
        { desc: "6 prix donnent 5 rendements", check: "len(rendements(prix)) == 5" },
        { desc: "ecart_type([2, 4, 4, 4, 5, 5, 7, 9]) → 2", check: "abs(ecart_type([2, 4, 4, 4, 5, 5, 7, 9]) - 2) < 1e-9" },
        { desc: "ecart_type([3, 3, 3]) → 0 (aucune variation)", check: "abs(ecart_type([3, 3, 3])) < 1e-12" },
      ],
      hint: "Boucle sur les indices : for i in range(1, len(prix)) et (prix[i] - prix[i-1]) / prix[i-1]. Pour l'écart-type : moyenne m, puis sum((x - m) ** 2 for x in valeurs) / len(valeurs), puis math.sqrt.",
      solution: "import math\n\nprix = [100, 102, 99, 101, 104, 103]\n\n\ndef rendements(prix):\n    return [(prix[i] - prix[i - 1]) / prix[i - 1] for i in range(1, len(prix))]\n\n\ndef ecart_type(valeurs):\n    m = sum(valeurs) / len(valeurs)\n    variance = sum((x - m) ** 2 for x in valeurs) / len(valeurs)\n    return math.sqrt(variance)\n\n\nr = rendements(prix)\nprint(\"Rendements :\", r)\nprint(\"Volatilité :\", ecart_type(r))",
    },
  },

  /* ===================================================== */
  {
    id: "py-13", part: "Données", title: "Bonus : premiers pas avec pandas",
    packages: ["pandas"],
    content: String.raw`
<p>Les data scientists n'écrivent pas leurs boucles à la main pour chaque tableau : ils utilisent <strong>pandas</strong>, la bibliothèque de référence. Son objet central est le <strong>DataFrame</strong>, un tableau avec des colonnes nommées.</p>
<pre><code>import pandas as pd

df = pd.DataFrame({
    "produit":  ["cahier", "stylo", "sac"],
    "prix":     [3.5, 1.2, 30.0],
    "quantite": [40, 150, 5],
})

df["prix"].mean()                       # moyenne d'une colonne
df[df["prix"] > 2]                      # filtrer les lignes
df["ca"] = df["prix"] * df["quantite"]  # nouvelle colonne, calculée d'un coup
df.groupby("categorie")["ca"].sum()     # agréger par groupe</code></pre>
<p>C'est exactement ce que tu as fait à la leçon « Données (1) », en une ligne à chaque fois. Comprendre la version « à la main » d'abord t'aide à savoir ce que pandas fait pour toi.</p>
<p class="small muted">pandas est téléchargé la première fois que tu lances le code de cette leçon (quelques secondes).</p>`,
    exercise: {
      prompt: String.raw`Avec le DataFrame donné :
<ol><li>ajoute une colonne <code>ca</code> = prix × quantité ;</li>
<li>crée <code>total</code>, la somme de la colonne <code>ca</code> ;</li>
<li>crée <code>par_cat</code>, le CA par catégorie avec <code>groupby</code>.</li></ol>`,
      starter: `import pandas as pd

df = pd.DataFrame({
    "produit":   ["cahier", "stylo", "calculatrice", "clé USB", "sac"],
    "categorie": ["papeterie", "papeterie", "électronique", "électronique", "bagagerie"],
    "prix":      [3.5, 1.2, 25.0, 8.0, 30.0],
    "quantite":  [40, 150, 12, 30, 5],
})

# 1. df["ca"] = ...

# 2. total = ...

# 3. par_cat = ...

print(df)
print(total)
print(par_cat)
`,
      tests: [
        { desc: "La colonne ca existe", check: "'ca' in df.columns" },
        { desc: "total vaut 1010", check: "abs(float(total) - 1010) < 1e-6" },
        { desc: "par_cat['électronique'] vaut 540", check: "abs(float(par_cat['électronique']) - 540) < 1e-6" },
        { desc: "groupby est utilisé", check: "'groupby' in _code" },
      ],
      hint: "df[\"ca\"] = df[\"prix\"] * df[\"quantite\"] ; total = df[\"ca\"].sum() ; par_cat = df.groupby(\"categorie\")[\"ca\"].sum()",
      solution: `import pandas as pd

df = pd.DataFrame({
    "produit":   ["cahier", "stylo", "calculatrice", "clé USB", "sac"],
    "categorie": ["papeterie", "papeterie", "électronique", "électronique", "bagagerie"],
    "prix":      [3.5, 1.2, 25.0, 8.0, 30.0],
    "quantite":  [40, 150, 12, 30, 5],
})

df["ca"] = df["prix"] * df["quantite"]
total = df["ca"].sum()
par_cat = df.groupby("categorie")["ca"].sum()

print(df)
print(total)
print(par_cat)`,
    },
  },
];
