# Journal des prompts

## Manche 1

**Prompt :** Fais changer mon bouton de couleur.

**Outil :** Claude, conversation neuve.

Ce que l'IA a dû deviner :

- **Quelle page et quel bouton :** elle ne voit pas mon fichier, donc elle invente une page et un id de bouton qui n'est pas `magic`.
- **Quelle couleur et quand :** rien ne dit la couleur ni le moment, donc elle choisit elle-même (une couleur au hasard, au survol ou au clic).

## Manche 2

**Prompt :**

> Contexte : voici ma page index.html, collée en dessous.
> Demande : quand on clique sur le bouton qui a l'id magic, son fond devient bleu pétrole (#0f4c5c, la couleur du titre) et son texte devient blanc.
> Interdits : ne change pas le titre, le paragraphe, le CSS existant ni la mise en page. N'ajoute aucune bibliothèque et aucun fichier séparé.
> Forme : rends le fichier index.html complet, avec le JavaScript dans une balise script juste avant `</body>`.

(Ici, j'ai collé tout le contenu de `index.html`.)

**Outil :** Claude, nouvelle conversation.

## La ligne

```js
bouton.addEventListener("click", function () {
```
Cette ligne attend le clic : à chaque clic sur le bouton `magic`, elle lance la fonction entre les accolades.

```js
bouton.style.background = "#0f4c5c";
```
Cette ligne change la couleur de fond du bouton en bleu pétrole. La ligne suivante met le texte en blanc pour qu'il reste lisible.
