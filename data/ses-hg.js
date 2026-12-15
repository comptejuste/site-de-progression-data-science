/* =========================================================
   ses-hg.js — fiches et cartes de SES, Histoire, Géographie
   ---------------------------------------------------------
   Un "paquet" (deck) = un thème, avec sa fiche et ses cartes :
   {
     id, subject: "SES" | "Histoire" | "Géographie",
     title, fiche: "HTML",
     cards: [{ id, q: "question", a: "réponse" }]
   }
   L'id d'une carte ne doit jamais changer : c'est lui qui
   retient dans quelle boîte de Leitner elle se trouve.
   ========================================================= */

window.SESHG_DECKS = [
  /* ============================ SES ============================ */
  {
    id: "ses-raison", subject: "SES", title: "Comment raisonnent les sciences sociales",
    fiche: `
<p>Les SES réunissent trois disciplines : la <strong>science économique</strong> (comment on produit et répartit des ressources rares), la <strong>sociologie</strong> (comment vivent les groupes sociaux) et la <strong>science politique</strong> (comment s'exerce le pouvoir).</p>
<ul>
<li>Les ressources sont <strong>rares</strong> face aux besoins : il faut choisir. Ce qu'on abandonne en choisissant est le <strong>coût d'opportunité</strong>.</li>
<li>Un <strong>modèle</strong> simplifie la réalité pour l'expliquer. On raisonne souvent « <strong>toutes choses égales par ailleurs</strong> ».</li>
<li>Méthodes : enquêtes <strong>quantitatives</strong> (questionnaires, statistiques sur un échantillon représentatif) et <strong>qualitatives</strong> (entretiens, observation).</li>
</ul>
<p class="key">Corrélation ≠ causalité : deux variables peuvent évoluer ensemble sans que l'une cause l'autre.</p>
<p><strong>Calculs à savoir</strong> : taux de variation = (valeur d'arrivée − valeur de départ) ÷ valeur de départ × 100 ; coefficient multiplicateur = valeur d'arrivée ÷ valeur de départ ; indice = valeur ÷ valeur de base × 100.</p>`,
    cards: [
      { id: "sr1", q: "Quelles sont les trois disciplines des SES ?", a: "La science économique, la sociologie et la science politique." },
      { id: "sr2", q: "Qu'est-ce que la rareté en économie ?", a: "Les ressources sont limitées alors que les besoins sont presque illimités : il faut faire des choix." },
      { id: "sr3", q: "Qu'est-ce que le coût d'opportunité ?", a: "Ce à quoi on renonce en faisant un choix : la valeur de la meilleure option abandonnée." },
      { id: "sr4", q: "Qu'est-ce qu'un modèle ?", a: "Une représentation simplifiée de la réalité, construite pour l'expliquer ou la prévoir." },
      { id: "sr5", q: "Que veut dire « toutes choses égales par ailleurs » ?", a: "On étudie l'effet d'une seule variable en supposant que toutes les autres restent constantes." },
      { id: "sr6", q: "Corrélation et causalité ?", a: "Corrélation : deux variables évoluent ensemble. Causalité : l'une provoque l'autre. Une corrélation ne prouve pas une causalité." },
      { id: "sr7", q: "Enquête quantitative / qualitative ?", a: "Quantitative : questionnaires sur un grand échantillon, résultats chiffrés. Qualitative : entretiens et observation, pour comprendre en profondeur." },
      { id: "sr8", q: "Qu'est-ce qu'un échantillon représentatif ?", a: "Un groupe qui reproduit les caractéristiques de la population étudiée (âge, sexe, profession…), par exemple grâce à la méthode des quotas." },
      { id: "sr9", q: "Formule du taux de variation ?", a: "(Valeur d'arrivée − valeur de départ) ÷ valeur de départ × 100." },
      { id: "sr10", q: "Qu'est-ce qu'un coefficient multiplicateur ?", a: "Valeur d'arrivée ÷ valeur de départ. Il vaut 1 + taux de variation ÷ 100 (une hausse de 25 % donne × 1,25)." },
      { id: "sr11", q: "Que signifie un indice de 120 (base 100 en 2015) ?", a: "La valeur a augmenté de 20 % depuis 2015." },
      { id: "sr12", q: "Qu'est-ce que la médiane ?", a: "La valeur qui partage une population en deux moitiés : 50 % sont en dessous, 50 % au-dessus." },
    ],
  },
  {
    id: "ses-prod", subject: "SES", title: "Produire et mesurer la richesse",
    fiche: `
<p><strong>Produire</strong>, c'est créer des biens ou des services à partir de <strong>facteurs de production</strong> : le travail et le capital.</p>
<ul>
<li>La production est <strong>marchande</strong> si elle est vendue à un prix qui couvre au moins son coût (une entreprise). Elle est <strong>non marchande</strong> si elle est fournie gratuitement ou presque (l'école publique).</li>
<li>Le <strong>capital fixe</strong> sert plusieurs fois (machines, bâtiments). Les <strong>consommations intermédiaires</strong> sont détruites ou transformées pendant la production (farine, électricité).</li>
</ul>
<p class="key">Valeur ajoutée = production − consommations intermédiaires</p>
<p>C'est la richesse <em>réellement créée</em> par le producteur. Le <strong>PIB</strong> additionne les valeurs ajoutées de tous les producteurs du pays. La <strong>croissance</strong> est la hausse du PIB en volume, c'est-à-dire corrigée de l'inflation (PIB « réel »).</p>
<p><strong>Limites du PIB</strong> : il ignore le travail domestique et le bénévolat, ne retire pas les dégâts causés à l'environnement et ne dit rien de la répartition des richesses. D'où des indicateurs complémentaires comme l'<strong>IDH</strong>.</p>`,
    cards: [
      { id: "sp1", q: "Qu'est-ce que la valeur ajoutée ?", a: "Production − consommations intermédiaires : la richesse réellement créée par un producteur." },
      { id: "sp2", q: "Comment obtient-on le PIB ?", a: "En additionnant les valeurs ajoutées de tous les producteurs résidents (plus les impôts sur les produits, moins les subventions)." },
      { id: "sp3", q: "Production marchande / non marchande ?", a: "Marchande : vendue à un prix couvrant au moins son coût. Non marchande : fournie gratuitement ou quasi gratuitement (services publics)." },
      { id: "sp4", q: "Que sont les consommations intermédiaires ?", a: "Les biens et services détruits ou transformés au cours de la production." },
      { id: "sp5", q: "Qu'est-ce que le capital fixe ?", a: "Les biens de production utilisés plusieurs fois (machines, bâtiments, logiciels). Ils s'usent : c'est l'amortissement." },
      { id: "sp6", q: "Cite trois limites du PIB.", a: "Il ignore la production domestique et le bénévolat, ne compte pas les dégradations de l'environnement, ne dit rien des inégalités." },
      { id: "sp7", q: "Que mesure l'IDH ?", a: "Le développement humain à partir de trois dimensions : santé (espérance de vie), éducation (durée de scolarisation), niveau de vie (revenu par habitant)." },
      { id: "sp8", q: "PIB nominal et PIB réel ?", a: "Nominal : aux prix courants. Réel (en volume) : corrigé de la hausse des prix, il mesure la vraie croissance de la production." },
      { id: "sp9", q: "Qu'est-ce que l'inflation ?", a: "Une hausse générale et durable des prix. Avec la même somme, on achète moins : le pouvoir d'achat de la monnaie baisse." },
      { id: "sp10", q: "Qui sont les principaux producteurs ?", a: "Les entreprises (production marchande), les administrations publiques et les associations (surtout non marchande)." },
      { id: "sp11", q: "Qu'est-ce que la productivité du travail ?", a: "La quantité produite par travailleur ou par heure de travail." },
      { id: "sp12", q: "Pourquoi regarder le PIB par habitant plutôt que le PIB ?", a: "Il tient compte de la taille de la population : il permet de comparer le niveau de vie moyen entre pays." },
      { id: "sp13", q: "Comment calcule-t-on le taux de croissance du PIB ?", a: "(PIB de l'année − PIB de l'année d'avant) ÷ PIB de l'année d'avant × 100." },
    ],
  },
  {
    id: "ses-marche", subject: "SES", title: "Le marché et la formation des prix",
    fiche: `
<p>Un <strong>marché</strong> est le lieu, réel ou virtuel, où se rencontrent l'<strong>offre</strong> (les vendeurs) et la <strong>demande</strong> (les acheteurs) d'un bien.</p>
<ul>
<li>La <strong>demande</strong> baisse quand le prix monte : courbe <em>décroissante</em>.</li>
<li>L'<strong>offre</strong> augmente quand le prix monte, car produire devient plus rentable : courbe <em>croissante</em>.</li>
</ul>
<p class="key">Prix d'équilibre : le prix pour lequel la quantité offerte est égale à la quantité demandée.</p>
<p>Au-dessus de ce prix, il y a des invendus (excédent d'offre) et le prix tend à baisser. En dessous, il y a pénurie et le prix tend à monter.</p>
<p><strong>Déplacements des courbes</strong> : une hausse du revenu des acheteurs déplace la demande vers la droite. Une hausse du coût des matières premières déplace l'offre vers la gauche, et le prix d'équilibre monte.</p>
<p>Le modèle de <strong>concurrence pure et parfaite</strong> suppose l'atomicité, l'homogénéité des produits, la transparence de l'information et la libre entrée sur le marché. Chaque agent est alors « preneur de prix ».</p>`,
    cards: [
      { id: "sm1", q: "Qu'est-ce qu'un marché ?", a: "Le lieu, réel ou virtuel, de rencontre entre l'offre et la demande d'un bien ou d'un service." },
      { id: "sm2", q: "Pourquoi la courbe de demande est-elle décroissante ?", a: "Plus le prix est élevé, moins les acheteurs veulent ou peuvent acheter." },
      { id: "sm3", q: "Pourquoi la courbe d'offre est-elle croissante ?", a: "Plus le prix est élevé, plus il est rentable de produire et de vendre." },
      { id: "sm4", q: "Qu'est-ce que le prix d'équilibre ?", a: "Le prix pour lequel la quantité offerte est égale à la quantité demandée." },
      { id: "sm5", q: "Prix au-dessus de l'équilibre : que se passe-t-il ?", a: "Excédent d'offre (invendus) : les vendeurs baissent leur prix, qui redescend vers l'équilibre." },
      { id: "sm6", q: "Effet d'une hausse du coût des matières premières ?", a: "L'offre se déplace vers la gauche : le prix d'équilibre augmente et la quantité échangée diminue." },
      { id: "sm7", q: "Quatre conditions de la concurrence pure et parfaite ?", a: "Atomicité (beaucoup de petits agents), homogénéité du produit, transparence de l'information, libre entrée et sortie du marché." },
      { id: "sm8", q: "Que veut dire « preneur de prix » ?", a: "Un agent trop petit pour influencer le prix du marché : il le subit." },
      { id: "sm9", q: "Qu'est-ce qu'un monopole ?", a: "Un marché avec un seul vendeur face à de nombreux acheteurs. Il peut fixer un prix plus élevé qu'en concurrence." },
      { id: "sm10", q: "Qu'est-ce qu'un oligopole ?", a: "Un marché avec un petit nombre de vendeurs face à de nombreux acheteurs (ex. : la téléphonie mobile)." },
      { id: "sm11", q: "Effet d'une hausse du revenu des acheteurs ?", a: "La demande se déplace vers la droite : le prix d'équilibre et la quantité échangée augmentent." },
      { id: "sm12", q: "Effet d'une taxe payée par les producteurs ?", a: "Produire coûte plus cher : l'offre se déplace vers la gauche, le prix monte et la quantité échangée baisse." },
      { id: "sm13", q: "Un prix minimum fixé au-dessus de l'équilibre provoque quoi ?", a: "Un excédent d'offre durable : les vendeurs veulent vendre plus que ce que les acheteurs veulent acheter." },
    ],
  },
  {
    id: "ses-socia", subject: "SES", title: "La socialisation",
    fiche: `
<p>La <strong>socialisation</strong> est le processus par lequel un individu apprend et intériorise les <strong>valeurs</strong> et les <strong>normes</strong> de la société, et construit son identité.</p>
<ul>
<li><strong>Valeur</strong> : un idéal partagé (l'égalité, le respect). <strong>Norme</strong> : une règle de conduite concrète qui en découle (attendre son tour).</li>
<li><strong>Socialisation primaire</strong> : pendant l'enfance (famille, école). <strong>Secondaire</strong> : à l'âge adulte (travail, couple, associations).</li>
<li><strong>Instances</strong> : famille, école, groupe de pairs, médias, travail…</li>
</ul>
<p>La socialisation est <strong>différenciée</strong> selon le genre (attentes, jouets et encouragements différents pour les filles et les garçons) et selon le milieu social (pratiques éducatives et culturelles).</p>
<p>La <strong>socialisation anticipatrice</strong> consiste à adopter les normes d'un groupe qu'on souhaite rejoindre.</p>`,
    cards: [
      { id: "ss1", q: "Définir la socialisation.", a: "Le processus par lequel l'individu apprend et intériorise les valeurs et normes de sa société, et construit son identité." },
      { id: "ss2", q: "Différence entre valeur et norme ?", a: "Valeur : idéal partagé (ex. égalité). Norme : règle de conduite concrète qui en découle." },
      { id: "ss3", q: "Socialisation primaire et secondaire ?", a: "Primaire : enfance (famille, école). Secondaire : âge adulte (travail, couple, associations)." },
      { id: "ss4", q: "Cite quatre instances de socialisation.", a: "La famille, l'école, le groupe de pairs, les médias (aussi : le travail, les associations, les réseaux sociaux)." },
      { id: "ss5", q: "Qu'est-ce que le groupe de pairs ?", a: "Les personnes de même âge ou de même statut ; son influence est forte à l'adolescence." },
      { id: "ss6", q: "Socialisation différenciée selon le genre : exemple ?", a: "Jouets, activités, couleurs, attentes scolaires ou comportements encouragés différemment chez les filles et les garçons." },
      { id: "ss7", q: "Qu'est-ce que la socialisation anticipatrice ?", a: "Adopter par avance les normes et valeurs d'un groupe qu'on souhaite rejoindre." },
      { id: "ss8", q: "Pourquoi la socialisation varie-t-elle selon le milieu social ?", a: "Les familles transmettent des pratiques éducatives, culturelles et des attentes différentes selon leurs ressources et leur histoire." },
      { id: "ss9", q: "Qu'est-ce que la déviance ?", a: "Un comportement qui transgresse une norme et qui est perçu et sanctionné comme tel par le groupe." },
      { id: "ss10", q: "Sanction formelle / informelle ?", a: "Formelle : prévue par un texte et appliquée par une institution (amende, heure de colle). Informelle : réaction spontanée du groupe (moquerie, félicitation)." },
      { id: "ss11", q: "Qu'est-ce qu'un rôle social ?", a: "L'ensemble des comportements attendus d'une personne en fonction de sa position (élève, parent, médecin)." },
      { id: "ss12", q: "Qu'est-ce que l'habitus (Bourdieu) ?", a: "Les manières de penser, d'agir et de sentir acquises par la socialisation, durables, qui orientent les goûts et les pratiques." },
    ],
  },
  {
    id: "ses-polit", subject: "SES", title: "Comment s'organise la vie politique",
    fiche: `
<p>Le <strong>pouvoir politique</strong> est la capacité de prendre des décisions qui s'imposent à tous. Selon Max Weber, l'<strong>État</strong> détient le monopole de la violence physique légitime sur un territoire.</p>
<ul>
<li>Trois pouvoirs : <strong>législatif</strong> (voter les lois : le Parlement), <strong>exécutif</strong> (les appliquer : président et gouvernement), <strong>judiciaire</strong> (juger : les tribunaux).</li>
<li>Le Parlement français a deux chambres : l'<strong>Assemblée nationale</strong> (577 députés élus au suffrage universel direct) et le <strong>Sénat</strong> (348 sénateurs, suffrage indirect).</li>
<li>La Constitution de la <strong>Ve République</strong> date du 4 octobre 1958. Le président est élu pour 5 ans au suffrage universel direct.</li>
</ul>
<p class="key">Régime parlementaire : le gouvernement est responsable devant le Parlement, qui peut le renverser.</p>
<p>Les <strong>partis politiques</strong> sélectionnent les candidats et proposent des programmes. Le mode de scrutin (majoritaire ou proportionnel) change la répartition des sièges. Le pouvoir est aussi partagé avec les <strong>collectivités territoriales</strong> et l'<strong>Union européenne</strong>.</p>`,
    cards: [
      { id: "sv1", q: "Qu'est-ce que le pouvoir politique ?", a: "La capacité de prendre des décisions qui s'imposent à tous les membres d'une société." },
      { id: "sv2", q: "Comment Max Weber définit-il l'État ?", a: "L'institution qui détient le monopole de la violence physique légitime sur un territoire." },
      { id: "sv3", q: "Les trois pouvoirs et qui les exerce en France ?", a: "Législatif : le Parlement. Exécutif : le président et le gouvernement. Judiciaire : les juges et tribunaux." },
      { id: "sv4", q: "Les deux chambres du Parlement français ?", a: "L'Assemblée nationale (577 députés, suffrage universel direct) et le Sénat (348 sénateurs, suffrage universel indirect)." },
      { id: "sv5", q: "Comment et pour combien de temps le président est-il élu ?", a: "Au suffrage universel direct, pour 5 ans (quinquennat, adopté par référendum en 2000)." },
      { id: "sv6", q: "Date de la Constitution de la Ve République ?", a: "Le 4 octobre 1958." },
      { id: "sv7", q: "Régime parlementaire / régime présidentiel ?", a: "Parlementaire : le gouvernement est responsable devant le Parlement. Présidentiel : séparation stricte des pouvoirs, le Parlement ne peut pas renverser l'exécutif (États-Unis)." },
      { id: "sv8", q: "Qu'est-ce qu'une motion de censure ?", a: "Un vote de l'Assemblée nationale qui, s'il obtient la majorité absolue des députés, renverse le gouvernement." },
      { id: "sv9", q: "À quoi sert un parti politique ?", a: "À conquérir et exercer le pouvoir : il sélectionne des candidats, propose un programme et mobilise les électeurs." },
      { id: "sv10", q: "Scrutin majoritaire / proportionnel ?", a: "Majoritaire : le candidat arrivé en tête remporte le siège. Proportionnel : les sièges sont répartis selon le pourcentage de voix de chaque liste." },
      { id: "sv11", q: "Rôle du Conseil constitutionnel ?", a: "Vérifier que les lois respectent la Constitution ; il contrôle aussi la régularité des élections nationales." },
      { id: "sv12", q: "Démocratie représentative / directe ?", a: "Représentative : les citoyens élisent des représentants qui décident. Directe : les citoyens décident eux-mêmes (référendum)." },
      { id: "sv13", q: "Qu'est-ce que l'abstention ?", a: "Le fait, pour un électeur inscrit, de ne pas aller voter." },
      { id: "sv14", q: "Quelles sont les collectivités territoriales en France ?", a: "Les communes, les départements et les régions (plus quelques collectivités à statut particulier)." },
    ],
  },
  {
    id: "ses-emploi", subject: "SES", title: "Diplôme, emploi et salaire",
    fiche: `
<p>La <strong>population active</strong> regroupe les personnes en emploi et les chômeurs.</p>
<p class="key">Taux de chômage = chômeurs ÷ population active × 100</p>
<p>Selon la théorie du <strong>capital humain</strong> (Gary Becker), se former est un investissement : il augmente les compétences, donc la productivité, donc le salaire.</p>
<p>Le diplôme protège du chômage : les diplômés y sont nettement moins exposés. Il sert aussi de <strong>signal</strong> de compétences pour les employeurs.</p>
<p>Mais il ne garantit pas tout : la hausse du nombre de diplômés peut entraîner un <strong>déclassement</strong> (occuper un emploi en dessous de son niveau de diplôme), et le réseau ou l'origine sociale jouent aussi un rôle.</p>
<p>Statuts d'emploi : <strong>salarié</strong> (en CDI, la norme, ou en CDD, intérim…) ou <strong>non-salarié</strong> (indépendant).</p>`,
    cards: [
      { id: "se1", q: "Comment calcule-t-on le taux de chômage ?", a: "Nombre de chômeurs ÷ population active × 100." },
      { id: "se2", q: "Qu'est-ce que la population active ?", a: "L'ensemble des personnes en emploi et des chômeurs." },
      { id: "se3", q: "Qu'est-ce que le capital humain ?", a: "L'ensemble des capacités productives d'un individu (savoirs, compétences, santé), accrues notamment par la formation (Becker)." },
      { id: "se4", q: "Pourquoi le diplôme protège-t-il du chômage ?", a: "Il augmente les compétences et sert de signal aux employeurs : les diplômés sont moins souvent au chômage." },
      { id: "se5", q: "Qu'est-ce que le déclassement ?", a: "Occuper un emploi qui demande un niveau de qualification inférieur à son diplôme." },
      { id: "se6", q: "Lien entre productivité et salaire selon le capital humain ?", a: "Plus un travailleur est formé, plus il est productif, et plus son salaire tend à être élevé." },
      { id: "se7", q: "CDI et CDD ?", a: "CDI : contrat à durée indéterminée, forme normale d'emploi. CDD : contrat à durée déterminée, temporaire." },
      { id: "se8", q: "Le diplôme suffit-il pour trouver un emploi ?", a: "Non : le réseau, l'origine sociale, la conjoncture et le secteur comptent aussi ; il peut y avoir déclassement." },
      { id: "se9", q: "Qui est chômeur au sens du BIT ?", a: "Une personne de 15 ans ou plus, sans emploi (pas même une heure la semaine de référence), disponible sous deux semaines et qui cherche activement un emploi." },
      { id: "se10", q: "Qu'est-ce que le halo du chômage ?", a: "Les personnes sans emploi qui souhaitent travailler mais ne remplissent pas tous les critères du BIT (pas disponibles tout de suite ou sans recherche active)." },
      { id: "se11", q: "Qu'est-ce que le taux d'emploi ?", a: "La part des personnes en emploi parmi celles en âge de travailler (15-64 ans)." },
      { id: "se12", q: "Qu'est-ce que le SMIC ?", a: "Le salaire minimum interprofessionnel de croissance : le salaire horaire minimum légal en France, revalorisé au moins chaque 1er janvier." },
    ],
  },

  {
    id: "ses-fin", subject: "SES", title: "Le financement de l'économie",
    fiche: `
<p class="small muted">Thème approfondi en première, mais central pour la finance : autant prendre de l'avance.</p>
<p>Un agent a une <strong>capacité de financement</strong> quand son épargne dépasse ses dépenses d'investissement. Dans le cas inverse, il a un <strong>besoin de financement</strong>. Trois solutions s'offrent à lui :</p>
<ol>
<li><strong>l'autofinancement</strong> : financer avec ses propres ressources ;</li>
<li><strong>le financement intermédié</strong> : emprunter à une banque (crédit) ;</li>
<li><strong>le financement direct</strong>, ou de marché : émettre des titres sur les marchés financiers.</li>
</ol>
<ul>
<li><strong>Action</strong> : titre de propriété d'une part d'une entreprise. Elle rapporte un dividende variable et donne un droit de vote.</li>
<li><strong>Obligation</strong> : titre de dette. Elle rapporte un intérêt fixé à l'avance et est remboursée à l'échéance.</li>
</ul>
<p>Le <strong>taux d'intérêt</strong> est le prix de l'argent emprunté : c'est un coût pour l'emprunteur et une rémunération pour le prêteur. En accordant des crédits, les <strong>banques créent de la monnaie</strong>. La <strong>banque centrale</strong> (la BCE en zone euro) agit sur les taux pour viser une inflation proche de 2 %.</p>`,
    cards: [
      { id: "sf1", q: "Capacité / besoin de financement ?", a: "Capacité : l'épargne dépasse l'investissement. Besoin : l'investissement dépasse l'épargne." },
      { id: "sf2", q: "Qu'est-ce que l'autofinancement ?", a: "Financer ses investissements avec ses propres ressources (profits mis de côté, épargne)." },
      { id: "sf3", q: "Financement intermédié ?", a: "Financement indirect, par l'intermédiaire d'une banque qui accorde un crédit." },
      { id: "sf4", q: "Financement direct (de marché) ?", a: "L'agent émet des titres (actions, obligations) achetés directement par des épargnants sur les marchés financiers." },
      { id: "sf5", q: "Différence entre action et obligation ?", a: "Action : titre de propriété, dividende variable, droit de vote. Obligation : titre de dette, intérêt fixé, remboursée à l'échéance." },
      { id: "sf6", q: "Qu'est-ce que le taux d'intérêt ?", a: "Le prix de l'argent emprunté : coût pour l'emprunteur, rémunération pour le prêteur." },
      { id: "sf7", q: "Les banques créent-elles de la monnaie ?", a: "Oui : en accordant un crédit, elles créent de la monnaie (scripturale). Le remboursement la détruit." },
      { id: "sf8", q: "Quel est l'objectif principal de la BCE ?", a: "La stabilité des prix : une inflation proche de 2 % à moyen terme, notamment en agissant sur ses taux directeurs." },
      { id: "sf9", q: "Qu'est-ce que l'épargne ?", a: "La partie du revenu qui n'est pas consommée." },
      { id: "sf10", q: "Qu'est-ce qu'un dividende ?", a: "La part des bénéfices d'une entreprise versée à ses actionnaires." },
      { id: "sf11", q: "Marché primaire et marché secondaire ?", a: "Primaire : on y émet des titres neufs (l'entreprise se finance). Secondaire : on y revend des titres déjà émis (la Bourse, « marché de l'occasion »)." },
      { id: "sf12", q: "Les trois fonctions de la monnaie ?", a: "Unité de compte (mesurer la valeur), intermédiaire des échanges (payer), réserve de valeur (épargner)." },
    ],
  },
  /* ========================== HISTOIRE ========================== */
  {
    id: "his-antiq", subject: "Histoire", title: "Athènes et Rome",
    fiche: `
<p><strong>Athènes</strong> invente la démocratie avec les réformes de <strong>Clisthène</strong> (508-507 av. J.-C.). Elle connaît son apogée au V<sup>e</sup> siècle av. J.-C., à l'époque de <strong>Périclès</strong>.</p>
<ul>
<li>Les <strong>citoyens</strong> sont des hommes libres, majeurs, nés de parents athéniens. Les femmes, les esclaves et les étrangers (<strong>métèques</strong>) en sont exclus : c'est une démocratie très restreinte.</li>
<li>L'<strong>Ecclésia</strong>, l'assemblée des citoyens, vote les lois et décide de la guerre et de la paix. La <strong>Boulè</strong>, un conseil de 500 citoyens tirés au sort, prépare les lois.</li>
<li>L'<strong>ostracisme</strong> permet d'exiler pour dix ans un citoyen jugé dangereux.</li>
</ul>
<p><strong>Rome</strong> passe de la République à l'Empire avec <strong>Auguste</strong>, premier empereur (27 av. J.-C.). L'Empire unifie la Méditerranée, que les Romains appellent <em>Mare nostrum</em>. En 212, l'<strong>édit de Caracalla</strong> donne la citoyenneté romaine à tous les hommes libres de l'Empire.</p>`,
    cards: [
      { id: "ha1", q: "Quel réformateur fonde la démocratie athénienne, et quand ?", a: "Clisthène, en 508-507 av. J.-C." },
      { id: "ha2", q: "Qui est citoyen à Athènes ?", a: "Les hommes libres, majeurs, nés de parents athéniens. Femmes, esclaves et métèques sont exclus." },
      { id: "ha3", q: "Qu'est-ce que l'Ecclésia ?", a: "L'assemblée des citoyens athéniens : elle vote les lois, décide de la guerre et de la paix." },
      { id: "ha4", q: "Qu'est-ce que la Boulè ?", a: "Le conseil de 500 citoyens tirés au sort qui prépare les lois soumises à l'Ecclésia." },
      { id: "ha5", q: "Qu'est-ce que l'ostracisme ?", a: "Un vote qui permet d'exiler pour dix ans un citoyen jugé dangereux pour la cité." },
      { id: "ha6", q: "Qui est le premier empereur romain ? Date ?", a: "Auguste (Octave), à partir de 27 av. J.-C." },
      { id: "ha7", q: "Que fait l'édit de Caracalla (212) ?", a: "Il accorde la citoyenneté romaine à tous les hommes libres de l'Empire." },
      { id: "ha8", q: "Que signifie « Mare nostrum » ?", a: "« Notre mer » : le nom donné par les Romains à la Méditerranée, entièrement contrôlée par l'Empire." },
      { id: "ha9", q: "Qu'est-ce qu'un métèque à Athènes ?", a: "Un étranger libre installé à Athènes : il paie un impôt spécial, peut faire du commerce, mais n'a aucun droit politique." },
      { id: "ha10", q: "Quel est le rôle de Périclès ?", a: "Stratège au Ve siècle av. J.-C., il crée le misthos, une indemnité qui permet aux citoyens pauvres de participer à la vie politique." },
      { id: "ha11", q: "Qu'est-ce que la romanisation ?", a: "La diffusion du mode de vie romain dans l'Empire : villes, latin, droit romain, citoyenneté, culte impérial." },
      { id: "ha12", q: "Comment l'Empire romain devient-il chrétien ?", a: "Constantin autorise le christianisme (édit de Milan, 313), puis Théodose en fait la religion officielle (380)." },
    ],
  },
  {
    id: "his-medit", subject: "Histoire", title: "La Méditerranée médiévale",
    fiche: `
<p>Au Moyen Âge, trois civilisations se partagent la Méditerranée : l'<strong>Occident chrétien</strong> (latin, autour du pape), l'<strong>Empire byzantin</strong> (grec, chrétien orthodoxe, capitale Constantinople) et le <strong>monde musulman</strong>.</p>
<ul>
<li>622 : l'<strong>Hégire</strong>, début du calendrier musulman. Les califes Omeyyades (Damas) puis Abbassides (Bagdad, 750) dirigent un vaste empire.</li>
<li>711 : début d'<strong>al-Andalus</strong>, l'Espagne musulmane (Cordoue). La <strong>Reconquista</strong> chrétienne s'achève en 1492 avec la prise de Grenade.</li>
<li>1054 : <strong>schisme</strong> entre catholiques et orthodoxes. 1095 : le pape Urbain II appelle à la <strong>première croisade</strong> ; Jérusalem est prise en 1099.</li>
<li>1453 : les Ottomans prennent Constantinople, fin de l'Empire byzantin.</li>
</ul>
<p class="key">La Méditerranée est à la fois un espace de conflits et d'échanges.</p>
<p>Venise et Gênes dominent le commerce (épices, soie). Les textes grecs (Aristote) sont traduits en arabe puis en latin, à Tolède ou en Sicile. Le mathématicien <strong>al-Khwarizmi</strong> (IXe siècle, Bagdad) a donné son nom au mot « algorithme ».</p>`,
    cards: [
      { id: "hd1", q: "Quelles civilisations se partagent la Méditerranée au Moyen Âge ?", a: "L'Occident chrétien (latin), l'Empire byzantin (grec, orthodoxe) et le monde musulman." },
      { id: "hd2", q: "Capitale de l'Empire byzantin ?", a: "Constantinople, l'ancienne Byzance, refondée par l'empereur Constantin en 330." },
      { id: "hd3", q: "Quand et comment finit l'Empire byzantin ?", a: "En 1453, quand les Ottomans prennent Constantinople." },
      { id: "hd4", q: "Qu'est-ce que le schisme de 1054 ?", a: "La séparation entre l'Église catholique (Rome) et l'Église orthodoxe (Constantinople)." },
      { id: "hd5", q: "Qu'est-ce que l'Hégire (622) ?", a: "Le départ de Mahomet de La Mecque vers Médine ; c'est l'an 1 du calendrier musulman." },
      { id: "hd6", q: "Qu'est-ce qu'un calife ?", a: "Le successeur de Mahomet, chef politique et religieux de la communauté musulmane." },
      { id: "hd7", q: "Deux grandes dynasties de califes et leurs capitales ?", a: "Les Omeyyades à Damas, puis les Abbassides à Bagdad (à partir de 750)." },
      { id: "hd8", q: "Qu'est-ce qu'al-Andalus ?", a: "La partie de la péninsule ibérique sous domination musulmane, à partir de 711 ; grande ville : Cordoue." },
      { id: "hd9", q: "Qu'est-ce que la Reconquista ?", a: "La reconquête de la péninsule ibérique par les royaumes chrétiens, achevée en 1492 avec la prise de Grenade." },
      { id: "hd10", q: "Qu'est-ce qu'une croisade ?", a: "Une expédition militaire de chrétiens d'Occident vers la Terre sainte, appelée par le pape (Urbain II en 1095 pour la première ; Jérusalem prise en 1099)." },
      { id: "hd11", q: "Quelles cités dominent le commerce méditerranéen ?", a: "Venise et Gênes, grandes républiques marchandes (épices, soie, produits d'Orient)." },
      { id: "hd12", q: "Comment les savoirs antiques reviennent-ils en Occident ?", a: "Par des traductions de textes grecs, passés par l'arabe, vers le latin (Tolède, Sicile)." },
      { id: "hd13", q: "D'où vient le mot « algorithme » ?", a: "Du nom d'al-Khwarizmi, mathématicien de Bagdad au IXe siècle, qui a aussi donné le mot « algèbre » (par le titre de son livre)." },
    ],
  },
  {
    id: "his-monde", subject: "Histoire", title: "XVe-XVIe siècles : un nouveau rapport au monde",
    fiche: `
<p>Les Européens ouvrent de nouvelles routes maritimes :</p>
<ul>
<li><strong>1492</strong> : Christophe Colomb, au service de la Castille, atteint l'Amérique (les Antilles) ;</li>
<li><strong>1494</strong> : le traité de <strong>Tordesillas</strong> partage les terres à découvrir entre l'Espagne et le Portugal ;</li>
<li><strong>1498</strong> : Vasco de Gama atteint l'Inde en contournant l'Afrique ;</li>
<li><strong>1519-1522</strong> : le premier tour du monde, commencé par Magellan, est achevé par Elcano.</li>
</ul>
<p>La conquête de l'empire aztèque par Cortés (1519-1521) et des Incas par Pizarro provoque l'<strong>effondrement démographique</strong> des Amérindiens : épidémies, violences, travail forcé.</p>
<p>En Europe, l'<strong>imprimerie</strong> (Gutenberg, vers 1450) diffuse les idées. L'<strong>humanisme</strong> (Érasme) place l'homme au centre et redécouvre les textes antiques. La <strong>Réforme</strong> protestante commence avec Luther en 1517.</p>`,
    cards: [
      { id: "hm1", q: "Que se passe-t-il en 1492 ?", a: "Christophe Colomb, au service de la Castille, atteint l'Amérique (Antilles)." },
      { id: "hm2", q: "Qu'est-ce que le traité de Tordesillas (1494) ?", a: "Le partage des terres à découvrir entre l'Espagne et le Portugal." },
      { id: "hm3", q: "Qu'a fait Vasco de Gama ?", a: "Il atteint l'Inde par la mer en contournant l'Afrique (1498)." },
      { id: "hm4", q: "Premier tour du monde : qui, quand ?", a: "Expédition de Magellan (1519-1522), achevée par Elcano après la mort de Magellan." },
      { id: "hm5", q: "Qui conquiert l'empire aztèque ?", a: "Hernán Cortés, entre 1519 et 1521." },
      { id: "hm6", q: "Conséquences de la conquête pour les Amérindiens ?", a: "Un effondrement démographique : épidémies apportées d'Europe, violences, travail forcé." },
      { id: "hm7", q: "Qu'est-ce que l'humanisme ?", a: "Un mouvement intellectuel qui place l'homme au centre et redécouvre les textes de l'Antiquité (Érasme)." },
      { id: "hm8", q: "Pourquoi l'imprimerie est-elle décisive ?", a: "Mise au point par Gutenberg vers 1450, elle permet de diffuser rapidement et largement les textes et les idées." },
      { id: "hm9", q: "Quand et avec qui commence la Réforme protestante ?", a: "En 1517, avec Martin Luther et ses 95 thèses." },
      { id: "hm10", q: "Qu'est-ce que la Renaissance ?", a: "Un renouveau artistique et culturel né en Italie au XVe siècle, inspiré de l'Antiquité, qui se diffuse ensuite en Europe." },
      { id: "hm11", q: "Cite trois artistes de la Renaissance italienne.", a: "Léonard de Vinci, Michel-Ange, Raphaël (aussi Botticelli, Brunelleschi)." },
      { id: "hm12", q: "Qui est Jean Calvin ?", a: "Un réformateur protestant français installé à Genève, auteur de l'Institution de la religion chrétienne (1536)." },
      { id: "hm13", q: "Qu'est-ce que l'édit de Nantes (1598) ?", a: "Un édit d'Henri IV qui met fin aux guerres de religion en accordant aux protestants une liberté de culte limitée." },
      { id: "hm14", q: "Qu'est-ce que le concile de Trente (1545-1563) ?", a: "La réunion de l'Église catholique qui lance la Réforme catholique en réponse aux protestants." },
    ],
  },
  {
    id: "his-etat", subject: "Histoire", title: "L'État moderne : France et Angleterre",
    fiche: `
<p>Du XVIe au XVIIIe siècle, l'État se renforce en France et en Angleterre, mais de deux façons opposées.</p>
<ul>
<li><strong>France</strong> : la <strong>monarchie absolue</strong> de droit divin. Le roi concentre tous les pouvoirs. François Ier impose le français dans les actes officiels (Villers-Cotterêts, 1539). Louis XIV gouverne seul à partir de 1661, s'installe à <strong>Versailles</strong> en 1682 et révoque l'édit de Nantes en 1685. Les <strong>intendants</strong> représentent le roi en province ; <strong>Colbert</strong> pratique le mercantilisme.</li>
<li><strong>Angleterre</strong> : le pouvoir du roi est limité depuis la <strong>Magna Carta</strong> (1215). Charles Ier est exécuté en 1649. L'<strong>Habeas Corpus</strong> (1679) interdit les emprisonnements arbitraires. La <strong>Glorieuse Révolution</strong> (1688-1689) et le <strong>Bill of Rights</strong> (1689) fondent une monarchie parlementaire.</li>
</ul>
<p class="key">France : le roi décide seul. Angleterre : le roi gouverne avec le Parlement.</p>`,
    cards: [
      { id: "he1", q: "Qu'est-ce que la monarchie absolue ?", a: "Un régime où le roi concentre tous les pouvoirs, qu'il dit tenir de Dieu (droit divin), sans contrôle d'une assemblée." },
      { id: "he2", q: "Que décide l'ordonnance de Villers-Cotterêts (1539) ?", a: "François Ier impose le français dans les actes officiels et de justice." },
      { id: "he3", q: "Quand Louis XIV gouverne-t-il seul ?", a: "De 1661 (mort de Mazarin) à sa mort en 1715." },
      { id: "he4", q: "Pourquoi Versailles (1682) ?", a: "C'est la vitrine de la puissance royale ; l'étiquette de la cour permet de contrôler la noblesse." },
      { id: "he5", q: "Qu'est-ce qu'un intendant ?", a: "Le représentant du roi dans une province : il s'occupe de la justice, de la police et des finances." },
      { id: "he6", q: "Qu'est-ce que le colbertisme ?", a: "La politique de Colbert, ministre de Louis XIV : développer les manufactures et les exportations, limiter les importations (mercantilisme)." },
      { id: "he7", q: "Que se passe-t-il en 1685 ?", a: "Louis XIV révoque l'édit de Nantes (édit de Fontainebleau) : le protestantisme est interdit en France." },
      { id: "he8", q: "Qu'est-ce que la Magna Carta (1215) ?", a: "Une charte imposée au roi d'Angleterre Jean sans Terre, qui limite son pouvoir face aux barons." },
      { id: "he9", q: "Quel roi anglais est exécuté, et quand ?", a: "Charles Ier, en 1649, après une guerre civile contre le Parlement (Cromwell)." },
      { id: "he10", q: "Qu'est-ce que l'Habeas Corpus (1679) ?", a: "Une loi anglaise qui interdit d'emprisonner quelqu'un sans le présenter rapidement à un juge." },
      { id: "he11", q: "Qu'est-ce que la Glorieuse Révolution (1688-1689) ?", a: "Le renversement sans guerre civile de Jacques II, remplacé par Guillaume d'Orange et Marie, qui acceptent le Bill of Rights." },
      { id: "he12", q: "Que garantit le Bill of Rights (1689) ?", a: "Le roi ne peut ni lever d'impôts ni entretenir d'armée sans l'accord du Parlement : c'est une monarchie parlementaire." },
      { id: "he13", q: "Que sont les États généraux en France ?", a: "Une assemblée des représentants des trois ordres, convoquée par le roi (réunie en 1614, puis en 1789)." },
    ],
  },
  {
    id: "his-xviii", subject: "Histoire", title: "Société d'ordres, traite et esclavage",
    fiche: `
<p>En France, la société d'Ancien Régime est divisée en trois <strong>ordres</strong> : le clergé, la noblesse et le tiers état (environ 98 % de la population). Les deux premiers ont des <strong>privilèges</strong>, par exemple l'exemption de la taille.</p>
<p>Le XVIIIe siècle est aussi celui de l'essor du <strong>commerce atlantique</strong>, fondé en grande partie sur la traite et l'esclavage.</p>
<ul>
<li><strong>Commerce triangulaire</strong> : des navires partent d'Europe avec des marchandises, les échangent en Afrique contre des captifs, vendent ces captifs comme esclaves aux Amériques, puis rapportent sucre, café, coton.</li>
<li>Environ <strong>12 millions</strong> d'Africains ont été déportés par la traite atlantique (XVIe-XIXe siècle). Nantes est le premier port négrier français.</li>
<li>Le <strong>Code noir</strong> (1685) fait de l'esclave un bien meuble. Saint-Domingue, première colonie sucrière du monde, se soulève en 1791 et devient Haïti, indépendant, en 1804.</li>
</ul>
<p class="key">Esclavage aboli en 1794, rétabli par Bonaparte en 1802, aboli définitivement en 1848.</p>`,
    cards: [
      { id: "hx1", q: "Quels sont les trois ordres ?", a: "Le clergé, la noblesse et le tiers état." },
      { id: "hx2", q: "Qu'est-ce qu'un privilège ?", a: "Un droit particulier réservé à un groupe, comme l'exemption de certains impôts (la taille) pour le clergé et la noblesse." },
      { id: "hx3", q: "Quelle part de la population forme le tiers état ?", a: "Environ 98 % : paysans, artisans, bourgeois." },
      { id: "hx4", q: "Décris le commerce triangulaire.", a: "Europe → Afrique (marchandises échangées contre des captifs) → Amériques (captifs vendus comme esclaves) → Europe (sucre, café, coton)." },
      { id: "hx5", q: "Combien d'Africains ont été déportés par la traite atlantique ?", a: "Environ 12 millions, du XVIe au XIXe siècle." },
      { id: "hx6", q: "Premier port négrier français ?", a: "Nantes (puis Bordeaux, La Rochelle, Le Havre)." },
      { id: "hx7", q: "Qu'est-ce que le Code noir (1685) ?", a: "Le texte royal qui encadre l'esclavage dans les colonies françaises : l'esclave y est considéré comme un bien meuble." },
      { id: "hx8", q: "Pourquoi Saint-Domingue est-elle si importante ?", a: "C'est la colonie la plus riche du monde au XVIIIe siècle, grâce au sucre produit par les esclaves. Révolte en 1791 (Toussaint Louverture), indépendance d'Haïti en 1804." },
      { id: "hx9", q: "Dates de l'abolition de l'esclavage en France ?", a: "1794 (première abolition), rétablissement par Bonaparte en 1802, abolition définitive en 1848 (Victor Schœlcher)." },
      { id: "hx10", q: "Qui fonde l'Académie des sciences, et quand ?", a: "Colbert, sous Louis XIV, en 1666." },
      { id: "hx11", q: "Que découvre Lavoisier ?", a: "Il fonde la chimie moderne : rien ne se perd, rien ne se crée, tout se transforme (conservation de la masse)." },
    ],
  },
  {
    id: "his-rev", subject: "Histoire", title: "Les Lumières et la Révolution française",
    fiche: `
<p>Les <strong>Lumières</strong> sont un mouvement intellectuel du XVIII<sup>e</sup> siècle. Ses auteurs défendent la <strong>raison</strong> et critiquent l'absolutisme et l'intolérance religieuse : <strong>Montesquieu</strong> (séparation des pouvoirs, <em>De l'esprit des lois</em>, 1748), <strong>Voltaire</strong>, <strong>Rousseau</strong>, et <strong>Diderot</strong> et d'Alembert avec l'<em>Encyclopédie</em>.</p>
<p>Ces idées inspirent la <strong>Révolution américaine</strong> : la Déclaration d'indépendance date du 4 juillet 1776.</p>
<p>Repères de la <strong>Révolution française</strong> :</p>
<ul>
<li><strong>14 juillet 1789</strong> : prise de la Bastille ;</li>
<li><strong>4 août 1789</strong> : abolition des privilèges ;</li>
<li><strong>26 août 1789</strong> : Déclaration des droits de l'homme et du citoyen ;</li>
<li><strong>21-22 septembre 1792</strong> : abolition de la monarchie et proclamation de la République.</li>
</ul>`,
    cards: [
      { id: "hr1", q: "Que défendent les philosophes des Lumières ?", a: "La raison, la liberté, la tolérance ; ils critiquent l'absolutisme et l'intolérance religieuse." },
      { id: "hr2", q: "Quelle idée doit-on à Montesquieu ?", a: "La séparation des pouvoirs (législatif, exécutif, judiciaire), dans De l'esprit des lois (1748)." },
      { id: "hr3", q: "Qui dirige l'Encyclopédie ?", a: "Diderot et d'Alembert." },
      { id: "hr4", q: "Déclaration d'indépendance américaine : date ?", a: "Le 4 juillet 1776." },
      { id: "hr5", q: "14 juillet 1789 ?", a: "La prise de la Bastille." },
      { id: "hr6", q: "Nuit du 4 août 1789 ?", a: "L'abolition des privilèges." },
      { id: "hr7", q: "26 août 1789 ?", a: "L'adoption de la Déclaration des droits de l'homme et du citoyen." },
      { id: "hr8", q: "Quand la République est-elle proclamée en France ?", a: "En septembre 1792 : abolition de la monarchie le 21, première République le 22." },
      { id: "hr9", q: "Quelle idée défend Rousseau dans Du contrat social (1762) ?", a: "La souveraineté du peuple : le pouvoir légitime vient de la volonté générale des citoyens." },
      { id: "hr10", q: "Qu'est-ce que le serment du Jeu de paume (20 juin 1789) ?", a: "Les députés du tiers état jurent de ne pas se séparer avant d'avoir donné une Constitution à la France." },
      { id: "hr11", q: "Quand Louis XVI est-il exécuté ?", a: "Le 21 janvier 1793." },
      { id: "hr12", q: "Qu'est-ce que la Terreur ?", a: "Un gouvernement d'exception (1793-1794) mené par le Comité de salut public et Robespierre : arrestation et exécution des « suspects ». Elle prend fin avec la chute de Robespierre (juillet 1794)." },
    ],
  },

  {
    id: "his-empire", subject: "Histoire", title: "Du Consulat à l'Empire : Napoléon",
    fiche: `
<p>Le 18 brumaire an VIII (<strong>9 novembre 1799</strong>), le général Bonaparte prend le pouvoir par un coup d'État : c'est le <strong>Consulat</strong>. Il se fait sacrer empereur le <strong>2 décembre 1804</strong>.</p>
<ul>
<li>Il réorganise la France : <strong>préfets</strong> (1800), <strong>Banque de France</strong> (1800), <strong>Concordat</strong> avec le pape (1801), <strong>lycées</strong> (1802), <strong>Légion d'honneur</strong> (1802), <strong>Code civil</strong> (1804), franc germinal (1803).</li>
<li>Il conserve des acquis de la Révolution (égalité devant la loi, fin des privilèges) mais supprime la liberté politique et rétablit l'esclavage (1802).</li>
<li>Guerres : victoire d'<strong>Austerlitz</strong> (1805), désastre de la <strong>campagne de Russie</strong> (1812), défaite finale à <strong>Waterloo</strong> (18 juin 1815).</li>
</ul>
<p class="key">Napoléon consolide une partie de l'héritage révolutionnaire dans un régime autoritaire.</p>`,
    cards: [
      { id: "hn1", q: "Comment Bonaparte prend-il le pouvoir ?", a: "Par le coup d'État du 18 brumaire an VIII (9 novembre 1799) : début du Consulat." },
      { id: "hn2", q: "Quand Napoléon est-il sacré empereur ?", a: "Le 2 décembre 1804, à Notre-Dame de Paris." },
      { id: "hn3", q: "Que garantit le Code civil (1804) ?", a: "L'égalité devant la loi et le droit de propriété ; mais la femme mariée reste soumise à son mari." },
      { id: "hn4", q: "Qu'est-ce que le Concordat (1801) ?", a: "Un accord avec le pape : le catholicisme est reconnu comme religion de la majorité des Français, l'État nomme les évêques et paie le clergé." },
      { id: "hn5", q: "Qu'est-ce qu'un préfet ?", a: "Le représentant de l'État dans chaque département, créé en 1800." },
      { id: "hn6", q: "Quelle institution financière Bonaparte crée-t-il en 1800 ?", a: "La Banque de France ; en 1803, le franc germinal devient la monnaie stable du pays." },
      { id: "hn7", q: "Qu'est-ce que la Légion d'honneur (1802) ?", a: "Une décoration qui récompense les mérites civils et militaires." },
      { id: "hn8", q: "Austerlitz ?", a: "La grande victoire de Napoléon contre l'Autriche et la Russie, le 2 décembre 1805." },
      { id: "hn9", q: "Que se passe-t-il en 1812 ?", a: "La campagne de Russie : la Grande Armée atteint Moscou mais la retraite, en plein hiver, est un désastre." },
      { id: "hn10", q: "Waterloo ?", a: "La défaite définitive de Napoléon, le 18 juin 1815 ; il est exilé à Sainte-Hélène, où il meurt en 1821." },
      { id: "hn11", q: "Que conserve et que supprime Napoléon de la Révolution ?", a: "Il conserve l'égalité civile et la fin des privilèges ; il supprime les libertés politiques (presse censurée) et rétablit l'esclavage en 1802." },
    ],
  },
  /* ========================= GÉOGRAPHIE ========================= */
  {
    id: "geo-env", subject: "Géographie", title: "Sociétés et environnements",
    fiche: `
<p>Le <strong>développement durable</strong> répond aux besoins du présent sans compromettre ceux des générations futures (rapport Brundtland, 1987). Il repose sur trois piliers : <strong>économique, social et environnemental</strong>.</p>
<p class="key">Risque = aléa × vulnérabilité</p>
<ul>
<li>L'<strong>aléa</strong> est le phénomène potentiellement dangereux, naturel (séisme, crue) ou technologique.</li>
<li>La <strong>vulnérabilité</strong> est la fragilité de la société exposée : population, bâtiments, moyens de secours.</li>
</ul>
<p>Un même séisme fait beaucoup plus de victimes dans un pays pauvre et densément peuplé.</p>
<p>Une <strong>ressource</strong> est ce qu'une société juge utile, selon ses besoins et ses techniques. La <strong>transition énergétique</strong> vise à réduire la dépendance aux énergies fossiles. La <strong>résilience</strong> est la capacité à se relever après une catastrophe.</p>`,
    cards: [
      { id: "ge1", q: "Définir le développement durable.", a: "Un développement qui répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs (Brundtland, 1987)." },
      { id: "ge2", q: "Les trois piliers du développement durable ?", a: "Économique, social, environnemental." },
      { id: "ge3", q: "Formule du risque ?", a: "Risque = aléa × vulnérabilité." },
      { id: "ge4", q: "Qu'est-ce qu'un aléa ?", a: "Un phénomène naturel ou technologique potentiellement dangereux (séisme, crue, explosion d'usine)." },
      { id: "ge5", q: "Qu'est-ce que la vulnérabilité ?", a: "La fragilité d'une société exposée à un aléa : densité, qualité des bâtiments, moyens de prévention et de secours." },
      { id: "ge6", q: "Qu'est-ce qu'une ressource en géographie ?", a: "Un élément qu'une société juge utile, selon ses besoins et ses techniques : ce n'est pas une donnée fixe." },
      { id: "ge7", q: "Qu'est-ce que la transition énergétique ?", a: "Le passage à un système énergétique moins dépendant des énergies fossiles, plus sobre et plus renouvelable." },
      { id: "ge8", q: "Qu'est-ce que la résilience ?", a: "La capacité d'une société ou d'un territoire à se remettre d'une catastrophe et à s'adapter." },
      { id: "ge9", q: "Qu'est-ce que l'empreinte écologique ?", a: "La surface nécessaire pour produire ce qu'une population consomme et absorber ses déchets." },
      { id: "ge10", q: "Quelle est la cause principale du changement climatique actuel ?", a: "Les émissions de gaz à effet de serre (surtout le CO₂) dues aux activités humaines, en particulier la combustion d'énergies fossiles." },
      { id: "ge11", q: "Que prévoit l'accord de Paris (2015) ?", a: "Limiter le réchauffement nettement en dessous de 2 °C par rapport à l'ère préindustrielle, en visant 1,5 °C." },
      { id: "ge12", q: "Qu'est-ce qu'une énergie renouvelable ?", a: "Une énergie dont la source se reconstitue à l'échelle humaine : soleil, vent, eau, biomasse, géothermie." },
    ],
  },
  {
    id: "geo-mondia", subject: "Géographie", title: "Mondialisation, mers et océans",
    fiche: `
<p>La <strong>mondialisation</strong> est la mise en relation croissante des territoires par des flux de marchandises, de capitaux, de personnes et d'informations. Les <strong>firmes transnationales</strong> (FTN) en sont des actrices majeures.</p>
<ul>
<li>Environ <strong>80 %</strong> du commerce mondial (en volume) passe par la mer. La <strong>conteneurisation</strong> a fait baisser fortement le coût du transport.</li>
<li>Les flux passent par des <strong>passages stratégiques</strong> : détroits de Malacca, d'Ormuz, de Gibraltar, du Pas-de-Calais ; canaux de Suez (1869) et de Panama (1914).</li>
<li>Les grands ports sont surtout asiatiques (Shanghai, Singapour). Rotterdam est le premier port européen, sur la façade de la <strong>Northern Range</strong>.</li>
</ul>
<p class="key">ZEE : jusqu'à 200 milles marins des côtes, l'État exploite seul les ressources (convention de Montego Bay, 1982).</p>
<p>Grâce à ses outre-mer, la France possède la deuxième ZEE du monde (environ 10 millions de km²). Au-delà des ZEE, la <strong>haute mer</strong> n'appartient à aucun État. Les mers sont aussi des espaces de rivalités et d'insécurité (piraterie).</p>`,
    cards: [
      { id: "go1", q: "Définir la mondialisation.", a: "La mise en relation croissante des territoires et des sociétés par des flux de marchandises, de capitaux, de personnes et d'informations." },
      { id: "go2", q: "Qu'est-ce qu'une firme transnationale (FTN) ?", a: "Une entreprise qui possède des filiales dans plusieurs pays." },
      { id: "go3", q: "Quelle part du commerce mondial passe par la mer ?", a: "Environ 80 % en volume." },
      { id: "go4", q: "Qu'est-ce que la conteneurisation ?", a: "Le transport de marchandises dans des boîtes de taille standard, faciles à passer d'un navire à un camion ou un train ; elle a fait baisser les coûts." },
      { id: "go5", q: "Qu'est-ce qu'une ZEE ?", a: "Une zone économique exclusive : jusqu'à 200 milles marins (environ 370 km) des côtes, l'État a seul le droit d'exploiter les ressources." },
      { id: "go6", q: "Quel texte définit les ZEE ?", a: "La convention des Nations unies sur le droit de la mer, dite de Montego Bay (1982)." },
      { id: "go7", q: "Pourquoi la France a-t-elle la 2e ZEE du monde ?", a: "Grâce à ses territoires d'outre-mer répartis sur tous les océans (environ 10 millions de km²)." },
      { id: "go8", q: "Cite quatre détroits stratégiques.", a: "Malacca, Ormuz, Gibraltar, Pas-de-Calais (aussi Bab-el-Mandeb, Bosphore)." },
      { id: "go9", q: "Que relient les canaux de Suez et de Panama ?", a: "Suez (1869) : la Méditerranée et la mer Rouge. Panama (1914) : l'Atlantique et le Pacifique." },
      { id: "go10", q: "Premier port du monde et premier port européen ?", a: "Shanghai pour les conteneurs ; Rotterdam en Europe." },
      { id: "go11", q: "Qu'est-ce que la Northern Range ?", a: "La façade maritime de l'Europe du Nord-Ouest, du Havre à Hambourg (Rotterdam, Anvers) : la plus active d'Europe." },
      { id: "go12", q: "Qu'est-ce que la haute mer ?", a: "L'espace maritime au-delà des ZEE : aucun État n'y est souverain." },
      { id: "go13", q: "Qu'est-ce qu'un pavillon de complaisance ?", a: "Un navire immatriculé dans un pays aux impôts et règles faibles (Panama, Liberia, îles Marshall), qui n'est pas celui de son propriétaire." },
    ],
  },
  {
    id: "geo-mob", subject: "Géographie", title: "Des mobilités généralisées",
    fiche: `
<p>Une <strong>migration</strong> est un déplacement avec un changement durable de lieu de résidence. Pour l'ONU, un migrant international vit hors de son pays de naissance depuis au moins un an.</p>
<ul>
<li>On migre pour des raisons économiques, familiales, politiques, climatiques. On distingue les facteurs de <strong>répulsion</strong> (<em>push</em>) et d'<strong>attraction</strong> (<em>pull</em>).</li>
<li>Un <strong>réfugié</strong> fuit son pays par crainte de persécutions (convention de Genève, 1951).</li>
<li>Les <strong>remises</strong>, l'argent envoyé par les migrants à leur famille, sont une ressource majeure pour de nombreux pays.</li>
</ul>
<p>Contrairement à une idée reçue, une grande partie des migrations se fait <strong>entre pays du Sud</strong>, souvent entre pays voisins.</p>
<p>Le <strong>tourisme international</strong> est une autre mobilité massive : plus d'un milliard d'arrivées par an avant la pandémie de 2020.</p>`,
    cards: [
      { id: "gm1", q: "Qu'est-ce qu'une migration ?", a: "Un déplacement de personnes avec changement durable du lieu de résidence." },
      { id: "gm2", q: "Définition du migrant international (ONU) ?", a: "Une personne qui vit hors de son pays de naissance depuis au moins un an." },
      { id: "gm3", q: "Qu'est-ce qu'un réfugié ?", a: "Une personne qui a fui son pays par crainte de persécutions et bénéficie d'une protection (convention de Genève, 1951)." },
      { id: "gm4", q: "Facteurs push et pull ?", a: "Push : ce qui pousse à partir (pauvreté, guerre). Pull : ce qui attire ailleurs (emploi, sécurité, famille)." },
      { id: "gm5", q: "Que sont les remises ?", a: "L'argent envoyé par les migrants à leur famille restée dans le pays d'origine." },
      { id: "gm6", q: "Les migrations vont-elles surtout du Sud vers le Nord ?", a: "Non : une part importante se fait entre pays du Sud, souvent entre pays voisins." },
      { id: "gm7", q: "Ordre de grandeur du tourisme international ?", a: "Plus d'un milliard d'arrivées de touristes internationaux par an avant 2020." },
      { id: "gm8", q: "Cite trois causes de migration.", a: "Économiques (emploi), politiques (guerre, persécution), climatiques ou environnementales, familiales, études." },
      { id: "gm9", q: "Qu'est-ce que l'espace Schengen ?", a: "Un espace européen de libre circulation des personnes, sans contrôle aux frontières intérieures (accords signés en 1985)." },
      { id: "gm10", q: "Qu'est-ce qu'un déplacé interne ?", a: "Une personne forcée de fuir son lieu de vie mais restée dans son propre pays." },
      { id: "gm11", q: "Que sont les mobilités pendulaires ?", a: "Les allers-retours quotidiens entre le domicile et le lieu de travail ou d'études." },
      { id: "gm12", q: "Qu'est-ce que l'exode rural ?", a: "Le départ massif d'habitants des campagnes vers les villes." },
    ],
  },
  {
    id: "geo-afrique", subject: "Géographie", title: "L'Afrique australe en mutation",
    fiche: `
<p>L'<strong>Afrique australe</strong> regroupe notamment l'Afrique du Sud, la Namibie, le Botswana, le Zimbabwe, le Mozambique, la Zambie, l'Angola, le Malawi, le Lesotho et l'Eswatini. Ces pays coopèrent dans la <strong>SADC</strong>.</p>
<ul>
<li>L'<strong>Afrique du Sud</strong> domine la région : économie la plus développée, membre des BRICS. Elle reste marquée par l'<strong>apartheid</strong> (1948-1991) : très fortes inégalités, <strong>townships</strong> comme Soweto.</li>
<li>La région est riche en <strong>ressources minières</strong> : or, platine, diamants (Botswana), cuivre (Zambie), charbon. Cette dépendance aux matières premières rend les économies fragiles.</li>
<li>Croissance démographique forte, population jeune, urbanisation rapide.</li>
</ul>
<p class="key">Un espace en mutation : sortie de l'apartheid, intégration à la mondialisation, mais inégalités et défis environnementaux.</p>
<p>Défis : <strong>stress hydrique</strong> (Le Cap a frôlé le « jour zéro » en 2018), dépendance au charbon, épidémie de VIH. La Chine y investit beaucoup.</p>`,
    cards: [
      { id: "ga1", q: "Cite six pays d'Afrique australe.", a: "Afrique du Sud, Namibie, Botswana, Zimbabwe, Mozambique, Zambie (aussi Angola, Malawi, Lesotho, Eswatini)." },
      { id: "ga2", q: "Quelle est la puissance régionale ?", a: "L'Afrique du Sud : première économie de la région, membre des BRICS." },
      { id: "ga3", q: "Qu'est-ce que l'apartheid ?", a: "La politique de ségrégation raciale en Afrique du Sud, de 1948 à 1991." },
      { id: "ga4", q: "Qui est Nelson Mandela ?", a: "Chef de l'ANC, emprisonné 27 ans, libéré en 1990, prix Nobel de la paix 1993, premier président noir de l'Afrique du Sud (1994-1999)." },
      { id: "ga5", q: "Quand ont lieu les premières élections multiraciales en Afrique du Sud ?", a: "En 1994." },
      { id: "ga6", q: "Qu'est-ce qu'un township ?", a: "Un quartier périphérique créé sous l'apartheid pour loger les populations noires, loin des centres (ex. : Soweto, près de Johannesburg)." },
      { id: "ga7", q: "Quelles ressources minières en Afrique australe ?", a: "Or et platine (Afrique du Sud), diamants (Botswana), cuivre (Zambie), charbon." },
      { id: "ga8", q: "Qu'est-ce que la SADC ?", a: "La Communauté de développement de l'Afrique australe, organisation régionale de coopération (siège à Gaborone, Botswana)." },
      { id: "ga9", q: "Pourquoi l'Afrique du Sud est-elle très inégalitaire ?", a: "Héritage de l'apartheid : terres, emplois qualifiés et revenus restent très inégalement répartis ; c'est l'un des pays les plus inégalitaires du monde." },
      { id: "ga10", q: "Quelles sont les trois capitales de l'Afrique du Sud ?", a: "Pretoria (exécutif), Le Cap (législatif), Bloemfontein (judiciaire). Johannesburg est la capitale économique." },
      { id: "ga11", q: "Qu'est-ce que le « jour zéro » du Cap ?", a: "En 2018, après une longue sécheresse, la ville a failli couper l'eau du robinet : exemple de stress hydrique." },
      { id: "ga12", q: "Pourquoi la dépendance aux matières premières est-elle un risque ?", a: "Les prix des minerais varient beaucoup : quand ils baissent, les recettes du pays chutent." },
      { id: "ga13", q: "Quel grave problème de santé touche la région ?", a: "Le VIH/sida : l'Afrique australe est la région la plus touchée au monde." },
      { id: "ga14", q: "Quel rôle joue la Chine en Afrique australe ?", a: "Elle investit dans les infrastructures (routes, ports, rail) et achète des matières premières." },
    ],
  },
  {
    id: "geo-france", subject: "Géographie", title: "La France : milieux, mondialisation, mobilités",
    fiche: `
<p>La France compte environ <strong>68 millions</strong> d'habitants, dont plus de 2 millions dans les <strong>outre-mer</strong>. Ses cinq DROM sont la Guadeloupe, la Martinique, la Guyane, La Réunion et Mayotte.</p>
<ul>
<li><strong>Milieux</strong> : valoriser et protéger. 11 parcs nationaux (le premier, la Vanoise, en 1963). Les littoraux concentrent population et activités : c'est la <strong>littoralisation</strong> (loi Littoral, 1986).</li>
<li><strong>Mondialisation</strong> : la <strong>métropolisation</strong> concentre richesses et pouvoirs dans les grandes villes ; l'Île-de-France produit près de 30 % du PIB. Grands ports : Marseille-Fos et HAROPA (Le Havre-Rouen-Paris). La France est la première destination touristique mondiale.</li>
<li><strong>Mobilités</strong> : réseau de transport en étoile autour de Paris (TGV depuis 1981). La <strong>périurbanisation</strong> rend beaucoup d'habitants dépendants de la voiture.</li>
</ul>
<p class="key">Aménager le territoire, c'est chercher à réduire les inégalités entre territoires.</p>`,
    cards: [
      { id: "gf1", q: "Combien d'habitants compte la France ?", a: "Environ 68 millions, dont plus de 2 millions en outre-mer." },
      { id: "gf2", q: "Quels sont les cinq DROM ?", a: "Guadeloupe, Martinique, Guyane, La Réunion, Mayotte." },
      { id: "gf3", q: "Combien de parcs nationaux en France ? Le premier ?", a: "11 ; le premier est la Vanoise, créé en 1963." },
      { id: "gf4", q: "Qu'est-ce que la littoralisation ?", a: "La concentration des populations et des activités sur les littoraux." },
      { id: "gf5", q: "Qu'est-ce que la métropolisation ?", a: "La concentration des habitants, des activités et des fonctions de commandement dans les plus grandes villes." },
      { id: "gf6", q: "Quel poids pour l'Île-de-France ?", a: "Près de 30 % du PIB français pour environ 18 % de la population." },
      { id: "gf7", q: "Quels sont les deux grands ports français ?", a: "Marseille-Fos et HAROPA (Le Havre, Rouen, Paris)." },
      { id: "gf8", q: "Qu'est-ce que la périurbanisation ?", a: "L'extension de l'urbanisation autour des villes, souvent en maisons individuelles, avec une forte dépendance à la voiture." },
      { id: "gf9", q: "Qu'est-ce que l'aménagement du territoire ?", a: "L'action de l'État et des collectivités pour organiser l'espace (transports, équipements) et réduire les inégalités entre territoires." },
      { id: "gf10", q: "Comment est organisé le réseau de transport français ?", a: "En étoile autour de Paris ; la première ligne TGV (Paris-Lyon) date de 1981." },
      { id: "gf11", q: "Qu'est-ce que la « diagonale du vide » ?", a: "Une bande de faibles densités de population qui va du nord-est (Meuse) au sud-ouest (Landes)." },
      { id: "gf12", q: "Quelle place pour la France dans le tourisme mondial ?", a: "La première destination touristique du monde, avec environ 100 millions d'arrivées internationales par an." },
    ],
  },
];
