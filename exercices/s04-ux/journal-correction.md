# Journal de correction — le mur de texte

## Avant

1. Le texte courant fait **11 px** (`font-size:11px` sur `body` et sur `h1,h2,h3,p,a`), sous le minimum de 16 px.
2. Le texte est **gris clair #888** sur fond blanc : le contraste est faible, on force pour lire.
3. Les titres et le paragraphe sont en **`display:inline`**, à la même taille que le texte : le titre, le sous-titre et l'article se suivent sur une seule ligne, et une ligne peut faire plus de 150 caractères avec `max-width:900px`.

## Mon prompt

> Contexte : voici une page d'actualité, collée en dessous. Elle est difficile à lire.
> Demande : 1) texte courant à 18 px (au moins 16 px) avec un interligne de 1.6 ; 2) texte gris très foncé (#222) au lieu de #888 ; 3) lignes d'environ 65 caractères (max-width 38em), et chaque titre et paragraphe sur sa propre ligne, avec le titre principal à 28 px en gras et le sous-titre à 22 px en gras.
> Interdits : ne change pas le texte, les balises ni l'ordre des éléments. Pas de bibliothèque ni de police chargée depuis Internet.
> Forme : rends seulement le bloc `<style>` complet, sans le reste de la page.

## Après

| Constat | Ligne trouvée dans le nouveau `<style>` | Résultat |
| --- | --- | --- |
| 1. texte à 11 px | `font-size: 18px;` dans `body` et `p { font-size: 18px; ... }` | corrigé |
| 2. gris clair #888 | `color: #222222;` | corrigé |
| 3. tout sur une ligne, lignes trop longues | `h1, h2, h3, p { display: block; }` et `max-width: 38em;` | corrigé |

Est-ce que je vois tout de suite ce qui est important ? Oui : on voit d'abord le grand titre « Bienvenue sur NewsNow… » en gras, puis l'article « Les chats du quartier ont encore frappé » en dessous, séparé du texte.

Seul le bloc `<style>` a changé : le titre, le paragraphe et le menu sont les mêmes que dans l'original.
