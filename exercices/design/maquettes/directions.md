# Mes trois directions

Nom : Mathias  
Date : 17 novembre 2026  
Application : Parquet  
Écran principal (nom exact du brief) : Liste

## Mes blocs (copiés de `design/wireframes/ecran-large.md`, sur téléphone)

1. Titre « Parquet » et phrase « Les matchs NBA de la semaine, à l'heure suisse »
2. Étiquette « Chercher une équipe » et champ
3. Bouton « Avant minuit »
4. Cartes : domicile, extérieur, jour, heure suisse, « Avant minuit » ou « Nuit »
5. Lien « + Ajouter un match »

## Carte 1 — Sobre

- Pourquoi elle convient à ma persona, en une phrase : un écran clair et calme, où l'heure ressort tout de suite, comme un horaire CFF que Yanis connaît par cœur.
- Fond : gris très clair, presque blanc
- Texte : noir bleuté
- Accent (boutons, liens) : bleu vif
- Police : la police du système (sans empattements)
- Forme (coins, bords, ombres) et espace : coins légèrement arrondis (6 px), bord gris fin, 12 px entre les cartes

## Carte 2 — Chaleureuse

- Pourquoi elle convient à ma persona, en une phrase : des couleurs de parquet en bois et de cuir de ballon, pour que Yanis ait l'impression d'entrer dans une salle avant le match.
- Fond : crème
- Texte : brun très foncé
- Accent (boutons, liens) : orange brûlé, couleur cuir
- Police : une police avec empattements, comme Georgia, titre en italique
- Forme (coins, bords, ombres) et espace : coins très arrondis (16 px), bouton en pilule, pas de bord mais une ombre douce, 18 px entre les cartes

## Carte 3 — Audacieuse

- Pourquoi elle convient à ma persona, en une phrase : comme une salle de basket le soir, sombre avec le parquet éclairé, et un orange ballon qu'on voit même dans un train mal éclairé.
- Fond : bleu nuit très foncé
- Texte : blanc cassé
- Accent (boutons, liens) : orange ballon de basket
- Police : étroite et grasse, en majuscules pour le titre, les équipes et le bouton
- Forme (coins, bords, ombres) et espace : coins carrés, barre orange de 6 px à gauche de chaque carte, 10 px entre les cartes

Leviers qui changent entre 1 et 2 : couleurs, police, forme, espace (4)  
Leviers qui changent entre 1 et 3 : couleurs, police, forme, espace (4)  
Leviers qui changent entre 2 et 3 : couleurs, police, forme, espace (4)

## La consigne à l'IA (la même trois fois, seule la carte change)

> Rends un seul fichier HTML, avec le CSS dans une balise `<style>`, sans bibliothèque, sans framework (un ensemble d'outils de code tout prêts) et sans aucun lien vers un autre site. Il montre l'écran « Liste » de mon application dans un cadre de 390 px de large, centré. Garde exactement ces blocs, dans cet ordre, avec ces mots : (mes 5 blocs). N'ajoute aucun bloc. Texte courant à 16 px au moins, boutons de 44 px de haut au moins. Mets les couleurs, la police et le coin dans des variables CSS dans `:root`. Direction : (une carte).

Outil utilisé : Claude, une conversation neuve par direction.

## Ma vérification

| Contrôle | 1 · Sobre | 2 · Chaleureuse | 3 · Audacieuse |
| --- | --- | --- | --- |
| Mêmes blocs, même ordre, mêmes mots | oui | oui | oui |
| Aucun interdit du brief | oui | oui | oui |
| Aucun fichier venu d'Internet : ni `<link` (sauf l'icône `data:,`), ni `@import`, ni `src="http`, `src='http` ou `url(http` (le `xmlns` d'un SVG est permis) | oui (1 résultat : l'icône `data:,`) | oui (1 résultat : l'icône `data:,`) | oui (1 résultat : l'icône `data:,`) |
| Aucun texte courant sous 16 px | oui (plus petit : 16px) | oui (plus petit : 16px) | oui (plus petit : 16px) |
| Les leviers de la carte sont là | oui | oui | oui |
| Ce que j'ai fait corriger (la phrase exacte) | rien | rien | rien |

Captures : `1-sobre.png`, `2-chaleureuse.png`, `3-audacieuse.png` (390 px de large).

## Le coup d'œil d'un·e camarade

Vérifié par : à faire en classe

Sans lire les textes, il ou elle voit trois directions différentes : oui / non  
Ce qui se ressemble trop :  
Ce que j'ai changé :
