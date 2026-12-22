# Mes cartes

Une ligne par texte écrit à la main dans **une** carte de mon `index.html` (semaine 9). Les étiquettes viennent de `etiquettes.md` (semaine 10).

## La carte

Élément et classe de la carte entière : `li` puis `a.carte`

## Ce qu'elle montre

| Texte écrit à la main | Étiquette de `data.json` qui le remplace | Élément et classe |
| --- | --- | --- |
| Lakers | `domicile` | `span.equipe` (premier), suivi de `span.role` « domicile » |
| Celtics | `exterieur` | `span.equipe` (deuxième), suivi de `span.role` « extérieur » |
| Dim. 22 nov. | `jour` | `span.jour` dans `span.quand` |
| 21 h 30 | `heure` | `span.heure` dans `span.quand` |
| Avant minuit | `avantMinuit` | `span.etiquette` |

## Les étiquettes vrai ou faux

| Étiquette | Si `true` : texte, classe | Si `false` : texte, classe |
| --- | --- | --- |
| `avantMinuit` | « Avant minuit », `etiquette avant` | « Nuit », `etiquette nuit` |

## Le conteneur

L'élément qui contient toutes les cartes, et l'`id` que vous lui donnez : `ul.liste`, `id="liste-cartes"`

## La carte copiée avant de la supprimer

```html
<li>
  <a class="carte" href="#">
    <span class="equipes">
      <span class="equipe">Lakers <span class="role">domicile</span></span>
      <span class="equipe">Celtics <span class="role">extérieur</span></span>
    </span>
    <span class="quand"><span class="jour">Dim. 22 nov.</span> <span class="heure">21 h 30</span></span>
    <span class="etiquette avant">Avant minuit</span>
  </a>
</li>
```
