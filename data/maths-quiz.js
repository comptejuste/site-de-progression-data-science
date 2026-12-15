/* =========================================================
   maths-quiz.js — banque de questions du quiz
   ---------------------------------------------------------
   Deux types de questions :

   QCM :      { type: "qcm", choices: [...], answer: 2 }
              answer = position de la bonne réponse (0 = la 1re)

   À taper :  { type: "input", answer: "5/6" }
              answer peut être un nombre, une fraction "a/b",
              ou plusieurs nombres séparés par ";" (ordre libre)
              quand il y a plusieurs solutions : "1;-5".

   explain : courte explication affichée après correction.
   ========================================================= */

window.MATHS_QUIZ = [
  /* ---------- Calcul ---------- */
  { chapter: "calcul", type: "input", q: String.raw`Calculer $\frac{1}{2}+\frac{1}{3}$.`, answer: "5/6",
    explain: String.raw`$\frac{3}{6}+\frac{2}{6}=\frac{5}{6}$.` },
  { chapter: "calcul", type: "qcm", q: String.raw`Développer $(x+2)^2$.`,
    choices: [String.raw`$x^2+4$`, String.raw`$x^2+2x+4$`, String.raw`$x^2+4x+4$`, String.raw`$2x+4$`], answer: 2,
    explain: String.raw`$(a+b)^2=a^2+2ab+b^2$ : le double produit vaut $2\times x\times2=4x$.` },
  { chapter: "calcul", type: "input", q: String.raw`$2^3\times2^4=2^n$. Que vaut $n$ ?`, answer: "7",
    explain: String.raw`On additionne les exposants : $3+4=7$.` },
  { chapter: "calcul", type: "qcm", q: String.raw`Une factorisation de $x^2-25$ est :`,
    choices: [String.raw`$(x-5)^2$`, String.raw`$(x-5)(x+5)$`, String.raw`$x(x-25)$`, String.raw`$(x-25)(x+1)$`], answer: 1,
    explain: String.raw`$a^2-b^2=(a-b)(a+b)$ avec $b=5$.` },
  { chapter: "calcul", type: "input", q: String.raw`Calculer $-3^2$ (attention aux priorités).`, answer: "-9",
    explain: String.raw`La puissance passe avant le signe : $-3^2=-(3^2)=-9$. En revanche $(-3)^2=9$.` },
  { chapter: "calcul", type: "qcm", q: String.raw`$\sqrt{50}$ est égal à :`,
    choices: [String.raw`$25\sqrt{2}$`, String.raw`$5\sqrt{2}$`, String.raw`$2\sqrt{5}$`, String.raw`$10\sqrt{5}$`], answer: 1,
    explain: String.raw`$\sqrt{50}=\sqrt{25\times2}=\sqrt{25}\times\sqrt{2}=5\sqrt{2}$.` },
  { chapter: "calcul", type: "input", q: String.raw`Calculer $\frac{3}{4}\div\frac{1}{2}$.`, answer: "3/2",
    explain: String.raw`Diviser par $\frac{1}{2}$, c'est multiplier par $2$ : $\frac{3}{4}\times2=\frac{3}{2}$.` },
  { chapter: "calcul", type: "input", q: String.raw`Un prix de 80 € augmente de 25 %. Quel est le nouveau prix (en €) ?`, answer: "100",
    explain: String.raw`On multiplie par $1{,}25$ : $80\times1{,}25=100$.` },

  /* ---------- Fonctions ---------- */
  { chapter: "fonctions", type: "input", q: String.raw`$f(x)=2x-3$. Calculer $f(4)$.`, answer: "5",
    explain: String.raw`$2\times4-3=5$.` },
  { chapter: "fonctions", type: "input", q: String.raw`Coefficient directeur de la droite passant par $A(0\,;1)$ et $B(2\,;7)$ ?`, answer: "3",
    explain: String.raw`$m=\frac{7-1}{2-0}=3$.` },
  { chapter: "fonctions", type: "qcm", q: String.raw`Sur $[0\,;+\infty[$, la fonction carré est :`,
    choices: ["croissante", "décroissante", "constante", "ni croissante ni décroissante"], answer: 0,
    explain: String.raw`Pour des nombres positifs, plus $x$ est grand, plus $x^2$ est grand.` },
  { chapter: "fonctions", type: "qcm", q: String.raw`La fonction $g(x)=-4x+1$ est :`,
    choices: ["croissante", "décroissante", "constante", "on ne peut pas savoir"], answer: 1,
    explain: String.raw`Fonction affine de coefficient directeur $-4<0$ : décroissante.` },
  { chapter: "fonctions", type: "input", q: String.raw`Ordonnée à l'origine de $f(x)=5x-2$ ?`, answer: "-2",
    explain: String.raw`C'est $f(0)=-2$, le nombre $p$ dans $mx+p$.` },
  { chapter: "fonctions", type: "input", q: String.raw`Antécédent de $11$ par $f(x)=3x+2$ ?`, answer: "3",
    explain: String.raw`On résout $3x+2=11$, donc $x=3$.` },
  { chapter: "fonctions", type: "qcm", q: String.raw`Ensemble de définition de $f(x)=\frac{1}{x-2}$ :`,
    choices: [String.raw`$\mathbb{R}$`, String.raw`$\mathbb{R}\setminus\{2\}$`, String.raw`$\mathbb{R}\setminus\{-2\}$`, String.raw`$]2\,;+\infty[$`], answer: 1,
    explain: String.raw`On ne peut pas diviser par $0$ : $x-2\ne0$, donc $x\ne2$.` },
  { chapter: "fonctions", type: "input", q: String.raw`Quel est le maximum de $f(x)=-(x-1)^2+4$ ?`, answer: "4",
    explain: String.raw`$-(x-1)^2\le0$, donc $f(x)\le4$, et $f(1)=4$.` },

  /* ---------- Équations ---------- */
  { chapter: "equations", type: "input", q: String.raw`Résoudre $4x+1=13$. $x=$ ?`, answer: "3",
    explain: String.raw`$4x=12$, donc $x=3$.` },
  { chapter: "equations", type: "input", q: String.raw`Solutions de $(x-1)(x+5)=0$ ? (sépare-les par ; )`, answer: "1;-5",
    explain: String.raw`Produit nul : $x-1=0$ ou $x+5=0$.` },
  { chapter: "equations", type: "input", q: String.raw`Résoudre $\frac{x}{3}=-2$. $x=$ ?`, answer: "-6",
    explain: String.raw`On multiplie par 3 des deux côtés.` },
  { chapter: "equations", type: "qcm", q: String.raw`Combien de solutions a l'équation $x^2=-4$ ?`,
    choices: ["0", "1", "2", "une infinité"], answer: 0,
    explain: String.raw`Un carré n'est jamais négatif.` },
  { chapter: "equations", type: "input", q: String.raw`Solutions de $x^2=16$ ? (sépare-les par ; )`, answer: "4;-4",
    explain: String.raw`$x=\sqrt{16}=4$ ou $x=-4$. N'oublie pas la solution négative.` },
  { chapter: "equations", type: "input", q: String.raw`Calculer le discriminant de $x^2+2x-3$.`, answer: "16",
    explain: String.raw`$\Delta=2^2-4\times1\times(-3)=4+12=16$.` },
  { chapter: "equations", type: "input", q: String.raw`Résoudre $3(x-2)=x+4$. $x=$ ?`, answer: "5",
    explain: String.raw`$3x-6=x+4$, donc $2x=10$, $x=5$.` },
  { chapter: "equations", type: "input", q: String.raw`Résoudre $\frac{x-3}{x+1}=0$. $x=$ ?`, answer: "3",
    explain: String.raw`Le numérateur est nul pour $x=3$, et $3$ n'est pas interdit (seul $-1$ l'est).` },

  /* ---------- Inéquations ---------- */
  { chapter: "inequations", type: "qcm", q: String.raw`Ensemble des solutions de $2x-4>0$ :`,
    choices: [String.raw`$]2\,;+\infty[$`, String.raw`$[2\,;+\infty[$`, String.raw`$]-\infty\,;2[$`, String.raw`$]-2\,;+\infty[$`], answer: 0,
    explain: String.raw`$2x>4$, $x>2$ ; inégalité stricte donc crochet ouvert.` },
  { chapter: "inequations", type: "qcm", q: String.raw`$-3x\le12$ équivaut à :`,
    choices: [String.raw`$x\le-4$`, String.raw`$x\ge-4$`, String.raw`$x\le4$`, String.raw`$x\ge4$`], answer: 1,
    explain: String.raw`On divise par $-3$, négatif : le sens change.` },
  { chapter: "inequations", type: "input", q: String.raw`Plus grand entier $n$ tel que $5n+2<40$ ?`, answer: "7",
    explain: String.raw`$5n<38$, donc $n<7{,}6$ : le plus grand entier est 7.` },
  { chapter: "inequations", type: "qcm", q: String.raw`Pour $x>3$, le signe de $-2x+6$ est :`,
    choices: ["positif", "négatif", "nul", "ça dépend de x"], answer: 1,
    explain: String.raw`$-2x+6$ s'annule en 3 et a le signe de $a=-2$ (négatif) à droite.` },
  { chapter: "inequations", type: "qcm", q: String.raw`Solutions de $(x-1)(x-4)<0$ :`,
    choices: [String.raw`$]1\,;4[$`, String.raw`$]-\infty\,;1[\cup]4\,;+\infty[$`, String.raw`$[1\,;4]$`, String.raw`$]-4\,;-1[$`], answer: 0,
    explain: String.raw`Le produit est négatif entre ses deux racines, bornes exclues (inégalité stricte).` },
  { chapter: "inequations", type: "input", q: String.raw`Combien de nombres entiers appartiennent à $[-2\,;5[$ ?`, answer: "7",
    explain: String.raw`$-2,-1,0,1,2,3,4$ : 7 entiers ($5$ est exclu).` },
  { chapter: "inequations", type: "input", q: String.raw`Valeur interdite de $\frac{x+1}{2x-6}$ ?`, answer: "3",
    explain: String.raw`$2x-6=0$ pour $x=3$.` },
  { chapter: "inequations", type: "qcm", q: String.raw`Solutions de $x^2\ge4$ :`,
    choices: [String.raw`$[2\,;+\infty[$`, String.raw`$]-\infty\,;-2]\cup[2\,;+\infty[$`, String.raw`$[-2\,;2]$`, String.raw`$]-\infty\,;2]$`], answer: 1,
    explain: String.raw`$(x-2)(x+2)\ge0$ : positif à l'extérieur des racines. Pense à $x=-3$ : $9\ge4$.` },

  /* ---------- Probabilités ---------- */
  { chapter: "probas", type: "input", q: String.raw`On lance un dé équilibré. Probabilité d'obtenir 3 ?`, answer: "1/6",
    explain: String.raw`1 issue favorable sur 6.` },
  { chapter: "probas", type: "input", q: String.raw`$P(A)=0{,}3$. Que vaut $P(\overline{A})$ ?`, answer: "0.7",
    explain: String.raw`$1-0{,}3=0{,}7$.` },
  { chapter: "probas", type: "input", q: String.raw`$P(A)=0{,}5$, $P(B)=0{,}4$, $P(A\cap B)=0{,}2$. Calculer $P(A\cup B)$.`, answer: "0.7",
    explain: String.raw`$0{,}5+0{,}4-0{,}2=0{,}7$.` },
  { chapter: "probas", type: "input", q: String.raw`On tire une carte d'un jeu de 32. Probabilité d'avoir un cœur ?`, answer: "1/4",
    explain: String.raw`8 cœurs sur 32 cartes : $\frac{8}{32}=\frac{1}{4}$.` },
  { chapter: "probas", type: "input", q: String.raw`On lance deux fois une pièce. Probabilité d'avoir deux fois « face » ?`, answer: "1/4",
    explain: String.raw`$\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$.` },
  { chapter: "probas", type: "qcm", q: String.raw`Une probabilité peut-elle valoir $1{,}2$ ?`,
    choices: ["Oui", "Non"], answer: 1,
    explain: String.raw`Une probabilité est toujours entre 0 et 1.` },
  { chapter: "probas", type: "input", q: String.raw`Jeu : on gagne 6 € avec probabilité $\frac{1}{3}$, sinon on perd 3 €. Espérance du gain (en €) ?`, answer: "0",
    explain: String.raw`$6\times\frac{1}{3}-3\times\frac{2}{3}=2-2=0$ : jeu équitable.` },
  { chapter: "probas", type: "input", q: String.raw`Urne : 3 boules rouges, 2 vertes. Probabilité de tirer une verte ?`, answer: "2/5",
    explain: String.raw`2 vertes sur 5 boules.` },
];
