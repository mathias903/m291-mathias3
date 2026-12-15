# T1AS · site rendu accessible (M291 s08, WCAG 2.2 AA)

Site du projet T1AS (prestataire informatique pour PME) corrigé selon les critères WCAG 2.2 niveau AA.
Testé avec axe-core sur les 5 pages, en desktop et en mobile : 0 erreur.

## Ce qui a changé

**Contrastes**
- Gris des textes secondaires `#718096` → `#5a6478` (3,64:1 → 5,39:1 sur fond gris clair)
- « Fermé » dans les horaires `#a0aec0` → `#5a6478` (2,26:1 → 5,95:1)
- Petits textes bleu clair sur le hero `#bcd2ff` → `#dbe6ff` (4,12:1 → 5,01:1)
- Prix « / mois » sur la carte bleue : opacité retirée (3,89:1 → 5,01:1)
- Bordure des champs du formulaire `#e2e8f0` → `#7b879c` (1,23:1 → 3,29:1)

**Clavier et focus**
- Lien « Aller au contenu principal » au début de chaque page
- Contour de focus de 3 px sur tous les éléments cliquables (blanc sur les fonds bleus)
- Les champs du formulaire n'enlèvent plus le contour (`outline: none` supprimé)
- Menu mobile : `aria-expanded`, le focus va dans le menu, Échap le ferme et rend le focus au bouton

**Cibles tactiles**
- Boutons, menu burger, bouton fermer, icônes réseaux sociaux et champs : 48 × 48 px minimum
- Liens de navigation et du footer agrandis (zone cliquable ≥ 24 px)

**Lecteurs d'écran**
- Icônes SVG décoratives masquées (`aria-hidden`), ✓ et → aussi
- « En savoir plus » précise le service (texte caché pour lecteur d'écran)
- Étoiles des avis lues « Note de 5 sur 5 »
- Logo du menu mobile en `alt=""` (décoratif, le logo du header garde `alt="T1AS"`)
- Balise `<main>`, `aria-current="page"`, fil d'Ariane en `<nav>`, tableau des horaires avec `<caption>` et `<th>`
- Ordre des titres corrigé (plus de saut de h1 à h4)

**Formulaire**
- Message d'erreur sous chaque champ qui dit comment corriger, champ entouré en rouge + icône ⚠ (pas seulement la couleur)
- Le focus va sur le premier champ en erreur, le résumé est annoncé (`role="status"`)
- `autocomplete` sur nom, email, téléphone et entreprise

**Confort**
- Animations coupées si l'utilisateur a activé « réduire les animations »


---

# Ancien README du projet

Ces parties étaient dans le README du dépôt avant T1AS Control.

## Micro-interactions (site T1AS)

- Les boutons changent de couleur en douceur et montrent un halo bleu clair au survol. Ils disent : « ceci se clique, je vous ai entendu ».
- Les cartes des services et des prestations apparaissent en fondu, au chargement et à chaque recherche. Elles disent : « la liste a changé ».
- La zone `#erreurs` du formulaire des prestations apparaît en fondu. Elle dit : « regardez ici : il y a quelque chose à corriger ».
- J'ai retiré le mouvement des cartes de services au survol : la carte ne se clique pas, seul son lien « En savoir plus » se clique.

## Sources des icônes (site T1AS)

- `icones/fermer.svg` : icône « x » de Lucide (lucide.dev), licence ISC, couleur adaptée au site
- `icones/plus.svg` : icône « plus » de Lucide (lucide.dev), licence ISC, couleur adaptée au site

## État du projet (semaine 14)

| Ligne de la grille | Où j'en suis | Ce qui manque | Semaine prévue |
| --- | --- | --- | --- |
| Recevabilité : Pages en navigation privée | fait | — | — |
| Recevabilité : data.json chargé par fetch | fait | — | — |
| Recevabilité : HTML, CSS, JS seuls | fait | la police Inter vient encore de Google Fonts : à télécharger dans le dossier du site | 15 |
| 1. Pages, data.json (30 fiches), fetch | fait | — | — |
| 2. Recherche ou filtre, formulaire #erreurs | fait | — | — |
| 3. 3 micro-interactions, responsive, SVG | fait | — | — |
| 4. Commits réguliers et parlants | fait | — | — |
| 5. README et journal IA | fait | — | — |

## Écarts avec la maquette

- **Maquette :** l'accueil montrait les 4 services, sans page de prix. **Code :** une page « Prestations » avec 30 prestations, leur prix et leur délai, chargées depuis `data.json`. **Pourquoi :** un patron de PME veut savoir combien coûte une prestation précise avant d'appeler ; 4 cartes ne suffisaient pas pour une vraie recherche.
- **Maquette :** les cartes de services montaient au survol de la souris. **Code :** elles ne bougent plus. **Pourquoi :** la carte ne se clique pas, seul le lien « En savoir plus » se clique ; le mouvement promettait un clic qui n'existait pas (semaine 13).
- **Maquette :** pas de filtre. **Code :** un bouton « Faisable à distance » au-dessus du catalogue. **Pourquoi :** beaucoup de PME veulent une solution sans attendre qu'un technicien se déplace.

## Journal IA

### 1. Le catalogue des 30 prestations (semaine 10)

- **Outil et date :** Claude, 17 novembre 2026
- **Ce que j'ai demandé :** mettre à jour mon site T1AS et faire les exercices « dans votre projet » ; pour `data.json`, 30 fiches de prestations crédibles pour une PME de Suisse romande, avec les étiquettes `nom`, `service`, `description`, `aDistance`, `prix`, `unite`, `delai`.
- **Ce que l'IA a rendu de faux ou d'inutile :** une prestation à 0 franc (la portabilité des numéros) s'affichait « Inclus » sans dire avec quoi.
- **Ce que j'ai corrigé à la main :** la fonction `ecrirePrix` dans `prestations.js` affiche maintenant « Inclus avec la téléphonie IP », et « Prix sur demande » pour une prestation ajoutée par le formulaire.

### 2. La recherche et le formulaire (semaine 12)

- **Outil et date :** Claude, 17 novembre 2026
- **Ce que j'ai demandé :** la recherche de l'exercice 1 sur `nom` et `service`, un bouton « Faisable à distance » sur `aDistance`, et le formulaire de l'exercice 2 avec deux règles et la zone `#erreurs`.
- **Ce que l'IA a rendu de faux ou d'inutile :** l'étiquette du service prenait toute la largeur de la carte, comme une barre.
- **Ce que j'ai corrigé à la main :** `align-self: flex-start` sur `.prestation-card .service-tag` dans `css/style.css`.

### 3. Les micro-interactions (semaine 13)

- **Outil et date :** Claude, 17 novembre 2026
- **Ce que j'ai demandé :** trois micro-interactions en CSS seul, avec un bloc `prefers-reduced-motion` qui les coupe.
- **Ce que l'IA a rendu de faux ou d'inutile :** rien de faux dans les trois règles ; mais en faisant le test « enlevez le mouvement », j'ai vu que mes cartes de services de l'accueil montaient au survol alors qu'elles ne se cliquent pas.
- **Ce que j'ai corrigé à la main :** la règle `.service-card:hover` est retirée de `css/style.css`.
