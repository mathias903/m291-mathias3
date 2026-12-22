# Les erreurs de brocante.json

| Ligne | Ce qui était écrit | Correction | Règle |
| --- | --- | --- | --- |
| 4 | `'objet': "Lampe de bureau Art déco",` | `"objet": "Lampe de bureau Art déco",` | En JSON, les étiquettes et les textes sont entre guillemets droits doubles, jamais simples. |
| 12 | `prix: 280,` | `"prix": 280,` | Chaque étiquette est entre guillemets doubles, même si elle est courte. |
| 21 | `"etat": "Bon",` (dernière ligne de la fiche) | `"etat": "Bon"` | Pas de virgule après la dernière paire d'une fiche, juste avant `}`. |
| 27 | `"vendu": False,` | `"vendu": false,` | `true` et `false` s'écrivent en minuscules. |
| 29 | `}` puis `{` sur la ligne suivante | `},` | Les fiches d'une pile sont séparées par une virgule après chaque `}`, sauf la dernière. |
| 33 | `"pirx": 350,` | `"prix": 350,` | Toutes les fiches ont les mêmes étiquettes, écrites pareil : sinon le programme cherche `prix` et ne trouve rien pour le vélo. |
| 41 | `"vendu": "false",` | `"vendu": false,` | Un vrai/faux s'écrit sans guillemets : `"false"` est un texte, et un texte non vide compte comme vrai, donc les jumelles auraient été affichées comme vendues. |

Contrôle final : « Valide : 6 fiches, toutes avec les mêmes étiquettes. »
