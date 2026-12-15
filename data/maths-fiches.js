/* =========================================================
   maths-fiches.js — les fiches de cours
   ---------------------------------------------------------
   Chaque fiche est un objet { id, title, summary, html }.
   Le HTML contient des formules entre $...$ (dans la ligne)
   ou $$...$$ (centrées) : KaTeX les transforme à l'affichage.

   On utilise String.raw`...` : ça garde les antislashs tels
   quels, sinon il faudrait écrire \\frac au lieu de \frac.

   Piège : dans une formule, écris \lt au lieu de < devant
   une lettre ($2\lt x$). Sinon le navigateur croit que "<x"
   est le début d'une balise HTML et la formule disparaît.

   Pour ajouter une fiche : copie un bloc, change l'id.
   L'id sert aussi à relier fiches, exercices et quiz.
   ========================================================= */

window.MATHS_CHAPTERS = [
  { id: "calcul",      title: "Calcul algébrique" },
  { id: "fonctions",   title: "Fonctions" },
  { id: "equations",   title: "Équations" },
  { id: "inequations", title: "Inéquations" },
  { id: "probas",      title: "Probabilités" },
];

window.MATHS_FICHES = [
  /* ------------------------------------------------------- */
  {
    id: "calcul",
    title: "Calcul algébrique",
    summary: "Fractions, puissances, développer, factoriser : les outils de tous les autres chapitres.",
    html: String.raw`
<h3>1. Fractions</h3>
<p>Pour additionner, on met au <strong>même dénominateur</strong>. Pour multiplier, on multiplie « en haut » et « en bas ». Diviser, c'est multiplier par l'inverse.</p>
$$\frac{a}{b}+\frac{c}{b}=\frac{a+c}{b} \qquad \frac{a}{b}\times\frac{c}{d}=\frac{ac}{bd} \qquad \frac{a}{b}\div\frac{c}{d}=\frac{a}{b}\times\frac{d}{c}$$
<p class="example">Exemple : $\frac{2}{3}+\frac{1}{4}=\frac{8}{12}+\frac{3}{12}=\frac{11}{12}$.</p>

<h3>2. Puissances</h3>
<p>$a^n$ veut dire $a$ multiplié $n$ fois par lui-même. Les règles viennent de là :</p>
$$a^n\times a^m=a^{n+m} \qquad \frac{a^n}{a^m}=a^{n-m} \qquad (a^n)^m=a^{nm} \qquad a^0=1 \qquad a^{-n}=\frac{1}{a^n}$$
<p class="example">Lien finance : un capital $C$ placé à $3\,\%$ par an devient $C\times 1{,}03^n$ après $n$ ans (intérêts composés).</p>

<h3>3. Développer</h3>
<p>Développer, c'est transformer un <strong>produit</strong> en <strong>somme</strong>. On distribue chaque terme :</p>
$$k(a+b)=ka+kb \qquad (a+b)(c+d)=ac+ad+bc+bd$$
<p>Les trois <strong>identités remarquables</strong> sont à savoir par cœur :</p>
$$(a+b)^2=a^2+2ab+b^2 \qquad (a-b)^2=a^2-2ab+b^2 \qquad (a+b)(a-b)=a^2-b^2$$

<h3>4. Factoriser</h3>
<p>Factoriser, c'est le chemin inverse : transformer une somme en produit. Deux réflexes, dans cet ordre :</p>
<ol>
  <li>chercher un <strong>facteur commun</strong> : $6x^2-9x=3x(2x-3)$ ;</li>
  <li>reconnaître une <strong>identité remarquable</strong> : $x^2-16=(x-4)(x+4)$.</li>
</ol>
<p>Pourquoi c'est utile ? Un produit est facile à étudier (signe, équation produit nul). Une somme, non.</p>

<h3>5. Racines carrées</h3>
<p>Pour $a\ge 0$, $\sqrt{a}$ est le nombre positif dont le carré vaut $a$. On a $\sqrt{a\times b}=\sqrt{a}\times\sqrt{b}$, ce qui permet de simplifier : $\sqrt{50}=\sqrt{25\times2}=5\sqrt{2}$.</p>

<div class="pitfalls">
  <p class="pitfalls-title">Erreurs fréquentes</p>
  <ul>
    <li>$(a+b)^2 \ne a^2+b^2$ : il manque le terme $2ab$.</li>
    <li>$-3^2=-9$ mais $(-3)^2=9$ : la puissance passe avant le signe moins.</li>
    <li>$-(a-b)=-a+b$ : le moins devant la parenthèse change <em>tous</em> les signes.</li>
    <li>$\sqrt{a+b}\ne\sqrt{a}+\sqrt{b}$ : essaie avec $a=9$, $b=16$.</li>
  </ul>
</div>`,
  },

  /* ------------------------------------------------------- */
  {
    id: "fonctions",
    title: "Fonctions",
    summary: "Image, antécédent, courbe, fonctions affines et de référence, variations.",
    html: String.raw`
<h3>1. Le vocabulaire</h3>
<p>Une <strong>fonction</strong> $f$ associe à chaque nombre $x$ <strong>un seul</strong> nombre, noté $f(x)$.</p>
<ul>
  <li>$f(x)$ est l'<strong>image</strong> de $x$. On la <em>calcule</em> en remplaçant $x$.</li>
  <li>Si $f(x)=y$, alors $x$ est <em>un</em> <strong>antécédent</strong> de $y$. On le <em>cherche</em> en résolvant $f(x)=y$. Il peut y en avoir zéro, un ou plusieurs.</li>
  <li>L'<strong>ensemble de définition</strong> est l'ensemble des $x$ pour lesquels $f(x)$ existe. Par exemple, $\frac{1}{x-2}$ n'existe pas pour $x=2$.</li>
</ul>
<p class="example">Si $f(x)=x^2$ : l'image de $3$ est $9$ ; les antécédents de $9$ sont $3$ et $-3$.</p>

<h3>2. La courbe représentative</h3>
<p>C'est l'ensemble des points $M\big(x\,;\,f(x)\big)$. Lire une image : on part de l'axe horizontal. Lire un antécédent : on part de l'axe vertical.</p>

<h3>3. Les fonctions affines</h3>
<p>$f(x)=mx+p$. Sa courbe est une <strong>droite</strong>.</p>
<ul>
  <li>$p$ est l'<strong>ordonnée à l'origine</strong> : la droite coupe l'axe vertical en $(0\,;\,p)$.</li>
  <li>$m$ est le <strong>coefficient directeur</strong> : quand $x$ augmente de 1, $f(x)$ augmente de $m$. Avec deux points :</li>
</ul>
$$m=\frac{y_B-y_A}{x_B-x_A}$$
<p>Si $m>0$, $f$ est croissante ; si $m<0$, décroissante ; si $m=0$, constante.</p>
<p class="example">Lien finance : un coût de production « 150 € de frais fixes + 2 € par objet » est la fonction affine $C(q)=2q+150$.</p>

<h3>4. Les fonctions de référence</h3>
<table class="ref-table">
  <tr><th>Fonction</th><th>Définie sur</th><th>Variations</th></tr>
  <tr><td>carré $x^2$</td><td>$\mathbb{R}$</td><td>décroissante sur $]-\infty\,;0]$, croissante sur $[0\,;+\infty[$</td></tr>
  <tr><td>inverse $\frac{1}{x}$</td><td>$\mathbb{R}\setminus\{0\}$</td><td>décroissante sur $]-\infty\,;0[$ et sur $]0\,;+\infty[$</td></tr>
  <tr><td>racine $\sqrt{x}$</td><td>$[0\,;+\infty[$</td><td>croissante</td></tr>
  <tr><td>cube $x^3$</td><td>$\mathbb{R}$</td><td>croissante</td></tr>
</table>

<h3>5. Sens de variation</h3>
<p>$f$ est <strong>croissante</strong> sur un intervalle si, quand $x$ augmente, $f(x)$ augmente (l'ordre est conservé). Elle est <strong>décroissante</strong> si l'ordre est inversé. On résume avec un <strong>tableau de variations</strong> ; le plus grand $f(x)$ est le <strong>maximum</strong>.</p>

<h3>Vers la première</h3>
<p>Tu étudieras les fonctions du second degré $ax^2+bx+c$ (courbe : une parabole) et la <strong>dérivée</strong>, qui mesure la vitesse de variation d'une fonction. C'est l'outil central de l'optimisation, donc de l'économie et de la finance.</p>

<div class="pitfalls">
  <p class="pitfalls-title">Erreurs fréquentes</p>
  <ul>
    <li>Confondre image (on calcule) et antécédent (on résout).</li>
    <li>Dire « $\frac{1}{x}$ est décroissante sur $\mathbb{R}^*$ » : faux, seulement sur <em>chacun</em> des deux intervalles.</li>
    <li>Oublier les parenthèses : si $f(x)=x^2$, alors $f(-3)=(-3)^2=9$, pas $-9$.</li>
  </ul>
</div>`,
  },

  /* ------------------------------------------------------- */
  {
    id: "equations",
    title: "Équations",
    summary: "Premier degré, produit nul, quotient nul, x² = a, systèmes. Un aperçu du discriminant.",
    html: String.raw`
<h3>1. Résoudre, c'est quoi ?</h3>
<p>Résoudre une équation, c'est trouver <strong>toutes</strong> les valeurs de $x$ qui la rendent vraie. On transforme l'équation sans changer ses solutions :</p>
<ul>
  <li>ajouter ou soustraire le même nombre des deux côtés ;</li>
  <li>multiplier ou diviser les deux côtés par le même nombre <strong>non nul</strong>.</li>
</ul>
<p>On termine en écrivant l'ensemble des solutions $S$. Réflexe : <strong>vérifier</strong> en remplaçant $x$.</p>

<h3>2. Premier degré</h3>
$$5x-7=2x+8 \iff 3x=15 \iff x=5 \qquad S=\{5\}$$

<h3>3. Équation produit nul</h3>
<p>Un produit est nul si et seulement si <strong>l'un des facteurs</strong> est nul :</p>
$$A\times B=0 \iff A=0 \ \text{ou}\ B=0$$
<p class="example">$(x-4)(2x+6)=0 \iff x=4$ ou $x=-3$. D'où l'intérêt de <strong>factoriser</strong> : on ramène une équation difficile à plusieurs équations faciles.</p>

<h3>4. Équation quotient nul</h3>
$$\frac{A}{B}=0 \iff A=0 \ \text{et}\ B\ne 0$$
<p>On commence toujours par chercher les <strong>valeurs interdites</strong> (celles qui annulent le dénominateur).</p>

<h3>5. Équations $x^2=a$</h3>
<ul>
  <li>si $a>0$ : deux solutions, $\sqrt{a}$ et $-\sqrt{a}$ ;</li>
  <li>si $a=0$ : une solution, $0$ ;</li>
  <li>si $a<0$ : aucune solution (un carré n'est jamais négatif).</li>
</ul>

<h3>6. Systèmes de deux équations</h3>
<p>Deux inconnues, deux équations. Par <strong>substitution</strong> : on exprime une inconnue avec l'autre, puis on remplace.</p>
$$\begin{cases} 2x+3y=12\\ x-y=1 \end{cases} \Rightarrow x=1+y \Rightarrow 2(1+y)+3y=12 \Rightarrow y=2,\ x=3$$

<h3>Vers la première : le discriminant</h3>
<p>Pour $ax^2+bx+c=0$ (avec $a\ne0$), on calcule $\Delta=b^2-4ac$ :</p>
$$\Delta>0 : x=\frac{-b\pm\sqrt{\Delta}}{2a} \qquad \Delta=0 : x=-\frac{b}{2a} \qquad \Delta<0 : \text{aucune solution réelle}$$

<div class="pitfalls">
  <p class="pitfalls-title">Erreurs fréquentes</p>
  <ul>
    <li>Diviser par $x$ : dans $x^2=7x$, on perd la solution $x=0$. Il faut factoriser : $x(x-7)=0$.</li>
    <li>Oublier la solution négative de $x^2=9$.</li>
    <li>Garder une valeur interdite dans les solutions d'un quotient.</li>
  </ul>
</div>`,
  },

  /* ------------------------------------------------------- */
  {
    id: "inequations",
    title: "Inéquations",
    summary: "Intervalles, règle du changement de sens, tableaux de signes.",
    html: String.raw`
<h3>1. Les intervalles</h3>
<table class="ref-table">
  <tr><th>Notation</th><th>Signifie</th></tr>
  <tr><td>$[2\,;5]$</td><td>$2\le x\le5$ (crochets tournés vers le nombre : il est inclus)</td></tr>
  <tr><td>$]2\,;5[$</td><td>$2\lt x<5$ (crochets tournés vers l'extérieur : exclu)</td></tr>
  <tr><td>$[3\,;+\infty[$</td><td>$x\ge3$ (toujours ouvert du côté de l'infini)</td></tr>
</table>

<h3>2. La règle qui change tout</h3>
<p>On résout comme une équation, avec <strong>une</strong> différence :</p>
<p class="key">Quand on multiplie ou divise par un nombre <strong>négatif</strong>, on <strong>change le sens</strong> de l'inégalité.</p>
$$-2x+6\ge0 \iff -2x\ge-6 \iff x\le3 \qquad S=]-\infty\,;3]$$
<p>Pourquoi ? $2<5$, mais $-2>-5$ : multiplier par $-1$ renverse l'ordre.</p>

<h3>3. Signe de $ax+b$</h3>
<p>$ax+b$ s'annule en $x=-\frac{b}{a}$. Il a le <strong>signe de $a$ à droite</strong> de cette valeur, et le signe contraire à gauche.</p>

<h3>4. Tableau de signes d'un produit ou d'un quotient</h3>
<p>Pour résoudre $(x-2)(3-x)\ge0$ :</p>
<ol>
  <li>chercher où chaque facteur s'annule : $x=2$ et $x=3$ ;</li>
  <li>faire une ligne par facteur, puis une ligne pour le produit (règle des signes) ;</li>
  <li>lire la réponse.</li>
</ol>
<table class="sign-table">
  <tr><th>$x$</th><td>$-\infty$</td><td></td><td>$2$</td><td></td><td>$3$</td><td></td><td>$+\infty$</td></tr>
  <tr><th>$x-2$</th><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td></td><td>$+$</td><td></td></tr>
  <tr><th>$3-x$</th><td></td><td>$+$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr>
  <tr><th>produit</th><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr>
</table>
<p>Donc $S=[2\,;3]$. Pour un <strong>quotient</strong>, même méthode, mais la valeur qui annule le dénominateur est <strong>interdite</strong> (double barre, toujours exclue).</p>

<div class="pitfalls">
  <p class="pitfalls-title">Erreurs fréquentes</p>
  <ul>
    <li>Oublier de changer le sens en divisant par un négatif.</li>
    <li>Résoudre $x^2<9$ en écrivant $x<3$ : la vraie réponse est $]-3\,;3[$.</li>
    <li>Inclure une valeur interdite avec un crochet fermé.</li>
  </ul>
</div>`,
  },

  /* ------------------------------------------------------- */
  {
    id: "probas",
    title: "Probabilités",
    summary: "Vocabulaire, équiprobabilité, contraire, union et intersection, arbres. Un aperçu de l'espérance.",
    html: String.raw`
<h3>1. Vocabulaire</h3>
<ul>
  <li><strong>Expérience aléatoire</strong> : on connaît les résultats possibles, pas celui qui sortira.</li>
  <li><strong>Issue</strong> : un résultat possible. L'ensemble des issues est l'<strong>univers</strong> $\Omega$.</li>
  <li><strong>Événement</strong> : un ensemble d'issues, par exemple « obtenir un nombre pair ».</li>
</ul>
<p>Une probabilité est toujours comprise entre $0$ (impossible) et $1$ (certain).</p>

<h3>2. Équiprobabilité</h3>
<p>Si toutes les issues ont la même chance (dé équilibré, tirage « au hasard ») :</p>
$$P(A)=\frac{\text{nombre d'issues favorables à } A}{\text{nombre total d'issues}}$$
<p class="example">Dé à 6 faces : $P(\text{pair})=\frac{3}{6}=\frac{1}{2}$.</p>

<h3>3. Contraire, intersection, union</h3>
<ul>
  <li>$\overline{A}$ (« non $A$ ») : $P(\overline{A})=1-P(A)$. Très utile pour « au moins un ».</li>
  <li>$A\cap B$ (« $A$ <strong>et</strong> $B$ ») : les deux à la fois.</li>
  <li>$A\cup B$ (« $A$ <strong>ou</strong> $B$ ») : au moins l'un des deux.</li>
</ul>
$$P(A\cup B)=P(A)+P(B)-P(A\cap B)$$
<p>On retire $P(A\cap B)$ parce qu'on l'a compté deux fois.</p>

<h3>4. Outils pour organiser</h3>
<p><strong>Tableau à double entrée</strong> quand on croise deux critères (filles/garçons × sport/pas sport). <strong>Arbre</strong> quand l'expérience a plusieurs étapes : on multiplie les probabilités le long d'un chemin, on additionne les chemins.</p>

<h3>5. Fréquence et probabilité</h3>
<p>En répétant une expérience un grand nombre de fois, la fréquence observée se rapproche de la probabilité. C'est la base de la statistique, et donc de la data science.</p>

<h3>Vers la première</h3>
<p>Tu verras les <strong>probabilités conditionnelles</strong> $P_A(B)=\frac{P(A\cap B)}{P(A)}$ et les <strong>variables aléatoires</strong>. L'<strong>espérance</strong> est le gain moyen à long terme :</p>
$$E(X)=x_1p_1+x_2p_2+\dots+x_np_n$$
<p class="example">Lien finance : l'espérance de rendement d'un placement se calcule exactement comme ça.</p>

<div class="pitfalls">
  <p class="pitfalls-title">Erreurs fréquentes</p>
  <ul>
    <li>Additionner $P(A)+P(B)$ pour « $A$ ou $B$ » sans retirer l'intersection.</li>
    <li>Trouver une probabilité supérieure à 1 : c'est forcément une erreur.</li>
    <li>Appliquer la formule « favorables / total » quand les issues ne sont pas équiprobables (somme de deux dés !).</li>
  </ul>
</div>`,
  },
];
