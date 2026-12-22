# Mes étiquettes

Projet : Parquet

Une ligne par étiquette. Chaque étiquette, sauf `id`, sert à afficher, filtrer ou trier sur au moins un écran du brief.

| Étiquette | Écran du brief qui l'affiche | Sert à (afficher, filtrer, trier) | Sorte de valeur (texte, nombre, vrai/faux) | Unique ? | Exemple |
| --- | --- | --- | --- | --- | --- |
| `id` | aucun | distinguer les fiches | nombre | oui | 1 |
| `domicile` | Liste, Match | afficher, filtrer (recherche par équipe) | texte | non | `"Lakers"` |
| `exterieur` | Liste, Match | afficher, filtrer (recherche par équipe) | texte | non | `"Celtics"` |
| `jour` | Liste, Match | afficher | texte | non | `"Dim. 22 nov."` |
| `heure` | Liste, Match | afficher (heure suisse) | texte | non | `"21 h 30"` |
| `debutTri` | aucun | trier (par jour puis par heure suisse) | nombre (année, mois, jour, heure, minutes collés) | non | `202611222130` |
| `avantMinuit` | Liste, Match (« Avant minuit » ou « Nuit ») | afficher, filtrer (bouton « Avant minuit ») | vrai/faux | non | `true` |
| `salle` | Match | afficher | texte | non | `"Crypto.com Arena"` |
| `ville` | Match | afficher | texte | non | `"Los Angeles"` |
| `resume` | Match | afficher | texte | non | `"Le grand classique de la NBA…"` |

`heure` est un texte pour l'afficher comme Yanis le lit (« 21 h 30 »). Pour trier, j'utilise `debutTri`, un nombre : 202611222130 est plus petit que 202611230130, donc le dimanche 21 h 30 vient avant le lundi 1 h 30.

## Relecture des 30 fiches

- Les fiches 6 à 30 ont été ajoutées par l'IA à partir de mes 5 fiches, avec le prompt de l'exercice 4. Les matchs sont inventés pour l'exercice : les équipes et les salles existent, mais pas ce calendrier.
- J'ai relu 7 fiches. J'ai corrigé la fiche 20 : l'IA avait mis un match à domicile des Suns avec un nom de salle dont je n'étais pas sûr ; je l'ai remplacé par un match à San Antonio (Frost Bank Center).
- `avantMinuit` vaut `true` pour 6 fiches et `false` pour 24, et pas un tiers comme demandé : c'est la réalité de la NBA vue de Suisse, presque tous les matchs commencent après minuit. Je garde ces valeurs.
