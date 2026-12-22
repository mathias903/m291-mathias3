// =========================================================
// T1AS Control · clavier T1AS Strike 60 HE
// éclairage (effets et touche par touche), affectations, macros,
// performance (switchs magnétiques), testeur de touches
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = T1AS.$, $$ = T1AS.$$, vis = T1AS.vis, TOUCHES = vis.TOUCHES;

  var st = T1AS.store("clavier", {
    mode: "effet", effet: "wave", couleur: "#2f6fee", bright: 90, speed: 50,
    perkey: { KeyW: "#ff2d75", KeyA: "#ff2d75", KeyS: "#ff2d75", KeyD: "#ff2d75", Space: "#22d3ee" },
    pinceau: "#ff2d75",
    assign: { base: {}, fn: {} },
    actuation: 1.2, rapid: true, sens: .15, snap: false, poll: "8000",
    jeu: { win: true, alttab: false, altf4: true }
  });
  var S = st.data;
  function sauver() { st.save(); }

  // ---------- couleur de chaque touche selon le mode ----------
  function couleur(k) {
    if (S.mode === "touche") return S.perkey[k.code] || null;
    if (S.effet === "off") return null;
    if (S.effet === "wave" || S.effet === "spectrum") return "#ff2d55";
    return S.couleur;
  }
  function claire(hex) {
    var h = String(hex).replace("#", ""); if (h.length !== 6) return false;
    return (parseInt(h.slice(0, 2), 16) * 299 + parseInt(h.slice(2, 4), 16) * 587 + parseInt(h.slice(4, 6), 16) * 114) / 1000 > 150;
  }
  function effetSvg() { return S.mode === "touche" ? "static" : S.effet; }
  function vitesse() { return (5.5 - S.speed / 100 * 4.5).toFixed(2) + "s"; }

  // ---------- navigation au clavier dans un clavier dessiné (« roving tabindex ») ----------
  function voisin(code, dir) {
    var k = TOUCHES.filter(function (t) { return t.code === code; })[0];
    var cx = k.x + k.w / 2, best = null, bd = Infinity;
    TOUCHES.forEach(function (t) {
      var tx = t.x + t.w / 2, dx = tx - cx, dy = t.y - k.y;
      var ok = dir === "ArrowRight" ? dy === 0 && dx > 0 : dir === "ArrowLeft" ? dy === 0 && dx < 0 : dir === "ArrowDown" ? dy === 1 : dy === -1;
      if (!ok) return;
      var d = Math.abs(dx) + Math.abs(dy) * 3;
      if (d < bd) { bd = d; best = t; }
    });
    return best && best.code;
  }
  function activerNavigation(box, onAct, onPaint) {
    var peint = false;
    box.addEventListener("keydown", function (e) {
      var g = e.target.closest && e.target.closest(".key"); if (!g) return;
      if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].indexOf(e.key) !== -1) {
        e.preventDefault();
        var n = voisin(g.getAttribute("data-k"), e.key); if (!n) return;
        var ng = $('[data-k="' + n + '"]', box);
        g.tabIndex = -1; ng.tabIndex = 0; ng.focus();
      } else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onAct(g.getAttribute("data-k")); }
    });
    box.addEventListener("pointerdown", function (e) {
      var g = e.target.closest(".key"); if (!g) return;
      e.preventDefault();
      $$(".key", box).forEach(function (x) { x.tabIndex = -1; }); g.tabIndex = 0; g.focus();
      peint = !!onPaint; onAct(g.getAttribute("data-k"));
    });
    if (onPaint) {
      box.addEventListener("pointerover", function (e) { if (!peint || !(e.buttons & 1)) return; var g = e.target.closest(".key"); if (g) onPaint(g.getAttribute("data-k")); });
      window.addEventListener("pointerup", function () { peint = false; });
    }
  }
  function majTouche(box, code, col) {
    var g = $('[data-k="' + code + '"]', box); if (!g) return;
    g.style.setProperty("--k", col || "#2a2f3d");
    g.classList.toggle("lit", !!col); g.classList.toggle("light", !!col && claire(col));
  }

  // =======================================================
  // 1. Éclairage
  // =======================================================
  var boxL = $("#kb-light-view");
  function rendreEclairage() {
    boxL.innerHTML = vis.clavier({ couleur: couleur, effet: effetSvg(), interactif: S.mode === "touche", label: "Clavier : clique sur les touches pour les peindre" });
    boxL.style.setProperty("--speed", vitesse());
    boxL.style.setProperty("--kb-b", (S.bright / 100).toFixed(2));
    $('[name="kb-mode"][value="' + S.mode + '"]').checked = true;
    $("#kb-effet-zone").hidden = S.mode !== "effet";
    $("#kb-perkey-zone").hidden = S.mode !== "touche";
    $("#kb-effet").value = S.effet;
    T1AS.cocherSwatch("kb-col", S.couleur); $("#kb-col-custom").value = S.couleur;
    T1AS.cocherSwatch("kb-brush", S.pinceau); $("#kb-brush-custom").value = S.pinceau;
    $("#kb-bright").value = S.bright; $("#kb-bright-out").textContent = S.bright + " %";
    $("#kb-speed").value = S.speed; $("#kb-speed-out").textContent = S.speed + " %";
    $("#kb-speed").disabled = ["static", "off", "reactive"].indexOf(S.effet) !== -1 || S.mode === "touche";
    $("#kb-col-wrap").hidden = S.effet === "wave" || S.effet === "spectrum" || S.effet === "off";
  }
  function peindre(code) {
    if (S.mode !== "touche") return;
    S.perkey[code] = S.pinceau; majTouche(boxL, code, S.pinceau); sauver();
  }
  activerNavigation(boxL, peindre, peindre);
  $("#kb-mode").addEventListener("change", function (e) { S.mode = e.target.value; sauver(); rendreEclairage(); T1AS.annoncer(S.mode === "touche" ? "Mode touche par touche : choisis une couleur puis clique sur les touches" : "Mode effet"); });
  $("#kb-effet").addEventListener("change", function (e) { S.effet = e.target.value; sauver(); rendreEclairage(); T1AS.annoncer("Effet " + e.target.selectedOptions[0].text); });
  $("#kb-col").addEventListener("change", function (e) { S.couleur = e.target.value; sauver(); rendreEclairage(); $('[name="kb-col"]:checked').focus(); });
  $("#kb-col-custom").addEventListener("input", function (e) { S.couleur = e.target.value; sauver(); rendreEclairage(); });
  $("#kb-brush").addEventListener("change", function (e) { S.pinceau = e.target.value; sauver(); $("#kb-brush-custom").value = S.pinceau; });
  $("#kb-brush-custom").addEventListener("input", function (e) { S.pinceau = e.target.value; sauver(); T1AS.cocherSwatch("kb-brush", S.pinceau); });
  $("#kb-bright").addEventListener("input", function (e) { S.bright = Number(e.target.value); $("#kb-bright-out").textContent = S.bright + " %"; boxL.style.setProperty("--kb-b", (S.bright / 100).toFixed(2)); sauver(); });
  $("#kb-speed").addEventListener("input", function (e) { S.speed = Number(e.target.value); $("#kb-speed-out").textContent = S.speed + " %"; boxL.style.setProperty("--speed", vitesse()); sauver(); });
  $("#kb-fill").addEventListener("click", function () { TOUCHES.forEach(function (k) { S.perkey[k.code] = S.pinceau; }); sauver(); rendreEclairage(); T1AS.annoncer("Tout le clavier est peint"); });
  $("#kb-wasd").addEventListener("click", function () {
    ["KeyW", "KeyA", "KeyS", "KeyD", "Space", "ShiftLeft", "ControlLeft", "KeyR", "KeyE", "KeyQ", "KeyF"].forEach(function (c) { S.perkey[c] = S.pinceau; });
    sauver(); rendreEclairage(); T1AS.annoncer("Zone de jeu ZQSD et touches d'action peintes");
  });
  $("#kb-clear").addEventListener("click", function () { S.perkey = {}; sauver(); rendreEclairage(); T1AS.annoncer("Toutes les touches sont éteintes"); });

  // effet réactif : la touche s'allume quand on appuie dessus
  document.addEventListener("keydown", function (e) {
    if (S.mode !== "effet" || S.effet !== "reactive") return;
    $$('[data-k="' + e.code + '"]').forEach(function (g) {
      if (!g.closest(".kb-react")) return;
      g.classList.remove("hit"); void g.getBoundingClientRect(); g.classList.add("hit");
    });
  });

  // =======================================================
  // 2. Touches (affectations par calque) + macros
  // =======================================================
  var boxA = $("#kb-assign-view"), calque = "base", choisie = "KeyQ";
  function marques() { var m = {}; Object.keys(S.assign[calque]).forEach(function (c) { m[c] = true; }); return m; }
  function rendreAffectations(focus) {
    boxA.innerHTML = vis.clavier({ couleur: function (k) { return S.assign[calque][k.code] ? "#2f6fee" : null; }, calque: calque, marques: marques(), selection: choisie, interactif: true, label: "Clavier : choisis une touche à modifier" });
    $$(".key", boxA).forEach(function (g) { g.tabIndex = g.getAttribute("data-k") === choisie ? 0 : -1; });
    if (focus) { var f = $('[data-k="' + choisie + '"]', boxA); if (f) f.focus(); }
    rendreEditeur();
    rendreListe();
  }
  function rendreEditeur() {
    var k = TOUCHES.filter(function (t) { return t.code === choisie; })[0];
    $("#kb-key-name").textContent = (calque === "fn" ? "Fn + " : "") + k.nom + (calque === "fn" && k.fn ? " (" + k.fn + ")" : "");
    T1AS.editeurAction({
      conteneur: $("#kb-key-editor"),
      action: S.assign[calque][choisie],
      onChange: function (a) {
        if (a.type === "defaut") delete S.assign[calque][choisie]; else S.assign[calque][choisie] = a;
        sauver();
        var g = $('[data-k="' + choisie + '"]', boxA);
        g.classList.toggle("lit", a.type !== "defaut"); g.style.setProperty("--k", a.type !== "defaut" ? "#2f6fee" : "#2a2f3d");
        rendreListe();
        T1AS.annoncer(k.nom + " : " + T1AS.texteAction(a));
      }
    });
    $("#kb-key-reset").disabled = !S.assign[calque][choisie];
  }
  function rendreListe() {
    var l = [];
    ["base", "fn"].forEach(function (c) {
      Object.keys(S.assign[c]).forEach(function (code) {
        var k = TOUCHES.filter(function (t) { return t.code === code; })[0];
        l.push("<li><span>" + (c === "fn" ? "Fn + " : "") + T1AS.echap(k.nom) + "</span><b>" + T1AS.echap(T1AS.texteAction(S.assign[c][code])) + "</b></li>");
      });
    });
    $("#kb-assign-list").innerHTML = l.length ? l.join("") : '<li class="empty-li">Aucune touche personnalisée pour l\'instant.</li>';
  }
  activerNavigation(boxA, function (code) {
    if (code === "Fn") { T1AS.toast("La touche <strong>Fn</strong> sert à changer de calque, elle ne se modifie pas.", "warn"); return; }
    choisie = code;
    $$(".key", boxA).forEach(function (g) { var s = g.getAttribute("data-k") === code; g.classList.toggle("sel", s); g.setAttribute("aria-pressed", String(s)); });
    rendreEditeur();
  });
  $("#kb-layer").addEventListener("change", function (e) { calque = e.target.value; rendreAffectations(); T1AS.annoncer("Calque " + (calque === "fn" ? "Fn" : "de base")); });
  $("#kb-key-reset").addEventListener("click", function () { delete S.assign[calque][choisie]; sauver(); rendreAffectations(true); T1AS.annoncer("Touche remise par défaut"); });
  $("#kb-assign-reset").addEventListener("click", function () { S.assign = { base: {}, fn: {} }; sauver(); rendreAffectations(); T1AS.toast("Toutes les touches sont remises <strong>par défaut</strong>"); });
  T1AS.gestionMacros($("#kb-macros"), function () { rendreEditeur(); });

  // =======================================================
  // 3. Performance (switchs magnétiques)
  // =======================================================
  function rendrePerf() {
    $("#kb-act").value = S.actuation; $("#kb-act-out").textContent = S.actuation.toFixed(1).replace(".", ",") + " mm";
    $("#kb-rapid").checked = S.rapid;
    $("#kb-sens").value = S.sens; $("#kb-sens-out").textContent = S.sens.toFixed(2).replace(".", ",") + " mm"; $("#kb-sens").disabled = !S.rapid;
    $("#kb-snap").checked = S.snap;
    $('[name="kb-poll"][value="' + S.poll + '"]').checked = true;
    $("#kb-win").checked = S.jeu.win; $("#kb-alttab").checked = S.jeu.alttab; $("#kb-altf4").checked = S.jeu.altf4;
    // schéma de la course de la touche
    var y = 30 + S.actuation / 4 * 150;
    $("#switch-act").setAttribute("y1", y); $("#switch-act").setAttribute("y2", y);
    $("#switch-act-txt").setAttribute("y", y - 6);
    $("#switch-act-txt").textContent = "Activation " + S.actuation.toFixed(1).replace(".", ",") + " mm";
    $("#switch-svg").style.setProperty("--act", (S.actuation / 4).toFixed(3));
    var gain = Math.max(0, (2 - S.actuation) / 120 * 1000) + (S.rapid ? 4 : 0) + (Number(S.poll) - 1000) / 8000 * 0.9;
    $("#kb-gain").textContent = gain.toFixed(1).replace(".", ",") + " ms";
  }
  $("#kb-act").addEventListener("input", function (e) { S.actuation = Number(e.target.value); sauver(); rendrePerf(); });
  $("#kb-sens").addEventListener("input", function (e) { S.sens = Number(e.target.value); sauver(); rendrePerf(); });
  $("#kb-rapid").addEventListener("change", function (e) { S.rapid = e.target.checked; sauver(); rendrePerf(); T1AS.annoncer("Rapid Trigger " + (S.rapid ? "activé" : "désactivé")); });
  $("#kb-snap").addEventListener("change", function (e) { S.snap = e.target.checked; sauver(); });
  $("#kb-poll-set").addEventListener("change", function (e) { S.poll = e.target.value; sauver(); rendrePerf(); });
  ["win", "alttab", "altf4"].forEach(function (k) { $("#kb-" + k).addEventListener("change", function (e) { S.jeu[k] = e.target.checked; sauver(); }); });
  $$("[data-act-preset]").forEach(function (b) {
    b.addEventListener("click", function () {
      var p = b.getAttribute("data-act-preset");
      if (p === "fps") { S.actuation = .4; S.rapid = true; S.sens = .1; S.snap = true; }
      if (p === "frappe") { S.actuation = 2; S.rapid = false; S.snap = false; }
      if (p === "equilibre") { S.actuation = 1.2; S.rapid = true; S.sens = .25; S.snap = false; }
      sauver(); rendrePerf(); T1AS.annoncer("Préréglage " + b.textContent + " appliqué");
    });
  });

  // =======================================================
  // 4. Testeur de touches (avec ton vrai clavier)
  // =======================================================
  var boxT = $("#kb-test-view"), testees = {}, enfoncees = {}, total = 0, maxSimul = 0, capture = false;
  function rendreTest() {
    boxT.innerHTML = vis.clavier({ couleur: function (k) { return enfoncees[k.code] ? "#22d3ee" : testees[k.code] ? "#2f6fee" : null; }, effet: "static" });
    var n = Object.keys(testees).filter(function (c) { return TOUCHES.some(function (t) { return t.code === c; }); }).length;
    $("#kt-count").textContent = n + " / " + (TOUCHES.length - 1);
    $("#kt-bar").style.width = (n / (TOUCHES.length - 1) * 100) + "%";
    $("#kt-total").textContent = total;
    $("#kt-max").textContent = maxSimul;
  }
  function testeur(e) {
    if (!capture && !$("#kb-test-view").closest(".dview").offsetParent) return;
    var visible = !!$("#kb-test-view").offsetParent;
    if (!visible) return;
    if (capture) {
      if (e.key === "Escape" && e.type === "keydown") { basculerCapture(false); return; }
      e.preventDefault();
    }
    if (e.type === "keydown") {
      if (e.repeat) return;
      enfoncees[e.code] = true; testees[e.code] = true; total++;
      maxSimul = Math.max(maxSimul, Object.keys(enfoncees).length);
      $("#kt-last").textContent = (T1AS.nomCode(e.code) || e.code) + "  ·  " + e.code;
    } else delete enfoncees[e.code];
    var g = $('[data-k="' + e.code + '"]', boxT);
    if (g) majTouche(boxT, e.code, enfoncees[e.code] ? "#22d3ee" : "#2f6fee");
    $("#kt-total").textContent = total; $("#kt-max").textContent = maxSimul;
    var n = Object.keys(testees).filter(function (c) { return TOUCHES.some(function (t) { return t.code === c; }); }).length;
    $("#kt-count").textContent = n + " / " + (TOUCHES.length - 1);
    $("#kt-bar").style.width = (n / (TOUCHES.length - 1) * 100) + "%";
  }
  function basculerCapture(on) {
    capture = on;
    var b = $("#kt-capture");
    b.setAttribute("aria-pressed", String(on));
    b.innerHTML = on ? T1AS.icon("stop") + "<span>Arrêter la capture (Échap)</span>" : T1AS.icon("record") + "<span>Capturer toutes les touches</span>";
    $("#kt-zone").classList.toggle("capturing", on);
    T1AS.annoncer(on ? "Capture active : toutes les touches sont testées. Échap pour arrêter." : "Capture arrêtée");
  }
  document.addEventListener("keydown", testeur, true);
  document.addEventListener("keyup", testeur, true);
  window.addEventListener("blur", function () { enfoncees = {}; });
  $("#kt-capture").addEventListener("click", function () { basculerCapture(!capture); });
  $("#kt-reset").addEventListener("click", function () { testees = {}; enfoncees = {}; total = 0; maxSimul = 0; $("#kt-last").textContent = "–"; rendreTest(); T1AS.annoncer("Test remis à zéro"); });

  // =======================================================
  // Enregistrement auprès de l'appli
  // =======================================================
  T1AS.devices.clavier = {
    id: "clavier", ordre: 2, nom: "T1AS Strike 60 HE", type: "Clavier magnétique 60 %",
    infos: "Switchs magnétiques · 8000 Hz · USB-C",
    sections: [
      { id: "eclairage", nom: "Éclairage", icon: "light", vue: "kb-eclairage" },
      { id: "touches", nom: "Touches & macros", icon: "keys", vue: "kb-touches" },
      { id: "performance", nom: "Performance", icon: "bolt", vue: "kb-performance" },
      { id: "test", nom: "Testeur", icon: "test", vue: "kb-test" }
    ],
    couleur: function () { return S.mode === "touche" ? (S.pinceau) : S.effet === "off" ? "#2a2f3d" : S.couleur; },
    meta: function () { return T1AS.icon("usb") + "<span>USB-C</span>" + T1AS.icon("bolt") + "<span>" + S.poll + " Hz</span>"; },
    etat: function () { return { actuation: S.actuation, rapid: S.rapid, sens: S.sens, snap: S.snap, effet: S.mode === "touche" ? "static" : S.effet, win: S.jeu.win, rgb: S.couleur }; },
    appliquer: function (c, rgb) {
      ["actuation", "rapid", "sens", "snap"].forEach(function (k) { if (c[k] != null) S[k] = c[k]; });
      if (c.effet) { S.mode = "effet"; S.effet = c.effet; }
      if (c.win != null) { S.jeu.win = c.win; S.jeu.altf4 = c.win; }
      if (rgb) S.couleur = rgb;
      sauver();
    },
    vignette: function () {
      return '<div class="kb-wrap kb-react" style="--speed:' + vitesse() + ";--kb-b:" + (S.bright / 100) + '">' + vis.clavier({ couleur: couleur, effet: effetSvg() }) + "</div>";
    },
    show: function (sec) {
      if (sec === "eclairage") rendreEclairage();
      if (sec === "touches") rendreAffectations();
      if (sec === "performance") rendrePerf();
      if (sec === "test") rendreTest();
      if (sec !== "test" && capture) basculerCapture(false);
    }
  };
  boxL.classList.add("kb-react");
  $("#kb-col").innerHTML = '<legend>Couleur</legend>' + T1AS.swatchesHtml("kb-col");
  $("#kb-brush").innerHTML = '<legend>Couleur du pinceau</legend>' + T1AS.swatchesHtml("kb-brush");
});
