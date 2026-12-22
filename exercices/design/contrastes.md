# Les contrastes de ma maquette

Nom : Mathias  
Date : 17 novembre 2026  
Maquette mesurée : `design/maquette-finale.html` (copie de la maquette choisie en semaine 7 : `design/maquettes/3-audacieuse.html`)  
Outil : WebAIM Contrast Checker, https://webaim.org/resources/contrastchecker/

Seuils (WCAG 2.2, niveau AA) : texte courant **4,5:1** ; grand texte (au moins 24 px, ou au moins 18,66 px en gras) **3:1**.

## 1. Les paires de ma maquette, avant correction

Une ligne par couleur de texte posée sur un fond. Ajoutez des lignes s'il le faut.

| # | Élément | Texte | Fond | Taille et graisse | Grand texte ? | Seuil | Ratio mesuré | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Titre « PARQUET » | #FF7A1A | #0B1020 | 40 px, gras (900) | oui | 3:1 | 7,26:1 | passe |
| 2 | Phrase « Les matchs NBA… » | #8A93B5 | #0B1020 | 16 px | non | 4,5:1 | 6,24:1 | passe |
| 3 | Étiquette « Chercher une équipe » | #F5F1E8 | #0B1020 | 16 px, gras (600) | non | 4,5:1 | 16,80:1 | passe |
| 4 | Texte tapé dans le champ | #F5F1E8 | #161D36 | 17 px | non | 4,5:1 | 14,75:1 | passe |
| 5 | Texte d'aide du champ « Lakers, Celtics… » | #757575 (couleur du navigateur) | #161D36 | 17 px | non | 4,5:1 | 3,61:1 | échoue |
| 6 | Bouton « AVANT MINUIT » | #0B1020 | #FF7A1A | 17 px, gras (700) | non (17 < 18,66) | 4,5:1 | 7,26:1 | passe |
| 7 | Nom d'équipe | #F5F1E8 | #161D36 | 19 px, gras (700) | oui | 3:1 | 14,75:1 | passe |
| 8 | « domicile », « extérieur », jour | #8A93B5 | #161D36 | 16 px | non | 4,5:1 | 5,48:1 | passe |
| 9 | Heure « 21 h 30 » | #F5F1E8 | #161D36 | 26 px, gras (700) | oui | 3:1 | 14,75:1 | passe |
| 10 | Étiquette « Avant minuit » | #0B1020 | #FF7A1A | 16 px, gras (700) | non | 4,5:1 | 7,26:1 | passe |
| 11 | Étiquette « Nuit » | #8A93B5 | #161D36 | 16 px, gras (700) | non | 4,5:1 | 5,48:1 | passe |
| 12 | Lien « + Ajouter un match » | #FF7A1A | #0B1020 | 17 px, gras (700) | non | 4,5:1 | 7,26:1 | passe |

Paires que l'IA a listées et qui n'existent pas dans le fichier, ou paires qu'elle a oubliées : la liste de l'IA reprenait les couleurs du fichier, mais pas le texte d'aide du champ (ligne 5) : sa couleur ne vient pas du fichier, c'est le gris par défaut du navigateur. Je l'ai trouvée avec les outils de développement. J'ai vérifié les lignes 6, 8 et 10 avec Ctrl+F sur `#FF7A1A` et `--texte-doux`.

Les ratios sont calculés avec la formule WCAG 2.2, la même que celle du WebAIM Contrast Checker.

## 2. Au clavier

| Ordre | Élément atteint | Focus visible ? | Ce qui le cache, s'il ne se voit pas |
| --- | --- | --- | --- |
| 1 | Le champ « Chercher une équipe » | presque pas | Aucune règle ne cache le focus, mais le cadre du navigateur est sombre (`rgb(16, 16, 16)`) sur le bleu nuit : aucune règle ne montre le focus sur ce fond. |
| 2 | Le bouton « AVANT MINUIT » | presque pas | Même chose : cadre sombre du navigateur sur fond sombre. |
| 3 à 6 | Les 4 cartes | non | Même chose, le cadre sombre disparaît sur le bleu marine des cartes. |
| 7 | Le lien « + Ajouter un match » | non | Même chose. |

## 3. Mes corrections

| # | Ancienne couleur | Nouvelle couleur | Nouveau ratio (mesuré après la modification) | Pourquoi celle-ci |
| --- | --- | --- | --- | --- |
| 5 | #757575 (gris du navigateur) | #8A93B5 (`var(--texte-doux)`) | 5,48:1 | J'utilise une couleur de ma palette au lieu d'en inventer une : le texte d'aide a la même couleur que les autres textes doux. |
| 8 (le plus pâle qui passe) | #8A93B5 | — | 5,48:1 | Il passe déjà ; je sais qu'il ne faut pas l'assombrir sous 4,5:1. Je pourrais l'éclaircir jusqu'à #A3AAC5 (7,21:1) si Yanis lit mal. |

Ma demande à l'IA (recopiée telle quelle) :

> Rends le fichier complet avec seulement ces modifications : le texte d'aide du champ (placeholder) prend la couleur `var(--texte-doux)` au lieu du gris du navigateur ; pour les boutons, les champs et les liens, au clavier, un cadre de focus visible de 3 px de la couleur du texte (`var(--texte)`), à la place de toute règle outline: none. Ne change rien d'autre.

Ce que le panneau **Contrôle de code source** montre comme lignes changées :

- `+ input::placeholder { color: var(--texte-doux); }`
- `+ input:focus-visible, button:focus-visible, a:focus-visible { outline: 3px solid var(--texte); outline-offset: 2px; }`

Aucune ligne en rouge. Après la modification : texte d'aide à 5,48:1, et au clavier un cadre blanc cassé de 3 px se voit sur le champ, le bouton, chaque carte et le lien.
