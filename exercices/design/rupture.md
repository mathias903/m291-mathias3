# Le point de rupture

Nom : Mathias  
Date : 17 novembre 2026  
Écran principal : Liste

## 1. Ce que dit l'écran large (semaine 6)

| Bloc | Sur téléphone | Sur écran large |
| --- | --- | --- |
| Cartes des matchs | 1 colonne | 3 colonnes |
| Champ et bouton « Avant minuit » | l'un sous l'autre | sur la même ligne, le bouton à droite |
| Tout le contenu | toute la largeur | centré, environ 960 px au plus |

## 2. Ce que vous observez en élargissant

| Largeur (px) | Ce qui tient mal (zone, et ce que vous voyez) |
| --- | --- |
| 560 | Le bouton « AVANT MINUIT » fait toute la largeur : une barre orange de 520 px pour deux mots. |
| 640 | Les cartes sont très larges : le texte occupe le tiers gauche, le reste de la carte est vide. |
| 720 | Il y a la place pour trois cartes côte à côte, et pour le champ et le bouton sur une ligne. |

Point de rupture choisi : 720 px = 45 rem, parce que : à 720 px, les cartes d'une colonne sont à moitié vides, alors que trois cartes de 220 px gardent les noms d'équipe et l'heure lisibles.

## 3. Ma demande à l'IA

> Rends le fichier style.css complet avec seulement cet ajout, à la fin : une seule media query @media (min-width: 45rem) qui applique, à partir de cette largeur et dans cette même media query, les changements suivants : cartes sur 3 colonnes ; le champ et le bouton « Avant minuit » sur la même ligne, le champ prend la place qui reste ; l'en-tête et le contenu centrés, 60rem au plus. Utilise les variables du :root, sans nouvelle couleur ni largeur fixe en px. Ne change rien d'autre.

Correction demandée ensuite, une seule :

> Juste après le point de rupture, l'heure passe sur deux lignes (« 21 h » puis « 30 »). Ajoute white-space: nowrap à la règle .heure. Ne change rien d'autre.

## 4. Mes vérifications

| Largeur | Rien ne dépasse ? | Ressemble au plan ? | Capture |
| --- | --- | --- | --- |
| 390 px | oui | téléphone | `design/rupture/390.png` |
| juste avant le point de rupture (719 px) | oui | téléphone | — |
| juste après le point de rupture (721 px) | oui (après la correction de l'heure) | écran large, 3 colonnes | — |
| 1280 px | oui | écran large | `design/rupture/1280.png` |
| 1440 px | oui | écran large, contenu centré | — |

Ce que `style.css` a changé (lignes ajoutées, vues dans **Contrôle de code source**) : la media query `@media (min-width: 45rem) { … }` ajoutée à la fin (18 lignes en vert), et la ligne `white-space: nowrap;` dans `.heure` (correction). Aucune ligne en rouge.
