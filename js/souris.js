// =========================================================
// T1AS Control · souris T1AS Glide Pro (sans fil)
// DPI, boutons, éclairage, batterie, test du capteur
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = T1AS.$, $$ = T1AS.$$, vis = T1AS.vis, echap = T1AS.echap;

  var st = T1AS.store("souris", {
    niveaux: [{ v: 400, c: "#ff3b30" }, { v: 800, c: "#f97316" }, { v: 1600, c: "#2f6fee" }, { v: 3200, c: "#22c55e" }],
    actif: 1, shift: 400, poll: "2000", lod: "1", angle: false, motion: true, sens: .35,
    boutons: { avant: { type: "media", val: "Couper le micro" } },
    couleur: "#2f6fee", effet: "breath", bright: 70, speed: 40, eco: true,
    veille: 5, connexion: "24", batterie: 82
  });
  var S = st.data;
  function sauver() { st.save(); }
  var BOUTONS = { gauche: "Clic gauche", droit: "Clic droit", molette: "Clic de la molette", dpi: "Bouton DPI", avant: "Bouton avant", arriere: "Bouton arrière" };
  var DEFAUT = { gauche: "Clic gauche", droit: "Clic droit", molette: "Clic du milieu", dpi: "DPI suivant", avant: "Page suivante", arriere: "Page précédente" };

  function dessin(extra) {
    var o = { couleur: S.couleur, effet: S.effet, bright: S.bright, dpiCouleurs: S.niveaux.map(function (n) { return n.c; }), dpiActif: S.actif };
    Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
    return vis.souris(o);
  }

  // =======================================================
  // 1. DPI
  // =======================================================
  function rendreDpi(focusSel) {
    $("#ms-dpi-view").innerHTML = dessin();
    var n = S.niveaux[S.actif];
    $("#ms-dpi-big").innerHTML = n.v + " <small>DPI</small>";
    $("#ms-dpi-big").style.setProperty("--c", n.c);
    var big = $("#ms-dpi-big"); big.classList.remove("flash"); void big.offsetWidth; big.classList.add("flash");
    $("#ms-levels").innerHTML = S.niveaux.map(function (l, i) {
      return '<li class="' + (i === S.actif ? "on" : "") + '">' +
        '<input type="radio" name="ms-lvl" id="ms-lvl-' + i + '" value="' + i + '"' + (i === S.actif ? " checked" : "") + '><label for="ms-lvl-' + i + '"><span class="lvl-dot" style="--c:' + l.c + '"></span>Niveau ' + (i + 1) + "</label>" +
        '<label class="sr-only" for="ms-v-' + i + '">Valeur du niveau ' + (i + 1) + '</label><input class="app-input num" type="number" id="ms-v-' + i + '" data-i="' + i + '" min="100" max="26000" step="50" value="' + l.v + '">' +
        '<label class="sr-only" for="ms-c-' + i + '">Couleur du niveau ' + (i + 1) + '</label><input class="color-dot" type="color" id="ms-c-' + i + '" data-i="' + i + '" value="' + l.c + '">' +
        '<button type="button" class="icon-only" data-del="' + i + '"' + (S.niveaux.length < 2 ? " disabled" : "") + ">" + T1AS.icon("trash") + '<span class="sr-only">Supprimer le niveau ' + (i + 1) + "</span></button></li>";
    }).join("");
    $("#ms-add").disabled = S.niveaux.length >= 5;
    $("#ms-slider").value = n.v; $("#ms-slider-out").textContent = n.v + " DPI";
    $("#ms-shift").value = S.shift; $("#ms-shift-out").textContent = S.shift + " DPI";
    $('[name="ms-poll"][value="' + S.poll + '"]').checked = true;
    $('[name="ms-lod"][value="' + S.lod + '"]').checked = true;
    $("#ms-angle").checked = S.angle; $("#ms-motion").checked = S.motion;
    $("#ms-sens").value = S.sens;
    calculEdpi();
    if (focusSel) { var f = $(focusSel); if (f) f.focus(); }
  }
  function calculEdpi() {
    var e = Math.round(S.niveaux[S.actif].v * S.sens);
    $("#ms-edpi").textContent = e;
    // distance pour un 360° dans un jeu type Valorant/CS (0,07° par unité)
    var cm = 360 / (S.sens * 0.07 * S.niveaux[S.actif].v) * 2.54;
    $("#ms-cm360").textContent = cm.toFixed(1).replace(".", ",") + " cm";
    $("#ms-profil-jeu").textContent = e < 250 ? "très lente, précise (snipers)" : e < 450 ? "lente, idéale en FPS tactique" : e < 900 ? "moyenne, polyvalente" : "rapide, nerveuse";
  }
  $("#ms-levels").addEventListener("change", function (e) {
    var t = e.target;
    if (t.name === "ms-lvl") { S.actif = Number(t.value); sauver(); rendreDpi("#ms-lvl-" + S.actif); T1AS.annoncer("Niveau " + (S.actif + 1) + ", " + S.niveaux[S.actif].v + " DPI"); }
    if (t.type === "number") { S.niveaux[t.getAttribute("data-i")].v = T1AS.clamp(Math.round(Number(t.value) / 50) * 50 || 100, 100, 26000); sauver(); rendreDpi("#" + t.id); }
  });
  $("#ms-levels").addEventListener("input", function (e) {
    if (e.target.type === "color") { S.niveaux[e.target.getAttribute("data-i")].c = e.target.value; sauver(); $("#ms-dpi-view").innerHTML = dessin(); }
  });
  $("#ms-levels").addEventListener("click", function (e) {
    var b = e.target.closest("[data-del]"); if (!b || S.niveaux.length < 2) return;
    var i = Number(b.getAttribute("data-del"));
    S.niveaux.splice(i, 1); S.actif = Math.min(S.actif, S.niveaux.length - 1); sauver(); rendreDpi("#ms-add");
    T1AS.annoncer("Niveau supprimé");
  });
  $("#ms-add").addEventListener("click", function () {
    var last = S.niveaux[S.niveaux.length - 1];
    S.niveaux.push({ v: Math.min(26000, last.v * 2), c: T1AS.COULEURS[S.niveaux.length + 2][0] });
    S.actif = S.niveaux.length - 1; sauver(); rendreDpi("#ms-lvl-" + S.actif);
    T1AS.annoncer("Niveau " + S.niveaux.length + " ajouté");
  });
  $("#ms-slider").addEventListener("input", function (e) {
    S.niveaux[S.actif].v = Number(e.target.value); sauver();
    $("#ms-slider-out").textContent = e.target.value + " DPI";
    $("#ms-dpi-big").innerHTML = e.target.value + " <small>DPI</small>";
    var inp = $("#ms-v-" + S.actif); if (inp) inp.value = e.target.value;
    calculEdpi();
  });
  $("#ms-shift").addEventListener("input", function (e) { S.shift = Number(e.target.value); $("#ms-shift-out").textContent = S.shift + " DPI"; sauver(); });
  $("#ms-poll-set").addEventListener("change", function (e) { S.poll = e.target.value; sauver(); rendreBatterie(); });
  $("#ms-lod-set").addEventListener("change", function (e) { S.lod = e.target.value; sauver(); });
  $("#ms-angle").addEventListener("change", function (e) { S.angle = e.target.checked; sauver(); });
  $("#ms-motion").addEventListener("change", function (e) { S.motion = e.target.checked; sauver(); });
  $("#ms-sens").addEventListener("input", function (e) { S.sens = Number(e.target.value) || .01; sauver(); calculEdpi(); });

  // =======================================================
  // 2. Boutons
  // =======================================================
  var choisi = "avant";
  function rendreBoutons(focus) {
    $("#ms-btn-view").innerHTML = dessin({ interactif: true, selection: choisi });
    $$("#ms-btn-view .mzone").forEach(function (z) { z.tabIndex = z.getAttribute("data-btn") === choisi ? 0 : -1; });
    if (focus) { var f = $('#ms-btn-view [data-btn="' + choisi + '"]'); if (f) f.focus(); }
    $("#ms-btn-name").textContent = BOUTONS[choisi];
    $("#ms-btn-def").textContent = "Par défaut : " + DEFAUT[choisi];
    T1AS.editeurAction({
      conteneur: $("#ms-btn-editor"), souris: true, verrou: choisi === "gauche",
      action: S.boutons[choisi],
      onChange: function (a) {
        if (a.type === "defaut") delete S.boutons[choisi]; else S.boutons[choisi] = a;
        sauver(); rendreListe(); T1AS.annoncer(BOUTONS[choisi] + " : " + T1AS.texteAction(a));
      }
    });
    rendreListe();
  }
  function rendreListe() {
    $("#ms-btn-list").innerHTML = Object.keys(BOUTONS).map(function (b) {
      var a = S.boutons[b];
      return '<li class="' + (a ? "custom" : "") + '"><button type="button" data-pick="' + b + '" aria-pressed="' + (b === choisi) + '"><span>' + BOUTONS[b] + "</span><b>" + echap(a ? T1AS.texteAction(a) : DEFAUT[b]) + "</b></button></li>";
    }).join("");
  }
  function choisir(b, focus) { choisi = b; rendreBoutons(focus); }
  $("#ms-btn-view").addEventListener("click", function (e) { var z = e.target.closest("[data-btn]"); if (z) choisir(z.getAttribute("data-btn"), true); });
  $("#ms-btn-view").addEventListener("keydown", function (e) {
    var z = e.target.closest("[data-btn]"); if (!z) return;
    var ordre = Object.keys(BOUTONS), i = ordre.indexOf(z.getAttribute("data-btn"));
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choisir(ordre[i], true); }
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); choisir(ordre[(i + 1) % ordre.length], true); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); choisir(ordre[(i - 1 + ordre.length) % ordre.length], true); }
  });
  $("#ms-btn-list").addEventListener("click", function (e) { var b = e.target.closest("[data-pick]"); if (b) { choisir(b.getAttribute("data-pick")); $('#ms-btn-list [data-pick="' + choisi + '"]').focus(); } });

  // =======================================================
  // 3. Éclairage
  // =======================================================
  function rendreEclairage() {
    $("#ms-light-view").innerHTML = dessin();
    $("#ms-light-view").style.setProperty("--speed", (5.5 - S.speed / 100 * 4.5).toFixed(2) + "s");
    T1AS.cocherSwatch("ms-col", S.couleur); $("#ms-col-custom").value = S.couleur;
    $("#ms-effet").value = S.effet;
    $("#ms-bright").value = S.bright; $("#ms-bright-out").textContent = S.bright + " %";
    $("#ms-speed").value = S.speed; $("#ms-speed-out").textContent = S.speed + " %";
    $("#ms-speed").disabled = S.effet === "static" || S.effet === "off";
    $("#ms-eco").checked = S.eco;
    $("#ms-light-auto").textContent = autonomie().toFixed(0) + " h";
  }
  $("#ms-col").addEventListener("change", function (e) { S.couleur = e.target.value; sauver(); rendreEclairage(); $('[name="ms-col"]:checked').focus(); });
  $("#ms-col-custom").addEventListener("input", function (e) { S.couleur = e.target.value; sauver(); rendreEclairage(); });
  $("#ms-effet").addEventListener("change", function (e) { S.effet = e.target.value; sauver(); rendreEclairage(); });
  $("#ms-bright").addEventListener("input", function (e) { S.bright = Number(e.target.value); sauver(); rendreEclairage(); $("#ms-bright").focus(); });
  $("#ms-speed").addEventListener("input", function (e) { S.speed = Number(e.target.value); sauver(); rendreEclairage(); $("#ms-speed").focus(); });
  $("#ms-eco").addEventListener("change", function (e) { S.eco = e.target.checked; sauver(); });

  // =======================================================
  // 4. Batterie et connexion
  // =======================================================
  function autonomie() {
    var fPoll = { "1000": 1, "2000": .82, "4000": .62, "8000": .45 }[S.poll];
    var fRgb = S.effet === "off" ? 1 : 1 - .38 * S.bright / 100;
    var fCo = S.connexion === "bt" ? 1.6 : 1;
    return 95 * fPoll * fRgb * fCo;
  }
  function rendreBatterie() {
    var tot = autonomie(), reste = tot * S.batterie / 100;
    $("#ms-batt-pct").textContent = S.batterie + " %";
    $("#ms-batt-ring").style.strokeDashoffset = (326.7 * (1 - S.batterie / 100)).toFixed(1);
    $("#ms-batt-left").textContent = Math.floor(reste) + " h " + String(Math.round((reste % 1) * 60)).padStart(2, "0");
    $("#ms-batt-total").textContent = Math.round(tot) + " h";
    $("#ms-veille").value = S.veille; $("#ms-veille-out").textContent = S.veille + " min";
    $('[name="ms-co"][value="' + S.connexion + '"]').checked = true;
    var conseils = [];
    if (S.poll === "8000") conseils.push("À 8000 Hz, la batterie dure presque deux fois moins longtemps qu'à 1000 Hz.");
    if (S.effet !== "off" && S.bright > 50) conseils.push("Baisser la luminosité du logo fait gagner plusieurs heures.");
    if (S.connexion === "bt") conseils.push("Le Bluetooth économise la batterie mais ajoute de la latence : à éviter en jeu.");
    $("#ms-batt-tips").innerHTML = conseils.length ? conseils.map(function (c) { return "<li>" + c + "</li>"; }).join("") : "<li>Tes réglages sont déjà économes.</li>";
  }
  $("#ms-veille").addEventListener("input", function (e) { S.veille = Number(e.target.value); sauver(); $("#ms-veille-out").textContent = S.veille + " min"; });
  $("#ms-co-set").addEventListener("change", function (e) { S.connexion = e.target.value; sauver(); rendreBatterie(); T1AS.annoncer(S.connexion === "bt" ? "Bluetooth" : "Sans fil 2,4 gigahertz"); });

  // =======================================================
  // 5. Test du capteur (avec ta vraie souris)
  // =======================================================
  var pad = $("#ms-pad"), ctx = pad.getContext("2d"), points = [], evts = 0, derniers = [], clics = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 }, dernierClic = 0;
  function taillePad() { var r = pad.getBoundingClientRect(); pad.width = r.width * devicePixelRatio; pad.height = r.height * devicePixelRatio; }
  var evtName = "onpointerrawupdate" in window ? "pointerrawupdate" : "pointermove";
  pad.addEventListener(evtName, function (e) {
    var r = pad.getBoundingClientRect(), t = performance.now();
    var x = (e.clientX - r.left) * devicePixelRatio, y = (e.clientY - r.top) * devicePixelRatio;
    var p = points[points.length - 1];
    if (p) {
      var dist = Math.hypot(e.clientX - p.cx, e.clientY - p.cy), dt = (t - p.t) / 1000;
      if (dt > 0) derniers.push(dist / dt);
      if (derniers.length > 12) derniers.shift();
    }
    points.push({ x: x, y: y, t: t, cx: e.clientX, cy: e.clientY });
    evts++;
  });
  pad.addEventListener("pointerleave", function () { points = []; });
  function boucle() {
    if (!pad.offsetParent) return requestAnimationFrame(boucle);
    var now = performance.now();
    points = points.filter(function (p) { return now - p.t < 600; });
    ctx.clearRect(0, 0, pad.width, pad.height);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    for (var i = 1; i < points.length; i++) {
      var a = 1 - (now - points[i].t) / 600;
      ctx.strokeStyle = "rgba(143,180,255," + a.toFixed(2) + ")";
      ctx.lineWidth = 2 + a * 4 * devicePixelRatio;
      ctx.beginPath(); ctx.moveTo(points[i - 1].x, points[i - 1].y); ctx.lineTo(points[i].x, points[i].y); ctx.stroke();
    }
    var last = points[points.length - 1];
    if (last) { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(last.x, last.y, 5 * devicePixelRatio, 0, 7); ctx.fill(); }
    requestAnimationFrame(boucle);
  }
  setInterval(function () {
    if (!pad.offsetParent) return;
    $("#mt-rate").textContent = evts ? evts + " Hz" : "–";
    var v = derniers.length ? derniers.reduce(function (s, x) { return s + x; }, 0) / derniers.length : 0;
    $("#mt-speed").textContent = evts ? Math.round(v / 37.8 * 10) / 10 + " cm/s" : "–";
    evts = 0; if (!points.length) derniers = [];
  }, 1000);
  var NOMS_CLIC = { 0: "gauche", 1: "molette", 2: "droit", 3: "arriere", 4: "avant" };
  pad.addEventListener("mousedown", function (e) {
    e.preventDefault();
    clics[e.button] = (clics[e.button] || 0) + 1;
    var el = $("#mt-c-" + NOMS_CLIC[e.button]); if (el) { el.textContent = clics[e.button]; el.parentNode.classList.remove("bump"); void el.offsetWidth; el.parentNode.classList.add("bump"); }
    var t = performance.now();
    if (e.button === 0) {
      if (t - dernierClic < 400) $("#mt-dbl").textContent = "Double-clic détecté en " + Math.round(t - dernierClic) + " ms";
      dernierClic = t;
    }
    var m = $("#ms-test-mini"); if (m) { m.innerHTML = dessin({ presses: (function () { var p = {}; p[NOMS_CLIC[e.button]] = true; return p; })() }); setTimeout(function () { m.innerHTML = dessin(); }, 180); }
  });
  ["contextmenu", "auxclick"].forEach(function (ev) { pad.addEventListener(ev, function (e) { e.preventDefault(); }); });
  pad.addEventListener("mouseup", function (e) { if (e.button > 2) e.preventDefault(); });
  $("#mt-reset").addEventListener("click", function () { clics = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0 }; ["gauche", "droit", "molette", "avant", "arriere"].forEach(function (n) { $("#mt-c-" + n).textContent = 0; }); $("#mt-dbl").textContent = "–"; });
  window.addEventListener("resize", function () { if (pad.offsetParent) taillePad(); });

  // =======================================================
  // Enregistrement auprès de l'appli
  // =======================================================
  $("#ms-col").innerHTML = "<legend>Couleur</legend>" + T1AS.swatchesHtml("ms-col");
  T1AS.devices.souris = {
    id: "souris", ordre: 3, nom: "T1AS Glide Pro", type: "Souris sans fil",
    infos: "Capteur 26 000 DPI · 60 g · jusqu'à 8000 Hz",
    sections: [
      { id: "dpi", nom: "Sensibilité DPI", icon: "target", vue: "ms-dpi" },
      { id: "boutons", nom: "Boutons", icon: "mouse", vue: "ms-boutons" },
      { id: "eclairage", nom: "Éclairage", icon: "light", vue: "ms-eclairage" },
      { id: "batterie", nom: "Batterie & sans fil", icon: "battery", vue: "ms-batterie" },
      { id: "test", nom: "Test du capteur", icon: "test", vue: "ms-test" }
    ],
    couleur: function () { return S.couleur; },
    batterie: function () { return S.batterie; },
    meta: function () { return T1AS.icon("battery") + "<span>" + S.batterie + " %</span>" + T1AS.icon("wireless") + "<span>" + (S.connexion === "bt" ? "Bluetooth" : "2,4 GHz") + "</span>" + T1AS.icon("target") + "<span>" + S.niveaux[S.actif].v + " DPI</span>"; },
    etat: function () { return { dpi: S.niveaux[S.actif].v, poll: S.poll, angle: S.angle, motion: S.motion, sens: S.sens, rgb: S.couleur }; },
    appliquer: function (c, rgb) {
      if (c.dpi) {
        var i = S.niveaux.map(function (n) { return n.v; }).indexOf(c.dpi);
        if (i === -1) { i = S.actif; S.niveaux[i].v = c.dpi; }
        S.actif = i;
      }
      ["poll", "angle", "motion", "sens"].forEach(function (k) { if (c[k] != null) S[k] = c[k]; });
      if (rgb) S.couleur = rgb;
      sauver();
    },
    vignette: function () { return '<div class="ms-wrap" style="--speed:' + (5.5 - S.speed / 100 * 4.5).toFixed(2) + 's">' + dessin() + "</div>"; },
    show: function (sec) {
      if (sec === "dpi") rendreDpi();
      if (sec === "boutons") rendreBoutons();
      if (sec === "eclairage") rendreEclairage();
      if (sec === "batterie") rendreBatterie();
      if (sec === "test") { $("#ms-test-mini").innerHTML = dessin(); requestAnimationFrame(function () { taillePad(); }); }
    }
  };
  requestAnimationFrame(boucle);
});
