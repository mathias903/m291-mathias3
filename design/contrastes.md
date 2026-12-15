# Contrastes et parcours au clavier

Mesures faites le 15 décembre 2026 avec l'aide de Claude. Les ratios viennent du Contrast Checker de WebAIM. Seuil : 4,5:1 pour un texte, 3:1 pour le bord d'un champ.

## Maquette finale et site

| Élément | Couleur | Fond | Ratio WebAIM | OK ? |
| --- | --- | --- | --- | --- |
| Texte courant | `#eef1f7` | `#12141b` | 16,2:1 | oui |
| Texte secondaire | `#a3abbd` | `#12141b` | 7,98:1 | oui |
| Petits titres et liens bleus | `#8fb4ff` | `#07080c` | 9,66:1 | oui |
| Texte des boutons | `#ffffff` | `#1a56d6` | 6,27:1 | oui |
| Bord des champs (seuil 3:1) | `#5b6478` | `#12141b` | 3,09:1 | oui |
| Étiquette « Active » (site) | `#ffffff` | `#15803d` | 5,01:1 | oui |
| Message d'erreur (site) | `#ff8a8a` | `#12141b` | 8,10:1 | oui |

## Ce qui a été corrigé depuis la maquette audacieuse

| Élément | Avant | Après |
| --- | --- | --- |
| Texte des filtres | `#7d8291` sur `#1c1d24`, 4,37:1 | `#eef1f7` sur fond sombre, plus de 16:1 |
| Description de la config | blanc sur `#ff4655`, 3,35:1 | `#a3abbd` sur `#12141b`, 7,98:1 |

## Parcours au clavier

**Maquette finale, touche Tab depuis le haut :** la recherche, les six filtres, les six cartes, puis « Appliquer à mes appareils ». L'ordre suit la lecture. Chaque élément montre un contour blanc de 3 px.

**Sur le site :** la tâche de Noah se fait sans souris. Depuis l'accueil : « Choisir mon jeu », la recherche, « valorant », la carte, puis « Appliquer à mes appareils ». Le message « Config « Valorant » appliquée » s'affiche. Il faut 31 appuis sur Tab, surtout pour passer le menu du haut et les filtres.
