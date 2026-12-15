// =========================================================
// T1AS Control · casque T1AS Aura Wireless
// égaliseur 10 bandes, micro (vrai test), éclairage, batterie
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = T1AS.$, $$ = T1AS.$$, vis = T1AS.vis, clamp = T1AS.clamp;

  var BANDES = ["31", "63", "125", "250", "500", "1k", "2k", "4k", "8k", "16k"];
  var PRESETS = {
    "Plat":     [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    "FPS":      [-4, -3, -2, 0, 1, 3, 5, 6, 4, 2],
    "Musique":  [4, 3, 1, 0, -1, 0, 1, 2, 3, 3],
    "Films":    [5, 4, 2, 0, 0, 1, 2, 1, 2, 1],
    "Basses":   [8, 7, 5, 2, 0, 0, 0, 0, 0, 0],
    "Voix":     [-3, -2, 0, 2, 4, 5, 4, 2, 0, -1]
  };
  var st = T1AS.store("casque", {
    eq: PRESETS.FPS.slice(), preset: "FPS", eqOn: true, volume: 65, surround: true,
    micVol: 70, nr: "leger", sidetone: 20, gate: -50,
    couleur: "#8b5cf6", effet: "breath", bright: 70, speed: 40,
    batterie: 17, extinction: 30, eco: false
  });
  var S = st.data;
  function sauver() { st.save(); }

  // =======================================================
  // 1. Audio : égaliseur avec courbe à glisser
  // =======================================================
  var W = 680, H = 260, L = 44, R = 16, T = 18, B = 34;
  var bx = function (i) { return L + (W - L - R) * i / 9; };
  var by = function (db) { return T + (H - T - B) * (12 - db) / 24; };
  // courbe lissée qui passe par les 10 points
  function chemin(pts) {
    var d = "M" + pts[0][0] + " " + pts[0][1];
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += " C" + (p1[0] + (p2[0] - p0[0]) / 6) + " " + (p1[1] + (p2[1] - p0[1]) / 6) + " " + (p2[0] - (p3[0] - p1[0]) / 6) + " " + (p2[1] - (p3[1] - p1[1]) / 6) + " " + p2[0] + " " + p2[1];
    }
    return d;
  }
  function dessinerEq() {
    var svg = $("#hs-eq"), h = '<defs><linearGradient id="eqf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".55"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs><g class="grid">';
    [-12, -6, 0, 6, 12].forEach(function (d) { h += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + by(d) + '" y2="' + by(d) + '"' + (d === 0 ? ' class="zero"' : "") + "/>"; });
    h += '</g><g class="axis">';
    [-12, -6, 0, 6, 12].forEach(function (d) { h += '<text x="' + (L - 8) + '" y="' + (by(d) + 4) + '" text-anchor="end">' + (d > 0 ? "+" : "") + d + "</text>"; });
    BANDES.forEach(function (b, i) { h += '<text x="' + bx(i) + '" y="' + (H - 10) + '" text-anchor="middle">' + b + "</text>"; });
    h += "</g>";
    var pts = S.eq.map(function (v, i) { return [bx(i), by(S.eqOn ? v : 0)]; });
    var d = chemin(pts);
    h += '<path class="eq-area" d="' + d + " L" + bx(9) + " " + by(-12) + " L" + bx(0) + " " + by(-12) + 'Z"/><path class="eq-line" d="' + d + '"/>';
    S.eq.forEach(function (v, i) {
      h += '<circle class="pt" r="9" cx="' + bx(i) + '" cy="' + by(S.eqOn ? v : 0) + '" data-i="' + i + '" tabindex="' + (S.eqOn ? 0 : -1) + '" role="slider" aria-orientation="vertical" aria-label="Bande ' + BANDES[i] + 'Hz" aria-valuemin="-12" aria-valuemax="12" aria-valuenow="' + v + '" aria-valuetext="' + (v > 0 ? "+" : "") + v + ' décibels à ' + BANDES[i] + 'Hz"' + (S.eqOn ? "" : ' aria-disabled="true"') + "/>";
    });
    svg.innerHTML = h;
    svg.classList.toggle("off", !S.eqOn);
    $$("#hs-presets button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-p") === S.preset)); });
  }
  function rendreAudio() {
    $("#hs-audio-view").innerHTML = vis.casque({ couleur: S.couleur, effet: S.effet, bright: S.bright });
    dessinerEq();
    $("#hs-eq-on").checked = S.eqOn;
    $("#hs-vol").value = S.volume; $("#hs-vol-out").textContent = S.volume + " %";
    $("#hs-surround").checked = S.surround;
    $("#hs-surround-txt").textContent = S.surround ? "Son spatial 7.1 activé : tu entends d'où viennent les pas." : "Son stéréo classique.";
  }
  $("#hs-presets").innerHTML = Object.keys(PRESETS).map(function (p) { return '<button type="button" data-p="' + p + '" aria-pressed="false">' + p + "</button>"; }).join("");
  $("#hs-presets").addEventListener("click", function (e) {
    var b = e.target.closest("[data-p]"); if (!b) return;
    S.preset = b.getAttribute("data-p"); S.eq = PRESETS[S.preset].slice(); S.eqOn = true; sauver(); rendreAudio();
    T1AS.annoncer("Préréglage " + S.preset);
  });
  function changerBande(i, v) { S.eq[i] = clamp(Math.round(v), -12, 12); S.preset = ""; sauver(); dessinerEq(); var p = $('#hs-eq .pt[data-i="' + i + '"]'); if (p) p.focus(); }
  var drag = null, svgEq = $("#hs-eq");
  svgEq.addEventListener("pointerdown", function (e) { var p = e.target.closest(".pt"); if (!p || !S.eqOn) return; drag = Number(p.getAttribute("data-i")); svgEq.setPointerCapture(e.pointerId); e.preventDefault(); });
  svgEq.addEventListener("pointermove", function (e) {
    if (drag == null) return;
    var r = svgEq.getBoundingClientRect(), y = (e.clientY - r.top) / r.height * H;
    changerBande(drag, 12 - (y - T) / (H - T - B) * 24);
  });
  svgEq.addEventListener("pointerup", function () { drag = null; });
  svgEq.addEventListener("keydown", function (e) {
    var p = e.target.closest(".pt"); if (!p || !S.eqOn) return;
    var i = Number(p.getAttribute("data-i")), v = S.eq[i];
    if (e.key === "ArrowUp") v++; else if (e.key === "ArrowDown") v--; else if (e.key === "PageUp") v += 3; else if (e.key === "PageDown") v -= 3;
    else if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); var n = $('#hs-eq .pt[data-i="' + clamp(i + (e.key === "ArrowRight" ? 1 : -1), 0, 9) + '"]'); if (n) n.focus(); return; }
    else if (e.key === "Home") v = 0; else return;
    e.preventDefault(); changerBande(i, v);
  });
  $("#hs-eq-on").addEventListener("change", function (e) { S.eqOn = e.target.checked; sauver(); dessinerEq(); T1AS.annoncer("Égaliseur " + (S.eqOn ? "activé" : "désactivé")); });
  $("#hs-vol").addEventListener("input", function (e) { S.volume = Number(e.target.value); $("#hs-vol-out").textContent = S.volume + " %"; sauver(); });
  $("#hs-surround").addEventListener("change", function (e) { S.surround = e.target.checked; sauver(); rendreAudio(); });

  // =======================================================
  // 2. Micro (vrai test avec ton micro si le navigateur l'autorise)
  // =======================================================
  var flux = null, actx = null, analyseur = null, raf = null, simul = null;
  function rendreMicro() {
    $("#hs-micvol").value = S.micVol; $("#hs-micvol-out").textContent = S.micVol + " %";
    $('[name="hs-nr"][value="' + S.nr + '"]').checked = true;
    $("#hs-side").value = S.sidetone; $("#hs-side-out").textContent = S.sidetone + " %";
    $("#hs-gate").value = S.gate; $("#hs-gate-out").textContent = S.gate + " dB";
    $("#mic-gate-line").style.left = ((S.gate + 80) / 80 * 100) + "%";
  }
  function niveau(db) {
    // db de -80 à 0
    var g = db + 20 * Math.log10(Math.max(.01, S.micVol / 70));
    var pct = clamp((g + 80) / 80, 0, 1);
    $("#mic-bar").style.width = (pct * 100) + "%";
    $("#mic-db").textContent = g > -79 ? Math.round(g) + " dB" : "–";
    var ouvert = g > S.gate;
    $("#mic-state").textContent = ouvert ? "Le micro transmet ta voix" : "Silence : le micro est coupé par le seuil";
    $("#mic-state").className = "mic-state " + (ouvert ? "on" : "");
  }
  function boucleMicro() {
    var buf = new Float32Array(analyseur.fftSize);
    analyseur.getFloatTimeDomainData(buf);
    var rms = Math.sqrt(buf.reduce(function (s, x) { return s + x * x; }, 0) / buf.length);
    var db = 20 * Math.log10(Math.max(rms, 1e-5));
    if (S.nr !== "off") db -= (S.nr === "fort" ? 6 : 3) * (db < -45 ? 1 : 0); // l'antibruit baisse les sons faibles
    niveau(db);
    raf = requestAnimationFrame(boucleMicro);
  }
  function arreterMicro() {
    if (raf) cancelAnimationFrame(raf); raf = null;
    if (simul) clearInterval(simul); simul = null;
    if (flux) flux.getTracks().forEach(function (t) { t.stop(); }); flux = null;
    if (actx) actx.close(); actx = null;
    $("#mic-test").innerHTML = T1AS.icon("mic") + "<span>Tester mon micro</span>";
    $("#mic-test").setAttribute("aria-pressed", "false");
    $("#mic-bar").style.width = "0"; $("#mic-db").textContent = "–"; $("#mic-state").textContent = "Test arrêté";
  }
  $("#mic-test").addEventListener("click", function () {
    if (raf || simul) return arreterMicro();
    $("#mic-test").innerHTML = T1AS.icon("stop") + "<span>Arrêter le test</span>";
    $("#mic-test").setAttribute("aria-pressed", "true");
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      $("#mic-msg").textContent = "Autorise l'accès au micro dans la fenêtre du navigateur.";
      navigator.mediaDevices.getUserMedia({ audio: { noiseSuppression: S.nr !== "off", echoCancellation: true } }).then(function (s) {
        flux = s; actx = new (window.AudioContext || window.webkitAudioContext)();
        analyseur = actx.createAnalyser(); analyseur.fftSize = 2048;
        actx.createMediaStreamSource(s).connect(analyseur);
        $("#mic-msg").textContent = "Parle : la barre suit ta voix en direct. Rien n'est enregistré.";
        boucleMicro();
      }).catch(function () { simulation(); });
    } else simulation();
  });
  function simulation() {
    $("#mic-msg").textContent = "Le navigateur n'a pas donné accès au micro, voici une simulation.";
    var t = 0;
    simul = setInterval(function () { t += .1; niveau(-60 + Math.abs(Math.sin(t * 2.3)) * 45 * (Math.sin(t * .7) > -.3 ? 1 : .2) + Math.random() * 5); }, 80);
  }
  $("#hs-micvol").addEventListener("input", function (e) { S.micVol = Number(e.target.value); sauver(); $("#hs-micvol-out").textContent = S.micVol + " %"; });
  $("#hs-nr-set").addEventListener("change", function (e) { S.nr = e.target.value; sauver(); });
  $("#hs-side").addEventListener("input", function (e) { S.sidetone = Number(e.target.value); sauver(); $("#hs-side-out").textContent = S.sidetone + " %"; });
  $("#hs-gate").addEventListener("input", function (e) { S.gate = Number(e.target.value); sauver(); rendreMicro(); });

  // =======================================================
  // 3. Éclairage
  // =======================================================
  function rendreEclairage() {
    $("#hs-light-view").innerHTML = vis.casque({ couleur: S.couleur, effet: S.effet, bright: S.bright });
    $("#hs-light-view").style.setProperty("--speed", (5.5 - S.speed / 100 * 4.5).toFixed(2) + "s");
    T1AS.cocherSwatch("hs-col", S.couleur); $("#hs-col-custom").value = S.couleur;
    $("#hs-effet").value = S.effet;
    $("#hs-bright").value = S.bright; $("#hs-bright-out").textContent = S.bright + " %";
    $("#hs-speed").value = S.speed; $("#hs-speed-out").textContent = S.speed + " %";
    $("#hs-speed").disabled = S.effet === "static" || S.effet === "off";
  }
  $("#hs-col").addEventListener("change", function (e) { S.couleur = e.target.value; sauver(); rendreEclairage(); $('[name="hs-col"]:checked').focus(); });
  $("#hs-col-custom").addEventListener("input", function (e) { S.couleur = e.target.value; sauver(); rendreEclairage(); });
  $("#hs-effet").addEventListener("change", function (e) { S.effet = e.target.value; sauver(); rendreEclairage(); });
  $("#hs-bright").addEventListener("input", function (e) { S.bright = Number(e.target.value); sauver(); rendreEclairage(); $("#hs-bright").focus(); });
  $("#hs-speed").addEventListener("input", function (e) { S.speed = Number(e.target.value); sauver(); rendreEclairage(); $("#hs-speed").focus(); });

  // =======================================================
  // 4. Batterie
  // =======================================================
  function autonomie() {
    var fRgb = S.effet === "off" ? 1 : 1 - .45 * S.bright / 100;
    var fVol = 1.15 - S.volume / 100 * .3;
    return 60 * fRgb * fVol * (S.surround ? .94 : 1) * (S.eco ? 1.2 : 1);
  }
  function rendreBatterie() {
    var tot = autonomie(), reste = tot * S.batterie / 100;
    $("#hs-batt-pct").textContent = S.batterie + " %";
    $("#hs-batt-ring").style.strokeDashoffset = (326.7 * (1 - S.batterie / 100)).toFixed(1);
    $("#hs-batt-ring").classList.toggle("low", S.batterie <= 20);
    $("#hs-batt-left").textContent = Math.floor(reste) + " h " + String(Math.round((reste % 1) * 60)).padStart(2, "0");
    $("#hs-batt-total").textContent = Math.round(tot) + " h";
    $("#hs-batt-warn").hidden = S.batterie > 20;
    $("#hs-off").value = S.extinction; $("#hs-off-out").textContent = S.extinction + " min";
    $("#hs-eco").checked = S.eco;
  }
  $("#hs-off").addEventListener("input", function (e) { S.extinction = Number(e.target.value); sauver(); $("#hs-off-out").textContent = S.extinction + " min"; });
  $("#hs-eco").addEventListener("change", function (e) {
    S.eco = e.target.checked;
    if (S.eco) { S.bright = Math.min(S.bright, 30); }
    sauver(); rendreBatterie(); T1AS.annoncer(S.eco ? "Mode économie activé" : "Mode économie désactivé");
  });

  // =======================================================
  // Enregistrement auprès de l'appli
  // =======================================================
  $("#hs-col").innerHTML = "<legend>Couleur</legend>" + T1AS.swatchesHtml("hs-col");
  T1AS.devices.casque = {
    id: "casque", ordre: 4, nom: "T1AS Aura Wireless", type: "Casque sans fil",
    infos: "Haut-parleurs 50 mm · son 7.1 · micro antibruit",
    sections: [
      { id: "audio", nom: "Audio & égaliseur", icon: "eq", vue: "hs-audio" },
      { id: "micro", nom: "Micro", icon: "mic", vue: "hs-micro" },
      { id: "eclairage", nom: "Éclairage", icon: "light", vue: "hs-eclairage" },
      { id: "batterie", nom: "Batterie", icon: "battery", vue: "hs-batterie" }
    ],
    couleur: function () { return S.couleur; },
    batterie: function () { return S.batterie; },
    meta: function () { return T1AS.icon("battery") + '<span class="' + (S.batterie <= 20 ? "low" : "") + '">' + S.batterie + " %</span>" + T1AS.icon("wireless") + "<span>2,4 GHz</span>" + T1AS.icon("eq") + "<span>" + (S.preset || "Perso") + "</span>"; },
    PRESETS: PRESETS,
    etat: function () { return { preset: S.preset || "Plat", eq: S.eq.slice(), surround: S.surround, nr: S.nr, rgb: S.couleur }; },
    appliquer: function (c, rgb) {
      if (c.eq) { S.eq = c.eq.slice(); S.preset = c.preset && PRESETS[c.preset] && PRESETS[c.preset].join() === c.eq.join() ? c.preset : ""; }
      else if (c.preset && PRESETS[c.preset]) { S.preset = c.preset; S.eq = PRESETS[c.preset].slice(); }
      S.eqOn = true;
      if (c.surround != null) S.surround = c.surround;
      if (c.nr) S.nr = c.nr;
      if (rgb) S.couleur = rgb;
      sauver();
    },
    vignette: function () { return '<div class="hs-wrap" style="--speed:' + (5.5 - S.speed / 100 * 4.5).toFixed(2) + 's">' + vis.casque({ couleur: S.couleur, effet: S.effet, bright: S.bright }) + "</div>"; },
    show: function (sec) {
      if (sec !== "micro" && (raf || simul)) arreterMicro();
      if (sec === "audio") rendreAudio();
      if (sec === "micro") rendreMicro();
      if (sec === "eclairage") rendreEclairage();
      if (sec === "batterie") rendreBatterie();
    },
    quitter: function () { if (raf || simul) arreterMicro(); }
  };
});
