# Phare : les couleurs en dur

Nom : Mathias  
Date : 17 novembre 2026

## La carte de la direction sobre (semaine 7, corrigée en semaine 8)

| Rôle | Valeur |
| --- | --- |
| fond de l'écran | `#FAFAF7` |
| surface des cartes et du champ | `#FFFFFF` |
| texte | `#14213D` |
| texte doux (étiquettes, quartier, bruit) | `#3D4A63` |
| accent (bouton principal, focus) | `#0B5F86` |
| ouvert | `#1E6B3A` |
| fermé | `#8C2F1B` |
| bord des cartes | `#D5D9E0` |
| police | `system-ui, "Segoe UI", Arial, sans-serif` |
| coins | `4px` |

## Tableau 1 — Les codes de couleur de `liste.css`

Une ligne par code différent.

| Code | Combien de fois | Rôle sur la carte (ou « absent de la carte ») |
| --- | --- | --- |
| `#FAFAF7` | 1 | fond de l'écran |
| `#14213D` | 3 | texte |
| `#14213E` | 1 | absent de la carte (couleur du nom des lieux, `.nom` ligne 104 : presque le texte, mais un signe change, D devient E) |
| `#3D4A63` | 4 | texte doux (accroche, étiquette, bord du champ, infos) |
| `#FFFFFF` | 3 | surface des cartes et du champ (et texte du bouton, ligne 63) |
| `#0B5F86` | 2 | accent (fond du bouton, cadre du focus) |
| `#2B8CBE` | 1 | absent de la carte (couleur de « 4 lieux trouvés », `.compte` ligne 72 : l'ancien bleu, avant la correction de la semaine 8) |
| `#1E6B3A` | 1 | ouvert |
| `#8C2F1B` | 1 | fermé |
| `#D5D9E0` | 1 | bord des cartes |

Total : 1 + 3 + 1 + 4 + 3 + 2 + 1 + 1 + 1 + 1 = 18, le même nombre que Ctrl+F sur `#` (les `#` de liste.css sont tous des couleurs : il n'y a pas de sélecteur d'id).

## Tableau 2 — Le `:root` que vous proposez

Une ligne par rôle de la carte.

| Nom de la variable | Valeur | Rôle |
| --- | --- | --- |
| `--fond` | `#FAFAF7` | fond de l'écran |
| `--surface` | `#FFFFFF` | surface des cartes et du champ |
| `--texte` | `#14213D` | texte |
| `--texte-doux` | `#3D4A63` | texte doux (étiquettes, quartier, bruit) |
| `--accent` | `#0B5F86` | accent (bouton principal, focus) |
| `--ouvert` | `#1E6B3A` | ouvert |
| `--ferme` | `#8C2F1B` | fermé |
| `--bord` | `#D5D9E0` | bord des cartes |
| `--police` | `system-ui, "Segoe UI", Arial, sans-serif` | police |
| `--coin` | `4px` | coins |

Codes absents de la carte :

- `#14213E` (ligne 104, nom des lieux) est remplacé par `var(--texte)` : c'est une faute de frappe, à l'œil on ne voit aucune différence avec `#14213D`, et le nom est du texte comme le reste.
- `#2B8CBE` (ligne 72, « 4 lieux trouvés ») est remplacé par `var(--texte-doux)` : c'est l'ancien bleu qui échouait au contraste en semaine 8 (3,51:1 sur le fond), et ce compteur est une information secondaire, comme le quartier. Le texte du bouton `#FFFFFF` (ligne 63) reste `var(--surface)` ou du blanc écrit dans la variable.

## Tableau 3 — Flexbox ou grille, zone par zone

| Zone | Règle CSS (sélecteur) | Outil utilisé | Combien d'axes ? | Outil qui convient, et pourquoi |
| --- | --- | --- | --- | --- |
| La recherche (étiquette, champ, bouton) | `.recherche` (ligne 36) | flexbox (`display: flex; flex-direction: column`) | 1 (une colonne ; sur l'écran large, une ligne) | flexbox : les éléments sont sur un seul axe, l'un sous l'autre sur téléphone, côte à côte sur l'écran large |
| La liste des cartes | `.liste` (ligne 75) | flexbox (`display: flex; flex-wrap: wrap`, avec `li { width: 100% }`) | 2 (sur l'écran large de la semaine 6 : des lignes et des colonnes de cartes) | grille : les cartes doivent s'aligner en colonnes et en lignes à la fois, c'est deux axes |
| La ligne d'infos d'une carte | `.infos` (ligne 107) | grille (`display: grid; grid-template-columns: repeat(3, auto)`) | 1 (quartier, état, bruit sur une seule ligne) | flexbox : trois petits éléments à la suite sur un seul axe, qui peuvent passer à la ligne avec `flex-wrap` |

## Tableau 4 — Ce qui dépasse à 390 px

| Élément qui dépasse | Règle et numéro de ligne dans `liste.css` | Ce que vous changeriez |
| --- | --- | --- |
| Le champ de recherche `input#q` (400 px de large dans un écran de 390 px, avec 20 px de marge de chaque côté) | `input { width: 400px; }`, ligne 47 | `width: 100%;` : le champ prend la largeur de la zone de recherche, quelle que soit la largeur de l'écran |
