# Phare charge ses fiches — mes réponses

- **Étape 4 :** la console affiche `200`, et l'onglet Réseau montre `data.json` avec le même code 200.
- **Étape 5 :** la console affiche `30`. Si `data.json` ne contenait que les deux premières fiches, elle afficherait `2` : `donnees.length` compte les fiches de la pile.
- **Étape 6 :** la première fiche a le numéro `0`. `donnees[1].nom` donne `Salle 204`. La boucle a tourné 30 fois : la console montre 30 noms, un par tour.
- **Étape 7 :** la carte montre « Café de la Gare » parce que le titre est rempli avec `donnees[0].nom`, le nom de la fiche numéro 0.
- **Étape 8 :** les cartes n'ont plus toutes le même nom parce que `lieu` change à chaque tour de la boucle : c'est une fiche différente à chaque fois.
- **Étape 9 :** le texte sous le nom vient de l'étiquette `quartier` de chaque fiche de `data.json`. Avec `lieu.quartiers` (avec un s), l'étiquette n'existe pas : la valeur serait `undefined` et le paragraphe resterait vide, sans erreur rouge.
- **Étape 10 :** les cartes montrent « Ouvert » et le bruit parce que c'est maintenant `afficherLieux` qui les fabrique, et elle ajoute l'état et le bruit. `tousLesLieux.length` répond `30`.
- **Étape 11 :** en changeant le nom dans `data.json`, la première carte devient « Café de la Gare (test) » sans toucher au code : le contenu vient du fichier.
- **Étape 12 :** en double-cliquant, l'adresse commence par `file:///` au lieu de `http://127.0.0.1:5500`. La page montre le titre sans cartes, et la console dit en rouge que `fetch` a été bloqué (« Access to fetch at 'file:///…/data.json' from origin 'null' has been blocked by CORS policy »). Le navigateur refuse de lire un fichier local avec `fetch` : il faut un serveur, comme Live Server.
