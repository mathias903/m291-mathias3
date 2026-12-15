# Trois directions et un choix

Les trois maquettes montrent le même écran, « Configs de jeu », pour la même tâche : mettre son setup sur Valorant. Elles ont été faites le 15 décembre 2026, après une première version de l'application, pour comparer d'autres directions avec elle. Les contrastes sont mesurés dans WebAIM.

| | Sobre | Chaleureuse | Audacieuse |
| --- | --- | --- | --- |
| Couleurs | blanc, gris, un bleu | vert clair, blanc, pastels | noir, une couleur forte par jeu |
| Police | IBM Plex Sans | Nunito, très ronde | Barlow Condensed, en majuscules |
| Forme | lignes, angles droits | grandes cartes arrondies | blocs pleins, angles droits |
| Espace | serré, en liste | très aéré | collé, 4 px entre les blocs |

## Fiche 1 : sobre

[Maquette](maquettes/sobre.html) · [grand écran](maquettes/capture-sobre-large.png) · [mobile](maquettes/capture-sobre-mobile.png)

- **Ce qui marche :** les six jeux, le détail et le bouton tiennent sur un grand écran sans défiler. Le texte secondaire a un contraste de 6,26:1.
- **Ce qui ne marche pas :** tous les jeux se ressemblent. Noah doit lire chaque ligne pour trouver le sien.
- **Pour Noah :** « 800 DPI, 8000 Hz » est affiché sans explication, alors qu'il ne connaît pas ces mots.

## Fiche 2 : chaleureuse

[Maquette](maquettes/chaleureuse.html) · [grand écran](maquettes/capture-chaleureuse-large.png) · [mobile](maquettes/capture-chaleureuse-mobile.png)

- **Ce qui marche :** les réglages sont dits en phrases, par exemple « Ton casque fait ressortir les bruits de pas ». Le texte courant est en 18 px.
- **Ce qui ne marche pas :** les cartes prennent beaucoup de place. Le bouton « Appliquer à mes appareils » est sous les six cartes, il faut défiler pour le trouver, même sur grand écran.
- **Pour Noah :** il comprend tout, mais il est pressé et le chemin est long.

## Fiche 3 : audacieuse

[Maquette](maquettes/audacieuse.html) · [grand écran](maquettes/capture-audacieuse-large.png) · [mobile](maquettes/capture-audacieuse-mobile.png)

- **Ce qui marche :** la couleur et les grandes initiales font reconnaître un jeu avant de lire. Le détail est à côté des jeux sur grand écran.
- **Ce qui ne marche pas :** le texte des filtres est à 4,37:1, sous le seuil de 4,5:1. Le texte blanc en haut du panneau rouge est à 3,35:1. Le type de jeu est en 14 px. Les majuscules transforment « LoL » en « LOL ».
- **Pour Noah :** il trouve Valorant tout de suite, mais les petits textes en majuscules sont durs à lire.

## Le choix : audacieuse, corrigée

Noah est pressé : la partie va commencer. La direction audacieuse est celle où il repère son jeu le plus vite, grâce à une couleur et des initiales par jeu. C'est aussi la plus proche des logiciels qu'il connaît, qui sont sombres.

La [maquette finale](maquette-finale.html) garde cette idée et corrige ses défauts :

- **Les phrases simples** viennent de la direction chaleureuse : la partie « Pourquoi ces réglages ».
- **La liste claire des changements** vient de la direction sobre : la partie « Ce qui va changer ».
- **La police** devient Inter, en minuscules, avec 16 px au minimum.
- **Les textes** passent sur un fond sombre uni, jamais en petit sur une couleur forte.
- **Le focus** au clavier devient un contour blanc de 3 px.
- **Les cartes** ont des coins arrondis et 16 px d'espace entre elles.

Captures : [grand écran](capture-maquette-finale-large.png) · [mobile](capture-maquette-finale-mobile.png)
