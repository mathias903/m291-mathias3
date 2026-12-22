# Fiche d'observation

Mon application : Parquet  
Maquette testée : `design/maquette-finale.html`, ouverte sur : téléphone / Chrome réduit (entourez)  
Personne qui teste (prénom) : à faire en classe avec mon binôme  
Moi, j'observe : Mathias  
Date :  

## 1. Le test des cinq secondes

Je montre l'écran cinq secondes, puis je le cache. Je demande : « C'est une application pour… ? »

Sa phrase, mot pour mot : (à noter pendant le test)

Ce que dit mon pitch : Parquet montre les matchs NBA de la semaine à l'heure suisse, pour trouver ceux qu'on peut regarder en direct sans se coucher à 4 h.

Écart entre les deux : (à noter pendant le test)

## 2. Le test de localisation (une tâche)

La tâche vient de mon user flow (`design/user-flow.md`). Je la dis une fois, sans la répéter et sans montrer l'écran du doigt.

Ma phrase : « Montrez-moi où vous toucheriez pour **voir seulement les matchs que vous pouvez regarder ce soir sans vous coucher tard**. »

| Ce que j'observe | Ce que je note |
| --- | --- |
| Le premier endroit touché (ou montré) | |
| Bon élément : oui / non / à côté | |
| Temps avant de toucher (à peu près, en secondes) | |
| Hésitations (regard qui cherche, doigt qui revient, « euh ») | |
| Ce qu'elle ou il a dit à voix haute | |
| J'ai aidé : oui / non (si oui, ce que j'ai dit) | |

## 3. Ce que j'en retiens

Le problème le plus gênant pour ma persona, en une phrase, avec ce que j'ai vu : le test avec une vraie personne n'est pas encore fait. En attendant, je reprends la faiblesse notée dans `design/choix.md` : les noms d'équipe en majuscules (« WARRIORS DOMICILE ») se lisent moins vite, et Yanis lit debout dans le train.

## 4. Une itération

Ce que je change, **une seule chose** :

| Avant | Après |
| --- | --- |
| Noms d'équipe en majuscules : « LAKERS domicile » | Noms d'équipe en minuscules avec majuscule au début : « Lakers domicile » |

Pourquoi ce changement répond à ce que j'ai observé : en majuscules, toutes les lettres ont la même hauteur et le mot perd sa forme ; en minuscules, Yanis reconnaît le nom de son équipe d'un coup d'œil. À confirmer par le test de localisation.

Ma demande à l'IA (recopiée telle quelle) :

> Rends le fichier complet avec seulement ce changement : les noms d'équipe (classe `.equipe`) ne sont plus en majuscules, ils s'affichent comme ils sont écrits dans le HTML. Ne change rien d'autre.

Ce que j'ai vérifié après la modification (lignes changées, contrastes, clavier) : une seule ligne enlevée (`.equipe { text-transform: uppercase; }`), aucune couleur changée donc les contrastes restent les mêmes, et Tab montre toujours le cadre de focus de 3 px.

Captures : `design/iteration/avant.png` et `design/iteration/apres.png`

Autres changements notés pour la semaine 9 :

- à compléter après le test
