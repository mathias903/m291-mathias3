# Journal du compteur muet

## Ce que je vois

- Après le 1er clic : 0
- Après le 2e clic : 0
- Après le 3e clic : 0

Le chiffre reste à 0.

## Ce que dit la console

```
n vaut maintenant 1
n vaut maintenant 2
n vaut maintenant 3
```

Aucune ligne rouge.

## Ce qui manque

La boîte `n` change à la ligne `n = n + 1;` (dans l'écouteur du clic). L'écran ne change pas parce qu'aucune ligne n'écrit `n` dans la balise `affiche` : le script compte en mémoire, mais il ne touche jamais au `textContent` du chiffre.

## Mon prompt

> Contexte : voici ma page compteur.html, collée en dessous. À chaque clic, la console affiche « n vaut maintenant 1 », puis 2, puis 3. Le chiffre affiché reste à 0.
> Demande : à chaque clic, le chiffre de la balise qui a l'id affiche doit montrer la même valeur que n.
> Interdits : ne change pas le HTML, le CSS, le console.log ni le nom des variables. Pas de bibliothèque.
> Forme : rends seulement la ligne à ajouter, et dis après quelle ligne la placer.

**Réponse :** `document.getElementById("affiche").textContent = n;` à placer juste après `n = n + 1;`.

## Après la correction

Après chaque clic, l'écran et la console donnent le même nombre (1, 2, 3). Aucune ligne rouge.
