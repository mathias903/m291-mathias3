# Les étiquettes de la location d'instruments

Une ligne par étiquette. La colonne « Sert à » répond aux questions 2, 3 et 4 de la méthode : afficher, filtrer, trier. Une étiquette qui ne sert à rien de tout cela n'entre pas dans le fichier, sauf `id`.

| Étiquette | Écran | Sert à (afficher, filtrer, trier) | Sorte de valeur | Unique ? | Exemple |
| --- | --- | --- | --- | --- | --- |
| `id` | aucun | distinguer les fiches | nombre | oui | `1` |
| `nom` | Liste | afficher | texte | non (deux « Violon 3/4 ») | `"Violon 3/4"` |
| `famille` | Liste | afficher, filtrer (par famille) | texte | non | valeurs permises : `"cordes"`, `"vents"`, `"percussions"` |
| `prixMois` | Liste | afficher, trier (du moins cher au plus cher) | nombre | non | `25` |
| `disponible` | aucun (sert au filtre sans s'afficher) | filtrer (« Seulement les disponibles ») | vrai/faux | non | `true` |
| `taille` | Détail | afficher | texte | non | valeurs permises : `"enfant"`, `"adulte"` |
| `description` | Détail | afficher | texte | non | `"Avec étui et archet."` |

Pourquoi le nom de l'instrument ne suffit pas à distinguer les fiches (une phrase) : les deux « Violon 3/4 » ont le même nom, la même famille, le même prix et la même taille, donc seul l'`id` (1 et 2) dit lequel est loué et lequel a un archet à remplacer.

Suggestion de l'IA que j'ai refusée, et pourquoi : l'IA proposait une étiquette `dateRetour` pour savoir quand un instrument loué revient. Je l'ai refusée : aucun écran ne l'affiche, aucun filtre ni aucun tri du mini-brief ne l'utilise (questions 2, 3 et 4 de la méthode).

> Étape 6 (binôme) : à faire en classe. Ma réponse à la question : oui, `famille` donne les cordes, `disponible` les disponibles, et `prixMois` est un nombre, donc on peut trier par prix.
