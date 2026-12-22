# Mon écran principal en code

Nom : Mathias  
Date : 17 novembre 2026  
Écran principal : Liste  
Maquette de départ : `design/maquette-finale.html`

## 1. Mes variables

| Nom de la variable | Valeur | Rôle | Ratio mesuré en semaine 8 (si c'est une couleur de texte) |
| --- | --- | --- | --- |
| `--fond` | `#0B1020` | fond de l'écran (et texte du bouton orange) | 7,26:1 sur l'orange |
| `--surface` | `#161D36` | surface des cartes et du champ | — |
| `--texte` | `#F5F1E8` | texte, cadre du focus | 16,80:1 sur le fond, 14,75:1 sur les cartes |
| `--texte-doux` | `#8A93B5` | texte doux (phrase, jour, domicile, extérieur, « Nuit », texte d'aide) | 6,24:1 sur le fond, 5,48:1 sur les cartes |
| `--accent` | `#FF7A1A` | titre, bouton, lien, barre des cartes, étiquette « Avant minuit » | 7,26:1 sur le fond |
| `--erreur` | `#FF8A80` | messages d'erreur (formulaire, semaine 12) | pas encore mesuré : il n'est pas dans la maquette |
| `--police` | `"Arial Narrow", "Helvetica Neue", Arial, sans-serif` | police | — |
| `--coin` | `0` | coins carrés | — |

La maquette finale contient aussi `#05070F` (le fond autour du cadre de 390 px). Ce n'est pas une couleur du brief : dans le vrai écran, il n'y a pas de cadre, donc la page entière prend `--fond`.

## 2. Les zones de mon écran

| Zone | Combien d'axes ? | Flexbox ou grille |
| --- | --- | --- |
| En-tête (titre, phrase) | 1 (une colonne) | flexbox |
| Recherche (étiquette, champ, bouton) | 1 (une colonne sur téléphone, une ligne sur l'écran large) | flexbox |
| Liste des cartes | 2 (une colonne sur téléphone, 3 colonnes et plusieurs lignes sur l'écran large) | grille |
| Intérieur d'une carte (équipes, jour et heure, étiquette) | 1 (de haut en bas) | flexbox |

## 3. Ma demande à l'IA

> Rends deux fichiers complets, index.html et style.css, à partir de cette maquette. style.css commence par un bloc :root avec exactement ces variables et ces valeurs, et le reste du fichier n'utilise que var(--…) pour les couleurs, la police et les coins. Range chaque zone avec l'outil de mon tableau 2. Commence par le téléphone (390 px). Garde le texte, l'ordre des blocs et le focus visible de la maquette. HTML et CSS seulement, sans bibliothèque, sans police chargée depuis Internet, sans JavaScript.

(Avec la maquette finale et mes tableaux 1 et 2 collés.)

## 4. Mes vérifications

| Vérification | Comment | Résultat |
| --- | --- | --- |
| Aucun code de couleur hors du `:root` | Ctrl+F `#`, puis `rgb` et `hsl` dans `style.css`. Un `#` suivi d'un nom (`#liste`) est un sélecteur, pas une couleur ; cherchez aussi `white` et `black` | oui : les 6 `#` sont dans le `:root`, aucun `rgb`, `hsl`, `white` ni `black` |
| Les valeurs du `:root` sont celles du tableau 1 | Comparer ligne par ligne | oui |
| Aucun autre fichier chargé que `style.css` | Ctrl+F `<link` et `http` dans `index.html` | oui : deux `<link`, l'icône `data:,` et `style.css` ; aucun `http` |
| Le focus reste visible | Ctrl+F `outline` ; puis Tab dans Chrome | oui : `outline: 3px solid var(--texte)` sur `:focus-visible`, Tab atteint le champ, le bouton, les 4 cartes et le lien |
| Les boutons, champs et liens font au moins 24 px de haut, 44 px visés pour le bouton principal | Outils de développement : survolez l'élément, lisez sa hauteur | oui : champ 48 px, bouton 48 px, cartes plus de 100 px, lien environ 47 px |
| Aucun défilement horizontal à 390 px | Outils de développement, largeur 390 | oui (largeur de la page : 390 px) |
| L'écran ressemble à la maquette finale | Captures côte à côte | oui : `design/ecran-en-code.png` à côté de `design/maquette-finale.png` |

## 5. Ce que j'ai fait corriger

| Écart vu | Demande envoyée | Vérifié après ? |
| --- | --- | --- |
| La première version gardait la variable `--hors-ecran` (`#05070F`), qui ne sert à rien sans le cadre | « Retire la variable --hors-ecran du :root, elle n'est utilisée nulle part. Ne change rien d'autre. » | oui |
