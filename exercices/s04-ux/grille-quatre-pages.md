# Grille — quatre pages ratées

Nom : Mathias

Pour chaque page et chaque critère, écrivez **✗** s'il y a un problème que vous pouvez montrer, **✓** sinon.

| Page | Lisibilité | Navigation | Retour visuel (feedback) | Cohérence | Accessibilité |
| --- | --- | --- | --- | --- | --- |
| 01 mur de texte | ✗ | ✗ | ✓ | ✗ | ✗ |
| 02 labyrinthe | ✗ | ✗ | ✓ | ✓ | ✗ |
| 03 silence | ✗ | ✓ | ✗ | ✗ | ✗ |
| 04 carnaval | ✗ | ✓ | ✓ | ✗ | ✗ |

## Mes constats

Un constat par page : le critère, la preuve que l'on voit à l'écran ou dans le code, une proposition que l'on peut vérifier.

### 01 mur de texte

- Critère : lisibilité
- Preuve : tout le texte, titres compris, est à la même taille (11 px), en gris clair sur blanc, et le titre, le sous-titre et l'article se suivent sur la même ligne sans retour. On ne voit pas où commence l'article.
  `body{font-family:Times;font-size:11px;color:#888;max-width:900px;margin:8px}` et `h1,h2,h3,p,a{font-size:11px;font-weight:normal;display:inline}`
- Proposition : texte courant à 16 px au moins, en gris foncé (#333 ou plus sombre), titres plus grands et en gras, chaque titre et paragraphe sur sa propre ligne.

### 02 labyrinthe

- Critère : navigation
- Preuve : pour trouver le formulaire, la page demande de passer par 6 menus (« Menu > Espace > Plus > Options > Avancé > Liste »), mais elle n'affiche que 3 liens (menu, espace, plus), et le lien « Aide? » est seul en haut à droite, loin de tout.
- Proposition : un seul lien « Formulaire de demande », directement sous « Bienvenue », que l'on atteint en un clic.

### 03 silence

- Critère : retour visuel (feedback)
- Preuve : le bouton « ok » a un texte gris sur fond gris (`button{background:#ddd;color:#ddd;...}`), donc on ne lit pas son texte, et un clic dessus ne fait rien : `onclick=function(){ }` est vide, aucun message n'apparaît.
- Proposition : après un clic, un message s'affiche sous le bouton (« Compte créé » ou ce qui manque), et le bouton a un texte foncé lisible, par exemple « Créer mon compte ».

### 04 carnaval

- Critère : cohérence
- Preuve : la page utilise 4 polices différentes (Comic Sans, Impact, Georgia, Courier) et du texte vert vif sur fond jaune ; le prix « en promo » est en rouge et les « normaux » en vert, sans autre indication que la couleur.
- Proposition : une seule police pour toute la page, un fond blanc avec texte foncé, et les prix en promo marqués par le mot « Promo » en plus de la couleur.

## La page à corriger en premier

Page n° 03, critère retour visuel, parce que la personne qui veut créer un compte clique sur « ok » et rien ne se passe : elle ne peut pas savoir si son compte existe, donc elle ne peut pas finir ce qu'elle était venue faire.

> Étape 6 (échange avec un·e voisin·e) : à faire en classe.
