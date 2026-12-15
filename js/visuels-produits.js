// =========================================================
// T1AS Control · dessins des nouveaux produits (onglet Nouveautés)
// souris (4 formes), claviers 75 % et TKL, micro, tapis, webcam
// Chaque produit porte le vrai logo T1AS
// =========================================================
(function () {
  "use strict";
  var vis = T1AS.vis, logo = vis.logo, uid = 0;

  // ---------- Souris ----------
  // o = { forme: "pro2"|"mini"|"ergo"|"air", coque: [clair, moyen, foncé, contour], rgb }
  var CORPS = {
    pro2: "M120 18C178 18 206 72 206 150V252C206 330 170 368 120 368S34 330 34 252V150C34 72 62 18 120 18Z",
    mini: "M120 40C168 40 190 86 190 154V246C190 312 160 344 120 344S50 312 50 246V154C50 86 72 40 120 40Z",
    ergo: "M134 20C188 24 214 84 210 160C206 240 198 326 146 362C104 388 60 366 44 312C32 266 18 232 24 176C32 96 74 18 134 20Z",
    air: "M120 22C176 22 202 76 202 150V256C202 330 168 364 120 364S38 330 38 256V150C38 76 64 22 120 22Z"
  };
  function souris(o) {
    o = o || {};
    var id = "pm" + (++uid), f = o.forme || "pro2", k = o.coque || ["#3a4050", "#1c1f29", "#0c0e13", "#4a5062"], c = o.rgb || "#2f6fee";
    var corps = CORPS[f];
    var clair = isLight(k[1]);
    var s = '<svg class="prod-svg ps-souris" viewBox="0 0 240 390" aria-hidden="true" focusable="false" style="--rgb:' + c + '">' +
      "<defs>" +
      '<radialGradient id="' + id + 'b" cx=".42" cy=".28" r=".95"><stop offset="0" stop-color="' + k[0] + '"/><stop offset=".55" stop-color="' + k[1] + '"/><stop offset="1" stop-color="' + k[2] + '"/></radialGradient>' +
      '<linearGradient id="' + id + 'w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d0f14"/><stop offset=".5" stop-color="#5b6274"/><stop offset="1" stop-color="#0d0f14"/></linearGradient>' +
      '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>' +
      '<clipPath id="' + id + 'c"><path d="' + corps + '"/></clipPath>' +
      '<pattern id="' + id + 'h" width="18" height="31" patternUnits="userSpaceOnUse"><path d="M9 2l7 4v8l-7 4-7-4V6zM0 17.5l7 4v8l-7 4M18 17.5l-7 4v8l7 4" fill="#07080c" stroke="' + k[3] + '" stroke-width="1.5"/></pattern>' +
      "</defs>" +
      '<ellipse class="p-glow" cx="120" cy="310" rx="96" ry="64" filter="url(#' + id + 'g)"/>';
    // boutons latéraux
    if (f === "ergo") {
      for (var r = 0; r < 4; r++) for (var col = 0; col < 3; col++) s += '<rect x="' + (6 + col * 11) + '" y="' + (176 + r * 14) + '" width="9" height="11" rx="3" fill="' + (clair ? "#c9ced8" : "#2a2f3d") + '" stroke="' + k[3] + '"/>';
    } else if (f !== "mini") {
      s += '<rect x="' + (f === "air" ? 26 : 22) + '" y="168" width="18" height="36" rx="7" fill="' + (clair ? "#d5d9e1" : "#2a2f3d") + '" stroke="' + k[3] + '"/>' +
        '<rect x="' + (f === "air" ? 26 : 22) + '" y="210" width="18" height="36" rx="7" fill="' + (clair ? "#d5d9e1" : "#2a2f3d") + '" stroke="' + k[3] + '"/>';
    }
    s += '<path d="' + corps + '" fill="url(#' + id + 'b)" stroke="' + k[3] + '" stroke-width="1.5"/>';
    // nid d'abeille (Glide Air)
    if (f === "air") s += '<g clip-path="url(#' + id + 'c)"><rect x="40" y="186" width="160" height="150" fill="url(#' + id + 'h)" opacity=".95"/><rect class="p-led-fill" x="40" y="186" width="160" height="150" opacity=".22"/></g>';
    // repose-pouce (Ergo)
    if (f === "ergo") s += '<path d="M44 300C30 290 20 270 22 250" stroke="' + k[3] + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    var top = f === "mini" ? 40 : 18, mid = f === "mini" ? 156 : 150;
    s += '<path d="M120 ' + top + "V" + mid + "M" + (f === "mini" ? 52 : 36) + " " + (mid + 2) + "Q120 " + (mid + 20) + " " + (f === "mini" ? 188 : 204) + " " + (mid + 2) + '" stroke="' + (clair ? "#9aa1ae" : "#07080c") + '" stroke-width="3" fill="none"/>' +
      '<rect x="109" y="' + (top + 38) + '" width="22" height="50" rx="11" fill="#08090d"/>' +
      '<rect x="112" y="' + (top + 42) + '" width="16" height="42" rx="8" fill="url(#' + id + 'w)"/>' +
      '<path class="p-led" d="M112 ' + (top + 46) + "h16M112 " + (top + 80) + 'h16" stroke-width="2"/>';
    // bande lumineuse + logo
    if (f === "pro2" || f === "mini") s += '<path class="p-led" d="M' + (f === "mini" ? "70 316Q120 350 170 316" : "60 330Q120 372 180 330") + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    if (f === "ergo") s += '<path class="p-led" d="M196 210Q206 270 176 330" stroke-width="5" fill="none" stroke-linecap="round"/>';
    s += logo(88, f === "air" ? 150 : f === "mini" ? 262 : 266, 64, "p-logo");
    return s + "</svg>";
  }

  // ---------- Claviers ----------
  // rangées : [largeur, type] type n = normale, a = accent, g = vide, k = molette
  var LAYOUTS = {
    "75": [
      [[1, "a"], [.25, "g"], [4, 1], [.25, "g"], [4, 1], [.25, "g"], [4, 1], [.25, "g"], [1, "n"], [1, "k"]],
      [[13, 1], [2, "n"], [1, "n"]],
      [[1.5, "n"], [12, 1], [1.5, "n"], [1, "n"]],
      [[1.75, "n"], [11, 1], [2.25, "a"], [1, "n"]],
      [[2.25, "n"], [10, 1], [1.75, "n"], [1, "a"], [1, "n"]],
      [[1.25, "n"], [1.25, "n"], [1.25, "n"], [6.25, "s"], [1, "n"], [1, "n"], [1, "n"], [1, "a"], [1, "a"], [1, "a"]]
    ],
    tkl: [
      [[1, "a"], [1, "g"], [4, 1], [.5, "g"], [4, 1], [.5, "g"], [4, 1], [.25, "g"], [3, 1]],
      [[13, 1], [2, "n"], [.25, "g"], [3, 1]],
      [[1.5, "n"], [12, 1], [1.5, "n"], [.25, "g"], [3, 1]],
      [[1.75, "n"], [11, 1], [2.25, "a"], [3.25, "g"]],
      [[2.25, "n"], [10, 1], [2.75, "n"], [1.25, "g"], [1, "a"], [1, "g"]],
      [[1.25, "n"], [1.25, "n"], [1.25, "n"], [6.25, "s"], [1.25, "n"], [1.25, "n"], [1.25, "n"], [1.25, "n"], [.25, "g"], [1, "a"], [1, "a"], [1, "a"]]
    ]
  };
  // o = { layout, coque: [boîtier, contour], caps: [touches, accent, texte], rgb, repose }
  function clavier(o) {
    o = o || {};
    var id = "pk" + (++uid), L = LAYOUTS[o.layout || "75"], U = 30, G = 3.5, P = 18;
    var k = o.coque || ["#1c1f27", "#353a49"], caps = o.caps || ["#2a2f3d", "#2f6fee", "#cfd6e6"], c = o.rgb || "#2f6fee";
    var largeur = L[0].reduce(function (s, x) { return s + (typeof x[1] === "number" ? x[0] : x[0]); }, 0);
    var W = largeur * U + P * 2, H = 6 * U + P * 2 + (o.repose ? 70 : 0) + 10;
    var s = '<svg class="prod-svg ps-clavier" viewBox="0 0 ' + W + " " + H + '" aria-hidden="true" focusable="false" style="--rgb:' + c + '">' +
      "<defs>" +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + k[0] + '"/><stop offset="1" stop-color="' + shade(k[0], -.35) + '"/></linearGradient>' +
      '<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
      '<filter id="' + id + 'g" x="-30%" y="-50%" width="160%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>' +
      "</defs>" +
      '<rect class="p-glow" x="14" y="16" width="' + (W - 28) + '" height="' + (6 * U + P * 2 - 18) + '" rx="18" filter="url(#' + id + 'g)"/>' +
      '<rect x="3" y="3" width="' + (W - 6) + '" height="' + (6 * U + P * 2 - 6) + '" rx="16" fill="url(#' + id + 'b)" stroke="' + k[1] + '" stroke-width="1.5"/>' +
      '<rect class="p-led-fill" x="10" y="' + (6 * U + P * 2 - 9) + '" width="' + (W - 20) + '" height="3" rx="1.5"/>';
    L.forEach(function (row, y) {
      var x = 0;
      row.forEach(function (it) {
        var n = typeof it[1] === "number" ? it[0] : 1, w = typeof it[1] === "number" ? 1 : it[0], type = typeof it[1] === "number" ? "n" : it[1];
        for (var i = 0; i < n; i++) {
          var px = P + x * U, py = P + y * U;
          if (type === "k") {
            s += '<circle cx="' + (px + U / 2 - 1) + '" cy="' + (py + U / 2 - 1) + '" r="' + (U / 2 - 2) + '" fill="#9aa1ae" stroke="#5b6274"/><circle cx="' + (px + U / 2 - 1) + '" cy="' + (py + U / 2 - 1) + '" r="' + (U / 2 - 6) + '" fill="#c9ced8"/>';
          } else if (type !== "g") {
            var fill = type === "a" ? caps[1] : caps[0];
            s += '<rect x="' + px + '" y="' + (py + 2) + '" width="' + (w * U - G) + '" height="' + (U - G) + '" rx="5" fill="' + shade(fill, -.4) + '"/>' +
              '<rect x="' + px + '" y="' + py + '" width="' + (w * U - G) + '" height="' + (U - G - 1.5) + '" rx="5" fill="' + fill + '"/>' +
              '<rect x="' + (px + 2) + '" y="' + (py + 1.5) + '" width="' + (w * U - G - 4) + '" height="' + (U - G - 8) + '" rx="4" fill="url(#' + id + 's)"/>';
            if (type !== "s" && w <= 1.5) s += '<rect x="' + (px + 6) + '" y="' + (py + 7) + '" width="' + Math.min(8, w * U - 14) + '" height="2.5" rx="1" fill="' + caps[2] + '" opacity=".55"/>';
          }
          x += w;
        }
      });
    });
    // molette de volume pour le TKL
    if (o.layout === "tkl") {
      var mx = P + (largeur - 1.6) * U;
      s += '<rect x="' + mx + '" y="5" width="' + (U * 1.3) + '" height="10" rx="5" fill="#9aa1ae" stroke="#5b6274"/>';
    }
    s += logo(P, 6 * U + P + 4, 44, "p-logo-dim");
    if (o.repose) {
      var ry = 6 * U + P * 2 + 8;
      s += '<rect x="20" y="' + ry + '" width="' + (W - 40) + '" height="56" rx="22" fill="' + shade(k[0], -.1) + '" stroke="' + k[1] + '"/>' +
        '<rect x="34" y="' + (ry + 8) + '" width="' + (W - 68) + '" height="40" rx="16" fill="' + shade(k[0], .06) + '" opacity=".7"/>' +
        logo(W / 2 - 30, ry + 21, 60, "p-logo-dim");
    }
    return s + "</svg>";
  }

  // ---------- Micro USB ----------
  function micro(o) {
    o = o || {};
    var id = "pmi" + (++uid), k = o.coque || ["#2a2f3d", "#0e1016", "#4a5062"], c = o.rgb || "#2f6fee";
    var g = "";
    for (var y = 62; y < 176; y += 7) g += '<line x1="104" x2="196" y1="' + y + '" y2="' + y + '" stroke="#07080c" stroke-width="2.4" opacity=".75"/>';
    return '<svg class="prod-svg ps-micro" viewBox="0 0 300 380" aria-hidden="true" focusable="false" style="--rgb:' + c + '">' +
      "<defs>" +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + k[1] + '"/><stop offset=".45" stop-color="' + k[0] + '"/><stop offset="1" stop-color="' + k[1] + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'gr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3f4d"/><stop offset=".5" stop-color="#8a93a6"/><stop offset="1" stop-color="#3a3f4d"/></linearGradient>' +
      '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>' +
      "</defs>" +
      '<ellipse class="p-glow" cx="150" cy="130" rx="70" ry="90" filter="url(#' + id + 'g)"/>' +
      '<path d="M88 150Q84 236 150 246Q216 236 212 150" fill="none" stroke="' + k[2] + '" stroke-width="10" stroke-linecap="round"/>' +
      '<rect x="98" y="40" width="104" height="200" rx="52" fill="url(#' + id + 'b)" stroke="' + k[2] + '" stroke-width="1.5"/>' +
      '<rect x="104" y="50" width="92" height="128" rx="46" fill="url(#' + id + 'gr)"/>' + g +
      '<rect class="p-led-fill" x="98" y="176" width="104" height="5"/>' +
      '<circle cx="150" cy="204" r="9" fill="#ff3b30"/><circle cx="150" cy="204" r="4" fill="#ffd2cf"/>' +
      logo(126, 222, 48, "p-logo") +
      '<rect x="142" y="246" width="16" height="78" rx="6" fill="' + k[1] + '" stroke="' + k[2] + '"/>' +
      '<ellipse cx="150" cy="332" rx="76" ry="18" fill="' + k[1] + '" stroke="' + k[2] + '"/>' +
      '<ellipse class="p-led-fill" cx="150" cy="336" rx="70" ry="4" opacity=".7"/>' +
      "</svg>";
  }

  // ---------- Tapis de souris RGB ----------
  function tapis(o) {
    o = o || {};
    var id = "pt" + (++uid), k = o.coque || ["#14161d", "#0a0b0f"], c = o.rgb || "#2f6fee";
    return '<svg class="prod-svg ps-tapis" viewBox="0 0 420 220" aria-hidden="true" focusable="false" style="--rgb:' + c + '">' +
      "<defs>" +
      '<linearGradient id="' + id + 'r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2d75"/><stop offset=".33" stop-color="#8b5cf6"/><stop offset=".66" stop-color="#22d3ee"/><stop offset="1" stop-color="#22c55e"/></linearGradient>' +
      '<pattern id="' + id + 'p" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="' + k[0] + '"/><circle cx="3" cy="3" r=".7" fill="#fff" opacity=".04"/></pattern>' +
      '<filter id="' + id + 'g" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>' +
      "</defs>" +
      '<rect x="14" y="26" width="392" height="176" rx="18" fill="none" stroke="' + (o.arcenciel ? "url(#" + id + "r)" : "var(--rgb)") + '" stroke-width="10" filter="url(#' + id + 'g)" opacity=".8"/>' +
      '<rect x="14" y="26" width="392" height="176" rx="16" fill="url(#' + id + 'p)" stroke="' + (o.arcenciel ? "url(#" + id + "r)" : "var(--rgb)") + '" stroke-width="3"/>' +
      '<rect x="330" y="16" width="56" height="16" rx="6" fill="' + k[1] + '" stroke="#3a3f4d"/>' +
      '<circle cx="343" cy="24" r="2" fill="#4ade80"/>' +
      logo(330, 178, 58, "p-logo-dim") +
      "</svg>";
  }

  // ---------- Webcam ----------
  function webcam(o) {
    o = o || {};
    var id = "pw" + (++uid), k = o.coque || ["#2a2f3d", "#0e1016", "#4a5062"], c = o.rgb || "#2f6fee";
    return '<svg class="prod-svg ps-webcam" viewBox="0 0 340 260" aria-hidden="true" focusable="false" style="--rgb:' + c + '">' +
      "<defs>" +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + k[0] + '"/><stop offset="1" stop-color="' + k[1] + '"/></linearGradient>' +
      '<radialGradient id="' + id + 'l" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#3b4a7a"/><stop offset=".4" stop-color="#0b0f1e"/><stop offset="1" stop-color="#000"/></radialGradient>' +
      '<filter id="' + id + 'g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>' +
      "</defs>" +
      '<ellipse class="p-glow" cx="170" cy="100" rx="120" ry="50" filter="url(#' + id + 'g)"/>' +
      '<path d="M130 150L120 214H220L210 150" fill="' + k[1] + '" stroke="' + k[2] + '"/>' +
      '<rect x="110" y="212" width="120" height="14" rx="6" fill="' + k[0] + '" stroke="' + k[2] + '"/>' +
      '<rect x="40" y="50" width="260" height="104" rx="52" fill="url(#' + id + 'b)" stroke="' + k[2] + '" stroke-width="1.5"/>' +
      '<circle cx="170" cy="102" r="40" fill="#07080c" stroke="' + k[2] + '" stroke-width="2"/>' +
      '<circle class="p-led-ring" cx="170" cy="102" r="34" fill="none" stroke-width="2.5"/>' +
      '<circle cx="170" cy="102" r="27" fill="url(#' + id + 'l)"/>' +
      '<circle cx="160" cy="92" r="6" fill="#fff" opacity=".35"/><circle cx="178" cy="110" r="2.5" fill="#fff" opacity=".2"/>' +
      '<circle cx="96" cy="102" r="4" fill="#4ade80"/>' +
      '<circle cx="244" cy="96" r="3" fill="#07080c"/><circle cx="256" cy="96" r="3" fill="#07080c"/><circle cx="250" cy="108" r="3" fill="#07080c"/>' +
      logo(76, 126, 40, "p-logo-dim") +
      "</svg>";
  }

  // ---------- Casque (réutilise le dessin de l'appli avec une autre coque) ----------
  function casque(o) {
    o = o || {};
    return vis.casque({ couleur: o.rgb, coque: o.coque, effet: "static", bright: 100 }).replace('class="hs-svg', 'class="prod-svg hs-svg');
  }

  // ---------- Outils couleur ----------
  function hex(h) { h = String(h).replace("#", ""); return [0, 2, 4].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function isLight(h) { var c = hex(h); return (c[0] * 299 + c[1] * 587 + c[2] * 114) / 1000 > 150; }
  function shade(h, k) {
    var c = hex(h);
    return "#" + c.map(function (v) { v = k < 0 ? v * (1 + k) : v + (255 - v) * k; return ("0" + Math.round(Math.max(0, Math.min(255, v))).toString(16)).slice(-2); }).join("");
  }

  vis.produit = { souris: souris, clavier: clavier, micro: micro, tapis: tapis, webcam: webcam, casque: casque };
})();
