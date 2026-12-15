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
    ],
  },
];
