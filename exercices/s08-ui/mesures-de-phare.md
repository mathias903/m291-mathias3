# Les contrastes de Phare

Nom : Mathias  
Date : 17 novembre 2026  

Page mesurée : `liste-a-mesurer.html` (écran Liste de Phare, direction sobre, version de l'agence).  
Outil : WebAIM Contrast Checker, https://webaim.org/resources/contrastchecker/

Les seuils (WCAG 2.2, niveau AA) :

- texte courant : **4,5:1** au moins ;
- **grand texte** : **3:1** au moins. Un texte est grand s'il fait au moins 24 px, ou au moins 18,66 px en gras (en points : 18 pt, ou 14 pt en gras).

## 1. Les paires texte-fond

Les codes viennent du bloc `:root` du fichier. Vous remplissez les quatre dernières colonnes.

| # | Élément | Texte | Fond | Taille | Grand texte ? | Seuil | Ratio mesuré | Verdict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Titre « Phare » | #14213D | #FAFAF7 | 28 px, gras (600) | oui (28 ≥ 24) | 3:1 | 15,28:1 | passe |
| 2 | Étiquette « Chercher un lieu » | #8A93A6 | #FAFAF7 | 16 px | non | 4,5:1 | 2,95:1 | échoue |
| 3 | Bouton « Ouvert maintenant » | #FFFFFF | #2B8CBE | 17 px, gras (600) | non (gras mais 17 < 18,66) | 4,5:1 | 3,75:1 | échoue |
| 4 | « 4 lieux trouvés » | #7C8698 | #FAFAF7 | 24 px | oui (24 ≥ 24) | 3:1 | 3,51:1 | passe |
| 5 | Nom du lieu | #14213D | #FFFFFF | 19 px, gras (600) | oui (gras et 19 ≥ 18,66) | 3:1 | 15,97:1 | passe |
| 6 | Quartier et bruit | #3D4A63 | #FFFFFF | 16 px | non | 4,5:1 | 8,91:1 | passe |
| 7 | Pastille « Ouvert » | #FFFFFF | #3FA45B | 16 px, gras (600) | non (gras mais 16 < 18,66) | 4,5:1 | 3,15:1 | échoue |
| 8 | Pastille « Fermé » | #FFFFFF | #8C2F1B | 16 px, gras (600) | non (gras mais 16 < 18,66) | 4,5:1 | 8,28:1 | passe |

## 2. Au clavier

Dans l'ordre où la touche Tab les atteint :

| Ordre | Élément atteint | Le focus se voit ? (oui / non) | Ligne du CSS en cause, s'il ne se voit pas |
| --- | --- | --- | --- |
| 1 | Le champ « Nom ou quartier… » | oui (cadre bleu du navigateur) | — |
| 2 | Le bouton « Ouvert maintenant » | non | ligne 38 : `.filtre:focus, a.carte:focus { outline: none; }` |
| 3 à 6 | Les 4 cartes, une par une | non | ligne 38 : la même règle cache le focus des cartes |

## 3. Mes corrections

Une ligne par paire qui échoue. Vous changez la couleur du texte ; si le texte est blanc, le fond. Vous la changez avec le curseur **Lightness** de WebAIM, et vous gardez la même teinte.

| # | Ancienne couleur | Nouvelle couleur | Nouveau ratio | Pourquoi celle-ci |
| --- | --- | --- | --- | --- |
| 2 | #8A93A6 (texte) | #687288 | 4,62:1 | Même gris-bleu, juste assez foncé pour passer 4,5:1 : l'étiquette reste plus douce que le texte principal. |
| 3 | #2B8CBE (fond du bouton, le texte est blanc) | #257AA5 | 4,77:1 | Même bleu océan, un peu plus profond : le bouton garde la couleur d'accent du brief. |
| 7 | #3FA45B (fond de la pastille, le texte est blanc) | #328148 | 4,81:1 | Même vert, plus foncé : « Ouvert » reste vert, et reste différent du rouge-brun de « Fermé ». |

Pour le focus, la règle CSS que je propose à la place de la ligne en cause :

```css
.filtre:focus-visible, a.carte:focus-visible {
  outline: 3px solid var(--texte);
  outline-offset: 2px;
}
```

Cette règle remplace la ligne 38 : au clavier, le bouton et chaque carte ont un cadre bleu nuit de 3 px, bien visible sur le blanc et sur le fond.
