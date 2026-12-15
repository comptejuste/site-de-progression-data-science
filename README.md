# Carnet — cap data · finance

Site personnel de travail : maths, Python, SES-HG, langues, notes, planning et orientation.
Site statique en HTML, CSS et JavaScript, sans serveur ni base de données.
Les données restent dans le navigateur (localStorage) et se sauvegardent en JSON depuis la page Réglages.

## Organisation des fichiers

```
index.html          Tableau de bord
maths.html          Fiches, exercices, quiz
python.html         Leçons Python avec exécution dans le navigateur (Pyodide)
ses-hg.html         Fiches et cartes de révision (boîtes de Leitner)
langues.html        Article anglais de la semaine, note en français
notes.html          Notes, moyennes, courbe d'évolution
planning.html       Minuteur, planning de la semaine, journal
orientation.html    Parcours, spécialités, tâches par année
reglages.html       Thème, export / import, remise à zéro

css/                Un fichier commun (base, layout, components) + un par page
js/                 Un script par page
js/lib/             Briques partagées : utils, work (séances), leitner, grades, answer...
js/store.js         Lecture et écriture de toutes les données (clé "carnet-v1")
data/               Le contenu : fiches, exercices, quiz, leçons, articles...
```

Pour ajouter du contenu (un exercice, une carte, un article), il suffit en général
de modifier un fichier de `data/` : chaque fichier explique son format en commentaire au début.

## Lancer le site sur son ordinateur

La plupart des pages s'ouvrent en double-cliquant sur le fichier HTML.
La page Python, elle, a besoin d'un petit serveur local (le navigateur refuse de lancer
Python depuis un fichier ouvert directement). Dans un terminal, depuis ce dossier :

```bash
python3 -m http.server 8080
```

puis ouvrir http://localhost:8080 dans le navigateur.

## Mettre le site en ligne avec GitHub Pages (gratuit)

1. Créer un compte sur github.com.
2. Cliquer sur **New repository**, le nommer par exemple `carnet`, le laisser **Public**
   (obligatoire pour GitHub Pages gratuit ; seul le code est public, pas tes données).
3. Dans le dépôt vide, cliquer sur **uploading an existing file**, glisser **tout le contenu**
   de ce dossier (les fichiers et les dossiers `css`, `js`, `data`), puis **Commit changes**.
4. Aller dans **Settings → Pages**. Dans « Build and deployment », choisir
   **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
5. Attendre une à deux minutes : l'adresse du site s'affiche en haut de cette page,
   du type `https://ton-pseudo.github.io/carnet/`.

Pour mettre à jour le site plus tard : refaire l'étape 3 avec les fichiers modifiés.

## À savoir sur les données

- Les données sont liées au navigateur **et** à l'adresse du site : le site en ligne,
  le site sur `localhost` et ton téléphone ont chacun leurs propres données.
- Pour passer d'un appareil à l'autre : Réglages → Exporter sur le premier, puis Importer sur le second.
- Vider les données de navigation efface le carnet : exporte une sauvegarde de temps en temps
  (la page Réglages indique la date de la dernière).
