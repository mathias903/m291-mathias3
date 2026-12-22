# Les quatre états de Phare

Remplissez une ligne par test, avec ce que vous **voyez**, pas ce que vous attendiez. Recopiez les messages de la console tels quels, même en anglais.

Tests faits avec un petit serveur local (`python -m http.server`) au lieu de Live Server. Avec Live Server, la page 404 n'est pas la même : le `SyntaxError` des tests 2 et 3 peut commencer par « Cannot GET » au lieu de « <!DOCTYPE ».

| Test | Ce que montre la page | Ce que dit la console | Onglet Réseau : fichier et code |
| --- | --- | --- | --- |
| 1. `data.json`, réseau lent (3G) | « Chargement des lieux… » pendant le chargement, puis les 30 cartes, et le message disparaît | `30`, puis les 30 noms, aucune ligne rouge | `data.json`, 200 |
| 2. `data-absent.json`, sans `.catch` | « Chargement des lieux… » reste affiché, aucune carte | `Failed to load resource: the server responded with a status of 404 (Not Found)` puis `Uncaught (in promise) SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON` | `data-absent.json`, 404 |
| 3. `data-absent.json`, avec `.catch` | « Impossible de charger les lieux. Rechargez la page dans un moment. » | `Failed to load resource: … 404` puis `SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON` (en rouge, par `console.error`) | `data-absent.json`, 404 |
| 4. `data-absent.json`, avec le contrôle `reponse.ok` | « Impossible de charger les lieux. Rechargez la page dans un moment. » | `Failed to load resource: … 404` puis `Error: Fichier introuvable : code 404` | `data-absent.json`, 404 |
| 5. `casse.json` | « Impossible de charger les lieux. Rechargez la page dans un moment. » | `SyntaxError: Expected double-quoted property name in JSON at position 673 (line 28 column 3)` | `casse.json`, 200 |
| 6. `vide.json`, avant le contrôle de la liste vide | Le message disparaît, aucune carte, la page est vide sans explication | `0`, aucune ligne rouge | `vide.json`, 200 |

## Deux questions

1. Dans quel test l'onglet Réseau dit-il `200` alors que la page échoue ? Pourquoi ?

   Réponse : au test 5, avec `casse.json`. Le fichier est bien trouvé et envoyé (200), mais son contenu n'est pas du JSON valide : il y a une virgule en trop avant le `}` de la ligne 28, donc `reponse.json()` échoue et on arrive dans le `.catch`.

2. Au test 2, que devient le message « Chargement des lieux… » ? Qu'est-ce que la personne qui attend en conclut ?

   Réponse : il reste affiché pour toujours, parce que personne ne l'efface. La personne croit que la page charge encore et attend, alors que le chargement a échoué depuis longtemps.

Remarque : avec `vide.json`, mes lignes de test de l'exercice 1 (`console.log(donnees[0].nom)`) faisaient planter la page (`Cannot read properties of undefined (reading 'nom')`) avant le contrôle de la liste vide. Je les ai enlevées : seul `console.log(donnees.length)` reste.
