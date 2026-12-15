# UX

## 1. Pour qui, pour quoi

- **Persona :** Noah, 17 ans, gymnasien. Il change souvent de jeu et doit régler sa souris, son clavier et son casque un par un, sans comprendre tous les réglages · [design/persona.md](design/persona.md)
- **Tâche principale :** « Mettre tout mon setup sur Valorant avant que mes potes lancent la partie. » · [design/user-flow.md](design/user-flow.md)
- **Ce que le site lui apporte :** une config par jeu, qui règle tous ses appareils en une fois et lui dit pourquoi.

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| Mes appareils | Une grande bannière avec la config active, puis une carte par appareil connecté | Une bannière « Nouveautés » en plus, sous les appareils, pour montrer les nouveaux produits T1AS | La page d'accueil |
| Configs de jeu | 24 cartes chargées depuis `data.json`, une recherche et un filtre par type de jeu | aucune | Le lien « Configs », en haut à droite |
| Détail d'une config | Trois raisons, la liste de ce qui change sur chaque appareil, le bouton « Appliquer à mes appareils » | Des cases à cocher en plus, pour garder le réglage d'un appareil, et les mots techniques expliqués | Page « Configs de jeu », panneau de droite (sous les cartes sur téléphone) |
| Créer ma config | Un nom et un usage, puis les réglages du moment sont enregistrés | aucune | Page « Configs de jeu », sous les cartes |

Liens utiles : [design/brief.md](design/brief.md) · [design/maquette-finale.html](design/maquette-finale.html) · [design/choix.md](design/choix.md)

## 3. Les cinq critères

| Critère | Ma preuve | Où l'ouvrir |
| --- | --- | --- |
| Lisibilité | Texte courant en 16 px | Configs de jeu, la description et les trois raisons d'une config |
| Navigation | Le titre de la page et l'onglet du navigateur disent où on est. Sur un appareil, l'onglet ouvert est marqué et le bouton « Mes appareils » ramène à l'accueil | Cliquer sur la souris « T1AS Glide Pro » depuis l'accueil |
| Retour visuel | Après « Appliquer à mes appareils », chaque ligne tourne puis reçoit une coche, et un message confirme. Une erreur s'écrit dans `#erreurs`. « Chargement des configs… » s'affiche pendant le chargement | Configs de jeu |
| Cohérence | Le même bouton bleu pour l'action principale et les mêmes filtres arrondis | Comparer « Configs de jeu » et « Nouveautés » |
| Accessibilité visuelle | Texte courant 16,2:1, texte secondaire 7,98:1, texte des boutons 6,27:1 (WebAIM). La config active a une étiquette écrite « Active » avec une coche, pas seulement une couleur. Les erreurs commencent par le mot « Erreur » | [design/contrastes.md](design/contrastes.md), puis Configs de jeu |

## 4. Ce que le test a changé

- **Ce qu'on a observé :** Sam est allé voir les Nouveautés en premier, avant les configs de jeu · `TESTS.md`, partie 2
- **Ce que j'ai changé :** sur l'accueil, la config de jeu passe seule en haut, en plus grand, et les nouveautés descendent sous les appareils.
- **Commit :** https://github.com/mathias903/m291-mathias3/commit/f1454484967a853792b760ecc547f2d25db6dcbd
- **Avant / après :** [avant](design/iteration/avant.png), deux bannières de même taille côte à côte · [après](design/iteration/apres.png), une seule grande bannière « Tu joues à quoi ? »

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** la navigation sur téléphone. À 390 px, le détail d'une config est sous les 24 cartes, à environ 7250 px du haut de la page. La page y descend toute seule quand on touche une carte, mais pour changer de jeu, Noah doit tout remonter.
- **Ce que je changerais avec une semaine de plus :** ouvrir le détail par-dessus les cartes sur téléphone, avec un bouton pour le fermer.
