# Brief — Parquet

Nom : Mathias  
Date : 17 novembre 2026

## 1. Pitch

Parquet montre les matchs NBA de la semaine à l'heure suisse. Il sert aux fans suisses qui veulent trouver un match à regarder en direct avant minuit.

## 2. Pour qui

- Yanis, 21 ans, apprenti polymécanicien à Yverdon, il commence à 7 h.
- Il cherche dans le train du soir, téléphone dans une main, avec un réseau qui coupe.
- Il ferme l'onglet si on lui demande un compte ou si l'heure est celle de New York.

## 3. Écrans

- Écran 1 : Liste
- Écran 2 : Match
- Écran 3 : Ajouter

## 4. Contenu de chaque écran

### Écran 1 — Liste

- On y voit : le titre « Parquet » et la phrase « Les matchs NBA de la semaine, à l'heure suisse » ; le champ « Chercher une équipe » ; le bouton « Avant minuit » ; les cartes des matchs triées par jour puis par heure suisse, chacune avec l'équipe à domicile, l'équipe à l'extérieur, le jour, l'heure suisse en grand, et l'étiquette « Avant minuit » ou « Nuit » écrite en toutes lettres ; en bas, le lien « + Ajouter un match ».
- On peut y faire : chercher une équipe par son nom (domicile ou extérieur), ne garder que les matchs avant minuit, toucher une carte pour ouvrir le match.
- Bouton principal : la carte entière se touche (44 px de haut au moins).
- Aucun résultat : « Aucun match avant minuit pour cette équipe cette semaine. Enlevez le filtre « Avant minuit » pour voir tous ses matchs. »

### Écran 2 — Match

- On y voit : le bouton « ← Matchs » en haut ; les deux équipes (domicile en premier, avec le mot « Domicile ») ; le jour et l'heure suisse en grand (« Dimanche 22 novembre, 21 h 30 ») ; la salle et la ville (« Crypto.com Arena, Los Angeles ») ; une phrase de résumé ; « Avant minuit » ou « Nuit » écrit.
- On peut y faire : revenir à la liste.
- Bouton principal : « ← Matchs », en haut à gauche.

### Écran 3 — Ajouter

- On y voit : le titre « Ajouter un match » ; les champs « Équipe à domicile » et « Équipe à l'extérieur » ; la zone des erreurs ; le bouton « Ajouter le match » ; le lien « ← Matchs ».
- On peut y faire : ajouter un match qui manque à la liste ; revenir à la liste.
- Bouton principal : « Ajouter le match », en bas du formulaire.
- Erreurs, écrites après le mot « Erreur : » : « Écrivez le nom de l'équipe à domicile (au moins 3 lettres). », « Écrivez le nom de l'équipe à l'extérieur (au moins 3 lettres). », « Les deux équipes doivent être différentes. »

## 5. Ambiance

Sombre, sportive, nette. Comme une salle de basket le soir, le parquet éclairé et le ballon orange qui ressort.

## 6. Palette en mots

- Fond : bleu nuit très foncé (`#0B1020`) ; bleu marine (`#161D36`) pour les cartes et le champ
- Texte : blanc cassé (`#F5F1E8`) ; gris-bleu (`#8A93B5`) pour le texte doux
- Couleur d'accent (boutons, liens) : orange ballon (`#FF7A1A`)
- Attention ou erreur : rouge clair (`#FF8A80`)
- Police : étroite et grasse (`"Arial Narrow", "Helvetica Neue", Arial, sans-serif`)

(Direction choisie en semaine 7 : audacieuse, voir `design/choix.md`.)

## 7. Interdits

- Pas de compte pour consulter.
- Pas de bibliothèque ni de framework (un ensemble d'outils de code tout prêts, comme Bootstrap ou React) : HTML, CSS et JavaScript seulement.
- Pas d'heure américaine : toutes les heures sont à l'heure suisse.
- Pas de texte en dessous de 16 px, Yanis lit debout dans le train.
- Pas d'information donnée seulement par la couleur : « Avant minuit » et « Nuit » sont toujours écrits.
