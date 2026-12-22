# User flow — tâche principale

Application : Parquet  
Nom : Mathias  
Date : 17 novembre 2026

**Persona :** Yanis, le soir dans le train Yverdon–Lausanne, téléphone dans une main.  
**Tâche :** trouver un match NBA qui commence avant minuit, heure suisse.  
**Début :** Yanis ouvre Parquet sur son téléphone, dans le train de 17 h 15.  
**Fin réussie :** Yanis a le jour, l'heure suisse et les deux équipes d'un match qu'il peut regarder en direct.

## Chemin

| N° | Écran | Ce que la persona voit | Ce qu'elle touche | Ce que l'écran répond |
| --- | --- | --- | --- | --- |
| 1 | Liste | Le titre « Parquet », le champ « Chercher une équipe », le bouton « Avant minuit » et les cartes des matchs de la semaine, triés par heure | le bouton « Avant minuit » | Le bouton passe en orange plein, la liste ne garde que les matchs qui commencent avant 00 h 00 |
| 2 | Liste | Les matchs avant minuit | le champ, puis il tape « lakers » | La liste ne garde que les matchs des Lakers avant minuit |
| 3 | Liste | La carte « Lakers – Celtics, dimanche 21 h 30 » | la carte | L'écran Match s'ouvre |
| 4 | Match | Les deux équipes, le jour, l'heure suisse en grand, la salle, une phrase de résumé, le bouton « ← Matchs » | rien, il lit | Il a toutes les infos du match |
| 5 | Match | La même fiche | « ← Matchs » | La Liste réapparaît, avec son filtre et sa recherche gardés |

## Chemin secondaire : ajouter un match qui manque

| N° | Écran | Ce que la persona voit | Ce qu'elle touche | Ce que l'écran répond |
| --- | --- | --- | --- | --- |
| 1 | Liste | En bas de la liste, le lien « + Ajouter un match » | le lien | L'écran Ajouter s'ouvre |
| 2 | Ajouter | Les champs « Équipe à domicile », « Équipe à l'extérieur » et le bouton « Ajouter le match » | il remplit les deux champs, puis « Ajouter le match » | Le match apparaît en premier dans la Liste, marqué « Ajouté par vous » |

## Variante d'échec

**Ce qui rate :** aucun match de l'équipe tapée ne commence avant minuit cette semaine.  
**L'écran dit exactement :** « Aucun match avant minuit pour cette équipe cette semaine. Enlevez le filtre « Avant minuit » pour voir tous ses matchs. »  
**La persona peut alors :** toucher à nouveau « Avant minuit » pour l'enlever et voir les matchs de nuit de son équipe, ou effacer le texte pour voir les autres équipes.
