# Trois maquettes de Phare

Nom : Mathias  
Date : 17 novembre 2026

## Ce que Phare doit respecter

Persona : Maya Morel, 18 ans, Lausanne. Elle cherche un lieu calme pour réviser le soir, téléphone dans une main. Elle ferme l'onglet si on lui demande un mot de passe ou si le texte est gris pâle.

Plan de l'écran Liste (semaine 6), de haut en bas :

1. Titre « Phare »
2. Étiquette « Chercher un lieu » et champ « Nom ou quartier… »
3. Bouton « Ouvert maintenant », 44 px de haut au moins
4. Les cartes : nom, quartier, « Ouvert » ou « Fermé » écrit, bruit sur 5 ; toute la carte se touche

Brief, partie 5 (ambiance) : « Sobre, calme, lisible. Comme une bibliothèque le soir. »

Brief, partie 7 (interdits) : pas de compte ni de mot de passe ; pas de bibliothèque ni de framework ; aucune information donnée par la couleur seule ; aucun texte en dessous de 16 px ; pas de carte interactive ni d'avis.

## 1. Les leviers de chaque maquette

Lisez le bloc `<style>` de chaque fichier, surtout `:root` (les variables) et les lignes `font-family`, `border-radius`, `font-size`.

| Levier | A | B | C |
| --- | --- | --- | --- |
| Fond | blanc cassé (`#FAFAF7`) | blanc légèrement vert (`#F6FAF6`) | bleu nuit (`#10142B`), cartes bleu marine (`#1C2245`) |
| Accent (boutons, liens) | bleu océan (`#0B5F86`) | vert sapin (`#2F6B3F`) | jaune vif (`#FFD23F`) |
| Police | police du système (`system-ui, "Segoe UI", Arial`) | police du système (`system-ui, "Segoe UI", Arial`) | très grasse, en majuscules (`"Arial Black"`) pour le titre et les noms |
| Forme (coins, bords) | coins légèrement arrondis (`4px`), bord gris fin | coins légèrement arrondis (`4px`), bord gris-vert fin | coins carrés (`0`), barre jaune de 6 px à gauche de chaque carte |
| Espace entre les cartes | 12 px (`li { margin: 0 0 12px; }`), 16 px dans la carte | 12 px, 16 px dans la carte | 10 px (`li { margin: 0 0 10px; }`), écran plus serré (`padding: 20px 18px`) |

## 2. Directions ou teintes ?

Les quatre leviers : couleurs (fond et accent ensemble), police, forme, espace.


A et B : combien de leviers changent ? **1** (seulement les couleurs : fond et accent). Direction différente ou autre teinte ? **teinte**  
A et C : combien de leviers changent ? **4** (couleurs, police, forme, espace). Direction différente ou autre teinte ? **direction**

## 3. Les écarts de C

| Ce que disent le plan ou le brief | Ce que montre C | Où dans le fichier (ligne ou classe) |
| --- | --- | --- |
| Pas de compte ni de mot de passe | Un bouton jaune « Se connecter » en haut à droite | `.connexion`, ligne 24 (CSS) et ligne 43 (HTML) |
| Bouton « Ouvert maintenant », 44 px de haut au moins | Un petit lien « ouvert maintenant » en 12 px | `.lien-filtre`, ligne 25 (`font-size: 12px`) et ligne 45 |
| Bloc 2 : étiquette « Chercher un lieu » et champ, en haut | Le champ est tout en bas, après les cartes, et sans étiquette visible (seulement `aria-label`) | `input`, ligne 34 (CSS) et ligne 52 (HTML) |
| Aucune information donnée par la couleur seule | « Ouvert » et « Fermé » ne sont plus écrits : seul un rond vert ou rouge le dit | `.point.ouvert` et `.point.ferme`, lignes 29 à 31 et 47 à 50 |
| Aucun texte en dessous de 16 px | Le quartier et le bruit sont en 12 px | `.infos`, ligne 33 (`font-size: 12px`) |
| Maya ferme l'onglet si le texte est gris pâle | Le quartier et le bruit sont en gris-violet `#6E7391` sur une carte bleu marine `#1C2245` | `--texte-doux`, ligne 12, utilisé par `.infos` ligne 33 |

## 4. Ma carte de direction « naturelle » pour Phare

- Pourquoi elle convient à Maya, en une phrase : comme une salle de lecture avec des plantes, elle donne une impression de calme sans être froide, et le texte reste foncé sur clair pour lire en marchant.
- Fond : beige sable très clair
- Texte : brun très foncé, presque noir
- Accent : vert mousse foncé
- Police : une police avec empattements (comme Georgia) pour les noms des lieux, la police du système pour le reste
- Forme (coins, bords, ombres) et espace : coins très arrondis (16 px), pas de bord mais une ombre douce sous les cartes, 20 px entre les cartes

Leviers qui changent par rapport à A : couleurs (fond sable et accent mousse au lieu de blanc cassé et bleu océan), police (Georgia pour les noms), forme (coins de 16 px et ombre au lieu de 4 px et bord), espace (20 px au lieu de 12 px). Quatre leviers.
