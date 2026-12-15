# UX

## 1. Pour qui, pour quoi

- **Persona :** Noah, 17 ans, gymnasien. Il change souvent de jeu et doit régler sa souris, son clavier et son casque un par un, sans comprendre tous les réglages · [design/persona.md](design/persona.md)
- **Tâche principale :** « Mettre tout mon setup sur Valorant avant que mes potes lancent la partie. » · [design/user-flow.md](design/user-flow.md)
- **Ce que le site lui apporte :** une config par jeu, qui règle tous ses appareils en une fois et lui dit pourquoi.

## 2. Du brief au site

| Écran du brief | Ce que le site fait | Écart avec le brief ? | Où le voir |
| --- | --- | --- | --- |
| Mes appareils | Une carte par appareil connecté et une bannière avec la config active | Une bannière « Nouveautés » en plus, pour montrer les nouveaux produits T1AS | La page d'accueil |
| Configs de jeu | 24 cartes chargées depuis `data.json`, une recherche et un filtre par type de jeu | aucune | Le lien « Configs », en haut à droite |
| Détail d'une config | Trois raisons, la liste de ce qui change sur chaque appareil, le bouton « Appliquer à mes appareils » | Des cases à cocher en plus, pour garder le réglage d'un appareil | Page « Configs de jeu », panneau de droite (sous les cartes sur téléphone) |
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

- **Ce qu'on a observé :**
- **Ce que j'ai changé :**
- **Commit :**
- **Avant / après :**

## 5. Ce qui reste faible

- **Le point le plus faible du site pour la persona :** la lisibilité des mots techniques. Dans « Ce qui va changer », Noah lit « Rapid Trigger », « Motion Sync » ou « eDPI » sans explication sur place.
- **Ce que je changerais avec une semaine de plus :** une courte définition qui s'ouvre quand on clique sur chaque mot technique.
