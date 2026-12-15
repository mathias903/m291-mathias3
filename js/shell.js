// =========================================================
// T1AS Control · structure de l'appli
// navigation (#accueil, #clavier/eclairage…), page d'accueil
// avec les cartes des appareils, menu, couleur d'accent
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = T1AS.$, $$ = T1AS.$$, echap = T1AS.echap;
  var shell = T1AS.store("shell", { vue: "grille", accent: "bleu" });

  // ---------- Couleur d'accent de l'appli ----------
  var ACCENTS = {
    bleu: ["#1a56d6", "#8fb4ff", "Bleu T1AS"], cyan: ["#0e7490", "#67e8f9", "Cyan"], violet: ["#6d28d9", "#c4b5fd", "Violet"],
    rose: ["#be185d", "#f9a8d4", "Rose"], vert: ["#15803d", "#86efac", "Vert"], orange: ["#c2410c", "#fdba74", "Orange"]
  };
  function appliquerAccent() {
    var a = ACCENTS[shell.data.accent] || ACCENTS.bleu;
    document.documentElement.style.setProperty("--accent", a[0]);
    document.documentElement.style.setProperty("--accent-2", a[1]);
  }
  $("#set-accent").innerHTML = "<legend>Couleur de l'appli</legend>" + Object.keys(ACCENTS).map(function (k) {
    return '<input type="radio" name="accent" id="ac-' + k + '" value="' + k + '"><label for="ac-' + k + '" style="--c:' + ACCENTS[k][0] + '"><span class="sr-only">' + ACCENTS[k][2] + "</span></label>";
  }).join("");
  $("#set-accent").addEventListener("change", function (e) { shell.data.accent = e.target.value; shell.save(); appliquerAccent(); T1AS.annoncer("Couleur " + ACCENTS[e.target.value][2]); });
  appliquerAccent();

  // ---------- Appareils connectés ----------
  function appareils() {
    return Object.keys(T1AS.devices).map(function (k) { return T1AS.devices[k]; })
      .filter(function (d) { return !d.present || d.present(); })
      .sort(function (a, b) { return a.ordre - b.ordre; });
  }

  // ---------- Page d'accueil ----------
  function rendreAccueil() {
    var liste = appareils();
    $("#home-promos").innerHTML = T1AS.configs ? T1AS.configs.banniere() : "";       // la tâche principale, en haut
    $("#home-news").innerHTML = T1AS.boutique ? T1AS.boutique.banniere() : "";       // les nouveautés, sous les appareils
    $("#home-count").textContent = liste.length + " appareils connectés";
    $("#devices").className = "devices " + shell.data.vue;
    $$("#view-toggle button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-v") === shell.data.vue)); });
    $("#devices").innerHTML = liste.map(function (d, i) {
      var c = d.couleur ? d.couleur() : "#2f6fee";
      return '<article class="dcard dcard-' + d.id + '" style="--dc:' + c + ";--i:" + i + '">' +
        '<div class="dcard-top"><div><p class="dcard-type">' + echap(d.type) + '</p><h2><a href="#' + d.id + "/" + d.sections[0].id + '" class="dcard-link">' + echap(d.nom) + "</a></h2></div></div>" +
        '<p class="dcard-meta">' + d.meta() + "</p>" +
        '<div class="dcard-visual">' + d.vignette() + "</div>" +
        '<div class="dcard-actions">' + d.sections.map(function (s) {
          return '<a href="#' + d.id + "/" + s.id + '" class="dcard-btn" title="' + echap(s.nom) + '">' + T1AS.icon(s.icon) + '<span class="sr-only">' + echap(d.nom) + " : " + echap(s.nom) + "</span></a>";
        }).join("") + "</div></article>";
    }).join("") +
      '<button type="button" class="dcard add-card" id="scan" style="--i:' + liste.length + '">' + T1AS.icon("plus") + "<strong>Ajouter un appareil</strong><span>Branche ou allume un appareil T1AS</span></button>";
    if (T1AS.devices.pc && T1AS.devices.pc.rafraichir) T1AS.devices.pc.rafraichir();
  }
  $("#view-toggle").addEventListener("click", function (e) {
    var b = e.target.closest("[data-v]"); if (!b) return;
    shell.data.vue = b.getAttribute("data-v"); shell.save(); rendreAccueil();
    $('#view-toggle [data-v="' + shell.data.vue + '"]').focus();
  });
  // les petites infos des cartes (températures, batterie) restent à jour
  setInterval(function () {
    if ($("#page-accueil").hidden) return;
    appareils().forEach(function (d) { var m = $(".dcard-" + d.id + " .dcard-meta"); if (m) m.innerHTML = d.meta(); });
  }, 2000);

  // la bannière « Config de jeu » attend que data.json soit chargé
  document.addEventListener("configs-chargees", function () { if (!$("#page-accueil").hidden) rendreAccueil(); });

  // ---------- Recherche d'un nouvel appareil ----------
  var modal = $("#scan-modal");
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#scan")) return;
    var lampe = T1AS.devices.lampe, deja = lampe.present();
    modal.hidden = false;
    $("#scan-titre").textContent = "Recherche d'appareils…";
    $("#scan-texte").textContent = "Branche ton appareil T1AS ou allume-le.";
    $("#scan-add").hidden = true;
    $("#scan-close").focus();
    setTimeout(function () {
      if (modal.hidden) return;
      $("#scan-titre").textContent = deja ? "Aucun nouvel appareil" : "1 appareil trouvé";
      $("#scan-texte").innerHTML = deja ? "Tous tes appareils T1AS sont déjà connectés." : '<span class="found">' + T1AS.icon("lamp") + " T1AS Beam · lampe de streaming</span>";
      $("#scan-add").hidden = deja;
      if (!deja) $("#scan-add").focus();
    }, T1AS.calme ? 300 : 2400);
  });
  $("#scan-add").addEventListener("click", function () {
    T1AS.devices.lampe.ajouter(); modal.hidden = true;
    T1AS.toast("<strong>T1AS Beam</strong> ajoutée à tes appareils");
    location.hash = "#lampe/lumiere";
  });
  function fermerScan() { modal.hidden = true; var s = $("#scan"); if (s) s.focus(); }
  $("#scan-close").addEventListener("click", fermerScan);
  modal.addEventListener("keydown", function (e) { if (e.key === "Escape") fermerScan(); });

  // ---------- Menu principal ----------
  var menuBtn = $("#menu-btn"), drawer = $("#drawer");
  function menu(ouvrir) {
    drawer.hidden = !ouvrir; menuBtn.setAttribute("aria-expanded", String(ouvrir));
    if (ouvrir) $("a", drawer).focus();
  }
  menuBtn.addEventListener("click", function () { menu(drawer.hidden); });
  drawer.addEventListener("keydown", function (e) { if (e.key === "Escape") { menu(false); menuBtn.focus(); } });
  drawer.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  document.addEventListener("click", function (e) { if (!drawer.hidden && !e.target.closest("#drawer") && !e.target.closest("#menu-btn")) menu(false); });

  // ---------- Navigation ----------
  var precedent = null;
  function route() {
    var h = location.hash.replace("#", "") || "accueil";
    var p = h.split("/"), dev = T1AS.devices[p[0]];
    var page = dev && (!dev.present || dev.present()) ? "appareil" : ["profils", "parametres", "configs", "nouveautes"].indexOf(p[0]) !== -1 ? p[0] : "accueil";
    if (precedent && precedent.quitter && precedent !== dev) precedent.quitter();
    ["accueil", "appareil", "profils", "parametres", "configs", "nouveautes"].forEach(function (n) { $("#page-" + n).hidden = n !== page; });
    $$("#drawer a").forEach(function (a) {
      var cible = a.getAttribute("href").slice(1);
      if (cible === page || (cible === "accueil" && page === "appareil")) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    var titre = "Mes appareils", focusEl = $("#h-accueil");
    if (page === "accueil") rendreAccueil();
    if (page === "appareil") {
      var sec = dev.sections.filter(function (s) { return s.id === p[1]; })[0] || dev.sections[0];
      $("#dev-name").textContent = dev.nom;
      $("#dev-infos").textContent = dev.infos || "";
      $("#dev-meta").innerHTML = dev.meta();
      $("#page-appareil").style.setProperty("--dc", dev.couleur ? dev.couleur() : "var(--accent)");
      $("#rail").innerHTML = dev.sections.map(function (s) {
        return '<a href="#' + dev.id + "/" + s.id + '"' + (s === sec ? ' aria-current="page"' : "") + ">" + T1AS.icon(s.icon) + "<span>" + echap(s.nom) + "</span></a>";
      }).join("");
      $$(".dview").forEach(function (v) { v.hidden = v.id !== sec.vue; });
      if (dev.show) dev.show(sec.id);
      titre = sec.nom + " · " + dev.nom;
      focusEl = $("#" + sec.vue + " h2") || $("#dev-name");
    }
    if (page === "profils") { titre = "Profils PC"; focusEl = $("#h-profils"); }
    if (page === "configs") { titre = "Configs de jeu"; focusEl = $("#h-configs"); T1AS.configs.show(); }
    if (page === "nouveautes") { titre = "Nouveautés"; focusEl = $("#h-nouveautes"); T1AS.boutique.show(); }
    if (page === "parametres") { titre = "Paramètres"; focusEl = $("#h-parametres"); T1AS.cocherSwatch("accent", shell.data.accent); }
    document.title = titre + " · T1AS Control";
    precedent = dev || null;
    return focusEl;
  }
  // les infos en haut de la page de l'appareil suivent les réglages
  function majMeta() { if (!$("#page-appareil").hidden && precedent) $("#dev-meta").innerHTML = precedent.meta(); }
  ["input", "change", "click"].forEach(function (t) { document.addEventListener(t, function () { setTimeout(majMeta, 0); }); });
  setInterval(majMeta, 2000);
  window.addEventListener("hashchange", function () {
    var f = route();
    window.scrollTo(0, 0);
    if (f) { f.setAttribute("tabindex", "-1"); f.focus({ preventScroll: true }); }
  });
  route();
});
