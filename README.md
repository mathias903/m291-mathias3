# T1AS Control

Pour les joueurs comme Noah, 17 ans, qui changent souvent de jeu : une config par jeu règle le PC, la souris, le clavier et le casque en une fois.

Site : https://mwicht.eleves.mediamatique.ch/t1as-control/

Projet de Mathias, SM-C3A, CPNV, module ICT 291. Les appareils et les mesures sont simulés dans le navigateur. La recherche UX est dans [UX.md](UX.md), les tests dans [TESTS.md](TESTS.md).

Dossier design : [design/](design/) avec le [pitch](design/pitch.md), le [persona](design/persona.md), le [user flow](design/user-flow.md), le [brief](design/brief.md), les [wireframes](design/wireframes/), les [trois maquettes et le choix](design/choix.md), les [contrastes](design/contrastes.md) et la [maquette finale](design/maquette-finale.html).

## Écarts avec la maquette

Maquette de référence : [design/maquette-finale.html](design/maquette-finale.html), l'écran « Configs de jeu ». Elle a été faite après la première version de l'application.

- **Configs de jeu, en haut.** Maquette : la recherche est au-dessus des filtres. Code : les filtres viennent d'abord, avec le nombre de configs dans chacun. Pourquoi : avec 24 jeux, le nombre aide à choisir un filtre.
- **Configs de jeu, les cartes.** Maquette : 6 cartes, les réglages sur une ligne. Code : 24 cartes, chaque réglage dans une étiquette. Pourquoi : les étiquettes se comparent plus vite d'une carte à l'autre.
- **Détail d'une config.** Maquette : une simple liste des changements. Code : une case à cocher par appareil, une ligne pour l'éclairage et la couleur du jeu en haut. Pourquoi : Noah peut garder le réglage d'un appareil.
- **Créer ma config.** Maquette : seulement dans les wireframes. Code : un formulaire sous les cartes.

## Ce que j'ai ajouté

### 1. « Pourquoi ces réglages »
- **Ce que c'est :** trois phrases simples qui expliquent les réglages de chaque config.
- **Pourquoi pour Noah :** il copie des réglages vus en vidéo sans savoir à quoi ils servent.
- **Où le voir :** Configs de jeu, cliquer sur une carte, les trois lignes sous la description.

### 2. « Ce qui va changer », appareil par appareil
- **Ce que c'est :** la liste de tout ce que la config va modifier, avec une case à cocher par appareil.
- **Pourquoi pour Noah :** il voit d'avance ce qui change et peut garder son casque comme il est.
- **Où le voir :** Configs de jeu, dans le détail d'une config, au-dessus du bouton « Appliquer à mes appareils ».

### 3. « C'est quoi ces mots ? »
- **Ce que c'est :** une petite liste qui explique les mots techniques de la config ouverte, et seulement ceux-là.
- **Pourquoi pour Noah :** il ne connaît pas DPI, Rapid Trigger ou Snap Tap. Pendant le test, Sam a aussi eu de la peine avec les réglages.
- **Où le voir :** Configs de jeu, dans le détail d'une config, sous « Ce qui va changer ».

### Alternative écartée
Une boutique complète, avec un configurateur de PC, était la version précédente du projet. Elle a été écartée parce que Noah a déjà son matériel : il veut le régler, pas en acheter. Il en reste l'onglet « Nouveautés ».

## Micro-interactions

- Quand on applique une config, chaque ligne montre un rond qui tourne puis une coche verte. Il dit : « cet appareil a reçu ses réglages ».
- Les cartes apparaissent en fondu à chaque recherche ou filtre. Il dit : « la liste a changé ».
- Le message d'erreur du formulaire glisse dans la zone `#erreurs`. Il dit : « regarde ici, il y a quelque chose à corriger ».

Ces mouvements sont coupés si la personne a choisi de réduire les animations.

## Sources des icônes

- `icones/loupe.svg` et `icones/effacer.svg` : icônes « search » et « x » de Lucide (lucide.dev), licence ISC, couleur adaptée au site
- Les autres icônes, écrites dans `js/ui.js` : Lucide (lucide.dev), licence ISC
- `assets/logo-t1as-web.png` et `assets/favicon.png` : logo T1AS, création personnelle
- Dessins du PC, du clavier, de la souris, du casque et des produits (`js/visuels.js`, `js/visuels-produits.js`) : SVG faits pour ce projet (voir le journal IA)
- Polices des maquettes, dans `design/maquettes/polices/` : IBM Plex Sans, Nunito et Barlow Condensed, licence SIL Open Font 1.1
- `polices/inter.woff2` : police Inter (rsms.me/inter), licence SIL Open Font 1.1, copie dans `polices/LICENCE-INTER.txt`

## Journal IA

### 1. De la boutique à l'application
- **Outil et date :** Claude, 1er décembre 2026
- **Ce que j'ai demandé :** pas de boutique, juste un configurateur comme iCUE.
- **Ce que l'IA a rendu de faux ou d'inutile :** une boutique de matériel gaming, alors que je voulais une application de réglage.
- **Ce que j'ai corrigé à la main :** rien dans le code. J'ai redemandé à l'IA une application de réglage à la place de la boutique.

### 2. Les configs de jeu
- **Outil et date :** Claude, 1er décembre 2026
- **Ce que j'ai demandé :** une application pour plusieurs appareils (PC, clavier, souris, casque, lampe), avec un onglet de configs pour CS2, Valorant, WoW, LoL et le travail.
- **Ce que l'IA a rendu de faux ou d'inutile :** la config Counter-Strike 2 activait Snap Tap, une fonction interdite sur les serveurs officiels du jeu. Des phrases utilisaient aussi des mots que Noah ne connaît pas.
- **Ce que j'ai corrigé à la main :** deux phrases de `data.json`, trop techniques pour Noah. Counter-Strike 2 : « Précision maximale pour tenir les angles et faire des one-taps. » est devenu « Des réglages précis et adaptés aux personnes visant la précision maximale. » Valorant : « Réglages compétitifs pour les duels et les peeks rapides. » est devenu « Pour toujours gagner ses duels. »

### 3. La mise en conformité avec le cahier des charges
- **Outil et date :** Claude, 15 décembre 2026
- **Ce que j'ai demandé :** mettre T1AS Control sur GitHub et respecter tout le dossier d'évaluation.
- **Ce que l'IA a fait :** `data.json` avec 24 configs et `fetch`, la zone `#erreurs`, les icônes SVG, le texte à 16 px, les mesures de contraste, les dessins SVG, les tests lancés par script, et une première version de `UX.md`, `TESTS.md` et du dossier `design/`.
- **Ce que l'IA a rendu de faux ou d'inutile :** après sa modification, l'éclairage ne changeait plus quand on appliquait une config.
- **Ce que j'ai corrigé à la main :** rien à la main, l'éclairage a été corrigé par l'IA (voir `TESTS.md`, partie 3).

### 4. Les trois maquettes
- **Outil et date :** Claude, 15 décembre 2026
- **Ce que j'ai demandé :** un dossier design avec les maquettes du site.
- **Ce que l'IA a rendu de faux ou d'inutile :** la maquette audacieuse avait deux textes sous le seuil de contraste (4,37:1 et 3,35:1).
- **Ce que j'ai corrigé à la main :** rien à la main, les deux contrastes ont été corrigés par l'IA dans la maquette finale.

## État du projet

Mis à jour le 15 décembre 2026.

| Ligne de la grille | Où j'en suis | Ce qui manque |
| --- | --- | --- |
| 1. Site en ligne, data.json, fetch | en ligne, 24 fiches chargées par `fetch` | |
| 2. Recherche, filtre, formulaire | fait | |
| 3. Micro-interactions, responsive, SVG | fait | |
| 4. Commits | en cours, avec un trou entre le 24 novembre et le 15 décembre (voir le journal de travail) | au moins un commit par semaine jusqu'au rendu |
| 5. README et journal IA | fait, avec une correction à la main | d'autres corrections à la main |
| 6. Tests | plan, test de Sam, corrections et nouveau test | refaire les 6 cas à la main sur le site publié |
| 7. UX.md | les cinq parties | |
| 8. Créativité | trois éléments et une alternative écartée | |
| 9. Rendu professionnel | en cours | repasser les 8 contrôles sur le site publié |
| 10. HTML, CSS, JavaScript seuls | fait | |
| 11. Release | fait le 22 décembre 2026, copie du commit ad13901, site inchangé depuis | |

## Journal de travail

T1AS Control a été développé dans un dossier sur mon PC, hors du dépôt, puis ajouté sur GitHub le 15 décembre 2026. Il n'y a donc pas de commit entre le 24 novembre et le 15 décembre. Les dates ci-dessous viennent des fichiers de ce dossier.

| Date | Ce qui a été fait | Où |
| --- | --- | --- |
| 24 novembre 2026 | Données et scripts de la version boutique (produits, configurateur), abandonnée ensuite | dossier local |
| 1er décembre 2026 | Passage de la boutique à l'application T1AS Control : PC, clavier, souris, casque, lampe, configs de jeu, nouveautés | dossier local |
| 15 décembre 2026 | Ajout au dépôt, `data.json` et `fetch`, formulaire `#erreurs`, icônes SVG, UX.md et plan de test | commits du 15 décembre |

## Autres dossiers du dépôt

`t1as-accessibilite-s08/` est l'ancien site T1AS pour les PME. Les dossiers `e1-…`, `s10-…` et `s13-…` sont des exercices du module.

`exercices/` contient tous mes exercices du module, de la semaine 1 à la semaine 13, et l'application Parquet. Le tableau « Où sont les exercices » de `exercices/README.md` dit où trouver chaque semaine. Ils viennent de mon autre dépôt, https://github.com/mathias903/m291-mathias-exercices.
