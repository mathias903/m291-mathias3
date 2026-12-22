# Journal de la caisse du kiosque

## Prédictions et résultats

Prédictions écrites en lisant le script, avant d'ouvrir la page.

| Scénario | Ma prédiction, clic par clic | Ce qui s'affiche, clic par clic | Juste ? |
| --- | --- | --- | --- |
| 1. Frites | 06 CHF | 06 CHF | oui |
| 2. Frites, puis Boisson | 06 CHF · 064 CHF | 06 CHF · 064 CHF | oui · oui |
| 3. Frites, puis PALEO et Appliquer | 06 CHF · 0 CHF | 06 CHF · 06 CHF | oui · non |
| 4. Frites, Vider, Frites | 06 CHF · 0 CHF · 6 CHF | 06 CHF · 0 CHF · 066 CHF | oui · oui · non |

## Les explications

- **Ligne `total = total + "6";`** (et la même avec `"4"`) : le 6 est entre guillemets, c'est un texte. `+` colle alors les deux bouts : 0 et "6" donnent "06", puis "064". Elle devrait additionner le nombre 6.
- **Ligne `if (code === "paleo") {`** : `===` compare exactement. Sur l'affiche, le code est PALEO en majuscules, et la caisse attend « paleo » en minuscules, donc la condition est fausse et rien ne se passe. Elle devrait accepter le code tel qu'il est écrit sur l'affiche, majuscules ou minuscules, et sans espace en trop.
- **Le bouton Vider** : il efface le plateau et écrit « 0 CHF » à l'écran, mais il ne remet jamais la boîte `total` à 0. Au clic suivant, la caisse repart de "06". Il devrait mettre `total = 0` puis appeler `montrer()`.

## Mes prompts

### Correction 1

> Contexte : voici ma page caisse.html, collée en dessous. Quand on clique sur Frites, le total affiche « 06 CHF » au lieu de « 6 CHF » : le prix est collé comme un texte au lieu d'être additionné.
> Demande : les boutons Frites et Boisson doivent additionner 6 et 4 au total, comme des nombres.
> Interdits : ne change pas l'affichage ni les autres boutons. Pas de bibliothèque.
> Forme : rends seulement les lignes à modifier, avec l'ancienne et la nouvelle version.

Résultat : `total = total + "6";` → `total = total + 6;` et `total = total + "4";` → `total = total + 4;`. J'ai rejoué les 4 scénarios : 1 et 2 sont justes (6 CHF, puis 10 CHF), 3 et 4 ont encore leur problème.

### Correction 2

> Contexte : voici ma page caisse.html, collée en dessous. Quand je tape PALEO comme sur l'affiche, puis Appliquer, le total ne revient pas à 0 : la caisse compare avec « paleo » en minuscules.
> Demande : le code doit marcher s'il est tapé PALEO, paleo ou avec un espace avant ou après.
> Interdits : ne change pas l'affichage ni les autres boutons. Pas de bibliothèque.
> Forme : rends seulement les lignes à modifier, avec l'ancienne et la nouvelle version.

Résultat : `.value` → `.value.trim().toUpperCase()`, et `"paleo"` → `"PALEO"`. Rejoué : seul le scénario 3 a changé, il revient à 0 CHF.

### Correction 3

> Contexte : voici ma page caisse.html, collée en dessous. Après Vider le plateau, l'écran affiche 0 CHF, mais au clic suivant sur Frites il affiche 12 CHF : la boîte total n'a pas été remise à zéro.
> Demande : Vider le plateau doit remettre total à 0 et afficher le total avec la fonction montrer().
> Interdits : ne change pas l'affichage ni les autres boutons. Pas de bibliothèque.
> Forme : rends seulement les lignes à modifier, avec l'ancienne et la nouvelle version.

Résultat : j'ai ajouté `total = 0;` et remplacé l'écriture à la main par `montrer();`. Rejoué : seul le scénario 4 a changé.

## La caisse corrigée

Ce que chaque scénario doit afficher, écrit avant de rejouer :

| Scénario | Total attendu, clic par clic | Rejoué |
| --- | --- | --- |
| 1. Frites | 6 CHF | oui |
| 2. Frites, puis Boisson | 6 CHF · 10 CHF | oui |
| 3. Frites, puis PALEO et Appliquer | 6 CHF · 0 CHF | oui |
| 4. Frites, Vider, Frites | 6 CHF · 0 CHF · 6 CHF | oui |

Aucune ligne rouge dans la console.
