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
    { id: "travail", nom: "Travail & stream" },
    { id: "perso", nom: "Mes configs" }
  ];
  var CONFIGS = [
    { id: "cs2", nom: "Counter-Strike 2", court: "CS2", cat: "fps", cover: ["#f59e0b", "#3b2203"], rgb: "#f59e0b",
      desc: "Précision maximale pour tenir les angles et faire des one-taps.",
      pourquoi: ["400 DPI et une sensibilité de 2 : le standard des pros pour viser au bras.", "Rapid Trigger à 0,1 mm pour des counter-strafes instantanés.", "Son stéréo et égaliseur FPS : les pas ressortent sans écho artificiel."],
      pc: { mode: "turbo" }, souris: { dpi: 400, sens: 2, poll: "4000", angle: false, motion: false },
      clavier: { actuation: .4, rapid: true, sens: .1, snap: true, effet: "static", win: true }, casque: { preset: "FPS", surround: false, nr: "fort" } },
    { id: "valorant", nom: "Valorant", court: "VAL", cat: "fps", cover: ["#ff4655", "#3d0a10"], rgb: "#ff4655",
      desc: "Réglages compétitifs pour les duels et les peeks rapides.",
      pourquoi: ["800 DPI × 0,35 = 280 eDPI, dans la moyenne des joueurs Radiant.", "Snap Tap : la dernière direction gagne, ton personnage s'arrête net pour tirer.", "8000 Hz sur la souris pour un suivi ultra fluide sur écran 240 Hz."],
      pc: { mode: "turbo" }, souris: { dpi: 800, sens: .35, poll: "8000", angle: false, motion: false },
      clavier: { actuation: .3, rapid: true, sens: .05, snap: true, effet: "static", win: true }, casque: { preset: "FPS", surround: false, nr: "fort" } },
    { id: "apex", nom: "Apex Legends", court: "APX", cat: "br", cover: ["#f97316", "#3a1405"], rgb: "#f97316",
      desc: "Du tracking et des combats à longue distance sur grandes maps.",
      pourquoi: ["Motion Sync activé pour un tracking plus régulier pendant les sprays.", "Son 7.1 pour repérer les escouades autour de toi.", "Mode Performance : beaucoup d'images par seconde sans faire hurler les ventilos."],
      pc: { mode: "performance" }, souris: { dpi: 800, sens: 1.6, poll: "4000", angle: false, motion: true },
      clavier: { actuation: .8, rapid: true, sens: .2, snap: false, effet: "static", win: true }, casque: { preset: "FPS", surround: true, nr: "leger" } },
    { id: "fortnite", nom: "Fortnite", court: "FN", cat: "br", cover: ["#8b5cf6", "#1e0b45"], rgb: "#8b5cf6",
      desc: "Construction rapide et édition : chaque milliseconde compte.",
      pourquoi: ["Activation à 1 mm : les touches de construction réagissent tout de suite.", "Rapid Trigger pour spammer les éditions sans rater d'appui.", "Éclairage vague pour l'ambiance, ça ne coûte rien en performance."],
      pc: { mode: "performance" }, souris: { dpi: 800, sens: .08, poll: "4000", angle: false, motion: true },
      clavier: { actuation: 1, rapid: true, sens: .3, snap: false, effet: "wave", win: true }, casque: { preset: "FPS", surround: true, nr: "leger" } },
    { id: "lol", nom: "League of Legends", court: "LoL", cat: "moba", cover: ["#c89b3c", "#0a1a2a"], rgb: "#c89b3c",
      desc: "Beaucoup de clics, de raccourcis et de grands mouvements de caméra.",
      pourquoi: ["1600 DPI : tu traverses l'écran sans lever la souris.", "Activation à 1,5 mm : pas de sort lancé par erreur en effleurant une touche.", "Égaliseur plat pour entendre les annonces et les sorts de façon naturelle."],
      pc: { mode: "performance" }, souris: { dpi: 1600, sens: 1, poll: "1000", angle: false, motion: true },
      clavier: { actuation: 1.5, rapid: false, sens: .3, snap: false, effet: "static", win: true }, casque: { preset: "Plat", surround: false, nr: "leger" } },
    { id: "wow", nom: "World of Warcraft", court: "WoW", cat: "mmo", cover: ["#0ea5e9", "#06233a"], rgb: "#0ea5e9",
      desc: "Des raids de plusieurs heures avec beaucoup de sorts sur le clavier.",
      pourquoi: ["Activation à 2 mm : confortable pour de longues sessions.", "Son 7.1 et égaliseur Films pour profiter des musiques et des ambiances.", "Fais tes macros de rotation dans l'onglet Touches & macros du clavier."],
      pc: { mode: "performance" }, souris: { dpi: 1600, sens: 1, poll: "1000", angle: false, motion: true },
      clavier: { actuation: 2, rapid: false, sens: .3, snap: false, effet: "wave", win: true }, casque: { preset: "Films", surround: true, nr: "leger" } },
    { id: "travail", nom: "Mode travail", court: "PRO", cat: "travail", cover: ["#e2e8f0", "#1e293b"], rgb: "#ffffff",
      desc: "Calme, confortable et prêt pour les visios.",
      pourquoi: ["PC en mode Silencieux : les ventilateurs se font oublier.", "Égaliseur Voix et réduction de bruit forte pour les appels Teams ou Zoom.", "Lampe en lumière du jour, la touche Windows reste active."],
      pc: { mode: "silence" }, souris: { dpi: 1600, sens: 1, poll: "1000", angle: true, motion: true },
      clavier: { actuation: 2, rapid: false, sens: .3, snap: false, effet: "static", win: false }, casque: { preset: "Voix", surround: false, nr: "fort" },
      lampe: { on: true, bright: 70, k: 5600 } },
    { id: "stream", nom: "Streaming", court: "LIVE", cat: "travail", cover: ["#db2777", "#2a0716"], rgb: "#db2777",
      desc: "Joue et parle à ton chat avec une image et un son propres.",
      pourquoi: ["Lampe neutre à 85 % : ton visage est bien éclairé sur la webcam.", "Micro avec réduction de bruit forte : pas de bruit de clavier dans le stream.", "Éclairage en respiration, joli à l'écran sans être agressif."],
      pc: { mode: "performance" }, souris: { dpi: 1600, sens: 1, poll: "2000", angle: false, motion: true },
      clavier: { actuation: 1.5, rapid: false, sens: .3, snap: false, effet: "breath", win: true }, casque: { preset: "Voix", surround: false, nr: "fort" },
      lampe: { on: true, bright: 85, k: 4500 } },
    { id: "films", nom: "Films & séries", court: "CINÉ", cat: "travail", cover: ["#ea580c", "#1c0a03"], rgb: "#ea580c",
      desc: "Ambiance cinéma le soir, sans bruit de ventilation.",
      pourquoi: ["Son 7.1 et égaliseur Films pour les explosions et les dialogues.", "Lampe en lumière bougie à 25 % pour ne pas fatiguer les yeux.", "PC silencieux : tu n'entends que le film."],
      pc: { mode: "silence" }, souris: { dpi: 1600, sens: 1, poll: "1000", angle: true, motion: true },
      clavier: { actuation: 2, rapid: false, sens: .3, snap: false, effet: "breath", win: false }, casque: { preset: "Films", surround: true, nr: "off" },
      lampe: { on: true, bright: 25, k: 2700 } }
  ];
  var MODE_NOM = { silence: "Silencieux", equilibre: "Équilibré", performance: "Performance", turbo: "Turbo" };
  var EFFET_NOM = { static: "Statique", wave: "Vague", breath: "Respiration", spectrum: "Cycle", reactive: "Réactif", off: "Éteint" };
  var COUVS = [["#1a56d6", "#06122e"], ["#16a34a", "#04210f"], ["#7c3aed", "#1a0b3a"], ["#0891b2", "#04212a"]];

  var st = T1AS.store("configs", { active: null, perso: [], filtre: "tous" });
  var S = st.data;
  var choisie = S.active || "valorant", recherche = "", enCours = false;

  function toutes() { return CONFIGS.concat(S.perso); }
  function trouver(id) { return toutes().filter(function (c) { return c.id === id; })[0]; }
  function chiffre(n) { return String(n).replace(".", ","); }

  // petite courbe d'égaliseur pour la carte du casque
  function miniEq(eq) {
    var W = 120, H = 34, pts = eq.map(function (v, i) { return [(W - 4) * i / 9 + 2, H / 2 - v * (H / 2 - 3) / 12]; });
    return '<svg class="mini-eq" viewBox="0 0 ' + W + " " + H + '" aria-hidden="true"><line x1="0" x2="' + W + '" y1="' + H / 2 + '" y2="' + H / 2 + '"/><polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '"/></svg>';
  }
  function eqDe(c) { return c.casque.eq || (D.casque.PRESETS[c.casque.preset] || D.casque.PRESETS.Plat); }

  // ---------- Couverture d'un jeu (dessin abstrait, pas de vrai logo de jeu) ----------
  function couverture(c, grand) {
    var ic = { fps: "target", br: "layers", moba: "gamepad", mmo: "sparkle", travail: "cpu", perso: "save" }[c.cat] || "gamepad";
    return '<div class="cover' + (grand ? " big" : "") + '" style="--c1:' + c.cover[0] + ";--c2:" + c.cover[1] + '" aria-hidden="true">' +
      '<span class="cover-lines"></span><span class="cover-court">' + echap(c.court) + "</span>" + T1AS.icon(ic, "cover-ic") + "</div>";
  }

  // ---------- Liste ----------
  function rendreFiltres() {
    $("#cfg-filtres").innerHTML = CATS.map(function (c) {
      var n = c.id === "tous" ? toutes().length : toutes().filter(function (x) { return x.cat === c.id; }).length;
      return '<button type="button" data-f="' + c.id + '" aria-pressed="' + (S.filtre === c.id) + '">' + c.nom + " <span>" + n + "</span></button>";
    }).join("");
  }
  function visibles() {
    var q = recherche.trim().toLowerCase();
    return toutes().filter(function (c) {
      return (S.filtre === "tous" || c.cat === S.filtre) && (!q || (c.nom + " " + c.court + " " + c.cat).toLowerCase().indexOf(q) !== -1);
    });
  }
  function rendreGrille() {
    var l = visibles();
    $("#cfg-grid").innerHTML = l.length ? l.map(function (c, i) {
      return '<li style="--i:' + i + '"><button type="button" class="cfg-card' + (c.id === S.active ? " is-active" : "") + '" data-id="' + c.id + '" aria-pressed="' + (c.id === choisie) + '">' +
        couverture(c) +
        '<span class="cfg-body"><span class="cfg-cat">' + echap((CATS.filter(function (x) { return x.id === c.cat; })[0] || {}).nom) + "</span>" +
        "<strong>" + echap(c.nom) + "</strong>" +
        '<span class="cfg-chips"><span>' + c.souris.dpi + " DPI</span><span>" + MODE_NOM[c.pc.mode] + "</span><span>" + echap(c.casque.preset || "Perso") + "</span></span></span>" +
        (c.id === S.active ? '<span class="cfg-badge">' + T1AS.icon("check") + "Active</span>" : "") +
        "</button></li>";
    }).join("") : '<li class="cfg-empty">' + (S.filtre === "perso" ? "Tu n'as pas encore de config perso. Règle tes appareils puis clique sur « Enregistrer mes réglages » à droite." : "Aucune config ne correspond.") + "</li>";
  }

  // ---------- Détail ----------
  function ligne(dev, icon, nom, valeurs, extra) {
    var ok = D[dev] && (!D[dev].present || D[dev].present());
    return '<li class="cfg-row" data-dev="' + dev + '"' + (ok ? "" : ' data-absent="1"') + '>' +
      '<label class="cfg-check"><input type="checkbox" ' + (ok ? "checked" : "disabled") + ' data-inc="' + dev + '"><span class="sr-only">Appliquer à ' + nom + "</span></label>" +
      '<span class="cfg-row-ic">' + T1AS.icon(icon) + "</span>" +
      '<span class="cfg-row-txt"><strong>' + nom + "</strong><span>" + (ok ? valeurs : "Pas connectée · ajoute-la depuis Mes appareils") + "</span></span>" + (ok && extra ? extra : "") +
      '<span class="cfg-state" aria-hidden="true"></span></li>';
  }
  function rendreDetail() {
    var c = trouver(choisie) || CONFIGS[0];
    var edpi = Math.round(c.souris.dpi * c.souris.sens);
    $("#cfg-detail").innerHTML =
      couverture(c, true) +
      '<div class="cfg-d-head"><div><p class="kicker">' + echap((CATS.filter(function (x) { return x.id === c.cat; })[0] || {}).nom) + "</p><h2 id=\"cfg-d-titre\">" + echap(c.nom) + "</h2></div>" +
      (c.id === S.active ? '<span class="cfg-badge static">' + T1AS.icon("check") + "Active</span>" : "") + "</div>" +
      '<p class="cfg-desc">' + echap(c.desc) + "</p>" +
      (c.pourquoi ? '<ul class="cfg-why">' + c.pourquoi.map(function (p) { return "<li>" + echap(p) + "</li>"; }).join("") + "</ul>" : "") +
      '<h3 class="cfg-h">Ce qui va changer</h3>' +
      '<ul class="cfg-rows">' +
      ligne("pc", "gauge", "PC T1AS Vortex", "Mode " + MODE_NOM[c.pc.mode]) +
      ligne("souris", "mouse", "Souris Glide Pro", c.souris.dpi + " DPI · " + c.souris.poll + " Hz · eDPI " + edpi + (c.souris.motion ? " · Motion Sync" : "")) +
      ligne("clavier", "keys", "Clavier Strike 60 HE", "Activation " + chiffre(c.clavier.actuation) + " mm" + (c.clavier.rapid ? " · Rapid Trigger " + chiffre(c.clavier.sens) + " mm" : "") + (c.clavier.snap ? " · Snap Tap" : "") + " · " + (c.clavier.win ? "Windows bloquée" : "Windows active")) +
      ligne("casque", "audio", "Casque Aura Wireless", "Égaliseur " + echap(c.casque.preset || "perso") + " · " + (c.casque.surround ? "7.1" : "stéréo") + " · antibruit " + { off: "désactivé", leger: "léger", fort: "fort" }[c.casque.nr], miniEq(eqDe(c))) +
      ligne("pc", "light", "Éclairage de tout le setup", "Couleur " + c.rgb.toUpperCase() + " · effet clavier " + EFFET_NOM[c.clavier.effet], '<span class="cfg-dot" style="--c:' + c.rgb + '"></span>').replace('data-dev="pc"', 'data-dev="rgb"').replace('data-inc="pc"', 'data-inc="rgb"') +
      (c.lampe ? ligne("lampe", "lamp", "Lampe Beam", c.lampe.on ? c.lampe.bright + " % · " + c.lampe.k + " K" : "Éteinte") : "") +
      "</ul>" +
      '<div class="cfg-actions">' +
      '<button type="button" class="app-btn primary big" id="cfg-apply">' + T1AS.icon("bolt") + "<span>" + (c.id === S.active ? "Réappliquer" : "Appliquer à mes appareils") + "</span></button>" +
      (c.cat === "perso" ? '<button type="button" class="app-btn danger" id="cfg-del">' + T1AS.icon("trash") + "<span>Supprimer</span></button>" : "") +
      "</div>" +
      '<p class="cfg-msg" id="cfg-msg" role="status" aria-live="polite"></p>';
  }

  function rendreActive() {
    var a = trouver(S.active);
    $("#cfg-active").innerHTML = a ? '<span class="cfg-dot" style="--c:' + a.rgb + '"></span>Config active <strong>' + echap(a.nom) + "</strong>" : "Aucune config appliquée";
  }
  function rendre() { rendreFiltres(); rendreGrille(); rendreDetail(); rendreActive(); }

  // ---------- Appliquer (appareil par appareil, avec une petite animation) ----------
  function appliquer() {
    if (enCours) return;
    var c = trouver(choisie); if (!c) return;
    var inc = {};
    $$("#cfg-detail [data-inc]").forEach(function (i) { inc[i.getAttribute("data-inc")] = i.checked && !i.disabled; });
    var etapes = [];
    if (inc.pc) etapes.push(["pc", function () { D.pc.appliquer(c.pc, inc.rgb ? c.rgb : null); }]);
    else if (inc.rgb) etapes.push(["pc", function () { D.pc.appliquer({}, c.rgb); }]);
    if (inc.souris) etapes.push(["souris", function () { D.souris.appliquer(c.souris, inc.rgb ? c.rgb : null); }]);
    if (inc.clavier) etapes.push(["clavier", function () { D.clavier.appliquer(c.clavier, inc.rgb ? c.rgb : null); }]);
    if (inc.casque) etapes.push(["casque", function () { D.casque.appliquer(c.casque, inc.rgb ? c.rgb : null); }]);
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

  // ---------- Enregistrer mes réglages actuels ----------
  function enregistrer() {
    var nom = $("#cfg-new-nom").value.trim();
    if (!nom) { $("#cfg-new-msg").textContent = "Donne un nom à ta config."; $("#cfg-new-nom").focus(); return; }
    var pc = D.pc.etat(), so = D.souris.etat(), cl = D.clavier.etat(), ca = D.casque.etat();
    var c = {
      id: "perso-" + Date.now(), nom: nom, court: nom.replace(/[^A-Za-z0-9À-ÿ ]/g, "").split(" ").map(function (m) { return m.charAt(0); }).join("").slice(0, 3).toUpperCase() || "MOI",
      cat: "perso", cover: COUVS[S.perso.length % COUVS.length], rgb: cl.rgb,
      desc: "Ta config, enregistrée à partir de tes réglages du " + new Date().toLocaleDateString("fr-CH") + ".",
      pc: { mode: pc.mode }, souris: { dpi: so.dpi, sens: so.sens, poll: so.poll, angle: so.angle, motion: so.motion },
      clavier: { actuation: cl.actuation, rapid: cl.rapid, sens: cl.sens, snap: cl.snap, effet: cl.effet, win: cl.win },
      casque: { preset: ca.preset, eq: ca.eq, surround: ca.surround, nr: ca.nr }
    };
    if (D.lampe.present()) c.lampe = D.lampe.etat();
    S.perso.push(c); S.filtre = "perso"; choisie = c.id; st.save();
    $("#cfg-new-nom").value = ""; $("#cfg-new-msg").textContent = "";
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
      return '<a href="#configs" class="promo promo-cfg"' + (a ? ' style="--c1:' + a.cover[0] + ";--c2:" + a.cover[1] + '"' : "") + ">" +
        '<span class="promo-ic">' + T1AS.icon("gamepad") + "</span>" +
        '<span class="promo-txt"><span class="promo-k">Config de jeu</span><strong>' + (a ? echap(a.nom) : "Aucune config active") + "</strong><span>" + (a ? a.souris.dpi + " DPI · mode " + MODE_NOM[a.pc.mode] + " · " + (a.casque.preset || "égaliseur perso") : "CS2, Valorant, LoL, WoW, travail… un clic et tout est réglé") + "</span></span>" +
        '<span class="promo-go">Changer ' + T1AS.icon("back", "flip") + "</span></a>";
    }
  };
});
