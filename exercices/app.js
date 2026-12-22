// Parquet : la page qui affiche les matchs.
// Les 30 fiches sont dans data.json. Elles arrivent avec fetch.

const conteneur = document.getElementById("liste-cartes");
const zoneEtat = document.getElementById("etat");

// La pile de toutes les fiches. Elle est vide tant que data.json n'est pas arrivé.
let tousLesLieux = [];

// Fabrique une équipe : son nom, puis son rôle en petit (« domicile » ou « extérieur »).
function fabriquerEquipe(nom, role) {
  const equipe = document.createElement("span");
  equipe.className = "equipe";
  equipe.textContent = nom + " ";

  const texteRole = document.createElement("span");
  texteRole.className = "role";
  texteRole.textContent = role;

  equipe.append(texteRole);
  return equipe;
}

// Montre une carte par fiche de la liste qu'on lui donne.
// Elle efface d'abord les cartes déjà affichées.
function afficherLieux(liste) {
  conteneur.textContent = "";

  for (const lieu of liste) {
    const element = document.createElement("li");

    const carte = document.createElement("a");
    carte.className = "carte";
    carte.href = "#";

    const equipes = document.createElement("span");
    equipes.className = "equipes";
    equipes.append(
      fabriquerEquipe(lieu.domicile, "domicile"),
      fabriquerEquipe(lieu.exterieur, "extérieur")
    );

    const quand = document.createElement("span");
    quand.className = "quand";

    const jour = document.createElement("span");
    jour.className = "jour";
    jour.textContent = lieu.jour;

    const heure = document.createElement("span");
    heure.className = "heure";
    heure.textContent = lieu.heure;

    quand.append(jour, " ", heure);

    const etiquette = document.createElement("span");
    if (lieu.avantMinuit) {
      etiquette.className = "etiquette avant";
      etiquette.textContent = "Avant minuit";
    } else {
      etiquette.className = "etiquette nuit";
      etiquette.textContent = "Nuit";
    }

    carte.append(equipes, quand, etiquette);
    element.append(carte);
    conteneur.append(element);
  }
}

zoneEtat.textContent = "Chargement des matchs…";

fetch("data.json")
  .then(function (reponse) {
    if (!reponse.ok) {
      throw new Error("Fichier introuvable : code " + reponse.status);
    }
    return reponse.json();
  })
  .then(function (donnees) {
    zoneEtat.textContent = "";
    // Trie les matchs par jour puis par heure suisse
    tousLesLieux = donnees.sort(function (a, b) {
      return a.debutTri - b.debutTri;
    });
    if (tousLesLieux.length === 0) {
      zoneEtat.textContent = "Aucun match prévu cette semaine pour le moment.";
      return;
    }
    afficherLieux(tousLesLieux);
  })
  .catch(function (erreur) {
    console.error(erreur);
    zoneEtat.textContent = "Impossible de charger les matchs. Rechargez la page dans un moment.";
  });

// ----- Semaine 12 : la recherche et le filtre « Avant minuit » -----

const champRecherche = document.getElementById("recherche");
const boutonAvantMinuit = document.getElementById("filtre-avant-minuit");
let seulementAvantMinuit = false;

boutonAvantMinuit.addEventListener("click", function () {
  seulementAvantMinuit = !seulementAvantMinuit;
  boutonAvantMinuit.setAttribute("aria-pressed", seulementAvantMinuit);
  appliquerFiltres();
});

function appliquerFiltres() {
  const texte = champRecherche.value.trim().toLowerCase();

  const resultats = tousLesLieux.filter(function (lieu) {
    const texteOk = lieu.domicile.toLowerCase().includes(texte)
      || lieu.exterieur.toLowerCase().includes(texte);
    const avantMinuitOk = seulementAvantMinuit === false || lieu.avantMinuit === true;
    return texteOk && avantMinuitOk;
  });

  afficherLieux(resultats);

  const aucunResultat = document.getElementById("aucun-resultat");
  if (seulementAvantMinuit) {
    aucunResultat.textContent = "Aucun match avant minuit pour cette équipe cette semaine. Enlevez le filtre « Avant minuit » pour voir tous ses matchs.";
  } else {
    aucunResultat.textContent = "Aucun match trouvé pour cette équipe cette semaine. Vérifiez le nom, par exemple « Lakers » ou « Celtics ».";
  }
  aucunResultat.hidden = resultats.length > 0;
}

champRecherche.addEventListener("input", function () {
  appliquerFiltres();
});

// Semaine 14 : le bouton à icône qui vide la recherche
document.getElementById("effacer").addEventListener("click", function () {
  champRecherche.value = "";
  appliquerFiltres();
  champRecherche.focus();
});

// ----- Semaine 12 : le formulaire « Ajouter un match » -----

const formulaire = document.getElementById("ajouter");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();
  const donnees = new FormData(formulaire);
  const domicile = donnees.get("domicile").trim();
  const exterieur = donnees.get("exterieur").trim();
  const erreurs = [];

  if (domicile.length < 3) {
    erreurs.push("Écrivez le nom de l'équipe à domicile (au moins 3 lettres).");
  }
  if (exterieur.length < 3) {
    erreurs.push("Écrivez le nom de l'équipe à l'extérieur (au moins 3 lettres).");
  }
  if (domicile !== "" && domicile.toLowerCase() === exterieur.toLowerCase()) {
    erreurs.push("Les deux équipes doivent être différentes.");
  }

  const zoneErreurs = document.getElementById("erreurs");
  if (erreurs.length > 0) {
    zoneErreurs.textContent = "Erreur : " + erreurs.join(" ");
    return;
  }
  zoneErreurs.textContent = "";

  tousLesLieux.unshift({
    id: tousLesLieux.length + 1,
    domicile: domicile,
    exterieur: exterieur,
    jour: "Ajouté par vous",
    heure: "heure à confirmer",
    debutTri: 0,
    avantMinuit: false,
    salle: "",
    ville: "",
    resume: "Match ajouté par un visiteur, à vérifier."
  });

  // On enlève la recherche et le filtre, pour que la nouvelle carte se voie en premier
  champRecherche.value = "";
  seulementAvantMinuit = false;
  boutonAvantMinuit.setAttribute("aria-pressed", "false");
  appliquerFiltres();
  formulaire.reset();
});
