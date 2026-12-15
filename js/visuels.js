// =========================================================
// T1AS Control · dessins des appareils (SVG)
// clavier 60 % QWERTZ suisse, souris, casque, lampe
// =========================================================
(function () {
  "use strict";
  var uid = 0;

  // ---------- Disposition du clavier (60 %, QWERTZ CH) ----------
  // [code de la touche, texte, largeur en unités, texte du calque FN]
  var RANGEES = [
    [["Backquote", "§", 1, "Échap"], ["Digit1", "1", 1, "F1"], ["Digit2", "2", 1, "F2"], ["Digit3", "3", 1, "F3"], ["Digit4", "4", 1, "F4"], ["Digit5", "5", 1, "F5"], ["Digit6", "6", 1, "F6"], ["Digit7", "7", 1, "F7"], ["Digit8", "8", 1, "F8"], ["Digit9", "9", 1, "F9"], ["Digit0", "0", 1, "F10"], ["Minus", "'", 1, "F11"], ["Equal", "^", 1, "F12"], ["Backspace", "⌫", 2, "Suppr"]],
    [["Tab", "Tab", 1.5], ["KeyQ", "Q", 1], ["KeyW", "W", 1], ["KeyE", "E", 1], ["KeyR", "R", 1], ["KeyT", "T", 1], ["KeyY", "Z", 1], ["KeyU", "U", 1], ["KeyI", "I", 1, "↑"], ["KeyO", "O", 1], ["KeyP", "P", 1, "Impr"], ["BracketLeft", "ü", 1, "Début"], ["BracketRight", "¨", 1, "Fin"], ["Backslash", "$", 1.5, "Insert"]],
    [["CapsLock", "Maj ⇪", 1.75], ["KeyA", "A", 1], ["KeyS", "S", 1], ["KeyD", "D", 1], ["KeyF", "F", 1], ["KeyG", "G", 1], ["KeyH", "H", 1], ["KeyJ", "J", 1, "←"], ["KeyK", "K", 1, "↓"], ["KeyL", "L", 1, "→"], ["Semicolon", "ö", 1, "Pg↑"], ["Quote", "ä", 1, "Pg↓"], ["Enter", "Entrée", 2.25]],
    [["ShiftLeft", "⇧", 1.25], ["IntlBackslash", "<", 1], ["KeyZ", "Y", 1], ["KeyX", "X", 1], ["KeyC", "C", 1], ["KeyV", "V", 1], ["KeyB", "B", 1], ["KeyN", "N", 1], ["KeyM", "M", 1, "Muet"], ["Comma", ",", 1, "Vol−"], ["Period", ".", 1, "Vol+"], ["Slash", "-", 1, "Pause"], ["ShiftRight", "⇧", 2.75]],
    [["ControlLeft", "Ctrl", 1.25], ["MetaLeft", "Win", 1.25, "Verr."], ["AltLeft", "Alt", 1.25], ["Space", "", 6.25, "Lecture"], ["AltRight", "AltGr", 1.25], ["Fn", "Fn", 1.25], ["ContextMenu", "Menu", 1.25], ["ControlRight", "Ctrl", 1.25]]
  ];
  var TOUCHES = [];
  RANGEES.forEach(function (r, y) {
    var x = 0;
    r.forEach(function (k) {
      TOUCHES.push({ code: k[0], label: k[1], w: k[2], fn: k[3] || "", x: x, y: y, nom: nomTouche(k[0], k[1]) });
      x += k[2];
    });
  });
  function nomTouche(code, label) {
    var noms = { Space: "Espace", Backspace: "Retour arrière", Tab: "Tabulation", CapsLock: "Verrouillage majuscules", Enter: "Entrée", ShiftLeft: "Majuscule gauche", ShiftRight: "Majuscule droite", ControlLeft: "Contrôle gauche", ControlRight: "Contrôle droite", MetaLeft: "Windows", AltLeft: "Alt", AltRight: "Alt Gr", Fn: "Fonction", ContextMenu: "Menu", Backquote: "Paragraphe", IntlBackslash: "Plus petit que" };
    return noms[code] || label;
  }

  // texte clair ou foncé selon la couleur de la touche
  function claire(hex) {
    var h = String(hex).replace("#", "");
    if (h.length !== 6) return false;
    var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 150;
  }

  // ---------- Logo T1AS (le vrai logo, coloré avec un masque) ----------
  var LOGO = "assets/logo-t1as-web.png", LOGO_R = 123 / 480;
  function logo(x, y, w, cls, couleur) {
    var id = "lg" + (++uid), h = w * LOGO_R;
    return '<mask id="' + id + '" maskUnits="userSpaceOnUse" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="mask-type:alpha">' +
      '<image href="' + LOGO + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></mask>' +
      '<rect' + (cls ? ' class="' + cls + '"' : "") + ' x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" mask="url(#' + id + ')"' + (couleur ? ' fill="' + couleur + '"' : "") + "/>";
  }

  // ---------- Clavier ----------
  // o = { couleur(touche) -> couleur ou null, effet, calque: "base"|"fn", marques: {code:true}, selection, interactif, presses: {code:true} }
  function clavier(o) {
    o = o || {};
    var id = "kb" + (++uid), U = 46, G = 5, P = 22;
    var W = 15 * U + P * 2, H = 5 * U + P * 2 + 6;
    var s = '<svg class="kb-svg fx-' + (o.effet || "static") + '" viewBox="0 0 ' + W + " " + H + '"' +
      (o.interactif ? ' role="group" aria-label="' + (o.label || "Clavier") + '"' : ' aria-hidden="true" focusable="false"') + ">" +
      "<defs>" +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262a36"/><stop offset="1" stop-color="#11131a"/></linearGradient>' +
      '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>' +
      '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>' +
      "</defs>" +
      '<rect class="kb-glow" x="10" y="14" width="' + (W - 20) + '" height="' + (H - 18) + '" rx="22" filter="url(#' + id + 'g)"/>' +
      '<rect x="4" y="4" width="' + (W - 8) + '" height="' + (H - 8) + '" rx="20" fill="url(#' + id + 'b)" stroke="#353a49"/>' +
      '<rect x="12" y="12" width="' + (W - 24) + '" height="' + (H - 24) + '" rx="12" fill="#0b0d12"/>';
    TOUCHES.forEach(function (k, i) {
      var x = P + k.x * U, y = P + k.y * U, w = k.w * U - G, h = U - G;
      var c = o.couleur ? o.couleur(k) : null;
      var lab = o.calque === "fn" ? (k.fn || k.label) : k.label;
      var dim = o.calque === "fn" && !k.fn && k.code !== "Fn";
      var cls = "key" + (c ? " lit" : "") + (o.selection === k.code ? " sel" : "") + (o.presses && o.presses[k.code] ? " down" : "") + (dim ? " dim" : "") + (c && claire(c) ? " light" : "");
      var attrs = ' data-k="' + k.code + '" style="--k:' + (c || "#2a2f3d") + ";--col:" + Math.round(k.x + k.w / 2) + '"';
      if (o.interactif) attrs += ' role="button" tabindex="' + (i === 0 ? 0 : -1) + '" aria-label="' + k.nom + (o.calque === "fn" && k.fn ? ", Fn " + k.fn : "") + (o.marques && o.marques[k.code] ? ", personnalisée" : "") + '" aria-pressed="' + (o.selection === k.code) + '"';
      s += '<g class="' + cls + '"' + attrs + ">" +
        '<rect class="kbase" x="' + x + '" y="' + (y + 3) + '" width="' + w + '" height="' + h + '" rx="7"/>' +
        '<rect class="kcap" x="' + x + '" y="' + y + '" width="' + w + '" height="' + (h - 2) + '" rx="7"/>' +
        '<rect class="kshine" x="' + (x + 3) + '" y="' + (y + 2) + '" width="' + (w - 6) + '" height="' + (h - 9) + '" rx="5" fill="url(#' + id + 's)"/>' +
        (lab ? '<text class="kl" x="' + (x + w / 2) + '" y="' + (y + h / 2 + 3) + '" text-anchor="middle" font-size="' + (lab.length > 3 ? 10.5 : 13) + '">' + lab + "</text>" : "") +
        (o.marques && o.marques[k.code] ? '<circle class="kmark" cx="' + (x + w - 7) + '" cy="' + (y + 7) + '" r="3.5"/>' : "") +
        "</g>";
    });
    return s + logo(W - 196, H - 15.5, 40, "kb-logo") + '<text x="' + (W - 34) + '" y="' + (H - 7) + '" class="kb-brand" text-anchor="end">STRIKE 60 HE</text></svg>';
  }

  // ---------- Souris (vue de dessus) ----------
  // o = { couleur, effet, bright, dpiCouleurs:[], dpiActif, selection, interactif, presses:{gauche:true} }
  function souris(o) {
    o = o || {};
    var id = "ms" + (++uid);
    var c = o.couleur || "#2f6fee";
    var dots = (o.dpiCouleurs || ["#2f6fee"]).map(function (col, i, a) {
      var x = 120 - (a.length - 1) * 4.5 + i * 9;
      return '<circle cx="' + x + '" cy="129" r="3" fill="' + col + '" opacity="' + (i === o.dpiActif ? 1 : .22) + '"/>';
    }).join("");
    function zone(btn, nom, d) {
      var sel = o.selection === btn ? " sel" : "", down = o.presses && o.presses[btn] ? " down" : "";
      return '<path class="mzone' + sel + down + '" data-btn="' + btn + '" d="' + d + '"' +
        (o.interactif ? ' role="button" tabindex="' + (btn === "gauche" ? 0 : -1) + '" aria-label="' + nom + '" aria-pressed="' + (o.selection === btn) + '"' : "") + "/>";
    }
    return '<svg class="ms-svg fx-' + (o.effet || "static") + '" viewBox="0 0 240 390"' + (o.interactif ? ' role="group" aria-label="Boutons de la souris"' : ' aria-hidden="true" focusable="false"') + ' style="--rgb:' + c + ";--b:" + ((o.bright == null ? 100 : o.bright) / 100) + '">' +
      "<defs>" +
      '<radialGradient id="' + id + 'b" cx=".45" cy=".3" r=".9"><stop offset="0" stop-color="#3a4050"/><stop offset=".55" stop-color="#1c1f29"/><stop offset="1" stop-color="#0c0e13"/></radialGradient>' +
      '<linearGradient id="' + id + 'w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d0f14"/><stop offset=".5" stop-color="#4b5263"/><stop offset="1" stop-color="#0d0f14"/></linearGradient>' +
      '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>' +
      "</defs>" +
      '<ellipse class="ms-glow" cx="120" cy="300" rx="90" ry="60" filter="url(#' + id + 'g)"/>' +
      // boutons latéraux
      '<rect x="22" y="168" width="18" height="36" rx="7" fill="#2a2f3d" stroke="#454b5c"/>' +
      '<rect x="22" y="210" width="18" height="36" rx="7" fill="#2a2f3d" stroke="#454b5c"/>' +
      // coque
      '<path d="M120 18C178 18 206 72 206 150V252C206 330 170 368 120 368S34 330 34 252V150C34 72 62 18 120 18Z" fill="url(#' + id + 'b)" stroke="#4a5062" stroke-width="1.5"/>' +
      '<path d="M120 18V150M36 152Q120 170 204 152" stroke="#07080c" stroke-width="3" fill="none"/>' +
      // bande lumineuse arrière + logo
      '<path class="ms-led" d="M60 330Q120 372 180 330" stroke-width="5" fill="none" stroke-linecap="round"/>' +
      logo(88, 266, 64, "ms-logo") +
      // molette
      '<rect x="109" y="56" width="22" height="54" rx="11" fill="#08090d"/>' +
      '<rect x="112" y="60" width="16" height="46" rx="8" fill="url(#' + id + 'w)"/>' +
      '<path d="M113 68h14M113 75h14M113 82h14M113 89h14M113 96h14" stroke="#08090d" stroke-width="1.5"/>' +
      '<rect x="104" y="120" width="32" height="18" rx="6" fill="#0d0f14" stroke="#30353f"/>' + dots +
      // zones cliquables
      (o.interactif || o.selection || o.presses ?
        zone("gauche", "Clic gauche", "M118 22C72 26 40 74 38 148Q78 160 118 162Z") +
        zone("droit", "Clic droit", "M122 22C168 26 200 74 202 148Q162 160 122 162Z") +
        zone("molette", "Clic de la molette", "M108 54h24v58h-24Z") +
        zone("dpi", "Bouton DPI", "M102 118h36v22h-36Z") +
        zone("avant", "Bouton avant", "M20 166h22v40h-22Z") +
        zone("arriere", "Bouton arrière", "M20 208h22v40h-22Z") : "") +
      "</svg>";
  }

  // ---------- Casque ----------
  function casque(o) {
    o = o || {};
    var id = "hs" + (++uid);
    var k = o.coque || ["#454b5c", "#15171e", "#3a3f4d", "#0e1016", "#4a5062"];
    return '<svg class="hs-svg fx-' + (o.effet || "static") + '" viewBox="0 0 300 310" aria-hidden="true" focusable="false" style="--rgb:' + (o.couleur || "#2f6fee") + ";--b:" + ((o.bright == null ? 100 : o.bright) / 100) + '">' +
      "<defs>" +
      '<linearGradient id="' + id + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + k[0] + '"/><stop offset="1" stop-color="' + k[1] + '"/></linearGradient>' +
      '<radialGradient id="' + id + 'c" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="' + k[2] + '"/><stop offset="1" stop-color="' + k[3] + '"/></radialGradient>' +
      '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>' +
      "</defs>" +
      '<path d="M62 168C58 70 100 32 150 32S242 70 238 168" fill="none" stroke="url(#' + id + 'a)" stroke-width="20" stroke-linecap="round"/>' +
      '<path d="M84 120C92 72 118 56 150 56S208 72 216 120" fill="none" stroke="#0c0d12" stroke-width="10" stroke-linecap="round"/>' +
      '<rect x="52" y="150" width="20" height="38" rx="6" fill="#20232d"/><rect x="228" y="150" width="20" height="38" rx="6" fill="#20232d"/>' +
      '<ellipse class="hs-glow" cx="62" cy="212" rx="44" ry="58" filter="url(#' + id + 'g)"/><ellipse class="hs-glow" cx="238" cy="212" rx="44" ry="58" filter="url(#' + id + 'g)"/>' +
      '<ellipse cx="62" cy="212" rx="40" ry="56" fill="url(#' + id + 'c)" stroke="' + k[4] + '"/>' +
      '<ellipse cx="238" cy="212" rx="40" ry="56" fill="url(#' + id + 'c)" stroke="' + k[4] + '"/>' +
      '<ellipse class="hs-ring" cx="62" cy="212" rx="28" ry="42" fill="none" stroke-width="4"/>' +
      '<ellipse class="hs-ring" cx="238" cy="212" rx="28" ry="42" fill="none" stroke-width="4"/>' +
      logo(216, 206, 44, "hs-logo") +
      '<path d="M44 246C40 284 80 298 116 294" fill="none" stroke="#2a2e39" stroke-width="6" stroke-linecap="round"/>' +
      '<rect x="112" y="286" width="22" height="14" rx="7" fill="#20232d"/>' +
      '<circle class="hs-mic" cx="124" cy="293" r="3"/>' +
      "</svg>";
  }

  // ---------- Lampe T1AS Beam ----------
  function lampe(o) {
    o = o || {};
    var id = "lp" + (++uid);
    var on = o.on !== false;
    return '<svg class="lp-svg" viewBox="0 0 300 300" aria-hidden="true" focusable="false" style="--lc:' + (o.couleur || "#ffe3b8") + ";--lb:" + (on ? (o.bright == null ? 1 : o.bright / 100) : 0) + '">' +
      '<defs><filter id="' + id + 'g" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="14"/></filter></defs>' +
      '<defs><linearGradient id="' + id + 'c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="' + id + 'm"><path d="M44 84H256L296 300H4Z" fill="url(#' + id + 'c)"/></mask></defs>' +
      '<rect class="lp-cone" x="0" y="84" width="300" height="216" mask="url(#' + id + 'm)"/>' +
      '<rect class="lp-glow" x="40" y="58" width="220" height="40" rx="20" filter="url(#' + id + 'g)"/>' +
      '<rect x="36" y="60" width="228" height="28" rx="14" fill="#1c1f27" stroke="#3a3f4d"/>' +
      '<rect class="lp-bar" x="44" y="66" width="212" height="16" rx="8"/>' +
      '<rect x="144" y="88" width="12" height="160" rx="5" fill="#20232d"/>' +
      '<ellipse cx="150" cy="256" rx="62" ry="12" fill="#14161c" stroke="#3a3f4d"/>' +
      logo(133, 252, 34, "", "#6b7385") +
      "</svg>";
  }

  // couleur approximative d'une température de couleur (en kelvins)
  function kelvin(k) {
    var t = (k - 2700) / (6500 - 2700);
    var a = [255, 176, 92], b = [214, 232, 255];
    return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(",") + ")";
  }

  T1AS.vis = { logo: logo, clavier: clavier, souris: souris, casque: casque, lampe: lampe, kelvin: kelvin, TOUCHES: TOUCHES };
})();
