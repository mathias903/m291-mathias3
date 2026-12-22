// =========================================================
// T1AS Control · module du PC T1AS Vortex (performance, ventilation, RGB, capteurs, profils)
// Tout est simulé dans le navigateur : un petit "moteur" calcule
// les températures, la ventilation et les FPS selon tes réglages.
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var status = $("#app-status");
  function annoncer(t) { status.textContent = ""; setTimeout(function () { status.textContent = t; }, 30); }

  // =======================================================
  // 1. Données de base : modes, courbes, zones, jeux
  // =======================================================
  var MODES = {
    silence:     { nom: "Silencieux",  info: "Le plus calme possible",   perf: { cpu: 88,  gpu: 80,  core: 0,   mem: 0 },   courbe: "silencieux" },
    equilibre:   { nom: "Équilibré",   info: "Pour tous les jours",       perf: { cpu: 120, gpu: 100, core: 0,   mem: 0 },   courbe: "equilibre" },
    performance: { nom: "Performance", info: "Pour jouer",                perf: { cpu: 142, gpu: 110, core: 0,   mem: 0 },   courbe: "equilibre" },
    turbo:       { nom: "Turbo",       info: "Overclock léger, max FPS",  perf: { cpu: 162, gpu: 120, core: 150, mem: 500 }, courbe: "agressif" },
    perso:       { nom: "Personnalisé", info: "Tes propres réglages" }
  };
  var TEMPS = [30, 45, 60, 75, 90];                       // abscisses des 5 points de la courbe
  var COURBES = {
    silencieux: [20, 25, 38, 60, 90],
    equilibre:  [25, 35, 55, 75, 100],
    agressif:   [35, 50, 75, 95, 100],
    fixe:       [100, 100, 100, 100, 100]
  };
  var POMPE = { silencieux: [50, 55, 65, 80, 100], equilibre: [60, 65, 75, 90, 100], agressif: [70, 80, 90, 100, 100], fixe: [100, 100, 100, 100, 100] };
  var GROUPES = {
    facade:  { nom: "Ventilateurs façade", source: "gpu", texte: "Suit la température de la carte graphique", maxRpm: 2000 },
    arriere: { nom: "Ventilateur arrière",  source: "cpu", texte: "Suit la température du processeur", maxRpm: 1800 },
    pompe:   { nom: "Pompe watercooling",   source: "cpu", texte: "Suit la température du processeur", maxRpm: 3000 }
  };
  var ZONES = {
    fans:  "Ventilateurs façade",
    pompe: "Pompe watercooling",
    ram:   "Barrettes de RAM",
    cm:    "Carte mère",
    strip: "Bande LED"
  };
  var COULEURS = [["#2f6fee", "Bleu T1AS"], ["#22d3ee", "Cyan"], ["#8b5cf6", "Violet"], ["#ff2d55", "Rouge"], ["#f97316", "Orange"], ["#22c55e", "Vert"], ["#ffffff", "Blanc"]];
  var JEUX = [
    { id: "valorant",  nom: "Valorant",        exe: "VALORANT.exe",       couleur: "#c42b3a", cpu: 55, gpu: 62, fps: 420, ram: 4.1 },
    { id: "cs2",       nom: "Counter-Strike 2", exe: "cs2.exe",            couleur: "#9a5d0c", cpu: 72, gpu: 78, fps: 380, ram: 5.2 },
    { id: "fortnite",  nom: "Fortnite",        exe: "FortniteClient.exe", couleur: "#7b3696", cpu: 52, gpu: 88, fps: 240, ram: 7.4 },
    { id: "cyberpunk", nom: "Cyberpunk 2077",  exe: "Cyberpunk2077.exe",  couleur: "#6f6600", cpu: 64, gpu: 99, fps: 110, ram: 11.8 },
    { id: "minecraft", nom: "Minecraft",       exe: "javaw.exe",          couleur: "#3f6b1f", cpu: 38, gpu: 45, fps: 300, ram: 3.6 },
    { id: "obs",       nom: "OBS Studio",      exe: "obs64.exe",          couleur: "#302e31", cpu: 30, gpu: 25, fps: 0,   ram: 1.2 },
    { id: "premiere",  nom: "Premiere Pro",    exe: "Adobe Premiere Pro.exe", couleur: "#2a1a6e", cpu: 85, gpu: 60, fps: 0, ram: 9.5 }
  ];

  function zone(c, effet, b) { return { on: true, color: c, effet: effet || "static", bright: b == null ? 90 : b, speed: 50 }; }
  function nouveauProfil(nom, mode, jeu, couleur, effet) {
    var m = MODES[mode];
    var p = { id: "p" + Date.now() + Math.floor(Math.random() * 1000), nom: nom, jeu: jeu || "", mode: mode, perf: clone(m.perf), courbes: {}, rgb: {} };
    p.courbes.facade = COURBES[m.courbe].slice();
    p.courbes.arriere = COURBES[m.courbe].slice();
    p.courbes.pompe = POMPE[m.courbe].slice();
    Object.keys(ZONES).forEach(function (z) { p.rgb[z] = zone(couleur, effet); });
    return p;
  }
  function etatParDefaut() {
    var a = nouveauProfil("Par défaut", "equilibre", "", "#2f6fee", "static");
    var b = nouveauProfil("Compétitif", "turbo", "valorant", "#ff2d55", "static");
    var c = nouveauProfil("Création", "performance", "premiere", "#ffffff", "static");
    var d = nouveauProfil("Nuit", "silence", "", "#8b5cf6", "breath");
    b.rgb.strip.effet = "rainbow"; d.rgb.fans.bright = 35; d.rgb.strip.on = false;
    a.id = "defaut";
    return {
      profils: [a, b, c, d], actif: "defaut", auto: true,
      reglages: { unite: "C", rate: 1000, startup: true, tray: true, alerte: true, seuil: 85 },
      firmware: "2.3.0"
    };
  }

  // =======================================================
  // 2. Sauvegarde dans le navigateur
  // =======================================================
  var CLE = "t1as-control-pc";
  var S;
  try { S = JSON.parse(localStorage.getItem(CLE)); } catch (e) { S = null; }
  if (!S || !S.profils || !S.profils.length) S = etatParDefaut();
  function sauver() { try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) {} }
  function profil() { return S.profils.filter(function (p) { return p.id === S.actif; })[0] || S.profils[0]; }

  // =======================================================
  // 4. Unités
  // =======================================================
  function deg(c) { return S.reglages.unite === "F" ? Math.round(c * 9 / 5 + 32) + " °F" : Math.round(c) + " °C"; }
  function degN(c) { return S.reglages.unite === "F" ? c * 9 / 5 + 32 : c; }

  // =======================================================
  // 5. Le visuel du PC (SVG avec les zones RGB)
  // =======================================================
  function fanSvg(cx, cy, r) {
    var b = "";
    for (var a = 0; a < 360; a += 51.4) b += '<path transform="rotate(' + a.toFixed(1) + ')" d="M0 0 Q' + (r * .5) + " " + (-r * .3) + " 0 " + (-r * .86) + " Q" + (-r * .2) + " " + (-r * .45) + ' 0 0z" fill="#33406a"/>';
    return '<g transform="translate(' + cx + " " + cy + ')">' +
      '<circle class="glow" r="' + (r + 6) + '"/>' +
      '<circle r="' + (r + 2) + '" fill="#070c18"/>' +
      '<circle class="ring" r="' + (r - 1) + '" fill="none" stroke-width="4"/>' +
      '<g class="blades">' + b + '<circle r="' + (r * .25) + '" fill="#1c2540"/></g></g>';
  }
  function pcSvg(id) {
    return '<svg viewBox="0 0 320 400" aria-hidden="true" focusable="false" id="' + id + '">' +
      '<rect x="14" y="8" width="292" height="384" rx="18" fill="#0b1220" stroke="#2a3550" stroke-width="2"/>' +
      '<rect x="28" y="22" width="196" height="356" rx="10" fill="#060a15" stroke="#1d2a47"/>' +
      // carte mère + zone carte mère
      '<rect x="40" y="34" width="150" height="230" rx="4" fill="#0f172b"/>' +
      '<g class="zone" data-zone="cm"><rect class="glow" x="58" y="168" width="64" height="24" rx="4"/><rect x="58" y="168" width="64" height="24" rx="4" fill="#1a2440"/><rect class="led" x="58" y="190" width="64" height="3" rx="1.5"/><rect class="led" x="140" y="40" width="3" height="42" rx="1.5"/></g>' +
      // RAM
      '<g class="zone" data-zone="ram"><rect class="glow" x="150" y="62" width="26" height="70"/>' +
      '<rect x="152" y="66" width="8" height="66" rx="2" fill="#1c2540"/><rect x="166" y="66" width="8" height="66" rx="2" fill="#1c2540"/>' +
      '<rect class="led" x="152" y="62" width="8" height="8" rx="2"/><rect class="led" x="166" y="62" width="8" height="8" rx="2"/></g>' +
      // pompe AIO
      '<g class="zone" data-zone="pompe"><circle class="glow" cx="100" cy="104" r="34"/><circle cx="100" cy="104" r="30" fill="#141c33"/><circle class="ring" cx="100" cy="104" r="28" fill="none" stroke-width="4"/>' +
      '<g class="pump-logo">' + T1AS.vis.logo(78, 98.5, 44, "", "#e8f0fe") + "</g></g>" +
      '<path d="M128 96 C 190 70, 240 40, 262 40" stroke="#1d2a47" stroke-width="6" fill="none"/><path d="M128 112 C 200 110, 240 70, 262 60" stroke="#1d2a47" stroke-width="6" fill="none"/>' +
      // carte graphique
      '<rect x="40" y="214" width="170" height="40" rx="5" fill="#1a202c" stroke="#2d3748"/><text x="56" y="239" font-family="Inter, Arial" font-weight="800" font-size="12" fill="#a9b8d8">RTX 5070 Ti</text>' +
      // cache alimentation + bande LED
      '<rect x="28" y="300" width="196" height="78" rx="6" fill="#0d1526"/>' +
      T1AS.vis.logo(96, 330, 60, "", "#3a4a70") +
      '<g class="zone" data-zone="strip"><rect class="glow" x="34" y="292" width="184" height="8"/><rect class="led" x="34" y="294" width="184" height="4" rx="2"/></g>' +
      // façade : 3 ventilateurs
      '<rect x="232" y="22" width="62" height="356" rx="8" fill="#080e1c" stroke="#1d2a47"/>' +
      '<g class="zone" data-zone="fans">' + fanSvg(263, 92, 26) + fanSvg(263, 200, 26) + fanSvg(263, 308, 26) + "</g>" +
      "</svg>";
  }
  $("#pc-preview").innerHTML = pcSvg("pc-a");
  $("#pc-preview-2").innerHTML = pcSvg("pc-b");

  // couleur interpolée selon la température (bleu → violet → rouge)
  function couleurTemp(t) {
    var k = clamp((t - 40) / 40, 0, 1);
    var a = [47, 111, 238], m = [139, 92, 246], r = [255, 45, 85], c;
    if (k < .5) c = a.map(function (v, i) { return Math.round(v + (m[i] - v) * k * 2); });
    else c = m.map(function (v, i) { return Math.round(v + (r[i] - v) * (k - .5) * 2); });
    return "rgb(" + c.join(",") + ")";
  }
  function appliquerRgb() {
    var p = profil();
    $$(".pc-preview .zone").forEach(function (g) {
      var z = p.rgb[g.getAttribute("data-zone")];
      g.classList.remove("fx-breath", "fx-rainbow", "fx-cycle", "off");
      if (!z.on || z.bright === 0) g.classList.add("off");
      else if (z.effet !== "static" && z.effet !== "temp") g.classList.add("fx-" + z.effet);
      g.style.setProperty("--zc", z.effet === "temp" ? couleurTemp(sim.cpu) : z.color);
      g.style.setProperty("--zb", (z.bright / 100).toFixed(2));
      g.style.setProperty("--zs", (5.5 - z.speed / 100 * 4.5).toFixed(2) + "s");
      g.classList.toggle("selected", !!zoneChoisie && g.closest("#pc-b") && g.getAttribute("data-zone") === zoneChoisie);
    });
    var f = p.rgb.fans;
    $$(".pc-preview").forEach(function (el) { el.style.setProperty("--glow", f.on ? (f.effet === "temp" ? couleurTemp(sim.cpu) : f.color) : "transparent"); });
  }

  // =======================================================
  // 6. Le moteur de simulation (appelé chaque seconde)
  // =======================================================
  var sim = { cpu: 38, gpu: 34, cpuLoad: 6, gpuLoad: 3, cpuW: 35, gpuW: 28, cpuClk: 4.2, gpuClk: 210, ram: 6.2, vram: 0.9,
    fan: { facade: 30, arriere: 30, pompe: 60 }, fps: 0, ssd: 38, hot: 0 };
  var jeu = null;          // jeu en cours
  var test = null;         // test de stabilité en cours
  var HISTO_MAX = 120;
  var CAPTEURS = [
    { id: "cpu", groupe: "Processeur", nom: "Température", get: function () { return sim.cpu; }, fmt: deg, temp: true, min: 25, max: 100 },
    { id: "cpuLoad", groupe: "Processeur", nom: "Charge", get: function () { return sim.cpuLoad; }, fmt: function (v) { return Math.round(v) + " %"; }, min: 0, max: 100 },
    { id: "cpuClk", groupe: "Processeur", nom: "Fréquence", get: function () { return sim.cpuClk; }, fmt: function (v) { return v.toFixed(2) + " GHz"; }, min: 0, max: 6 },
    { id: "cpuW", groupe: "Processeur", nom: "Puissance", get: function () { return sim.cpuW; }, fmt: function (v) { return Math.round(v) + " W"; }, min: 0, max: 200 },
    { id: "gpu", groupe: "Carte graphique", nom: "Température", get: function () { return sim.gpu; }, fmt: deg, temp: true, min: 25, max: 100 },
    { id: "gpuHot", groupe: "Carte graphique", nom: "Point chaud", get: function () { return sim.gpu + 9 + sim.gpuLoad / 20; }, fmt: deg, temp: true, min: 25, max: 110 },
    { id: "gpuLoad", groupe: "Carte graphique", nom: "Charge", get: function () { return sim.gpuLoad; }, fmt: function (v) { return Math.round(v) + " %"; }, min: 0, max: 100 },
    { id: "gpuClk", groupe: "Carte graphique", nom: "Fréquence", get: function () { return sim.gpuClk; }, fmt: function (v) { return Math.round(v) + " MHz"; }, min: 0, max: 3200 },
    { id: "gpuW", groupe: "Carte graphique", nom: "Puissance", get: function () { return sim.gpuW; }, fmt: function (v) { return Math.round(v) + " W"; }, min: 0, max: 380 },
    { id: "vram", groupe: "Carte graphique", nom: "VRAM utilisée", get: function () { return sim.vram; }, fmt: function (v) { return v.toFixed(1) + " / 16 Go"; }, min: 0, max: 16 },
    { id: "ram", groupe: "Système", nom: "RAM utilisée", get: function () { return sim.ram; }, fmt: function (v) { return v.toFixed(1) + " / 32 Go"; }, min: 0, max: 32 },
    { id: "ssd", groupe: "Système", nom: "Température SSD", get: function () { return sim.ssd; }, fmt: deg, temp: true, min: 25, max: 80 },
    { id: "fps", groupe: "Système", nom: "Images par seconde", get: function () { return sim.fps; }, fmt: function (v) { return v ? Math.round(v) + " FPS" : "–"; }, min: 0, max: 500 },
    { id: "facade", groupe: "Ventilation", nom: "Ventilateurs façade", get: function () { return sim.fan.facade * 20; }, fmt: function (v) { return Math.round(v) + " tr/min"; }, min: 0, max: 2000 },
    { id: "arriere", groupe: "Ventilation", nom: "Ventilateur arrière", get: function () { return sim.fan.arriere * 18; }, fmt: function (v) { return Math.round(v) + " tr/min"; }, min: 0, max: 1800 },
    { id: "pompe", groupe: "Ventilation", nom: "Pompe watercooling", get: function () { return sim.fan.pompe * 30; }, fmt: function (v) { return Math.round(v) + " tr/min"; }, min: 0, max: 3000 }
  ];
  var histo = {}, minmax = {};
  CAPTEURS.forEach(function (c) { histo[c.id] = []; minmax[c.id] = [Infinity, -Infinity]; });

  // vitesse (%) lue sur une courbe à une température donnée
  function lireCourbe(pts, t) {
    if (t <= TEMPS[0]) return pts[0];
    for (var i = 1; i < TEMPS.length; i++) {
      if (t <= TEMPS[i]) return pts[i - 1] + (pts[i] - pts[i - 1]) * (t - TEMPS[i - 1]) / (TEMPS[i] - TEMPS[i - 1]);
    }
    return pts[pts.length - 1];
  }
  function bruit(n) { return (Math.random() - .5) * n; }
  function vers(v, cible, k) { return v + (cible - v) * k; }

  function tic() {
    var p = profil(), perf = appliques;
    var charge = test ? { cpu: 100, gpu: 100, fps: 0, ram: 6 } : jeu ? jeu : { cpu: 6, gpu: 3, fps: 0, ram: 0 };
    sim.cpuLoad = clamp(vers(sim.cpuLoad, charge.cpu, .35) + bruit(4), 1, 100);
    sim.gpuLoad = clamp(vers(sim.gpuLoad, charge.gpu, .35) + bruit(3), 0, 100);

    // puissance consommée selon la charge et les limites
    sim.cpuW = vers(sim.cpuW, 28 + sim.cpuLoad / 100 * (perf.cpu - 28), .4);
    sim.gpuW = vers(sim.gpuW, 22 + sim.gpuLoad / 100 * (300 * perf.gpu / 100 - 22), .4);

    // ventilation selon les courbes
    sim.fan.facade = vers(sim.fan.facade, lireCourbe(p.courbes.facade, sim.gpu), .5);
    sim.fan.arriere = vers(sim.fan.arriere, lireCourbe(p.courbes.arriere, sim.cpu), .5);
    sim.fan.pompe = vers(sim.fan.pompe, lireCourbe(p.courbes.pompe, sim.cpu), .5);
    var airCpu = (sim.fan.arriere + sim.fan.pompe * 1.4) / 2.4, airGpu = (sim.fan.facade * 1.6 + sim.fan.arriere * .4) / 2;

    // températures d'équilibre : chaleur produite moins refroidissement
    var cibleCpu = 30 + sim.cpuW * .36 - airCpu * .13;
    var cibleGpu = 28 + sim.gpuW * .19 - airGpu * .12;
    sim.cpu = clamp(vers(sim.cpu, cibleCpu, .25) + bruit(.8), 28, 98);
    sim.gpu = clamp(vers(sim.gpu, cibleGpu, .2) + bruit(.6), 26, 92);
    sim.ssd = vers(sim.ssd, 34 + sim.cpuLoad * .12, .05);

    // fréquences (la carte ralentit si elle chauffe trop)
    var throttle = Math.max(0, sim.gpu - 83) * 30;
    sim.cpuClk = vers(sim.cpuClk, sim.cpuLoad > 20 ? 4.7 + (perf.cpu - 65) / 115 * .55 - Math.max(0, sim.cpu - 90) * .05 : 3.6 + bruit(.6), .5);
    sim.gpuClk = vers(sim.gpuClk, sim.gpuLoad > 10 ? 2610 + perf.core - throttle - (100 - perf.gpu) * 6 : 210 + bruit(40), .5);
    sim.ram = vers(sim.ram, 6.2 + (charge.ram || 0) + bruit(.2), .3);
    sim.vram = vers(sim.vram, .9 + sim.gpuLoad / 100 * (jeu ? 9 : 14), .3);

    // FPS en jeu : dépend de la puissance GPU, de l'overclock et de la température
    if (jeu && jeu.fps) {
      var f = jeu.fps * Math.pow(perf.gpu / 100, .35) * (1 + perf.core / 2600 + perf.mem / 15000) * (1 - throttle / 3000);
      sim.fps = Math.max(1, vers(sim.fps || f, f, .4) + bruit(f * .04));
    } else sim.fps = 0;

    CAPTEURS.forEach(function (c) {
      var v = c.get(), h = histo[c.id];
      h.push(v); if (h.length > HISTO_MAX) h.shift();
      if (c.id !== "fps" || v) { minmax[c.id][0] = Math.min(minmax[c.id][0], v); minmax[c.id][1] = Math.max(minmax[c.id][1], v); }
    });
    verifierAlertes();
    if (test) avancerTest();
  }

  // =======================================================
  // 7. Affichage des valeurs
  // =======================================================
  function txt(sel, v) { var el = $(sel); if (el) el.textContent = v; }
  function barre(sel, k, chaud) { var el = $(sel); el.style.width = clamp(k, 0, 1) * 100 + "%"; el.classList.toggle("hot", !!chaud); }
  function majTableau() {
    var p = profil();
    txt("#t-cpu-temp", deg(sim.cpu)); barre("#t-cpu-bar", (sim.cpu - 25) / 75, sim.cpu >= S.reglages.seuil);
    txt("#t-cpu-load", Math.round(sim.cpuLoad) + " %"); txt("#t-cpu-clk", sim.cpuClk.toFixed(2) + " GHz"); txt("#t-cpu-w", Math.round(sim.cpuW) + " W");
    txt("#t-gpu-temp", deg(sim.gpu)); barre("#t-gpu-bar", (sim.gpu - 25) / 75, sim.gpu >= S.reglages.seuil);
    txt("#t-gpu-load", Math.round(sim.gpuLoad) + " %"); txt("#t-gpu-clk", Math.round(sim.gpuClk) + " MHz"); txt("#t-gpu-w", Math.round(sim.gpuW) + " W");
    txt("#t-ram", sim.ram.toFixed(1) + " Go"); barre("#t-ram-bar", sim.ram / 32); txt("#t-vram", sim.vram.toFixed(1) + " / 16 Go");
    txt("#t-fan", Math.round(sim.fan.facade * 20) + " tr/min"); barre("#t-fan-bar", sim.fan.facade / 100);
    txt("#t-fan-rear", Math.round(sim.fan.arriere * 18) + " tr/min"); txt("#t-pump", Math.round(sim.fan.pompe * 30) + " tr/min");
    txt("#t-fps", sim.fps ? Math.round(sim.fps) + " FPS" : (test ? "Test en cours" : "–"));
    txt("#t-total-w", Math.round(sim.cpuW + sim.gpuW + 65) + " W");
    txt("#t-game", jeu ? jeu.nom + " · profil « " + p.nom + " »" : test ? "Test de stabilité en cours" : "Lance un jeu depuis l'onglet Profils & jeux pour voir les FPS.");
    var sub = sim.cpu >= S.reglages.seuil || sim.gpu >= S.reglages.seuil ? "Attention, le PC chauffe : augmente la ventilation ou baisse la puissance." :
      jeu ? jeu.nom + " tourne en mode " + MODES[p.mode].nom + "." : "Ton PC tourne normalement.";
    txt("#dash-sub", sub);
    // vitesse visible des ventilateurs
    document.documentElement.style.setProperty("--fan-speed", (80 / Math.max(8, sim.fan.facade)).toFixed(2) + "s");
    // jeu en cours dans la barre du haut
    $("#game-chip").classList.toggle("playing", !!jeu);
    txt("#game-chip-txt", jeu ? jeu.nom + (sim.fps ? " · " + Math.round(sim.fps) + " FPS" : "") : "Aucun jeu lancé");
    // ventilation : valeurs en direct
    var g = GROUPES[groupe];
    txt("#fan-now-t", deg(sim[g.source]));
    txt("#fan-now-s", Math.round(sim.fan[groupe]) + " %");
    txt("#fan-now-rpm", Math.round(sim.fan[groupe] * g.maxRpm / 100));
    // capteurs
    CAPTEURS.forEach(function (c) {
      var row = document.getElementById("row-" + c.id);
      if (!row) return;
      row.children[2].textContent = c.fmt(c.get());
      row.children[3].textContent = isFinite(minmax[c.id][0]) ? c.fmt(minmax[c.id][0]) : "–";
      row.children[4].textContent = isFinite(minmax[c.id][1]) ? c.fmt(minmax[c.id][1]) : "–";
    });
    if (profil().rgb && Object.keys(profil().rgb).some(function (z) { return profil().rgb[z].effet === "temp"; })) appliquerRgb();
  }

  // =======================================================
  // 8. Graphiques (SVG, avec survol)
  // =======================================================
  var survol = {};
  function graphe(panelSel, capteurId, opts) {
    var box = $(panelSel); if (!box || box.closest("[hidden]")) return;
    var svg = $("svg.chart", box), W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
    var c = CAPTEURS.filter(function (x) { return x.id === capteurId; })[0];
    var d = histo[capteurId].slice(-opts.n), N = opts.n;
    var lo = c.temp ? 25 : c.min, hi = c.temp ? 100 : c.max;
    if (!c.temp && d.length) { hi = Math.max(c.min + 1, Math.max.apply(null, d) * 1.15); lo = Math.min(c.min, Math.min.apply(null, d)); }
    var padL = 38, padB = 20;
    var x = function (i) { return padL + (W - padL - 6) * (i + N - d.length) / (N - 1); };
    var y = function (v) { return (H - padB) - (H - padB - 8) * (clamp(v, lo, hi) - lo) / (hi - lo || 1); };
    var ticks = [lo, (lo + hi) / 2, hi];
    var lab = function (t) { return c.temp ? Math.round(degN(t)) + "°" : (hi > 1000 ? Math.round(t / 100) / 10 + "k" : Math.round(t * 10) / 10); };
    var pts = d.map(function (v, i) { return x(i).toFixed(1) + "," + y(v).toFixed(1); }).join(" ");
    var gid = "gf" + panelSel.replace(/\W/g, "");
    var h = '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb4ff"/><stop offset="1" stop-color="#8fb4ff" stop-opacity="0"/></linearGradient></defs>' +
      '<g class="grid">' + ticks.map(function (t) { return '<line x1="' + padL + '" x2="' + W + '" y1="' + y(t) + '" y2="' + y(t) + '"/>'; }).join("") + "</g>" +
      '<g class="axis">' + ticks.map(function (t) { return '<text x="0" y="' + (y(t) + 4) + '">' + lab(t) + "</text>"; }).join("") +
      '<text x="' + padL + '" y="' + H + '">−' + Math.round(N * S.reglages.rate / 1000) + " s</text>" +
      '<text x="' + (W - 6) + '" y="' + H + '" text-anchor="end">maintenant</text></g>';
    if (c.temp && S.reglages.alerte) {
      h += '<line class="limit" x1="' + padL + '" x2="' + W + '" y1="' + y(S.reglages.seuil) + '" y2="' + y(S.reglages.seuil) + '"/>' +
        '<text class="limit-txt" x="' + (W - 6) + '" y="' + (y(S.reglages.seuil) - 5) + '" text-anchor="end">seuil d\'alerte</text>';
    }
    if (d.length > 1) h += '<polygon class="area" fill="url(#' + gid + ')" points="' + x(0) + "," + (H - padB) + " " + pts + " " + x(d.length - 1) + "," + (H - padB) + '"/><polyline class="line" points="' + pts + '"/>';
    var s = survol[panelSel];
    if (s != null && d[s] != null) h += '<line class="cross" x1="' + x(s) + '" x2="' + x(s) + '" y1="0" y2="' + (H - padB) + '"/><circle class="cross-dot" r="5" cx="' + x(s) + '" cy="' + y(d[s]) + '"/>';
    svg.innerHTML = h;
    var tip = $(".chart-tip", box);
    if (s != null && d[s] != null) {
      if (!tip) { tip = document.createElement("div"); tip.className = "chart-tip"; box.appendChild(tip); }
      tip.textContent = "il y a " + Math.round((d.length - 1 - s) * S.reglages.rate / 1000) + " s · " + c.fmt(d[s]);
      tip.style.left = (svg.offsetLeft + x(s)) + "px"; tip.style.top = (svg.offsetTop - 28) + "px";
    } else if (tip) tip.remove();
    $(".now", box).textContent = c.fmt(c.get());
    var desc = document.getElementById(svg.getAttribute("aria-labelledby"));
    if (desc && d.length) desc.textContent = c.groupe + ", " + c.nom.toLowerCase() + " : actuellement " + c.fmt(c.get()) + ", minimum " + c.fmt(Math.min.apply(null, d)) + ", maximum " + c.fmt(Math.max.apply(null, d)) + ".";
    box._graphe = { id: capteurId, n: N, padL: padL, len: d.length };
  }
  function brancherSurvol(sel) {
    var box = $(sel), svg = $("svg.chart", box);
    svg.addEventListener("mousemove", function (e) {
      var g = box._graphe; if (!g) return;
      var r = svg.getBoundingClientRect();
      var i = Math.round((e.clientX - r.left - g.padL) / (r.width - g.padL - 6) * (g.n - 1)) - (g.n - g.len);
      survol[sel] = clamp(i, 0, g.len - 1); dessinerTout();
    });
    svg.addEventListener("mouseleave", function () { survol[sel] = null; dessinerTout(); });
  }
  ["#dash-chart-cpu", "#dash-chart-gpu", "#sensor-chart"].forEach(brancherSurvol);
  var capteurGraphe = "cpu";
  function dessinerTout() {
    graphe("#dash-chart-cpu", "cpu", { n: 60 });
    graphe("#dash-chart-gpu", "gpu", { n: 60 });
    graphe("#sensor-chart", capteurGraphe, { n: 120 });
    if (!$("#v-ventilation").hidden) dessinerCourbe();
  }
  window.addEventListener("resize", dessinerTout);

  // =======================================================
  // 9. Journal d'activité + alertes
  // =======================================================
  function evenement(t, warn) {
    var li = document.createElement("li");
    if (warn) li.className = "warn";
    var d = new Date();
    li.innerHTML = "<time>" + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0") + "</time><span></span>";
    li.lastChild.textContent = t;
    $("#events").prepend(li);
    while ($("#events").children.length > 30) $("#events").lastChild.remove();
  }
  var derniereAlerte = 0;
  function verifierAlertes() {
    if (!S.reglages.alerte) return;
    var t = Math.max(sim.cpu, sim.gpu);
    if (t >= S.reglages.seuil && Date.now() - derniereAlerte > 20000) {
      derniereAlerte = Date.now();
      var qui = sim.cpu >= sim.gpu ? "Le processeur" : "La carte graphique";
      evenement(qui + " a atteint " + deg(t) + ".", true);
      T1AS.toast("<strong>" + qui + " chauffe</strong> : " + deg(t));
      var last = $(".toast-zone .toast:last-child"); if (last) last.classList.add("warn");
    }
  }

  // =======================================================
  // 10. Profils (barre du haut + onglet Profils & jeux)
  // =======================================================
  function remplirSelectProfils() {
    $("#top-profil").innerHTML = S.profils.map(function (p) { return '<option value="' + p.id + '">' + echap(p.nom) + "</option>"; }).join("");
    $("#top-profil").value = S.actif;
  }
  function echap(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }
  function activerProfil(id, raison) {
    S.actif = id; profilEdite = id; appliques = clone(profil().perf); brouillon = clone(appliques);
    sauver(); toutRemplir();
    var p = profil();
    evenement("Profil « " + p.nom + " » activé" + (raison ? " (" + raison + ")" : "") + ".");
    annoncer("Profil " + p.nom + " activé");
  }
  $("#top-profil").addEventListener("change", function (e) { activerProfil(e.target.value); T1AS.toast("Profil <strong>" + echap(profil().nom) + "</strong> activé"); });

  var profilEdite = null;
  function rendreProfils() {
    if (!profilEdite || !S.profils.some(function (p) { return p.id === profilEdite; })) profilEdite = S.actif;
    $("#profile-list").innerHTML = S.profils.map(function (p) {
      var j = JEUX.filter(function (x) { return x.id === p.jeu; })[0];
      return '<li><button type="button" data-id="' + p.id + '" aria-pressed="' + (p.id === profilEdite) + '"><span>' + echap(p.nom) +
        "<br><small>" + MODES[p.mode].nom + (j ? " · " + j.nom : "") + "</small></span>" + (p.id === S.actif ? '<span class="tag">Actif</span>' : "") + "</button></li>";
    }).join("");
    var p = S.profils.filter(function (x) { return x.id === profilEdite; })[0];
    $("#pr-name").value = p.nom;
    $("#pr-game").innerHTML = '<option value="">Aucun jeu (manuel)</option>' + JEUX.map(function (j) { return '<option value="' + j.id + '">' + j.nom + "</option>"; }).join("");
    $("#pr-game").value = p.jeu;
    var zonesOn = Object.keys(p.rgb).filter(function (z) { return p.rgb[z].on; }).length;
    $("#pr-summary").innerHTML =
      "<div><dt>Mode</dt><dd>" + MODES[p.mode].nom + "</dd></div>" +
      "<div><dt>Puissance CPU / GPU</dt><dd>" + p.perf.cpu + " W / " + p.perf.gpu + " %</dd></div>" +
      "<div><dt>Overclock GPU</dt><dd>+" + p.perf.core + " MHz / +" + p.perf.mem + " MHz</dd></div>" +
      "<div><dt>Éclairage</dt><dd>" + zonesOn + " zones allumées</dd></div>";
    $("#pr-del").disabled = p.id === "defaut";
    $("#auto-switch").checked = S.auto;
    rendreJeux();
  }
  $("#profile-list").addEventListener("click", function (e) {
    var b = e.target.closest("[data-id]"); if (!b) return;
    profilEdite = b.getAttribute("data-id");
    if (profilEdite !== S.actif) activerProfil(profilEdite); else rendreProfils();
    var nb = $('#profile-list [data-id="' + profilEdite + '"]'); if (nb) nb.focus();
  });
  $("#pr-name").addEventListener("input", function (e) {
    var p = S.profils.filter(function (x) { return x.id === profilEdite; })[0];
    p.nom = e.target.value.trim() || "Sans nom"; sauver(); remplirSelectProfils();
    var b = $('#profile-list [data-id="' + p.id + '"] span'); if (b) b.firstChild.textContent = p.nom;
  });
  $("#pr-game").addEventListener("change", function (e) {
    var p = S.profils.filter(function (x) { return x.id === profilEdite; })[0];
    S.profils.forEach(function (o) { if (o !== p && o.jeu === e.target.value && e.target.value) o.jeu = ""; }); // un jeu = un profil
    p.jeu = e.target.value; sauver(); rendreProfils();
    annoncer(e.target.value ? "Profil lié à " + e.target.selectedOptions[0].text : "Profil manuel");
  });
  $("#pr-new").addEventListener("click", function () {
    var p = nouveauProfil("Nouveau profil", "equilibre", "", "#2f6fee", "static");
    S.profils.push(p); profilEdite = p.id; activerProfil(p.id, "nouveau"); $("#pr-name").focus(); $("#pr-name").select();
  });
  $("#pr-dup").addEventListener("click", function () {
    var src = S.profils.filter(function (x) { return x.id === profilEdite; })[0];
    var p = clone(src); p.id = "p" + Date.now(); p.nom = (src.nom + " (copie)").slice(0, 24); p.jeu = "";
    S.profils.push(p); profilEdite = p.id; activerProfil(p.id, "copie");
  });
  $("#pr-del").addEventListener("click", function () {
    if (profilEdite === "defaut") return;
    var nom = S.profils.filter(function (x) { return x.id === profilEdite; })[0].nom;
    S.profils = S.profils.filter(function (x) { return x.id !== profilEdite; });
    if (S.actif === profilEdite) S.actif = "defaut";
    profilEdite = S.actif; activerProfil(S.actif);
    T1AS.toast("Profil <strong>" + echap(nom) + "</strong> supprimé");
  });
  $("#auto-switch").addEventListener("change", function (e) { S.auto = e.target.checked; sauver(); annoncer(S.auto ? "Changement automatique activé" : "Changement automatique désactivé"); });

  // Jeux : lancer / quitter (simulation de la détection)
  var profilAvantJeu = null;
  function rendreJeux() {
    $("#games").innerHTML = JEUX.map(function (j) {
      var lie = S.profils.filter(function (p) { return p.jeu === j.id; })[0];
      var actif = jeu && jeu.id === j.id;
      return '<li class="' + (actif ? "running" : "") + '"><span class="game-ico" style="background:' + j.couleur + '" aria-hidden="true">' + j.nom.slice(0, 2).toUpperCase() + "</span>" +
        "<div><strong>" + j.nom + "</strong><small>" + (lie ? "Profil « " + echap(lie.nom) + " »" : j.exe) + "</small></div>" +
        '<button type="button" class="app-btn' + (actif ? "" : " primary") + '" data-game="' + j.id + '">' + (actif ? "Quitter" : "Lancer") + '<span class="sr-only"> ' + j.nom + "</span></button></li>";
    }).join("");
  }
  $("#games").addEventListener("click", function (e) {
    var b = e.target.closest("[data-game]"); if (!b) return;
    var j = JEUX.filter(function (x) { return x.id === b.getAttribute("data-game"); })[0];
    if (jeu && jeu.id === j.id) quitterJeu(); else lancerJeu(j);
    var nb = $('[data-game="' + j.id + '"]'); if (nb) nb.focus();
  });
  function lancerJeu(j) {
    if (jeu) quitterJeu(true);
    jeu = j; sim.fps = 0;
    evenement(j.exe + " détecté.");
    var lie = S.profils.filter(function (p) { return p.jeu === j.id; })[0];
    if (S.auto && lie && lie.id !== S.actif) {
      profilAvantJeu = S.actif;
      activerProfil(lie.id, j.nom + " détecté");
      T1AS.toast("<strong>" + j.nom + "</strong> détecté · profil « " + echap(lie.nom) + " » activé");
    } else T1AS.toast("<strong>" + j.nom + "</strong> lancé");
    rendreJeux();
  }
  function quitterJeu(silencieux) {
    if (!jeu) return;
    evenement(jeu.nom + " fermé.");
    jeu = null;
    if (S.auto && profilAvantJeu) { var r = profilAvantJeu; profilAvantJeu = null; activerProfil(r, "jeu fermé"); }
    if (!silencieux) rendreJeux();
  }

  // =======================================================
  // 11. Performance : modes + réglages à appliquer
  // =======================================================
  var appliques = clone(profil().perf);   // réglages réellement envoyés au PC
  var brouillon = clone(appliques);       // réglages en cours de modification
  function rendreModes() {
    var p = profil();
    $("#perf-modes").innerHTML = "<legend>Mode de performance</legend>" + Object.keys(MODES).map(function (k) {
      var m = MODES[k];
      return '<input type="radio" name="pmode" id="pm-' + k + '" value="' + k + '"' + (p.mode === k ? " checked" : "") + (k === "perso" ? " disabled" : "") + ">" +
        '<label for="pm-' + k + '"><strong>' + m.nom + "</strong><span>" + m.info + "</span><em>" + (m.perf ? m.perf.cpu + " W · GPU " + m.perf.gpu + " %" : "Modifie les curseurs") + "</em></label>";
    }).join("");
    $("#dash-modes").innerHTML = '<legend class="sr-only">Mode de performance</legend>' + ["silence", "equilibre", "performance", "turbo"].map(function (k) {
      return '<input type="radio" name="dmode" id="dm-' + k + '" value="' + k + '"' + (p.mode === k ? " checked" : "") + '><label for="dm-' + k + '">' + MODES[k].nom + "</label>";
    }).join("");
    txt("#dash-mode", MODES[p.mode].nom);
    $("#dash-mode").style.animation = "none"; void $("#dash-mode").offsetWidth; $("#dash-mode").style.animation = "";
  }
  function choisirMode(k) {
    var p = profil(), m = MODES[k];
    p.mode = k; p.perf = clone(m.perf);
    p.courbes.facade = COURBES[m.courbe].slice(); p.courbes.arriere = COURBES[m.courbe].slice(); p.courbes.pompe = POMPE[m.courbe].slice();
    appliques = clone(p.perf); brouillon = clone(p.perf);
    sauver(); rendreModes(); rendrePerf(); dessinerCourbe();
    evenement("Mode " + m.nom + " appliqué.");
    annoncer("Mode " + m.nom + " activé");
  }
  $("#perf-modes").addEventListener("change", function (e) { choisirMode(e.target.value); $("#pm-" + e.target.value).focus(); });
  $("#dash-modes").addEventListener("change", function (e) { choisirMode(e.target.value); $("#dm-" + e.target.value).focus(); });

  var CHAMPS = { cpu: ["#p-cpu", " W"], gpu: ["#p-gpu", " %"], core: ["#p-core", " MHz"], mem: ["#p-mem", " MHz"] };
  function rendrePerf() {
    Object.keys(CHAMPS).forEach(function (k) {
      var el = $(CHAMPS[k][0]); el.value = brouillon[k];
      $(CHAMPS[k][0] + "-out").textContent = (k === "core" || k === "mem" ? "+" : "") + brouillon[k] + CHAMPS[k][1];
    });
    var change = JSON.stringify(brouillon) !== JSON.stringify(appliques);
    $("#p-apply").disabled = !change; $("#p-cancel").disabled = !change; $("#p-pending").hidden = !change;
  }
  Object.keys(CHAMPS).forEach(function (k) {
    $(CHAMPS[k][0]).addEventListener("input", function (e) { brouillon[k] = Number(e.target.value); rendrePerf(); });
  });
  $("#p-apply").addEventListener("click", function () {
    var p = profil();
    appliques = clone(brouillon); p.perf = clone(brouillon); p.mode = "perso";
    sauver(); rendreModes(); rendrePerf();
    evenement("Réglages personnalisés appliqués (CPU " + p.perf.cpu + " W, GPU " + p.perf.gpu + " %, +" + p.perf.core + " MHz).");
    T1AS.toast("Réglages <strong>appliqués</strong> au PC");
    annoncer("Réglages appliqués");
  });
  $("#p-cancel").addEventListener("click", function () { brouillon = clone(appliques); rendrePerf(); annoncer("Modifications annulées"); });

  // Test de stabilité (30 s)
  var DUREE_TEST = 30;
  function avancerTest() {
    test.t += S.reglages.rate / 1000;
    test.maxCpu = Math.max(test.maxCpu, sim.cpu); test.maxGpu = Math.max(test.maxGpu, sim.gpu);
    var k = clamp(test.t / DUREE_TEST, 0, 1);
    $("#test-ring").style.strokeDashoffset = (326.7 * (1 - k)).toFixed(1);
    txt("#test-pct", Math.round(k * 100) + " %");
    txt("#test-cpu", deg(sim.cpu) + " (max " + deg(test.maxCpu) + ")");
    txt("#test-gpu", deg(sim.gpu) + " (max " + deg(test.maxGpu) + ")");
    var score = Math.round(14200 * Math.pow(appliques.gpu / 100, .35) * (1 + appliques.core / 2600 + appliques.mem / 15000) + appliques.cpu * 12);
    txt("#test-score", Math.round(score * k));
    // un overclock trop fort plante le test
    var instable = appliques.core > 240 || appliques.mem > 1250;
    if (instable && test.t > 9) return finTest(false, "Le test a planté après " + Math.round(test.t) + " s : l'overclock est trop fort. Baisse la fréquence GPU sous +240 MHz ou la mémoire sous +1250 MHz.");
    if (k >= 1) finTest(true, "Stable ✓ Score " + score + ". Températures max : CPU " + deg(test.maxCpu) + ", GPU " + deg(test.maxGpu) + ".");
  }
  function finTest(ok, msg) {
    test = null;
    var r = $("#test-result"); r.className = "test-result " + (ok ? "ok" : "bad"); r.textContent = msg;
    $("#test-start").textContent = "Relancer le test"; $("#test-start").disabled = false;
    evenement("Test de stabilité : " + (ok ? "réussi." : "échec."), !ok);
  }
  $("#test-start").addEventListener("click", function () {
    test = { t: 0, maxCpu: 0, maxGpu: 0 };
    $("#test-result").className = "test-result"; $("#test-result").textContent = "Test en cours… le PC tourne à 100 %.";
    $("#test-start").disabled = true;
    evenement("Test de stabilité lancé.");
  });

  // =======================================================
  // 12. Ventilation : éditeur de courbe (glisser les points)
  // =======================================================
  var groupe = "facade";
  var CW = 640, CH = 300, L = 52, R = 20, T = 16, B = 40;
  var cx = function (t) { return L + (CW - L - R) * (t - 20) / 80; };            // de 20 à 100 °C
  var cy = function (s) { return CH - B - (CH - B - T) * s / 100; };
  function dessinerCourbe() {
    var p = profil(), pts = p.courbes[groupe], svg = $("#curve"), g = GROUPES[groupe];
    var h = '<defs><linearGradient id="curve-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6fee" stop-opacity=".55"/><stop offset="1" stop-color="#2f6fee" stop-opacity="0"/></linearGradient></defs><g class="grid">';
    for (var s = 0; s <= 100; s += 25) h += '<line x1="' + L + '" x2="' + (CW - R) + '" y1="' + cy(s) + '" y2="' + cy(s) + '"/>';
    for (var t = 20; t <= 100; t += 20) h += '<line y1="' + T + '" y2="' + (CH - B) + '" x1="' + cx(t) + '" x2="' + cx(t) + '"/>';
    h += '</g><g class="axis">';
    for (s = 0; s <= 100; s += 25) h += '<text x="' + (L - 10) + '" y="' + (cy(s) + 4) + '" text-anchor="end">' + s + " %</text>";
    for (t = 20; t <= 100; t += 20) h += '<text x="' + cx(t) + '" y="' + (CH - B + 20) + '" text-anchor="middle">' + Math.round(degN(t)) + "°</text>";
    h += '<text x="' + (CW - R) + '" y="' + (CH - 4) + '" text-anchor="end">Température ' + (g.source === "gpu" ? "GPU" : "CPU") + "</text></g>";
    var line = "M" + cx(20) + " " + cy(pts[0]) + " " + pts.map(function (v, i) { return "L" + cx(TEMPS[i]) + " " + cy(v); }).join(" ") + " L" + cx(100) + " " + cy(pts[4]);
    h += '<path class="curve-area" d="' + line + " L" + cx(100) + " " + cy(0) + " L" + cx(20) + " " + cy(0) + 'Z"/><path class="curve-line" d="' + line + '"/>';
    // point « en direct » : température actuelle et vitesse lue sur la courbe
    var tNow = clamp(sim[g.source], 20, 100), sNow = lireCourbe(pts, tNow);
    h += '<line class="live-line" x1="' + cx(tNow) + '" x2="' + cx(tNow) + '" y1="' + T + '" y2="' + (CH - B) + '"/>' +
      '<circle class="live-dot" r="6" cx="' + cx(tNow) + '" cy="' + cy(sNow) + '"/>' +
      '<text class="live-txt" x="' + (cx(tNow) + 8) + '" y="' + (T + 12) + '">' + deg(tNow) + "</text>";
    pts.forEach(function (v, i) {
      h += '<circle class="pt" r="9" cx="' + cx(TEMPS[i]) + '" cy="' + cy(v) + '" data-i="' + i + '" tabindex="0" role="slider" aria-orientation="vertical"' +
        ' aria-label="Point à ' + deg(TEMPS[i]) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + v + '" aria-valuetext="' + v + ' % à ' + deg(TEMPS[i]) + '"/>';
    });
    svg.innerHTML = h;
    $$("#fan-presets button").forEach(function (b) {
      var ref = groupe === "pompe" ? POMPE[b.getAttribute("data-preset")] : COURBES[b.getAttribute("data-preset")];
      b.setAttribute("aria-pressed", String(JSON.stringify(ref) === JSON.stringify(pts)));
    });
    $$("#curve-inputs input").forEach(function (inp, i) { if (document.activeElement !== inp) inp.value = pts[i]; });
  }
  function rendreGroupe() {
    var g = GROUPES[groupe];
    txt("#fan-title", g.nom); txt("#fan-source", g.texte);
    $$("#fan-tabs [role=tab]").forEach(function (t) {
      var a = t.getAttribute("data-group") === groupe;
      t.setAttribute("aria-selected", String(a)); t.tabIndex = a ? 0 : -1;
      if (a) $("#fan-panel").setAttribute("aria-labelledby", t.id);
    });
    $("#curve-inputs").innerHTML = TEMPS.map(function (t, i) {
      return '<label>À ' + deg(t) + '<input class="app-input" type="number" min="0" max="100" step="1" data-i="' + i + '" value="' + profil().courbes[groupe][i] + '"></label>';
    }).join("");
    dessinerCourbe();
  }
  function changerPoint(i, v) {
    var pts = profil().courbes[groupe];
    pts[i] = Math.round(clamp(v, groupe === "pompe" ? 30 : 0, 100));
    // une courbe ne descend jamais : les points suivants restent au-dessus
    for (var k = i + 1; k < pts.length; k++) if (pts[k] < pts[i]) pts[k] = pts[i];
    for (k = i - 1; k >= 0; k--) if (pts[k] > pts[i]) pts[k] = pts[i];
    if (profil().mode !== "perso") { profil().mode = "perso"; rendreModes(); }
    sauver(); dessinerCourbe();
  }
  $("#fan-tabs").addEventListener("click", function (e) { var t = e.target.closest("[data-group]"); if (t) { groupe = t.getAttribute("data-group"); rendreGroupe(); } });
  $("#fan-tabs").addEventListener("keydown", function (e) {
    var tabs = $$("#fan-tabs [role=tab]"), i = tabs.indexOf(document.activeElement);
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      var n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
      groupe = n.getAttribute("data-group"); rendreGroupe(); n.focus();
    }
  });
  $("#fan-presets").addEventListener("click", function (e) {
    var b = e.target.closest("[data-preset]"); if (!b) return;
    var k = b.getAttribute("data-preset");
    profil().courbes[groupe] = (groupe === "pompe" ? POMPE[k] : COURBES[k]).slice();
    profil().mode = "perso"; sauver(); rendreModes(); dessinerCourbe();
    annoncer("Courbe " + b.textContent + " appliquée");
  });
  // glisser à la souris / au doigt
  var drag = null;
  var curve = $("#curve");
  function yVersVitesse(e) {
    var r = curve.getBoundingClientRect();
    var y = (e.clientY - r.top) / r.height * CH;
    return (CH - B - y) / (CH - B - T) * 100;
  }
  curve.addEventListener("pointerdown", function (e) {
    var pt = e.target.closest(".pt"); if (!pt) return;
    drag = Number(pt.getAttribute("data-i")); curve.setPointerCapture(e.pointerId); e.preventDefault();
    pt.focus();
  });
  curve.addEventListener("pointermove", function (e) { if (drag != null) { changerPoint(drag, yVersVitesse(e)); var p = $('#curve .pt[data-i="' + drag + '"]'); if (p) p.classList.add("drag"); } });
  curve.addEventListener("pointerup", function () { if (drag != null) { evenement("Courbe « " + GROUPES[groupe].nom + " » modifiée."); var p = $('#curve .pt[data-i="' + drag + '"]'); drag = null; if (p) p.focus(); } });
  // au clavier : flèches haut / bas (Maj = 10 %)
  curve.addEventListener("keydown", function (e) {
    var pt = e.target.closest(".pt"); if (!pt) return;
    var i = Number(pt.getAttribute("data-i")), v = profil().courbes[groupe][i], pas = e.shiftKey ? 10 : 1;
    if (e.key === "ArrowUp" || e.key === "ArrowRight") v += pas; else if (e.key === "ArrowDown" || e.key === "ArrowLeft") v -= pas;
    else if (e.key === "Home") v = 0; else if (e.key === "End") v = 100; else return;
    e.preventDefault(); changerPoint(i, v);
    var n = $('#curve .pt[data-i="' + i + '"]'); if (n) n.focus();
  });
  $("#curve-inputs").addEventListener("change", function (e) { var i = Number(e.target.getAttribute("data-i")); changerPoint(i, Number(e.target.value)); });

  // =======================================================
  // 13. Éclairage par zone
  // =======================================================
  var zoneChoisie = "fans";
  $("#z-swatches").innerHTML = "<legend>Couleur</legend>" + COULEURS.map(function (c, i) {
    return '<input type="radio" name="zcol" id="zc-' + i + '" value="' + c[0] + '"><label for="zc-' + i + '" style="background:' + c[0] + '"><span class="sr-only">' + c[1] + "</span></label>";
  }).join("");
  function rendreZones() {
    var p = profil();
    $("#zones").innerHTML = Object.keys(ZONES).map(function (k) {
      var z = p.rgb[k];
      return '<li><button type="button" class="zone-btn" data-zone="' + k + '" aria-pressed="' + (k === zoneChoisie) + '"><span class="sw" style="--c:' + (z.on ? z.color : "#3b4d75") + '"></span>' + ZONES[k] + "</button>" +
        '<label class="switch"><input type="checkbox" data-on="' + k + '"' + (z.on ? " checked" : "") + '><span class="track"></span><span class="sr-only">Allumer ' + ZONES[k] + "</span></label></li>";
    }).join("");
    var z = p.rgb[zoneChoisie];
    txt("#z-title", ZONES[zoneChoisie]);
    $$('[name="zcol"]').forEach(function (r) { r.checked = r.value.toLowerCase() === z.color.toLowerCase(); });
    $("#z-color").value = z.color; txt("#z-hex", z.color.toUpperCase());
    $("#z-effet").value = z.effet;
    $("#z-bright").value = z.bright; txt("#z-bright-out", z.bright + " %");
    $("#z-speed").value = z.speed; txt("#z-speed-out", z.speed + " %");
    $("#z-temp-hint").hidden = z.effet !== "temp";
    $("#z-speed").disabled = z.effet === "static" || z.effet === "temp";
    appliquerRgb();
  }
  function modifierZone(cle, v) {
    profil().rgb[zoneChoisie][cle] = v; sauver(); rendreZones();
  }
  $("#zones").addEventListener("click", function (e) {
    var b = e.target.closest("[data-zone]"); if (!b) return;
    zoneChoisie = b.getAttribute("data-zone"); rendreZones();
    $('#zones [data-zone="' + zoneChoisie + '"]').focus();
  });
  $("#zones").addEventListener("change", function (e) {
    var k = e.target.getAttribute("data-on"); if (!k) return;
    profil().rgb[k].on = e.target.checked; sauver(); rendreZones();
    $('#zones [data-on="' + k + '"]').focus();
    annoncer(ZONES[k] + (e.target.checked ? " allumé" : " éteint"));
  });
  $("#z-swatches").addEventListener("change", function (e) { modifierZone("color", e.target.value); $('[name="zcol"]:checked').focus(); });
  $("#z-color").addEventListener("input", function (e) { modifierZone("color", e.target.value); });
  $("#z-effet").addEventListener("change", function (e) { modifierZone("effet", e.target.value); annoncer("Effet " + e.target.selectedOptions[0].text); });
  $("#z-bright").addEventListener("input", function (e) { modifierZone("bright", Number(e.target.value)); $("#z-bright").focus(); });
  $("#z-speed").addEventListener("input", function (e) { modifierZone("speed", Number(e.target.value)); $("#z-speed").focus(); });
  $("#z-all").addEventListener("click", function () {
    var p = profil(), src = p.rgb[zoneChoisie];
    Object.keys(ZONES).forEach(function (k) { var on = p.rgb[k].on; p.rgb[k] = clone(src); p.rgb[k].on = on; });
    sauver(); rendreZones(); T1AS.toast("Réglages copiés sur <strong>toutes les zones</strong>");
  });

  // =======================================================
  // 14. Capteurs : tableau, export CSV
  // =======================================================
  function rendreCapteurs() {
    var g = "", rows = "";
    CAPTEURS.forEach(function (c) {
      if (c.groupe !== g) { g = c.groupe; rows += '<tr class="group"><th colspan="5" scope="colgroup">' + g + "</th></tr>"; }
      rows += '<tr id="row-' + c.id + '"><td><input type="radio" name="sensor" id="sr-' + c.id + '" value="' + c.id + '"' + (c.id === capteurGraphe ? " checked" : "") + ' aria-label="Afficher ' + c.groupe + " " + c.nom.toLowerCase() + ' dans le graphique"></td>' +
        '<td><label for="sr-' + c.id + '">' + c.nom + "</label></td><td>–</td><td>–</td><td>–</td></tr>";
    });
    $("#sensor-rows").innerHTML = rows;
  }
  $("#sensor-rows").addEventListener("change", function (e) {
    capteurGraphe = e.target.value;
    var c = CAPTEURS.filter(function (x) { return x.id === capteurGraphe; })[0];
    txt("#sensor-chart-title", c.groupe + " · " + c.nom.toLowerCase() + " · 2 min");
    survol["#sensor-chart"] = null; dessinerTout();
  });
  $("#s-reset").addEventListener("click", function () {
    CAPTEURS.forEach(function (c) { minmax[c.id] = [Infinity, -Infinity]; });
    majTableau(); annoncer("Minimums et maximums remis à zéro");
  });
  $("#s-export").addEventListener("click", function () {
    var n = histo.cpu.length, lignes = ["seconde;" + CAPTEURS.map(function (c) { return c.groupe + " " + c.nom; }).join(";")];
    for (var i = 0; i < n; i++) {
      lignes.push(Math.round((i - n + 1) * S.reglages.rate / 1000) + ";" + CAPTEURS.map(function (c) { return (Math.round(histo[c.id][i] * 10) / 10).toString().replace(".", ","); }).join(";"));
    }
    var blob = new Blob(["﻿" + lignes.join("\n")], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "t1as-capteurs.csv"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    T1AS.toast("Export <strong>t1as-capteurs.csv</strong> téléchargé");
  });

  // =======================================================
  // 15. Paramètres
  // =======================================================
  function rendreReglages() {
    var r = S.reglages;
    $('[name="unit"][value="' + r.unite + '"]').checked = true;
    $("#set-rate").value = String(r.rate);
    $("#set-startup").checked = r.startup; $("#set-tray").checked = r.tray;
    $("#set-alert").checked = r.alerte; $("#set-alert-t").value = r.seuil; txt("#set-alert-out", deg(r.seuil));
    $("#set-alert-t").disabled = !r.alerte;
    txt("#fw-version", S.firmware); txt("#nav-fw", S.firmware);
  }
  $("#set-unit").addEventListener("change", function (e) { S.reglages.unite = e.target.value; sauver(); toutRemplir(); annoncer("Unité " + (e.target.value === "C" ? "Celsius" : "Fahrenheit")); });
  $("#set-rate").addEventListener("change", function (e) { S.reglages.rate = Number(e.target.value); sauver(); demarrer(); });
  ["startup", "tray"].forEach(function (k) { $("#set-" + k).addEventListener("change", function (e) { S.reglages[k] = e.target.checked; sauver(); }); });
  $("#set-alert").addEventListener("change", function (e) { S.reglages.alerte = e.target.checked; sauver(); rendreReglages(); dessinerTout(); });
  $("#set-alert-t").addEventListener("input", function (e) { S.reglages.seuil = Number(e.target.value); sauver(); txt("#set-alert-out", deg(S.reglages.seuil)); });
  $("#fw-check").addEventListener("click", function () {
    var btn = $("#fw-check"), msg = $("#fw-msg");
    if (S.firmware === "2.4.1") { msg.className = "test-result ok"; msg.textContent = "Ton firmware est à jour."; return; }
    if (btn.getAttribute("data-step") !== "install") {
      btn.disabled = true; msg.className = "test-result"; msg.textContent = "Recherche en cours…";
      setTimeout(function () {
        msg.textContent = "Version 2.4.1 disponible : meilleure gestion de la pompe et nouvel effet RGB.";
        btn.textContent = "Installer la 2.4.1"; btn.setAttribute("data-step", "install"); btn.disabled = false; btn.focus();
      }, T1AS.calme ? 200 : 1500);
      return;
    }
    btn.disabled = true; $("#fw-bar").hidden = false;
    var k = 0, bar = $("#fw-bar i");
    msg.textContent = "Installation… ne débranche pas le PC.";
    var iv = setInterval(function () {
      k += 4 + Math.random() * 6; bar.style.width = Math.min(100, k) + "%";
      if (k >= 100) {
        clearInterval(iv); S.firmware = "2.4.1"; sauver(); rendreReglages();
        msg.className = "test-result ok"; msg.textContent = "Firmware 2.4.1 installé ✓";
        btn.textContent = "Rechercher une mise à jour"; btn.removeAttribute("data-step"); btn.disabled = false;
        evenement("Firmware mis à jour en 2.4.1."); T1AS.toast("Firmware <strong>2.4.1</strong> installé");
      }
    }, T1AS.calme ? 20 : 220);
  });
  $("#set-reset").addEventListener("click", function () {
    var b = $("#set-reset");
    if (b.getAttribute("data-confirm") !== "1") { b.setAttribute("data-confirm", "1"); b.textContent = "Clique encore pour confirmer"; setTimeout(function () { b.removeAttribute("data-confirm"); b.textContent = "Réinitialiser l'appli"; }, 4000); return; }
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("t1as-") === 0) localStorage.removeItem(k); }); } catch (e) {}
    location.hash = "#accueil"; location.reload();
  });

  // =======================================================
  // 16. Démarrage
  // =======================================================
  function toutRemplir() {
    remplirSelectProfils(); rendreModes(); rendrePerf(); rendreGroupe(); rendreZones(); rendreProfils(); rendreReglages(); majTableau(); dessinerTout();
  }
  var timer;
  function demarrer() {
    clearInterval(timer);
    timer = setInterval(function () { tic(); majTableau(); dessinerTout(); }, S.reglages.rate);
  }

  // =======================================================
  // 17. Enregistrement de l'appareil auprès de l'appli
  // =======================================================
  T1AS.devices.pc = {
    id: "pc", ordre: 1, nom: "T1AS Vortex", type: "PC gaming",
    sections: [
      { id: "tableau", nom: "Tableau de bord", icon: "dashboard", vue: "v-dashboard" },
      { id: "performance", nom: "Performance", icon: "gauge", vue: "v-performance" },
      { id: "ventilation", nom: "Ventilation", icon: "fan", vue: "v-ventilation" },
      { id: "eclairage", nom: "Éclairage", icon: "light", vue: "v-eclairage" },
      { id: "capteurs", nom: "Capteurs", icon: "sensors", vue: "v-capteurs" }
    ],
    meta: function () {
      return T1AS.icon("usb") + "<span>USB</span>" + T1AS.icon("cpu") + "<span>CPU " + deg(sim.cpu) + "</span>";
    },
    infos: "Ryzen 7 9800X3D · RTX 5070 Ti · 32 Go DDR5",
    vignette: function () { return '<div class="pc-preview">' + pcSvg("pc-v" + Date.now()) + "</div>"; },
    rafraichir: function () { appliquerRgb(); },
    MODES: MODES,
    etat: function () { var p = profil(); return { mode: p.mode === "perso" ? "performance" : p.mode, rgb: p.rgb.fans.color }; },
    appliquer: function (c, rgb) {
      if (c.mode && MODES[c.mode]) choisirMode(c.mode);
      if (rgb) { var p = profil(); Object.keys(p.rgb).forEach(function (z) { p.rgb[z].color = rgb; p.rgb[z].on = true; if (p.rgb[z].effet === "temp") p.rgb[z].effet = "static"; }); sauver(); appliquerRgb(); rendreZones(); }
    },
    show: function () { requestAnimationFrame(dessinerTout); }
  };

  rendreCapteurs();
  for (var i = 0; i < 40; i++) tic();       // un peu d'historique au démarrage
  toutRemplir();
  evenement("T1AS Vortex connecté (firmware " + S.firmware + ").");
  evenement("Profil « " + profil().nom + " » chargé.");
  demarrer();
});
