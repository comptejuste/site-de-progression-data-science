/* =========================================================
   maths-exercices.js — exercices corrigés
   ---------------------------------------------------------
   { id, chapter, level, title, statement, solution }
   level : 1 = application directe, 2 = un peu de réflexion,
           3 = plusieurs étapes ou mise en situation.
   L'id ne doit jamais changer : c'est lui qui retient
   dans localStorage si l'exercice est "réussi" ou "à revoir".
   ========================================================= */

window.MATHS_EXERCICES = [
  /* ================= CALCUL ALGÉBRIQUE ================= */
  {
    id: "cal-1", chapter: "calcul", level: 1, title: "Fractions",
    statement: String.raw`Calculer et donner le résultat sous forme de fraction simplifiée :
$$A=\frac{2}{3}+\frac{5}{6} \qquad B=\frac{3}{4}\times\frac{8}{9}$$`,
    solution: String.raw`<p><strong>A.</strong> Le dénominateur commun est 6 : $\frac{2}{3}=\frac{4}{6}$.</p>
$$A=\frac{4}{6}+\frac{5}{6}=\frac{9}{6}=\frac{3}{2}$$
<p><strong>B.</strong> On simplifie avant de multiplier (c'est plus rapide) : $3$ et $9$ se simplifient par 3, $8$ et $4$ par 4.</p>
$$B=\frac{3\times8}{4\times9}=\frac{1\times2}{1\times3}=\frac{2}{3}$$`,
  },
  {
    id: "cal-2", chapter: "calcul", level: 1, title: "Double distributivité",
    statement: String.raw`Développer et réduire $(x+3)(2x-1)$.`,
    solution: String.raw`<p>Chaque terme de la première parenthèse multiplie chaque terme de la seconde :</p>
$$(x+3)(2x-1)=x\times2x+x\times(-1)+3\times2x+3\times(-1)$$
$$=2x^2-x+6x-3=2x^2+5x-3$$
<p>Vérification rapide avec $x=1$ : $(1+3)(2-1)=4$ et $2+5-3=4$. ✓</p>`,
  },
  {
    id: "cal-3", chapter: "calcul", level: 2, title: "Identités remarquables",
    statement: String.raw`Développer à l'aide des identités remarquables :
$$C=(2x-5)^2 \qquad D=(3x+1)(3x-1)$$`,
    solution: String.raw`<p><strong>C.</strong> On utilise $(a-b)^2=a^2-2ab+b^2$ avec $a=2x$ et $b=5$ :</p>
$$C=(2x)^2-2\times2x\times5+5^2=4x^2-20x+25$$
<p>Attention : $(2x)^2=4x^2$, pas $2x^2$.</p>
<p><strong>D.</strong> On utilise $(a+b)(a-b)=a^2-b^2$ avec $a=3x$ et $b=1$ :</p>
$$D=9x^2-1$$`,
  },
  {
    id: "cal-4", chapter: "calcul", level: 2, title: "Factoriser",
    statement: String.raw`Factoriser :
$$E=6x^2-9x \qquad F=x^2-16 \qquad G=x^2+10x+25$$`,
    solution: String.raw`<p><strong>E.</strong> Facteur commun $3x$ : $E=3x(2x-3)$.</p>
<p><strong>F.</strong> On reconnaît $a^2-b^2$ avec $a=x$, $b=4$ : $F=(x-4)(x+4)$.</p>
<p><strong>G.</strong> On reconnaît $a^2+2ab+b^2$ avec $a=x$, $b=5$ (car $2\times x\times5=10x$) : $G=(x+5)^2$.</p>
<p>Réflexe : redévelopper pour vérifier.</p>`,
  },
  {
    id: "cal-5", chapter: "calcul", level: 3, title: "Factorisation astucieuse",
    statement: String.raw`Factoriser $H=(2x+1)^2-(x-3)^2$.`,
    solution: String.raw`<p>Ne développe pas ! C'est une différence de deux carrés, $a^2-b^2$, avec $a=2x+1$ et $b=x-3$.</p>
$$H=\big[(2x+1)-(x-3)\big]\big[(2x+1)+(x-3)\big]$$
<p>Attention au signe moins devant $(x-3)$ : il change les deux signes.</p>
$$H=(2x+1-x+3)(2x+1+x-3)=(x+4)(3x-2)$$`,
  },
  {
    id: "cal-6", chapter: "calcul", level: 3, title: "Intérêts composés",
    statement: String.raw`On place $1\,000$ € à $3\,\%$ par an. Chaque année, les intérêts s'ajoutent au capital.
<ol><li>Montrer que le capital après $n$ années est $C_n=1\,000\times1{,}03^n$.</li>
<li>Calculer $C_2$. Pourquoi le gain est-il supérieur à $2\times30=60$ € ?</li></ol>`,
    solution: String.raw`<p><strong>1.</strong> Augmenter de $3\,\%$, c'est multiplier par $1+\frac{3}{100}=1{,}03$. Chaque année on multiplie donc par $1{,}03$ : après 1 an $1\,000\times1{,}03$, après 2 ans $1\,000\times1{,}03\times1{,}03=1\,000\times1{,}03^2$, et ainsi de suite.</p>
<p><strong>2.</strong> $C_2=1\,000\times1{,}0609=1\,060{,}90$ €. Le gain est de $60{,}90$ € : la deuxième année, on touche aussi des intérêts sur les $30$ € d'intérêts de la première année ($3\,\%$ de 30 = $0{,}90$ €). C'est l'effet « boule de neige » des intérêts composés.</p>`,
  },

  /* ================= FONCTIONS ================= */
  {
    id: "fon-1", chapter: "fonctions", level: 1, title: "Calculer des images",
    statement: String.raw`Soit $f(x)=3x^2-2x+1$. Calculer $f(0)$, $f(2)$ et $f(-1)$.`,
    solution: String.raw`$$f(0)=3\times0-0+1=1$$
$$f(2)=3\times4-4+1=9$$
$$f(-1)=3\times(-1)^2-2\times(-1)+1=3+2+1=6$$
<p>Les parenthèses autour de $-1$ sont indispensables : $(-1)^2=1$.</p>`,
  },
  {
    id: "fon-2", chapter: "fonctions", level: 1, title: "Retrouver une fonction affine",
    statement: String.raw`La droite représentant la fonction affine $f$ passe par $A(1\,;3)$ et $B(3\,;7)$. Déterminer $f(x)$.`,
    solution: String.raw`<p>$f(x)=mx+p$. Coefficient directeur :</p>
$$m=\frac{7-3}{3-1}=\frac{4}{2}=2$$
<p>Le point $A$ est sur la droite, donc $f(1)=3$ : $2\times1+p=3$, d'où $p=1$.</p>
<p>Donc $f(x)=2x+1$. Vérification avec $B$ : $2\times3+1=7$. ✓</p>`,
  },
  {
    id: "fon-3", chapter: "fonctions", level: 2, title: "Chercher des antécédents",
    statement: String.raw`Soit $g(x)=x^2-4$. Déterminer les antécédents de $5$, puis ceux de $-5$.`,
    solution: String.raw`<p><strong>Antécédents de 5</strong> : on résout $x^2-4=5$, soit $x^2=9$. Deux solutions : $x=3$ ou $x=-3$.</p>
<p><strong>Antécédents de −5</strong> : on résout $x^2-4=-5$, soit $x^2=-1$. Un carré n'est jamais négatif : $-5$ n'a <strong>aucun</strong> antécédent.</p>`,
  },
  {
    id: "fon-4", chapter: "fonctions", level: 2, title: "Seuil de rentabilité",
    statement: String.raw`Un artisan fabrique $q$ bougies. Son coût est $C(q)=2q+150$ (en euros) et il vend chaque bougie $5$ €.
<ol><li>Exprimer la recette $R(q)$, puis le bénéfice $B(q)$.</li>
<li>À partir de combien de bougies gagne-t-il de l'argent ?</li></ol>`,
    solution: String.raw`<p><strong>1.</strong> $R(q)=5q$. Le bénéfice est la recette moins le coût :</p>
$$B(q)=5q-(2q+150)=3q-150$$
<p><strong>2.</strong> Il gagne de l'argent si $B(q)>0$ : $3q>150$, donc $q>50$. À partir de <strong>51 bougies</strong>. À 50 bougies exactement, il ne gagne ni ne perd rien : c'est le seuil de rentabilité.</p>`,
  },
  {
    id: "fon-5", chapter: "fonctions", level: 3, title: "Trouver un maximum",
    statement: String.raw`Soit $f(x)=-2x^2+8x-3$.
<ol><li>Montrer que $f(x)=-2(x-2)^2+5$.</li>
<li>En déduire que $f$ admet un maximum, et dire en quelle valeur il est atteint.</li></ol>`,
    solution: String.raw`<p><strong>1.</strong> On développe la forme proposée :</p>
$$-2(x-2)^2+5=-2(x^2-4x+4)+5=-2x^2+8x-8+5=-2x^2+8x-3=f(x)$$
<p><strong>2.</strong> Un carré est toujours positif : $(x-2)^2\ge0$. En multipliant par $-2$ (négatif, donc on change le sens) : $-2(x-2)^2\le0$. Donc $f(x)\le5$ pour tout $x$.</p>
<p>Et $f(2)=5$. Le <strong>maximum</strong> de $f$ est $5$, atteint en $x=2$. La fonction est croissante sur $]-\infty\,;2]$ puis décroissante sur $[2\,;+\infty[$.</p>`,
  },
  {
    id: "fon-6", chapter: "fonctions", level: 3, title: "Comparer sans calculatrice",
    statement: String.raw`Sans calculer, comparer :
<ol><li>$(-3{,}1)^2$ et $(-2{,}9)^2$ ;</li><li>$\frac{1}{\pi}$ et $\frac{1}{3}$.</li></ol>`,
    solution: String.raw`<p><strong>1.</strong> La fonction carré est <strong>décroissante</strong> sur $]-\infty\,;0]$ : elle inverse l'ordre. Comme $-3{,}1<-2{,}9\le0$, on obtient $(-3{,}1)^2>(-2{,}9)^2$.</p>
<p><strong>2.</strong> La fonction inverse est <strong>décroissante</strong> sur $]0\,;+\infty[$. Comme $0<3<\pi$, on obtient $\frac{1}{3}>\frac{1}{\pi}$.</p>`,
  },

  /* ================= ÉQUATIONS ================= */
  {
    id: "equ-1", chapter: "equations", level: 1, title: "Premier degré",
    statement: String.raw`Résoudre $5x-7=2x+8$.`,
    solution: String.raw`<p>On regroupe les $x$ à gauche et les nombres à droite :</p>
$$5x-2x=8+7 \iff 3x=15 \iff x=5$$
<p>$S=\{5\}$. Vérification : $5\times5-7=18$ et $2\times5+8=18$. ✓</p>`,
  },
  {
    id: "equ-2", chapter: "equations", level: 1, title: "Produit nul",
    statement: String.raw`Résoudre $(x-4)(2x+6)=0$.`,
    solution: String.raw`<p>Un produit est nul si l'un des facteurs est nul :</p>
$$x-4=0 \iff x=4 \qquad\text{ou}\qquad 2x+6=0 \iff x=-3$$
<p>$S=\{-3\,;4\}$.</p>`,
  },
  {
    id: "equ-3", chapter: "equations", level: 2, title: "Le piège de la division",
    statement: String.raw`Résoudre $x^2=7x$.`,
    solution: String.raw`<p>Tentation : diviser par $x$ et trouver $x=7$. Mais si $x=0$, on n'a pas le droit de diviser… et $x=0$ est justement solution !</p>
<p>Méthode sûre : tout passer du même côté et factoriser.</p>
$$x^2-7x=0 \iff x(x-7)=0 \iff x=0 \text{ ou } x=7$$
<p>$S=\{0\,;7\}$.</p>`,
  },
  {
    id: "equ-4", chapter: "equations", level: 2, title: "Équation avec quotient",
    statement: String.raw`Résoudre $\dfrac{2x-1}{x+3}=1$.`,
    solution: String.raw`<p><strong>Valeur interdite</strong> : $x+3=0$ pour $x=-3$.</p>
<p>Pour $x\ne-3$, on multiplie les deux côtés par $x+3$ :</p>
$$2x-1=x+3 \iff x=4$$
<p>$4\ne-3$, donc la solution est valable : $S=\{4\}$. Vérification : $\frac{7}{7}=1$. ✓</p>`,
  },
  {
    id: "equ-5", chapter: "equations", level: 3, title: "Système : cahiers et stylos",
    statement: String.raw`Au CDI, 2 cahiers et 3 stylos coûtent 12 €. Un cahier coûte 1 € de plus qu'un stylo. Quel est le prix d'un cahier et d'un stylo ?`,
    solution: String.raw`<p>On appelle $x$ le prix d'un cahier et $y$ celui d'un stylo.</p>
$$\begin{cases} 2x+3y=12\\ x=y+1 \end{cases}$$
<p>On remplace $x$ dans la première équation :</p>
$$2(y+1)+3y=12 \iff 5y+2=12 \iff y=2$$
<p>Puis $x=2+1=3$. Un cahier coûte <strong>3 €</strong>, un stylo <strong>2 €</strong>. Vérification : $2\times3+3\times2=12$. ✓</p>`,
  },
  {
    id: "equ-6", chapter: "equations", level: 3, title: "Premier contact avec le discriminant",
    statement: String.raw`(Niveau première) Résoudre $2x^2-3x-2=0$ à l'aide du discriminant.`,
    solution: String.raw`<p>Ici $a=2$, $b=-3$, $c=-2$.</p>
$$\Delta=b^2-4ac=(-3)^2-4\times2\times(-2)=9+16=25$$
<p>$\Delta>0$ : deux solutions, avec $\sqrt{25}=5$.</p>
$$x_1=\frac{3-5}{4}=-\frac{1}{2} \qquad x_2=\frac{3+5}{4}=2$$
<p>$S=\{-\frac{1}{2}\,;2\}$. On peut vérifier que $2x^2-3x-2=(x-2)(2x+1)$.</p>`,
  },

  /* ================= INÉQUATIONS ================= */
  {
    id: "ine-1", chapter: "inequations", level: 1, title: "Inéquation simple",
    statement: String.raw`Résoudre $3x-5<7$ et donner la réponse sous forme d'intervalle.`,
    solution: String.raw`$$3x<12 \iff x<4$$
<p>On divise par $3$, positif : le sens ne change pas. $S=]-\infty\,;4[$ (crochet ouvert car $4$ n'est pas solution).</p>`,
  },
  {
    id: "ine-2", chapter: "inequations", level: 1, title: "Division par un négatif",
    statement: String.raw`Résoudre $-2x+6\ge0$.`,
    solution: String.raw`$$-2x\ge-6$$
<p>On divise par $-2$, <strong>négatif</strong> : on change le sens.</p>
$$x\le3 \qquad S=]-\infty\,;3]$$`,
  },
  {
    id: "ine-3", chapter: "inequations", level: 2, title: "Tableau de signes d'un produit",
    statement: String.raw`Résoudre $(x-2)(3-x)\ge0$.`,
    solution: String.raw`<p>$x-2$ s'annule en $2$ (négatif avant, positif après) ; $3-x$ s'annule en $3$ (positif avant, négatif après).</p>
<table class="sign-table">
  <tr><th>$x$</th><td>$-\infty$</td><td></td><td>$2$</td><td></td><td>$3$</td><td></td><td>$+\infty$</td></tr>
  <tr><th>$x-2$</th><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td></td><td>$+$</td><td></td></tr>
  <tr><th>$3-x$</th><td></td><td>$+$</td><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr>
  <tr><th>produit</th><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td>$0$</td><td>$-$</td><td></td></tr>
</table>
<p>On veut « $\ge0$ » : positif <strong>ou nul</strong>, donc $2$ et $3$ sont inclus. $S=[2\,;3]$.</p>`,
  },
  {
    id: "ine-4", chapter: "inequations", level: 2, title: "Tableau de signes d'un quotient",
    statement: String.raw`Résoudre $\dfrac{2x+4}{x-1}\le0$.`,
    solution: String.raw`<p>Le numérateur s'annule en $-2$, le dénominateur en $1$ : <strong>$1$ est interdit</strong>.</p>
<table class="sign-table">
  <tr><th>$x$</th><td>$-\infty$</td><td></td><td>$-2$</td><td></td><td>$1$</td><td></td><td>$+\infty$</td></tr>
  <tr><th>$2x+4$</th><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td></td><td>$+$</td><td></td></tr>
  <tr><th>$x-1$</th><td></td><td>$-$</td><td></td><td>$-$</td><td>$0$</td><td>$+$</td><td></td></tr>
  <tr><th>quotient</th><td></td><td>$+$</td><td>$0$</td><td>$-$</td><td>$\|$</td><td>$+$</td><td></td></tr>
</table>
<p>$S=[-2\,;1[$ : $-2$ inclus (le quotient vaut 0), $1$ exclu (interdit).</p>`,
  },
  {
    id: "ine-5", chapter: "inequations", level: 3, title: "Choisir un forfait",
    statement: String.raw`Forfait A : 15 € par mois. Forfait B : 5 € par mois plus 0,50 € par Go consommé. Pour quelles consommations le forfait B est-il strictement moins cher ?`,
    solution: String.raw`<p>Soit $g$ le nombre de Go. Le forfait B coûte $5+0{,}5g$. On veut :</p>
$$5+0{,}5g<15 \iff 0{,}5g<10 \iff g<20$$
<p>Le forfait B est moins cher <strong>en dessous de 20 Go</strong> par mois. À 20 Go les deux coûtent 15 €.</p>`,
  },
  {
    id: "ine-6", chapter: "inequations", level: 3, title: "Inéquation avec un carré",
    statement: String.raw`Résoudre $x^2<9$.`,
    solution: String.raw`<p>Piège : répondre $x<3$. Or $x=-5$ vérifie $x<3$ mais $(-5)^2=25$.</p>
<p>On se ramène à un produit : $x^2-9<0 \iff (x-3)(x+3)<0$.</p>
<p>Le produit est négatif entre les deux racines $-3$ et $3$ (fais le tableau de signes pour t'en convaincre).</p>
$$S=]-3\,;3[$$`,
  },

  /* ================= PROBABILITÉS ================= */
  {
    id: "pro-1", chapter: "probas", level: 1, title: "Le dé",
    statement: String.raw`On lance un dé équilibré à 6 faces. Calculer la probabilité d'obtenir : (a) un nombre pair ; (b) un nombre supérieur ou égal à 5 ; (c) autre chose que 6.`,
    solution: String.raw`<p>6 issues équiprobables.</p>
<p>(a) Pairs : 2, 4, 6. $P=\frac{3}{6}=\frac{1}{2}$.</p>
<p>(b) 5 et 6. $P=\frac{2}{6}=\frac{1}{3}$.</p>
<p>(c) Contraire de « obtenir 6 » : $P=1-\frac{1}{6}=\frac{5}{6}$.</p>`,
  },
  {
    id: "pro-2", chapter: "probas", level: 1, title: "L'urne",
    statement: String.raw`Une urne contient 4 boules rouges et 6 boules bleues. On tire une boule au hasard. Quelle est la probabilité qu'elle soit rouge ? bleue ?`,
    solution: String.raw`<p>10 boules en tout, toutes ont la même chance.</p>
$$P(R)=\frac{4}{10}=\frac{2}{5}=0{,}4 \qquad P(B)=1-0{,}4=0{,}6$$`,
  },
  {
    id: "pro-3", chapter: "probas", level: 2, title: "Tableau à double entrée",
    statement: String.raw`Un lycée compte 200 élèves dont 110 filles. 80 élèves font du sport en club, dont 35 filles. On choisit un élève au hasard. On note $F$ « c'est une fille » et $S$ « fait du sport en club ». Calculer $P(F)$, $P(S)$, $P(F\cap S)$ et $P(F\cup S)$.`,
    solution: String.raw`<table class="ref-table">
<tr><th></th><th>Sport</th><th>Pas sport</th><th>Total</th></tr>
<tr><th>Filles</th><td>35</td><td>75</td><td>110</td></tr>
<tr><th>Garçons</th><td>45</td><td>45</td><td>90</td></tr>
<tr><th>Total</th><td>80</td><td>120</td><td>200</td></tr></table>
$$P(F)=\frac{110}{200}=0{,}55 \quad P(S)=\frac{80}{200}=0{,}4 \quad P(F\cap S)=\frac{35}{200}=0{,}175$$
$$P(F\cup S)=0{,}55+0{,}4-0{,}175=0{,}775$$
<p>Vérification : les élèves ni fille ni sportifs sont les 45 garçons non sportifs, et $1-\frac{45}{200}=0{,}775$. ✓</p>`,
  },
  {
    id: "pro-4", chapter: "probas", level: 2, title: "Au moins un pile",
    statement: String.raw`On lance deux fois une pièce équilibrée. Quelle est la probabilité d'obtenir au moins une fois « pile » ?`,
    solution: String.raw`<p>Un arbre donne 4 issues équiprobables : PP, PF, FP, FF.</p>
<p>« Au moins un pile » a pour contraire « aucun pile », c'est-à-dire FF, de probabilité $\frac{1}{2}\times\frac{1}{2}=\frac{1}{4}$.</p>
$$P=1-\frac{1}{4}=\frac{3}{4}$$
<p>Réflexe à retenir : « au moins un » → passer par le contraire.</p>`,
  },
  {
    id: "pro-5", chapter: "probas", level: 3, title: "Un jeu est-il rentable ?",
    statement: String.raw`On mise 2 €, puis on lance un dé équilibré. Si on obtient 6, on reçoit 10 € ; sinon on ne reçoit rien. On note $X$ le gain net (ce qu'on reçoit moins la mise). Calculer l'espérance de $X$ et conclure.`,
    solution: String.raw`<p>Si 6 : gain net $10-2=8$ €, probabilité $\frac{1}{6}$. Sinon : $-2$ €, probabilité $\frac{5}{6}$.</p>
$$E(X)=8\times\frac{1}{6}+(-2)\times\frac{5}{6}=\frac{8-10}{6}=-\frac{1}{3}\approx-0{,}33 \text{ €}$$
<p>En moyenne, on perd environ 33 centimes par partie : le jeu est <strong>défavorable</strong> au joueur. C'est le modèle économique de tous les jeux d'argent.</p>`,
  },
  {
    id: "pro-6", chapter: "probas", level: 3, title: "Probabilité conditionnelle (aperçu)",
    statement: String.raw`(Niveau première) On reprend le lycée de l'exercice « Tableau à double entrée ». On choisit au hasard un élève <em>parmi ceux qui font du sport</em>. Quelle est la probabilité que ce soit une fille ? Comparer avec $P(F)$.`,
    solution: String.raw`<p>On se restreint aux 80 sportifs, parmi lesquels 35 filles :</p>
$$P_S(F)=\frac{35}{80}=\frac{7}{16}\approx0{,}44$$
<p>Avec la formule : $P_S(F)=\frac{P(F\cap S)}{P(S)}=\frac{0{,}175}{0{,}4}=0{,}4375$. Même résultat.</p>
<p>$0{,}44<0{,}55$ : les filles sont moins représentées parmi les sportifs que dans le lycée. Savoir l'information « fait du sport » change la probabilité : c'est tout l'intérêt du conditionnement.</p>`,
  },
];
