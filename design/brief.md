# Brief : T1AS Control

Brief écrit le 15 décembre 2026 pour la version actuelle de l'application. Il remplace celui du site T1AS pour les PME.

## Pour qui
Noah, 17 ans, qui change souvent de jeu et ne comprend pas tous les réglages de son matériel. Voir [persona.md](persona.md).

## Tâche principale
Mettre tout son setup sur un jeu, en une fois. Voir [user-flow.md](user-flow.md).

## Écrans
1. **Mes appareils** : une carte par appareil connecté, et la config active.
2. **Configs de jeu** : les cartes, la recherche, le filtre par type de jeu.
3. **Détail d'une config** : pourquoi ces réglages, ce qui va changer, le bouton pour appliquer.
4. **Créer ma config** : un formulaire court pour enregistrer ses propres réglages.

Wireframes : [mes appareils](wireframes/mobile-1-mes-appareils.svg), [configs](wireframes/mobile-2-configs.svg), [détail](wireframes/mobile-3-detail.svg), [créer](wireframes/mobile-4-creer.svg) sur mobile, et [configs sur grand écran](wireframes/large-configs.svg).

## Contenu
Au moins 20 configs dans `data.json` : nom, type de jeu, description, trois raisons, réglages de chaque appareil.

## Style
Thème sombre, bleu T1AS `#1a56d6`, police Inter, coins arrondis, cartes de couleur par jeu.

## Interdits
- Pas de fenêtre `alert`.
- Pas de logo officiel de jeu : seulement des initiales et une couleur.
- Pas de bibliothèque : HTML, CSS et JavaScript seuls.
- Aucune information donnée par la couleur seule.
