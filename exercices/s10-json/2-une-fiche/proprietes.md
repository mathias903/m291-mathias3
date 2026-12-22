# Les propriétés de disque.json

Une ligne par propriété. Une propriété, c'est une étiquette et sa valeur.

| Étiquette | Valeur | Sorte de valeur (texte, nombre, vrai/faux) |
| --- | --- | --- |
| `id` | `1` | nombre |
| `titre` | `"Lumières du Léman"` | texte |
| `artiste` | `"Les Voix du Jorat"` | texte |
| `annee` | `2019` | nombre |
| `morceaux` | `11` | nombre |
| `vinyle` | `true` | vrai/faux |

`"duree": "1 h 52"` est du JSON valide, parce que c'est un texte entre guillemets. Mais un programme trie les textes lettre par lettre : il ne sait pas que « 1 h 35 » est plus court que « 1 h 52 », ni qu'« 2 h 05 » est plus long que « 1 h 52 » sans lire les chiffres un par un. Avec un nombre de minutes (112, 95), il compare directement.
