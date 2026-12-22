# Mon choix de direction

Nom : Mathias  
Date : 17 novembre 2026  
Persona (prénom) : Yanis  
Sa situation quand elle utilise l'application (où, comment elle tient l'appareil, ce qui la fait partir) : dans le train Yverdon–Lausanne du soir, debout, téléphone dans une main, souvent sous une lumière faible ; il part si on lui demande un compte ou si l'heure n'est pas l'heure suisse.

Les cinq critères (semaine 4) : lisibilité, navigation, retour visuel, cohérence, accessibilité.

## Fiche critique 1 — Sobre

Capture : `design/maquettes/1-sobre.png`

| | Critère | Preuve visible sur la capture |
| --- | --- | --- |
| Force 1 | Lisibilité | L'heure (« 21 h 30 ») est en gras, beaucoup plus grande que le jour, on la voit avant le reste. |
| Force 2 | Accessibilité | Texte presque noir sur fond blanc, et « Avant minuit » / « Nuit » écrits dans un cadre. |
| Faiblesse 1 | Cohérence | Le bouton « Avant minuit » est en bleu plein, et l'étiquette « Avant minuit » des cartes aussi en bleu, mais seulement en contour : deux formes pour le même mot. |
| Faiblesse 2 | Lisibilité | Les cartes se ressemblent toutes, gris sur blanc : rien ne fait ressortir les matchs avant minuit des matchs de nuit, à part le mot. |

Verdict pour ma persona, dans sa situation : très lisible, mais Yanis doit lire chaque étiquette pour trouver les matchs avant minuit, ça ne saute pas aux yeux.

## Fiche critique 2 — Chaleureuse

Capture : `design/maquettes/2-chaleureuse.png`

| | Critère | Preuve visible sur la capture |
| --- | --- | --- |
| Force 1 | Cohérence | Le bouton, le lien « + Ajouter un match » et les étiquettes « Avant minuit » sont tous dans le même orange cuir. |
| Force 2 | Retour visuel | Les cartes ont une ombre et des coins arrondis : on voit qu'elles se touchent. |
| Faiblesse 1 | Lisibilité | La police à empattements est fine : « domicile », « extérieur » et le jour sont petits et brun clair sur crème. |
| Faiblesse 2 | Lisibilité | Les étiquettes « Avant minuit » et « Nuit » sont pâles (fond beige clair) et se distinguent mal l'une de l'autre. |

Verdict pour ma persona, dans sa situation : agréable, mais dans un train mal éclairé, les petits textes bruns fins sur crème se lisent mal.

## Fiche critique 3 — Audacieuse

Capture : `design/maquettes/3-audacieuse.png`

| | Critère | Preuve visible sur la capture |
| --- | --- | --- |
| Force 1 | Lisibilité | Les étiquettes « Avant minuit » sont des blocs orange pleins, et « Nuit » un simple cadre gris : on voit la différence sans lire. |
| Force 2 | Cohérence | Le titre, le bouton, la barre à gauche des cartes et le lien sont tous dans le même orange ballon. |
| Faiblesse 1 | Lisibilité | Les noms d'équipe en majuscules (« WARRIORS DOMICILE ») se lisent moins vite que des minuscules. |
| Faiblesse 2 | Accessibilité | Le jour et les mots « domicile » / « extérieur » sont en gris-bleu sur bleu nuit : plus pâles que le reste, à mesurer en semaine 8. |

Verdict pour ma persona, dans sa situation : c'est celle que Yanis lit le mieux dans le train le soir, l'orange ressort même avec peu de lumière.

## La critique d'un·e camarade

Critiqué par : à faire en classe

| Maquette | Sa remarque (critère + preuve) | Je la garde ? Pourquoi |
| --- | --- | --- |
|  |  |  |
|  |  |  |

## L'avis de l'IA, vérifié

Outil utilisé : Claude, avec les trois captures et la situation de Yanis.

| Remarque de l'IA | Juste ou faux | Ce que je vois sur la capture |
| --- | --- | --- |
| Sobre · lisibilité : rien ne distingue d'un coup d'œil les matchs avant minuit des matchs de nuit, les deux étiquettes ont la même forme. | juste | Les deux étiquettes sont des cadres de la même taille, seul le mot change. |
| Chaleureuse · accessibilité : « domicile », « extérieur » et le jour sont en brun clair sur crème, plus pâles que le texte. | juste | Ces mots sont nettement plus clairs que les noms d'équipe. |
| Audacieuse · lisibilité : le gris-bleu du jour et de « domicile » est pâle sur le bleu nuit, il peut manquer de contraste. | juste, à mesurer | Ces mots sont plus pâles que le blanc des équipes ; je mesure le contraste en semaine 8. |
| Audacieuse · navigation : le lien « + Ajouter un match » est loin, sous toutes les cartes. | faux | Ce n'est pas la tâche n° 1 de Yanis ; sur l'écran réel il y a 30 matchs, le lien en bas est voulu. |

## Mon choix

Direction choisie : 3 · Audacieuse

Pourquoi : Yanis regarde Parquet le soir dans le train, debout, souvent avec peu de lumière. Pour la lisibilité, la direction audacieuse est la meilleure : sur la capture, les matchs « Avant minuit » sont des blocs orange pleins et les matchs de « Nuit » un cadre gris, il les distingue sans lire, alors que dans la sobre les deux étiquettes ont la même forme. Elle colle aussi à l'ambiance du brief, « une salle de basket le soir ».

Ce que je corrige avant la semaine 8 : les noms d'équipe en minuscules (pas tout en majuscules), et je mesure le gris-bleu du jour et de « domicile » sur le bleu nuit.

## Mon brief mis à jour

Partie 5 (ambiance), nouvelle phrase : Sombre, sportive, nette. Comme une salle de basket le soir, le parquet éclairé et le ballon orange qui ressort.  
Partie 6 (palette), avec un mot et un rôle par couleur :

- Fond : bleu nuit très foncé (`#0B1020`), fond de l'écran ; bleu marine (`#161D36`) pour les cartes et le champ
- Texte : blanc cassé (`#F5F1E8`) ; gris-bleu (`#8A93B5`) pour le texte doux (jour, domicile, extérieur)
- Accent : orange ballon (`#FF7A1A`), boutons, liens, étiquette « Avant minuit », barre des cartes
- Erreur : rouge clair (`#FF8A80`)
- Police : étroite et grasse (`"Arial Narrow", "Helvetica Neue", Arial, sans-serif`), titre en majuscules
