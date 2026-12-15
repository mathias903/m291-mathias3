// =========================================================
// T1AS Control · outils communs à toute l'appli
// =========================================================
var T1AS = (function () {
  "use strict";
  var calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  function echap(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; }

  // ---------- Icônes ----------
  var P = {
    menu: '<path d="M4 7h16M4 12h11M4 17h16"/>',
    back: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    list: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/>',
    home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/>',
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    gauge: '<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
    fan: '<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 1-7 4-7 2 0 3 2 2 4-1 2-3 3-6 3zM14 12c4 0 7 1 7 4 0 2-2 3-4 2-2-1-3-3-3-6zM12 14c0 4-1 7-4 7-2 0-3-2-2-4 1-2 3-3 6-3zM10 12c-4 0-7-1-7-4 0-2 2-3 4-2 2 1 3 3 3 6z"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    sensors: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    keys: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    mouse: '<rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/>',
    test: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
    battery: '<rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/>',
    audio: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
    eq: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    profiles: '<path d="M4 6h16M4 12h16M4 18h10"/>',
    wireless: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
    usb: '<path d="M12 2v14M8 6l4-4 4 4M7 12v2a5 5 0 0 0 10 0v-2"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    edit: '<path d="M4 20h4L20 8l-4-4L4 16z"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2M6 6l1 15h10l1-15"/>',
    record: '<circle cx="12" cy="12" r="7"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
    play: '<path d="M7 4v16l13-8z"/>',
    lamp: '<path d="M3 5h18M12 5v13M8 20h8"/>',
    brush: '<path d="M18 2l4 4-9 9-4-4z"/><path d="M9 11c-3 0-5 2-5 5 0 2-1 3-2 4h6c3 0 5-2 5-5"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    gamepad: '<path d="M6 11h4M8 9v4M15 12h.01M18 10h.01"/><path d="M17.3 5H6.7a4 4 0 0 0-4 3.6l-.7 6.8A3 3 0 0 0 7.2 17.8L9 16h6l1.8 1.8a3 3 0 0 0 5.2-2.4l-.7-6.8A4 4 0 0 0 17.3 5z"/>',
    sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    columns: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
    cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || "") + '" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || "") + "</svg>";
  }

  // ---------- Notifications ----------
  var zone;
  function toast(html, type) {
    if (!zone) {
      zone = document.createElement("div");
      zone.className = "toast-zone";
      zone.setAttribute("role", "status");
      zone.setAttribute("aria-live", "polite");
      document.body.appendChild(zone);
    }
    var t = document.createElement("div");
    t.className = "toast" + (type ? " " + type : "");
    t.innerHTML = icon(type === "warn" ? "bolt" : "check") + "<span>" + html + "</span>";
    zone.appendChild(t);
    setTimeout(function () { t.classList.add("hide"); }, 3800);
    setTimeout(function () { t.remove(); }, 4200);
  }

  // Annonce pour les lecteurs d'écran
  function annoncer(t) {
    var s = $("#app-status"); if (!s) return;
    s.textContent = ""; setTimeout(function () { s.textContent = t; }, 30);
  }

  // ---------- Sauvegarde dans le navigateur ----------
  function store(cle, defaut) {
    var v = null;
    try { v = JSON.parse(localStorage.getItem("t1as-" + cle)); } catch (e) {}
    return {
      data: v || clone(defaut),
      save: function () { try { localStorage.setItem("t1as-" + cle, JSON.stringify(this.data)); } catch (e) {} },
      reset: function () { this.data = clone(defaut); this.save(); return this.data; }
    };
  }

  // ---------- Actions qu'on peut donner à une touche ou un bouton ----------
  var ACTIONS = [
    { id: "defaut", nom: "Par défaut" },
    { id: "touche", nom: "Autre touche" },
    { id: "raccourci", nom: "Raccourci clavier" },
    { id: "macro", nom: "Macro" },
    { id: "media", nom: "Multimédia" },
    { id: "appli", nom: "Lancer une appli" },
    { id: "dpi", nom: "Changer de DPI" },
    { id: "off", nom: "Désactivé" }
  ];
  var MEDIA = ["Lecture / Pause", "Piste suivante", "Piste précédente", "Volume +", "Volume −", "Muet", "Couper le micro"];
  var APPLIS = ["Discord", "Spotify", "OBS Studio", "Steam", "Navigateur", "Calculatrice"];
  var DPI_ACT = ["DPI suivant", "DPI précédent", "DPI Shift (précision)"];
  function texteAction(a) {
    if (!a || a.type === "defaut") return "Par défaut";
    if (a.type === "off") return "Désactivé";
    if (a.type === "macro") return "Macro « " + (a.val || "?") + " »";
    return a.val || ACTIONS.filter(function (x) { return x.id === a.type; })[0].nom;
  }

  // ---------- Couleurs RGB proposées partout ----------
  var COULEURS = [["#2f6fee", "Bleu T1AS"], ["#22d3ee", "Cyan"], ["#8b5cf6", "Violet"], ["#ff2d75", "Rose"], ["#ff3b30", "Rouge"], ["#f97316", "Orange"], ["#facc15", "Jaune"], ["#22c55e", "Vert"], ["#ffffff", "Blanc"]];
  function swatchesHtml(name) {
    return COULEURS.map(function (c, i) {
      return '<input type="radio" name="' + name + '" id="' + name + "-" + i + '" value="' + c[0] + '"><label for="' + name + "-" + i + '" style="--c:' + c[0] + '"><span class="sr-only">' + c[1] + "</span></label>";
    }).join("");
  }
  function cocherSwatch(name, couleur) {
    $$('[name="' + name + '"]').forEach(function (r) { r.checked = r.value.toLowerCase() === String(couleur).toLowerCase(); });
  }

  return {
    calme: calme, $: $, $$: $$, clone: clone, clamp: clamp, echap: echap, icon: icon, toast: toast, annoncer: annoncer, store: store,
    ACTIONS: ACTIONS, MEDIA: MEDIA, APPLIS: APPLIS, DPI_ACT: DPI_ACT, texteAction: texteAction,
    COULEURS: COULEURS, swatchesHtml: swatchesHtml, cocherSwatch: cocherSwatch,
    devices: {}   // chaque appareil s'enregistre ici : pc, clavier, souris, casque, lampe
  };
})();
