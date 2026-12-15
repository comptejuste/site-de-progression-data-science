/* =========================================================
   orientation.js — contenu de la page Orientation
   ---------------------------------------------------------
   Informations vérifiées en décembre 2026 sur les sites officiels
   (liste dans ORIENTATION_SOURCES). Les places aux concours
   changent chaque année : les chiffres sont des ordres de grandeur.
   ========================================================= */

/* Spécialités de la voie générale (lycée d'enseignement général). */
window.ORIENTATION_SPECS = [
  "Mathématiques",
  "SES",
  "HGGSP",
  "NSI",
  "Physique-chimie",
  "SVT",
  "HLP",
  "LLCER (anglais)",
  "LLCA",
  "Sciences de l'ingénieur",
  "Arts",
  "EPPCS"
];

/* Noms complets, affichés au survol et dans les explications. */
window.ORIENTATION_SPEC_NAMES = {
  "SES": "Sciences économiques et sociales",
  "HGGSP": "Histoire-géographie, géopolitique et sciences politiques",
  "NSI": "Numérique et sciences informatiques",
  "HLP": "Humanités, littérature et philosophie",
  "LLCER (anglais)": "Langues, littératures et cultures étrangères et régionales",
  "LLCA": "Littératures, langues et cultures de l'Antiquité",
  "EPPCS": "Éducation physique, pratiques et cultures sportives"
};

/* Liste à cocher, année par année. Chaque élément a un id fixe
   pour que la case cochée soit retrouvée après une mise à jour du site. */
window.ORIENTATION_TODO = [
  {
    year: "seconde",
    title: "Seconde",
    when: "cette année",
    items: [
      { id: "s-pp", text: "Parler de mon projet (prépa ECG ou B/L, puis ENSAE / ENSAI) au professeur principal." },
      { id: "s-onisep", text: "Lire les fiches Onisep de la prépa ECG et de la prépa B/L (lettres et sciences sociales)." },
      { id: "s-h21", text: "Tester mes combinaisons de spécialités sur Horizons21 (site de l'Onisep)." },
      { id: "s-voeux1", text: "Février (2e trimestre) : saisir mes vœux provisoires de spécialités pour la première." },
      { id: "s-jpo", text: "Aller aux portes ouvertes d'un lycée qui a une prépa ECG ou B/L (souvent entre janvier et mars)." },
      { id: "s-voeux2", text: "3e trimestre : confirmer mes trois spécialités définitives." },
      { id: "s-maths", text: "Maîtriser les fiches de maths du carnet : calcul, fonctions, équations, inéquations, probabilités." },
      { id: "s-python", text: "Finir les 13 leçons Python du carnet." },
      { id: "s-anglais", text: "Lire l'article anglais de la semaine, au moins 3 semaines sur 4." }
    ]
  },
  {
    year: "premiere",
    title: "Première",
    when: "l'an prochain",
    items: [
      { id: "p-maths", text: "Rester solide en spécialité maths : c'est la matière décisive pour ECG comme pour B/L." },
      { id: "p-abandon", text: "2e-3e trimestre : choisir la spécialité que j'abandonne en terminale (garder maths et SES)." },
      { id: "p-expertes", text: "Demander l'option maths expertes pour la terminale." },
      { id: "p-eaf", text: "Préparer les épreuves anticipées de français (écrit et oral, en fin d'année)." },
      { id: "p-prepas", text: "Repérer 5 à 10 prépas ECG (maths approfondies) et B/L et lire leurs pages Parcoursup." },
      { id: "p-jpo", text: "Aller à au moins deux journées portes ouvertes de prépas." },
      { id: "p-data", text: "Faire un petit projet d'analyse de données en Python avec pandas (sujet libre)." }
    ]
  },
  {
    year: "terminale",
    title: "Terminale",
    when: "dans deux ans",
    items: [
      { id: "t-choix", text: "Trancher entre ECG maths approfondies (ENSAE) et B/L (ENSAE + ENSAI), ou candidater aux deux." },
      { id: "t-psup1", text: "Janvier à mars : m'inscrire sur Parcoursup et formuler mes vœux." },
      { id: "t-lettres", text: "Rédiger un projet de formation motivé pour chaque prépa demandée." },
      { id: "t-psup2", text: "Début avril : confirmer mes vœux et compléter mon dossier." },
      { id: "t-bac", text: "Juin : épreuves du bac (spécialités, philosophie, grand oral)." },
      { id: "t-psup3", text: "Juin : répondre aux propositions Parcoursup dans les délais." },
      { id: "t-ete", text: "Été : revoir le programme de maths de terminale avant d'entrer en prépa." }
    ]
  },
  {
    year: "prepa",
    title: "Prépa (2 ans)",
    when: "dans trois et quatre ans",
    items: [
      { id: "c-option", text: "En ECG : être en maths approfondies (obligatoire pour le concours ENSAE)." },
      { id: "c-inscr", text: "Décembre-janvier de 2e année : m'inscrire aux concours (banque BCE pour ECG, banque inter-ENS pour B/L)." },
      { id: "c-ecrits", text: "Avril-mai : épreuves écrites." },
      { id: "c-oraux", text: "Juin-juillet : oraux des écoles où je suis admissible." },
      { id: "c-python", text: "Garder Python en main : ça servira dès la 1re année d'école." }
    ]
  }
];

/* Les deux prépas qui mènent à l'ENSAE / ENSAI quand on vient d'un profil éco. */
window.ORIENTATION_PREPAS = [
  {
    id: "ecg",
    name: "Prépa ECG",
    full: "Économique et commerciale, voie générale",
    content: "Maths (approfondies ou appliquées), plus au choix économie-sociologie-histoire (ESH) ou histoire-géographie-géopolitique (HGG). Aussi lettres et philosophie, deux langues.",
    lycee: "Spécialité maths en terminale avec l'option maths expertes pour viser les maths approfondies. SES ou HGGSP en plus.",
    ensae: "Oui : environ 18 places par la banque BCE, réservées à l'option maths approfondies.",
    ensai: "Non : l'ENSAI ne recrute pas par la voie ECG.",
    other: "Écoles de commerce (HEC, ESSEC, ESCP…) : c'est le débouché principal, donc un très bon plan B."
  },
  {
    id: "bl",
    name: "Prépa B/L",
    full: "Lettres et sciences sociales",
    content: "Maths, sciences économiques et sociales, histoire, lettres, philosophie, langues. Plus de lecture et d'écriture qu'en ECG.",
    lycee: "Spécialité maths en première, puis spécialité maths en terminale (conseillé, avec maths expertes). SES ou HGGSP en plus.",
    ensae: "Oui : environ 25 places par la banque inter-ENS de sciences sociales.",
    ensai: "Oui : environ 12 places, écrits communs avec l'ENSAE, oraux à Rennes.",
    other: "ENS (Ulm, Paris-Saclay, Lyon), écoles de commerce, instituts d'études politiques, université."
  }
];

window.ORIENTATION_SOURCES = [
  { name: "ENSAE Paris — admission en cycle ingénieur", url: "https://www.ensae.fr/en/education/admission-and-registration/admission-ingenieur-ensae-program" },
  { name: "ENSAI — quels concours pour intégrer l'école ?", url: "https://ensai.fr/faq/quels-sont-les-concours-qui-permettent-dintegrer-lensai/" },
  { name: "ENSAI — concours économie et sciences sociales (B/L)", url: "https://ensai.fr/en/2-cursus/les-concours/concours-economie-et-sciences-sociales-b-l/" },
  { name: "Onisep — choisir son orientation après la seconde", url: "https://www.onisep.fr/orientation/le-lycee/choisir-son-orientation-apres-la-seconde" },
  { name: "Onisep — la prépa lettres et sciences sociales (B/L)", url: "https://www.onisep.fr/formation/apres-le-bac-les-etudes-superieures/les-principales-filieres-d-etudes-superieures/les-classes-preparatoires-aux-grandes-ecoles-cpge/les-prepas-litteraires/la-prepa-lettres-et-sciences-sociales-lss" },
  { name: "L'Étudiant — quelles spécialités pour une prépa ECG", url: "https://www.letudiant.fr/etudes/classes-prepa/quelles-specialites-choisir-pour-se-diriger-vers-une-classe-preparatoire-economique-et-commerciale-voie-generale-ecg.html" },
  { name: "L'Étudiant — quelles spécialités pour une prépa B/L", url: "https://www.letudiant.fr/lycee/specialites-bac-general/article/quelles-specialites-choisir-pour-integrer-une-prepa-b-l.html" },
  { name: "Horizons21 — tester ses combinaisons de spécialités", url: "https://www.horizons21.fr/" }
];
