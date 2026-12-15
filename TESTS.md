# Tests

## 1. Mon plan de test

Premier passage le 15 décembre 2026, sur une copie locale du site, par un script dans Chromium (Playwright, voir le journal IA du README). À refaire à la main sur l'adresse mediamatique.ch, en navigation privée.

| N° | Ce qu'on teste | Étapes | Résultat attendu | Résultat obtenu | OK ? |
| --- | --- | --- | --- | --- | --- |
| 1 | Cas normal : un jeu qui existe | Configs de jeu, taper « valorant » | Une seule carte, Valorant | 1 carte : « Valorant » | oui |
| 2 | Cas vide : rien n'est trouvé | Taper « zzz » | Un message le dit et propose une sortie | 0 carte, « Aucune config ne correspond à ta recherche… » et le bouton « Tout montrer », qui ramène les 24 cartes | oui |
| 3 | Cas vide : formulaire vide | Cliquer sur « Enregistrer mes réglages » sans rien remplir | Deux erreurs dans `#erreurs` | « Donne un nom d'au moins 3 caractères à ta config. » et « Choisis pour quoi tu vas l'utiliser. » | oui |
| 4 | Limite : nom de 2 puis 3 caractères | Choisir « FPS tactique », taper « ab » et envoyer, puis « abc » et envoyer | « ab » refusé, « abc » accepté | « ab » : message des 3 caractères. « abc » : config créée et affichée dans « Mes configs » | oui |
| 5 | Saisie bizarre : espaces seuls | Nom de 4 espaces, envoyer | Refusé comme un nom vide | Message des 3 caractères, aucune config créée | oui |
| 6 | Saisie bizarre : majuscules, accent, espaces | Taper «   VALÔRANT  » dans la recherche | La carte Valorant quand même | 1 carte : « Valorant » | oui |

## 2. Test croisé reçu

- **Camarade :** Sam
- **Date :** 15 décembre 2026
- **Tâche :** mettre tout son setup sur Valorant avant la partie
- **Observations :**
  - Il est allé voir les Nouveautés en premier, avant les configs de jeu.
  - Il a eu un peu de peine avec les réglages proposés pour chaque jeu.
  - Il a aimé les couleurs et le côté très interactif.
- **Réussite :** réussie, en 1 minute 15. Il a bien compris le fonctionnement.

## 3. Ce que j'ai corrigé

| Problème | Gravité | Commit |
| --- | --- | --- |
| Sam va voir les Nouveautés avant les configs de jeu : sur l'accueil, les deux bannières avaient la même taille | gênant, il s'éloigne de la tâche | https://github.com/mathias903/m291-mathias3/commit/f1454484967a853792b760ecc547f2d25db6dcbd |
| Sam a de la peine avec les réglages proposés pour chaque jeu : les mots techniques n'étaient pas expliqués | gênant | https://github.com/mathias903/m291-mathias3/commit/9dc87a32bd3553bd05d34712b06a92479bbb44b5 |
| L'éclairage ne changeait plus quand on appliquait une config (trouvé en relisant le code, pas par Sam) | gênant | https://github.com/mathias903/m291-mathias3/commit/a091d4a0834fcad30462d3873ad3a47409d5822a |

## 4. Nouveau test

Deuxième passage le 15 décembre 2026, après les corrections, sur une copie locale du site, avec le même script que pour la partie 1.

| N° | Avant | Après | OK ? |
| --- | --- | --- | --- |
| 1 | 1 carte : « Valorant » | 1 carte : « Valorant » | oui |
| 2 | 0 carte, le message et le bouton « Tout montrer » | 0 carte, le message et le bouton « Tout montrer » | oui |
| 3 | Les deux erreurs dans `#erreurs` | Les deux erreurs dans `#erreurs` | oui |
| 4 | « ab » refusé, « abc » accepté | « ab » refusé, « abc » accepté | oui |
| 5 | Refusé avec le message des 3 caractères | Refusé avec le message des 3 caractères | oui |
| 6 | 1 carte : « Valorant » | 1 carte : « Valorant » | oui |
