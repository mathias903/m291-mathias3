# Mes prédictions des six extraits

| Extrait | Ma prédiction | Ce qui s'affiche | Juste ? |
| --- | --- | --- | --- |
| 1 | Bonjour la classe | Bonjour la classe | oui |
| 2 | 7 | 7 | oui |
| 3 | 3 | 3 | oui |
| 4 | suffisant | suffisant | oui |
| 5 | 1 2 3 (avec un espace à la fin) | 1 2 3 | oui |
| 6 (après 3 clics) | 3 | 3 | oui |

Extrait 6 : la ligne `n = n + 1;` s'exécute à chaque clic, parce qu'elle est dans la fonction donnée à `addEventListener`. La ligne `let n = 0;` ne s'exécute qu'une fois, au chargement de la page, sinon le nombre reviendrait à 0 à chaque clic.

## Ma lecture de l'extrait 5

Toutes mes prédictions sont justes, donc je lis l'extrait 5 ligne par ligne.

| Moment | i | message |
| --- | --- | --- |
| `let message = "";` | pas encore créé | "" |
| fin du tour 1 | 1 | "1 " |
| fin du tour 2 | 2 | "1 2 " |
| fin du tour 3 | 3 | "1 2 3 " |
| test `i <= 3` avec i = 4 | 4 | la boucle s'arrête, message reste "1 2 3 " |

La ligne qui aurait pu me tromper : `message = message + i + " ";`. Ici `+` colle du texte, il n'additionne pas, parce que `message` est un texte dès le départ. Sinon j'aurais pu prédire 6 (1 + 2 + 3).
