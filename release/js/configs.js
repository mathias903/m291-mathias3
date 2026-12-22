// =========================================================
// T1AS Control · Configs de jeu
// une config règle d'un coup le PC, la souris, le clavier,
// le casque, l'éclairage et la lampe pour un jeu ou un usage
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = T1AS.$, $$ = T1AS.$$, echap = T1AS.echap, D = T1AS.devices;

  var CATS = [
    { id: "tous", nom: "Toutes" },
    { id: "fps", nom: "FPS tactique" },
    { id: "br", nom: "Battle royale" },
    { id: "moba", nom: "MOBA" },
    { id: "mmo", nom: "MMO" },
    { id: "sport", nom: "Sport & course" },
    { id: "solo", nom: "Aventure & création" },
    { id: "travail", nom: "Travail & détente" },
    { id: "perso", nom: "Mes configs" }
  ];
  var MODE_NOM = { silence: "Silencieux", equilibre: "Équilibré", performance: "Performance", turbo: "Turbo" };
  var EFFET_NOM = { static: "Statique", wave: "Vague", breath: "Respiration", spectrum: "Cycle", reactive: "Réactif", off: "Éteint" };
  var COUVS = [["#1a56d6", "#06122e"], ["#16a34a", "#04210f"], ["#7c3aed", "#1a0b3a"], ["#0891b2", "#04212a"]];

  var st = T1AS.store("configs", { active: null, perso: [], filtre: "tous" });
  var S = st.data;
  var choisie = S.active || "valorant", recherche = "", enCours = false;

  // Les fiches de data.json. La liste est vide tant que le fichier n'est pas arrivé.
  var fiches = [];
  var etatChargement = "chargement";   // "chargement", "pret" ou "erreur"

  // Les configs enregistrées avec l'ancienne version de l'appli avaient d'autres étiquettes
  S.perso.forEach(function (c) {
    if (!c.categorie) { c.categorie = c.cat; c.description = c.desc; c.couverture = c.cover; c.couleur = c.rgb; }
  });

  // =======================================================
  // 1. Charger data.json
  // =======================================================
  function chargerConfigs() {
    etatChargement = "chargement";
    rendre();
    fetch("data.json")
      .then(function (reponse) {
        if (!reponse.ok) throw new Error("data.json introuvable : code " + reponse.status);
        return reponse.json();
      })
      .then(function (donnees) {
        fiches = donnees;
        etatChargement = "pret";
        rendre();
        document.dispatchEvent(new Event("configs-chargees"));   // l'accueil met sa bannière à jour
      })
      .catch(function () {
        etatChargement = "erreur";
        rendre();
      });
  }

  function toutes() { return fiches.concat(S.perso); }
  function trouver(id) { return toutes().filter(function (c) { return c.id === id; })[0]; }
  function estPerso(c) { return c.id.indexOf("perso-") === 0; }
  function nomCategorie(c) {
    var cat = CATS.filter(function (x) { return x.id === c.categorie; })[0];
    return cat ? cat.nom : "";
  }
  // « É » et « e » comptent comme la même lettre dans la recherche
  function simplifier(texte) { return texte.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function chiffre(n) { return String(n).replace(".", ","); }

  // petite courbe d'égaliseur pour la carte du casque
  function miniEq(eq) {
    var W = 120, H = 34, pts = eq.map(function (v, i) { return [(W - 4) * i / 9 + 2, H / 2 - v * (H / 2 - 3) / 12]; });
    return '<svg class="mini-eq" viewBox="0 0 ' + W + " " + H + '" aria-hidden="true"><line x1="0" x2="' + W + '" y1="' + H / 2 + '" y2="' + H / 2 + '"/><polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/></svg>';
  }
  function eqDe(c) { return c.casque.eq || (D.casque.PRESETS[c.casque.preset] || D.casque.PRESETS.Plat); }

  // ---------- Couverture d'un jeu (dessin abstrait, pas de vrai logo de jeu) ----------
  function couverture(c, grand) {
    var ic = { fps: "target", br: "layers", moba: "gamepad", mmo: "sparkle", sport: "trophy", solo: "compass", travail: "cpu", perso: "save" }[c.categorie] || "gamepad";
    return '<div class="cover' + (grand ? " big" : "") + '" style="--c1:' + c.couverture[0] + ";--c2:" + c.couverture[1] + '" aria-hidden="true">' +
      '<span class="cover-lines"></span><span class="cover-court">' + echap(c.court) + "</span>" + T1AS.icon(ic, "cover-ic") + "</div>";
  }

  // =======================================================
  // 2. Recherche et filtre
  // =======================================================
  function dansCategorie(c, id) {
    if (id === "tous") return true;
    if (id === "perso") return estPerso(c);
    return c.categorie === id;
  }
  function rendreFiltres() {
    $("#cfg-filtres").innerHTML = CATS.map(function (c) {
      var n = toutes().filter(function (x) { return dansCategorie(x, c.id); }).length;
      return '<button type="button" data-f="' + c.id + '" aria-pressed="' + (S.filtre === c.id) + '">' + echap(c.nom) + " <span>" + n + "</span></button>";
    }).join("");
  }
  // Garde les fiches qui passent le filtre ET la recherche
  function visibles() {
    var mot = simplifier(recherche);
    return toutes().filter(function (c) {
      var texte = simplifier(c.nom + " " + c.court + " " + nomCategorie(c));
      return dansCategorie(c, S.filtre) && texte.includes(mot);
    });
  }

  // =======================================================
  // 3. Afficher les cartes
  // =======================================================
  // Fabrique la carte d'une seule fiche
  function creerCarte(c, i) {
    var li = document.createElement("li");
    li.style.setProperty("--i", Math.min(i, 8));   // décale un peu l'apparition de chaque carte

    var bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "cfg-card" + (c.id === S.active ? " is-active" : "");
    bouton.setAttribute("data-id", c.id);
    bouton.setAttribute("aria-pressed", c.id === choisie);
    bouton.innerHTML = couverture(c);

    var corps = document.createElement("span");
    corps.className = "cfg-body";

    var categorie = document.createElement("span");
    categorie.className = "cfg-cat";
    categorie.textContent = nomCategorie(c);

    var titre = document.createElement("strong");
    titre.textContent = c.nom;

    var puces = document.createElement("span");
    puces.className = "cfg-chips";
    [c.souris.dpi + " DPI", MODE_NOM[c.pc.mode], c.casque.preset || "Perso"].forEach(function (texte) {
      var puce = document.createElement("span");
      puce.textContent = texte;
      puces.append(puce);
    });

    corps.append(categorie, titre, puces);
    bouton.append(corps);
    if (c.id === S.active) bouton.insertAdjacentHTML("beforeend", '<span class="cfg-badge">' + T1AS.icon("check") + "Active</span>");
    li.append(bouton);
    return li;
  }

  // Efface les cartes déjà là, puis en montre une par fiche
  function afficherCartes(liste) {
    var grille = $("#cfg-grid");
    grille.textContent = "";
    liste.forEach(function (c, i) { grille.append(creerCarte(c, i)); });
  }

  // Le message au-dessus des cartes : chargement, erreur ou liste vide
  function afficherEtat(nombre) {
    var zone = $("#etat"), bouton = $("#etat-action"), texte = "", action = "";
    if (etatChargement === "chargement") texte = "Chargement des configs…";
    else if (etatChargement === "erreur") { texte = "Impossible de charger les configs. Vérifie ta connexion, puis réessaie."; action = "Réessayer"; }
    else if (nombre === 0 && S.filtre === "perso" && !recherche.trim()) texte = "Tu n'as pas encore de config à toi. Règle tes appareils, puis enregistre-les avec « Créer ma config ».";
    else if (nombre === 0) { texte = "Aucune config ne correspond à ta recherche. Essaie un autre jeu ou montre toutes les configs."; action = "Tout montrer"; }
    $("#etat-texte").textContent = texte;
    bouton.textContent = action;
    bouton.hidden = action === "";
    zone.className = "cfg-etat " + (texte ? etatChargement : "vide");
  }

  function rendreGrille() {
    var liste = etatChargement === "pret" ? visibles() : [];
    afficherCartes(liste);
    afficherEtat(liste.length);
  }

  // =======================================================
  // 4. Le détail de la config choisie
  // =======================================================
  function ligne(dev, icon, nom, valeurs, extra) {
    var ok = D[dev] && (!D[dev].present || D[dev].present());
    return '<li class="cfg-row" data-dev="' + dev + '"' + (ok ? "" : ' data-absent="1"') + '>' +
      '<label class="cfg-check"><input type="checkbox" ' + (ok ? "checked" : "disabled") + ' data-inc="' + dev + '"><span class="sr-only">Appliquer à ' + nom + "</span></label>" +
      '<span class="cfg-row-ic">' + T1AS.icon(icon) + "</span>" +
      '<span class="cfg-row-txt"><strong>' + nom + "</strong><span>" + (ok ? valeurs : "Pas connectée · ajoute-la depuis Mes appareils") + "</span></span>" + (ok && extra ? extra : "") +
      '<span class="cfg-state" aria-hidden="true"></span></li>';
  }
  // Les mots techniques, expliqués simplement. « si » dit dans quelles configs le mot apparaît.
  var MOTS = [
    { mot: "DPI", sens: "La vitesse de la souris. Plus le chiffre est haut, plus le curseur va loin quand tu la bouges.", si: function () { return true; } },
    { mot: "eDPI", sens: "Les DPI multipliés par la sensibilité du jeu. Ça sert à comparer ta vitesse avec celle d'un autre joueur.", si: function () { return true; } },
    { mot: "Hz", sens: "Combien de fois par seconde la souris donne sa position au PC.", si: function () { return true; } },
    { mot: "Motion Sync", sens: "La souris envoie sa position au bon moment, le mouvement est plus régulier.", si: function (c) { return c.souris.motion; } },
    { mot: "Activation", sens: "La distance à enfoncer pour que la touche réagisse. Plus elle est courte, plus c'est rapide.", si: function () { return true; } },
    { mot: "Rapid Trigger", sens: "La touche se relâche dès que ton doigt remonte un peu.", si: function (c) { return c.clavier.rapid; } },
    { mot: "Snap Tap", sens: "Si tu appuies à gauche et à droite en même temps, la dernière touche gagne.", si: function (c) { return c.clavier.snap; } },
    { mot: "Égaliseur", sens: "Il monte ou baisse certains sons, par exemple les bruits de pas.", si: function () { return true; } },
    { mot: "7.1", sens: "Un son qui donne l'impression de venir de tout autour de toi.", si: function (c) { return c.casque.surround; } },
    { mot: "Antibruit", sens: "Il enlève les bruits autour de toi dans ton micro.", si: function (c) { return c.casque.nr !== "off"; } }
  ];
  function motsExpliques(c) {
    return '<details class="cfg-mots"><summary>C\'est quoi ces mots ?</summary><dl>' + MOTS.filter(function (m) { return m.si(c); }).map(function (m) {
      return "<div><dt>" + m.mot + "</dt><dd>" + m.sens + "</dd></div>";
    }).join("") + "</dl></details>";
  }

  function rendreDetail() {
    var c = trouver(choisie) || fiches[0];
    $("#cfg-detail").hidden = !c || etatChargement !== "pret";
    if ($("#cfg-detail").hidden) return;
    var edpi = Math.round(c.souris.dpi * c.souris.sens);
    $("#cfg-detail").innerHTML =
      couverture(c, true) +
      '<div class="cfg-d-head"><div><p class="kicker">' + echap(nomCategorie(c)) + "</p><h2 id=\"cfg-d-titre\">" + echap(c.nom) + "</h2></div>" +
      (c.id === S.active ? '<span class="cfg-badge static">' + T1AS.icon("check") + "Active</span>" : "") + "</div>" +
      '<p class="cfg-desc">' + echap(c.description) + "</p>" +
      (c.pourquoi ? '<ul class="cfg-why">' + c.pourquoi.map(function (p) { return "<li>" + echap(p) + "</li>"; }).join("") + "</ul>" : "") +
      '<h3 class="cfg-h">Ce qui va changer</h3>' +
      motsExpliques(c) +
      '<ul class="cfg-rows">' +
      ligne("pc", "gauge", "PC T1AS Vortex", "Mode " + MODE_NOM[c.pc.mode]) +
      ligne("souris", "mouse", "Souris Glide Pro", c.souris.dpi + " DPI · " + c.souris.poll + " Hz · eDPI " + edpi + (c.souris.motion ? " · Motion Sync" : "")) +
      ligne("clavier", "keys", "Clavier Strike 60 HE", "Activation " + chiffre(c.clavier.actuation) + " mm" + (c.clavier.rapid ? " · Rapid Trigger " + chiffre(c.clavier.sens) + " mm" : "") + (c.clavier.snap ? " · Snap Tap" : "") + " · " + (c.clavier.win ? "Windows bloquée" : "Windows active")) +
      ligne("casque", "audio", "Casque Aura Wireless", "Égaliseur " + echap(c.casque.preset || "perso") + " · " + (c.casque.surround ? "7.1" : "stéréo") + " · antibruit " + { off: "désactivé", leger: "léger", fort: "fort" }[c.casque.nr], miniEq(eqDe(c))) +
      ligne("pc", "light", "Éclairage de tout le setup", "Couleur " + c.couleur.toUpperCase() + " · effet clavier " + EFFET_NOM[c.clavier.effet], '<span class="cfg-dot" style="--c:' + c.couleur + '"></span>').replace('data-dev="pc"', 'data-dev="rgb"').replace('data-inc="pc"', 'data-inc="rgb"') +
      (c.lampe ? ligne("lampe", "lamp", "Lampe Beam", c.lampe.on ? c.lampe.bright + " % · " + c.lampe.k + " K" : "Éteinte") : "") +
      "</ul>" +
      '<div class="cfg-actions">' +
      '<button type="button" class="app-btn primary big" id="cfg-apply">' + T1AS.icon("bolt") + "<span>" + (c.id === S.active ? "Réappliquer" : "Appliquer à mes appareils") + "</span></button>" +
      (estPerso(c) ? '<button type="button" class="app-btn danger" id="cfg-del">' + T1AS.icon("trash") + "<span>Supprimer</span></button>" : "") +
      "</div>" +
      '<p class="cfg-msg" id="cfg-msg" role="status" aria-live="polite"></p>';
  }

  function rendreActive() {
    var a = trouver(S.active);
    $("#cfg-active").innerHTML = a ? '<span class="cfg-dot" style="--c:' + a.couleur + '"></span>Config active <strong>' + echap(a.nom) + "</strong>" : "Aucune config appliquée";
  }
  function rendre() { rendreFiltres(); rendreGrille(); rendreDetail(); rendreActive(); }

  // =======================================================
  // 5. Appliquer, appareil par appareil
  // =======================================================
  function appliquer() {
    if (enCours) return;
    var c = trouver(choisie); if (!c) return;
    var inc = {};
    $$("#cfg-detail [data-inc]").forEach(function (i) { inc[i.getAttribute("data-inc")] = i.checked && !i.disabled; });
    var etapes = [];
    if (inc.pc) etapes.push(["pc", function () { D.pc.appliquer(c.pc, inc.rgb ? c.couleur : null); }]);
    else if (inc.rgb) etapes.push(["pc", function () { D.pc.appliquer({}, c.couleur); }]);
    if (inc.souris) etapes.push(["souris", function () { D.souris.appliquer(c.souris, inc.rgb ? c.couleur : null); }]);
    if (inc.clavier) etapes.push(["clavier", function () { D.clavier.appliquer(c.clavier, inc.rgb ? c.couleur : null); }]);
    if (inc.casque) etapes.push(["casque", function () { D.casque.appliquer(c.casque, inc.rgb ? c.couleur : null); }]);
    if (inc.rgb) etapes.push(["rgb", function () {}]);
    if (inc.lampe && c.lampe) etapes.push(["lampe", function () { D.lampe.appliquer(c.lampe); }]);
    if (!etapes.length) { $("#cfg-msg").textContent = "Coche au moins un appareil."; return; }
    enCours = true;
    var btn = $("#cfg-apply"); btn.disabled = true; btn.lastChild.textContent = "Application…";
    $("#cfg-msg").textContent = "Envoi de la config « " + c.nom + " » à tes appareils…";
    var delai = T1AS.calme ? 60 : 380;
    etapes.forEach(function (e, i) {
      var row = $('#cfg-detail .cfg-row[data-dev="' + e[0] + '"]');
      setTimeout(function () { if (row) row.classList.add("applying"); }, i * delai);
      setTimeout(function () { e[1](); if (row) { row.classList.remove("applying"); row.classList.add("done"); } }, i * delai + delai * .8);
    });
    setTimeout(function () {
      S.active = c.id; st.save(); enCours = false;
      rendre();
      $("#cfg-msg").textContent = "Config « " + c.nom + " » appliquée à " + etapes.length + " éléments.";
      T1AS.toast("Config <strong>" + echap(c.nom) + "</strong> appliquée");
      $("#cfg-apply").focus();
    }, etapes.length * delai + delai);
  }

  // =======================================================
  // 6. Le formulaire « Créer ma config »
  // =======================================================
  // Renvoie la liste des erreurs. Liste vide = tout est bon.
  function verifier(nom, categorie) {
    var erreurs = [];
    if (nom.length < 3) erreurs.push({ champ: "cfg-new-nom", texte: "Donne un nom d'au moins 3 caractères à ta config." });
    else if (toutes().some(function (c) { return simplifier(c.nom) === simplifier(nom); })) erreurs.push({ champ: "cfg-new-nom", texte: "Une config s'appelle déjà « " + nom + " ». Choisis un autre nom." });
    if (categorie === "") erreurs.push({ champ: "cfg-new-cat", texte: "Choisis pour quoi tu vas l'utiliser." });
    return erreurs;
  }
  function afficherErreurs(erreurs) {
    var zone = $("#erreurs");
    zone.textContent = "";
    ["cfg-new-nom", "cfg-new-cat"].forEach(function (id) { $("#" + id).removeAttribute("aria-invalid"); });
    erreurs.forEach(function (e) {
      var ligne = document.createElement("p");
      ligne.textContent = "Erreur : " + e.texte;
      zone.append(ligne);
      $("#" + e.champ).setAttribute("aria-invalid", "true");
    });
    if (erreurs.length > 0) $("#" + erreurs[0].champ).focus();
  }

  function enregistrer() {
    var nom = $("#cfg-new-nom").value.trim(), categorie = $("#cfg-new-cat").value;
    var erreurs = verifier(nom, categorie);
    afficherErreurs(erreurs);
    if (erreurs.length > 0) return;
    var pc = D.pc.etat(), so = D.souris.etat(), cl = D.clavier.etat(), ca = D.casque.etat();
    var c = {
      id: "perso-" + Date.now(), nom: nom, court: nom.replace(/[^A-Za-z0-9À-ÿ ]/g, "").split(" ").map(function (m) { return m.charAt(0); }).join("").slice(0, 3).toUpperCase() || "MOI",
      categorie: categorie, couverture: COUVS[S.perso.length % COUVS.length], couleur: cl.rgb,
      description: "Ta config, enregistrée à partir de tes réglages du " + new Date().toLocaleDateString("fr-CH") + ".",
      pc: { mode: pc.mode }, souris: { dpi: so.dpi, sens: so.sens, poll: so.poll, angle: so.angle, motion: so.motion },
      clavier: { actuation: cl.actuation, rapid: cl.rapid, sens: cl.sens, snap: cl.snap, effet: cl.effet, win: cl.win },
      casque: { preset: ca.preset, eq: ca.eq, surround: ca.surround, nr: ca.nr }
    };
    if (D.lampe.present()) c.lampe = D.lampe.etat();
    S.perso.push(c); S.filtre = "perso"; recherche = ""; $("#cfg-search").value = ""; choisie = c.id; st.save();
    $("#cfg-new").reset();
    rendre();
    T1AS.toast("Config <strong>" + echap(nom) + "</strong> enregistrée");
    var b = $('#cfg-grid [data-id="' + c.id + '"]'); if (b) b.focus();
  }

  // ---------- Événements ----------
  $("#cfg-filtres").addEventListener("click", function (e) {
    var b = e.target.closest("[data-f]"); if (!b) return;
    S.filtre = b.getAttribute("data-f"); st.save(); rendreFiltres(); rendreGrille();
    $('#cfg-filtres [data-f="' + S.filtre + '"]').focus();
  });
  $("#cfg-search").addEventListener("input", function (e) { recherche = e.target.value; rendreGrille(); });
  $("#cfg-effacer").addEventListener("click", function () {
    recherche = ""; $("#cfg-search").value = ""; rendreGrille(); $("#cfg-search").focus();
  });
  $("#etat-action").addEventListener("click", function () {
    if (etatChargement === "erreur") { chargerConfigs(); return; }
    recherche = ""; $("#cfg-search").value = ""; S.filtre = "tous"; st.save();
    rendreFiltres(); rendreGrille(); $("#cfg-search").focus();
  });
  $("#cfg-grid").addEventListener("click", function (e) {
    var b = e.target.closest("[data-id]"); if (!b) return;
    choisie = b.getAttribute("data-id"); rendreGrille(); rendreDetail();
    $('#cfg-grid [data-id="' + choisie + '"]').focus();
    if (window.innerWidth < 1100) $("#cfg-detail").scrollIntoView({ behavior: T1AS.calme ? "auto" : "smooth", block: "start" });
  });
  $("#cfg-detail").addEventListener("click", function (e) {
    if (e.target.closest("#cfg-apply")) appliquer();
    if (e.target.closest("#cfg-del")) {
      var c = trouver(choisie);
      S.perso = S.perso.filter(function (x) { return x.id !== choisie; });
      if (S.active === choisie) S.active = null;
      choisie = "valorant"; st.save(); rendre();
      T1AS.toast("Config <strong>" + echap(c.nom) + "</strong> supprimée");
      $("#cfg-filtres button").focus();
    }
  });
  $("#cfg-new").addEventListener("submit", function (e) { e.preventDefault(); enregistrer(); });

  T1AS.configs = {
    show: rendre,
    // bannière sur la page d'accueil
    banniere: function () {
      var a = trouver(S.active);
      return '<a href="#configs" class="promo promo-cfg"' + (a ? ' style="--c1:' + a.couverture[0] + ";--c2:" + a.couverture[1] + '"' : "") + ">" +
        '<span class="promo-ic">' + T1AS.icon("gamepad") + "</span>" +
        '<span class="promo-txt"><span class="promo-k">Config de jeu</span><strong>' + (a ? echap(a.nom) : "Tu joues à quoi ?") + "</strong><span>" + (a ? a.souris.dpi + " DPI · mode " + MODE_NOM[a.pc.mode] + " · " + (a.casque.preset || "égaliseur perso") : "Choisis ton jeu : la souris, le clavier, le casque et le PC se règlent en un clic.") + "</span></span>" +
        '<span class="promo-go">' + (a ? "Changer de jeu " : "Choisir mon jeu ") + T1AS.icon("back", "flip") + "</span></a>";
    }
  };

  chargerConfigs();
});
