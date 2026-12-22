# Parquet

Pour Yanis et les fans de basket en Suisse qui veulent trouver un match NBA à regarder en direct avant minuit, à l'heure suisse.

Site : https://mathias903.github.io/m291-mathias-exercices/

---

## Module 291 — Mathias

Apprenti médiamaticien en 3e année au CPNV. Ce dépôt garde mon travail du module ICT 291.

### Ce que je veux apprendre ce semestre

- écrire des prompts assez précis pour que l'IA fasse exactement ce que je veux
- comprendre le code que l'IA me rend, ligne par ligne

Je travaille dans VS Code depuis la semaine 1.

Ma page : https://mathias903.github.io/m291-mathias-exercices/profil.html

Mon dossier design : [design/](design/)

Les fiches ajoutées par le formulaire restent affichées jusqu'au rechargement de la page : il n'y a pas de serveur pour les enregistrer.

Les 30 matchs de `data.json` sont inventés pour l'exercice : les équipes et les salles existent, pas ce calendrier.

### Où sont les exercices

| Semaine | Dossier ou fichier |
| --- | --- |
| 1 | `README.md`, `profil.html` |
| 2 | `kit-ia.md`, `s02-bouton/` |
| 3 | `s03-code/` |
| 4 | `s04-ux/`, `design/pitch.md` |
| 5 | `s05-ux/`, `design/persona.md`, `design/user-flow.md`, `design/brief.md` |
| 6 | `s06-ux/`, `design/wireframes/` |
| 7 | `s07-ui/`, `design/maquettes/`, `design/choix.md` |
| 8 | `s08-ui/`, `design/contrastes.md`, `design/maquette-finale.html`, `design/observation.md`, `design/iteration/` |
| 9 | `s09-css/`, `index.html`, `style.css`, `design/variables.md`, `design/rupture.md` |
| 10 | `s10-json/`, `etiquettes.md`, `data.json` |
| 11 | `s11-phare/`, `app.js`, `mes-cartes.md` |
| 12 | `s12-recherche/`, `s12-formulaire/`, recherche et formulaire dans `index.html` et `app.js` |
| 13 | `s13-mouvement/`, `s13-suggestions/`, micro-interactions dans `style.css` |
| 14 | ce README, `icones/` |

### À faire en classe (avec une vraie personne)

Ces étapes demandent un·e voisin·e, le prof ou un vrai test : elles sont marquées « à faire en classe » dans les fichiers.

- Semaine 1 : la demande GitHub Education.
- Semaine 2 : envoyer le prompt de la manche 2 à ChatGPT et remplir la colonne B de `s02-bouton/comparaison.md`.
- Semaine 4 : faire valider le pitch par le prof, échanger la grille avec un·e voisin·e.
- Semaine 5 : le test du voisin (persona) et le doigt du voisin (user flow).
- Semaine 6 : les plans sont dessinés en numérique ; le test à un mètre reste à faire.
- Semaine 7 : le coup d'œil et la critique d'un·e camarade.
- Semaine 8 : le test des cinq secondes et le test de localisation (`design/observation.md`).
- Semaine 10 : la question du binôme sur `instruments.json`.

## Micro-interactions

- Les boutons changent de couleur en douceur au survol et au clic. Ils disent : « ceci se clique, je vous ai entendu ».
- Les cartes apparaissent en fondu, au chargement et à chaque recherche. Elles disent : « la liste a changé ».
- La zone `#erreurs` du formulaire apparaît en fondu quand une erreur s'affiche. Elle dit : « regardez ici : il y a quelque chose à corriger ».

## Sources des icônes

- `icones/fermer.svg` : icône « x » de Lucide (lucide.dev), licence ISC, couleur adaptée à ma palette
- `icones/plus.svg` : icône « plus » de Lucide (lucide.dev), licence ISC, couleur adaptée à ma palette

## État du projet (semaine 14)

| Ligne de la grille | Où j'en suis | Ce qui manque | Semaine prévue |
| --- | --- | --- | --- |
| Recevabilité : Pages en navigation privée | fait | — | — |
| Recevabilité : data.json chargé par fetch | fait | — | — |
| Recevabilité : HTML, CSS, JS seuls | fait | — | — |
| 1. Pages, data.json (30 fiches), fetch | fait | — | — |
| 2. Recherche ou filtre, formulaire #erreurs | fait | — | — |
| 3. 3 micro-interactions, responsive, SVG | fait | — | — |
| 4. Commits réguliers et parlants | fait | — | — |
| 5. README et journal IA | à moitié | les tests avec de vraies personnes (semaines 5 à 8) à faire en classe et à noter | 15 |

## Écarts avec la maquette

- **Maquette :** le bouton « Avant minuit » est orange plein. **Code :** il est orange en contour, et devient plein seulement quand le filtre est actif. **Pourquoi :** c'est un filtre qu'on allume et qu'on éteint ; avec un seul aspect, Yanis ne voit pas si la liste est filtrée ou non.
- **Maquette :** le champ de recherche est seul sur sa ligne. **Code :** un bouton à icône « Effacer la recherche » est à côté. **Pourquoi :** dans le train, d'une main, vider le champ avec le clavier du téléphone est pénible ; un bouton de 48 px se touche facilement.
- **Maquette :** les noms d'équipe sont en majuscules. **Code :** ils sont en minuscules avec une majuscule au début. **Pourquoi :** c'est l'itération de la semaine 8, les majuscules se lisent moins vite (`design/iteration/`).

## Journal IA

### 1. Compléter data.json jusqu'à 30 fiches (semaine 10)

- **Outil et date :** Claude, 17 novembre 2026
- **Ce que j'ai demandé :** le prompt de l'exercice 4 : « Je suis apprenti·e médiamaticien·ne. Voici mon fichier JSON, avec mes 5 premières fiches : (mon data.json). Recopiez mes 5 fiches sans les changer, puis ajoutez 25 nouvelles fiches (id de 6 à 30), dans un seul tableau JSON. Gardez exactement les mêmes étiquettes, dans le même ordre, sans en ajouter. […] Variez les valeurs vrai/faux : environ un tiers de false. […] »
- **Ce que l'IA a rendu de faux ou d'inutile :** une salle pour les Suns dont le nom n'était pas sûr ; et une fiche 1 où les Celtics jouaient à New York le samedi et à Los Angeles le dimanche, impossible.
- **Ce que j'ai corrigé à la main :** la fiche 20 (match déplacé à San Antonio) et la fiche 1 (Hornets au lieu de Celtics), dans `data.json`, commits « Complète data.json à 30 fiches, contrôlé » et « Corrige la fiche 1 ».

### 2. La recherche et le formulaire (semaine 12)

- **Outil et date :** Claude, 17 novembre 2026
- **Ce que j'ai demandé :** « Rends la fonction appliquerFiltres de ce fichier app.js pour qu'elle cherche dans mes étiquettes domicile et exterieur au lieu de nom et quartier. Garde les noms tousLesLieux, afficherLieux et champRecherche. Ne change rien d'autre dans le fichier. Sans bibliothèque. Rends le fichier app.js complet. »
- **Ce que l'IA a rendu de faux ou d'inutile :** la première version du formulaire mettait les deux noms trop courts dans une seule phrase d'erreur : avec le formulaire vide, `#erreurs` n'affichait qu'une phrase au lieu de deux. Le message « Aucun résultat » parlait d'« avant minuit » même quand le filtre n'était pas actif.
- **Ce que j'ai corrigé à la main :** une règle par champ dans `app.js` (domicile, puis extérieur), et deux messages selon que le filtre est actif ou non (commits « Ajoute la recherche sur la liste » et « Ajoute le formulaire du brief, erreurs dans #erreurs »).

### 3. Le point de rupture (semaine 9)

- **Outil et date :** Claude, 17 novembre 2026
- **Ce que j'ai demandé :** « Rends le fichier style.css complet avec seulement cet ajout, à la fin : une seule media query @media (min-width: 45rem) qui applique […] cartes sur 3 colonnes ; le champ et le bouton sur la même ligne ; l'en-tête et le contenu centrés, 60rem au plus. […] Ne change rien d'autre. »
- **Ce que l'IA a rendu de faux ou d'inutile :** juste après 720 px, l'heure passait sur deux lignes (« 21 h » puis « 30 ») dans les cartes étroites.
- **Ce que j'ai corrigé à la main :** `white-space: nowrap;` dans `.heure`, dans `style.css` (commit « Ajoute le point de rupture de l'écran principal »).
