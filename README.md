# T1AS Control

Pour les joueurs comme Noah, 17 ans, qui changent souvent de jeu : une config par jeu règle le PC, la souris, le clavier et le casque en une fois.

Site : https://mathiaswicht.ch/m291-mathias3/

Projet de Mathias, SM-C3A, CPNV, module ICT 291. Les appareils et les mesures sont simulés dans le navigateur. La recherche UX est dans [UX.md](UX.md), les tests dans [TESTS.md](TESTS.md).

## Écarts avec la maquette

La maquette de départ est la version sombre du site T1AS pour les PME (6 octobre 2026). Le projet est ensuite devenu une application de réglage.

- **Écran d'accueil.** Maquette : un grand titre, des chiffres clés et les 4 services pour les PME. Code : une carte par appareil connecté, avec son état. Pourquoi : on ouvre une application pour régler son matériel, pas pour lire une présentation.
- **Navigation.** Maquette : un menu « Services, Équipe, Méthode, Contact ». Code : un menu « Mes appareils, Configs de jeu, Nouveautés, Profils PC, Paramètres », et des onglets dans chaque appareil. Pourquoi : chaque appareil a plusieurs pages de réglages.
- **Configs de jeu.** Maquette : cet écran n'existait pas. Code : 24 cartes, une recherche, un filtre et un formulaire. Pourquoi : c'est la tâche principale de Noah.

## Ce que j'ai ajouté

### 1. « Pourquoi ces réglages »
- **Ce que c'est :** trois phrases simples qui expliquent les réglages de chaque config.
- **Pourquoi pour Noah :** il copie des réglages vus en vidéo sans savoir à quoi ils servent.
- **Où le voir :** Configs de jeu, cliquer sur une carte, les trois lignes sous la description.

### 2. « Ce qui va changer », appareil par appareil
- **Ce que c'est :** la liste de tout ce que la config va modifier, avec une case à cocher par appareil.
- **Pourquoi pour Noah :** il voit d'avance ce qui change et peut garder son casque comme il est.
- **Où le voir :** Configs de jeu, dans le détail d'une config, au-dessus du bouton « Appliquer à mes appareils ».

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
- Dessins du PC, du clavier, de la souris, du casque et des produits (`js/visuels.js`, `js/visuels-produits.js`) : SVG faits pour ce projet avec l'aide de Claude
- `polices/inter.woff2` : police Inter (rsms.me/inter), licence SIL Open Font 1.1, copie dans `polices/LICENCE-INTER.txt`

## Journal IA

### 1. De la boutique à l'application
- **Outil et date :** Claude, 1er décembre 2026
- **Ce que j'ai demandé :** pas de boutique, juste un configurateur comme iCUE.
- **Ce que l'IA a rendu de faux ou d'inutile :** une boutique de matériel gaming, alors que je voulais une application de réglage.
- **Ce que j'ai corrigé à la main :**

### 2. Les configs de jeu
- **Outil et date :** Claude, 1er décembre 2026
- **Ce que j'ai demandé :** une application pour plusieurs appareils (PC, clavier, souris, casque, lampe), avec un onglet de configs pour CS2, Valorant, WoW, LoL et le travail.
- **Ce que l'IA a rendu de faux ou d'inutile :** la config Counter-Strike 2 activait Snap Tap, une fonction interdite sur les serveurs officiels du jeu.
- **Ce que j'ai corrigé à la main :**

### 3. La mise en conformité avec le cahier des charges
- **Outil et date :** Claude, 15 décembre 2026
- **Ce que j'ai demandé :** mettre T1AS Control sur GitHub et respecter tout le dossier d'évaluation.
- **Ce que l'IA a fait :** `data.json` avec 24 configs et `fetch`, la zone `#erreurs`, les icônes SVG, le texte à 16 px, et une première version de `UX.md`, `TESTS.md` et du dossier `design/`.
- **Ce que l'IA a rendu de faux ou d'inutile :**
- **Ce que j'ai corrigé à la main :**

## État du projet

Mis à jour le 15 décembre 2026.

| Ligne de la grille | Où j'en suis | Ce qui manque |
| --- | --- | --- |
| 1. Site en ligne, data.json, fetch | 24 fiches chargées par `fetch` | publier sur mediamatique.ch |
| 2. Recherche, filtre, formulaire | fait | |
| 3. Micro-interactions, responsive, SVG | fait | |
| 4. Commits | en cours, avec un trou entre le 24 novembre et le 15 décembre (voir le journal de travail) | au moins un commit par semaine jusqu'au rendu |
| 5. README et journal IA | en cours | mes corrections à la main |
| 6. Tests | plan de test écrit | test croisé, deux corrections, nouveau test |
| 7. UX.md | parties 1, 2, 3 et 5 | partie 4, après le test croisé |
| 8. Créativité | deux éléments et une alternative écartée | |
| 9. Rendu professionnel | en cours | repasser les 8 contrôles sur le site publié |
| 10. HTML, CSS, JavaScript seuls | fait | |
| 11. Release | pas commencé | à la dernière séance |

## Journal de travail

T1AS Control a été développé dans un dossier sur mon PC, hors du dépôt, puis ajouté sur GitHub le 15 décembre 2026. Il n'y a donc pas de commit entre le 24 novembre et le 15 décembre. Les dates ci-dessous viennent des fichiers de ce dossier.

| Date | Ce qui a été fait | Où |
| --- | --- | --- |
| 24 novembre 2026 | Données et scripts de la version boutique (produits, configurateur), abandonnée ensuite | dossier local |
| 1er décembre 2026 | Passage de la boutique à l'application T1AS Control : PC, clavier, souris, casque, lampe, configs de jeu, nouveautés | dossier local |
| 15 décembre 2026 | Ajout au dépôt, `data.json` et `fetch`, formulaire `#erreurs`, icônes SVG, UX.md et plan de test | commits du 15 décembre |

## Autres dossiers du dépôt

`t1as-accessibilite-s08/` est l'ancien site T1AS pour les PME. Les dossiers `e1-…`, `s10-…` et `s13-…` sont des exercices du module.
