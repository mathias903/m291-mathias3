# Mon écran large

Nom : Mathias  
Date : 17 novembre 2026  
Écran choisi (nom exact du brief) : Liste

Photo : `design/wireframes/04-liste-large.png`

## Ce qui change

| Sur téléphone (390 px) | Sur écran large (1280 px) |
| --- | --- |
| Cartes sur 1 colonne | Cartes sur 3 colonnes |
| Le champ de recherche et le bouton « Avant minuit » l'un sous l'autre | Le champ et le bouton « Avant minuit » sur la même ligne, le bouton à droite |
| Le contenu prend toute la largeur | Le contenu est centré, avec de l'espace à gauche et à droite |

Largeur maximale du contenu : environ 960 px, centré.

## Ce qui ne change pas

- Les blocs : titre et phrase, recherche, bouton « Avant minuit », cartes des matchs, lien « + Ajouter un match »
- Leur ordre : le même, de gauche à droite puis de haut en bas
- Les mots des boutons : « Avant minuit », « + Ajouter un match », les mêmes cartes

## Mes blocs pour l'IA

Sur téléphone, de haut en bas :

1. Titre « Parquet » et phrase « Les matchs NBA de la semaine, à l'heure suisse »
2. Étiquette « Chercher une équipe » et champ
3. Bouton « Avant minuit »
4. Cartes : domicile, extérieur, jour, heure suisse, « Avant minuit » ou « Nuit »
5. Lien « + Ajouter un match »

Sur écran large, de gauche à droite puis de haut en bas :

1. Titre « Parquet » et phrase
2. Étiquette « Chercher une équipe », champ et bouton « Avant minuit » sur la même ligne
3. Cartes sur 3 colonnes : domicile, extérieur, jour, heure suisse, « Avant minuit » ou « Nuit »
4. Lien « + Ajouter un match »

## La réponse de l'IA

Outil : Claude. Consigne envoyée avec la partie 4 du brief et la liste ci-dessus.

> **Éléments du brief qui manquent dans tes blocs :**
> - Le message « Aucun résultat » de l'écran Liste n'apparaît dans aucune des deux listes.
> - Le brief dit que les cartes sont « triées par jour puis par heure suisse » : l'ordre de tri n'est pas dans tes blocs.
>
> **Blocs qui ne sont pas dans le brief :** aucun.
>
> **Blocs dont l'ordre diffère entre les deux versions :** sur écran large, le bouton « Avant minuit » est sur la même ligne que le champ ; l'ordre de lecture reste le même (champ, puis bouton), donc l'ordre ne diffère pas.

## Ma vérification

| Remarque de l'IA | Juste ou faux | Pourquoi (ligne du brief, boîte du plan) | Ce que j'ai corrigé |
| --- | --- | --- | --- |
| Le message « Aucun résultat » manque | juste | Le brief, écran Liste, ligne « Aucun résultat » ; sur `01-liste.png` il est dessiné à côté, mais pas dans ma liste de blocs | J'ajoute « 6. Si rien ne correspond : le message d'aucun résultat » dans mes blocs, pour le téléphone et l'écran large |
| Le tri par jour puis par heure manque | faux | Le tri n'est pas un bloc qu'on dessine : c'est l'ordre des cartes, et sur mes plans les cartes vont bien du dimanche 21 h 30 au mardi 02 h 30 | rien |
| Aucun bloc en trop | juste | Chaque boîte de `04-liste-large.png` est dans la partie 4 du brief | rien |

> Le contrôle « sur la feuille » se fait sur les plans numériques `01-liste.png` et `04-liste-large.png`.
