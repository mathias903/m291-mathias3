// =========================================================
// T1AS Control · Nouveautés
// les nouveaux produits T1AS : souris, claviers, casques, stream
// couleurs à choisir, fiche détaillée, comparateur, panier
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = T1AS.$, $$ = T1AS.$$, echap = T1AS.echap, P = T1AS.vis.produit;

  // coques (couleurs du plastique)
  var NOIR = ["#3a4050", "#1c1f29", "#0c0e13", "#4a5062"], BLANC = ["#ffffff", "#e4e7ee", "#b6bcc8", "#a2a9b6"],
    ROUGE = ["#ff6b6b", "#c3172c", "#4a0710", "#e2414f"], BLEU = ["#5b8cff", "#1a56d6", "#0a2a6e", "#4f7de0"], MENTHE = ["#d7fff1", "#7ee0c0", "#2f8f74", "#9be7cf"];
  var HS_NOIR = ["#454b5c", "#15171e", "#3a3f4d", "#0e1016", "#4a5062"], HS_BLANC = ["#ffffff", "#c9ced8", "#f6f7fa", "#b9bfca", "#9aa1ae"], HS_GRIS = ["#6b7385", "#2a2f3d", "#555d70", "#1c1f27", "#7a8296"];

  var CATS = [["tout", "Tout"], ["souris", "Souris"], ["clavier", "Claviers"], ["casque", "Casques"], ["stream", "Stream"], ["accessoire", "Accessoires"]];
  var PRODUITS = [
    { id: "glide-pro-2", cat: "souris", nom: "T1AS Glide Pro 2", tag: "La souris sans fil la plus rapide de T1AS", prix: 159, badge: "Bientôt", sortie: "2027-01-15", note: 0, avis: 0,
      dessin: function (v) { return P.souris({ forme: "pro2", coque: v.coque, rgb: v.rgb }); },
      variantes: [{ nom: "Noir carbone", coque: NOIR, rgb: "#2f6fee", c: "#1c1f29" }, { nom: "Blanc arctique", coque: BLANC, rgb: "#22d3ee", c: "#e4e7ee" }, { nom: "Rouge Strike", coque: ROUGE, rgb: "#ffffff", c: "#c3172c" }],
      specs: { "Type": "Souris gaming sans fil", "Capteur": "T1AS Vortex 30K · 30 000 DPI", "Fréquence": "8000 Hz sans fil", "Poids": "47 g", "Autonomie": "95 h", "Connexion": "2,4 GHz · Bluetooth · USB-C", "Switchs": "Optiques · 100 millions de clics" },
      plus: ["Capteur nouvelle génération, le plus précis de la gamme", "Dongle 8K avec écran de statut", "Patins en PTFE pur", "Compatible avec les configs de jeu T1AS Control"] },
    { id: "glide-mini", cat: "souris", nom: "T1AS Glide Mini", tag: "Compacte pour les petites mains et le claw grip", prix: 89, badge: "Nouveau", note: 4.7, avis: 214,
      dessin: function (v) { return P.souris({ forme: "mini", coque: v.coque, rgb: v.rgb }); },
      variantes: [{ nom: "Noir", coque: NOIR, rgb: "#8b5cf6", c: "#1c1f29" }, { nom: "Menthe", coque: MENTHE, rgb: "#22c55e", c: "#7ee0c0" }, { nom: "Bleu T1AS", coque: BLEU, rgb: "#ffffff", c: "#1a56d6" }],
      specs: { "Type": "Souris gaming sans fil compacte", "Capteur": "T1AS Vortex 26K · 26 000 DPI", "Fréquence": "4000 Hz sans fil", "Poids": "49 g", "Autonomie": "80 h", "Connexion": "2,4 GHz · USB-C", "Switchs": "Optiques · 80 millions de clics" },
      plus: ["10 % plus petite que la Glide Pro", "Idéale en prise griffe (claw)", "Bande RGB arrière personnalisable"] },
    { id: "ergo-x", cat: "souris", nom: "T1AS Ergo X", tag: "12 boutons sur le côté pour les MMO et les MOBA", prix: 119, badge: "Nouveau", note: 4.6, avis: 98,
      dessin: function (v) { return P.souris({ forme: "ergo", coque: v.coque, rgb: v.rgb }); },
      variantes: [{ nom: "Noir", coque: NOIR, rgb: "#0ea5e9", c: "#1c1f29" }, { nom: "Blanc", coque: BLANC, rgb: "#f97316", c: "#e4e7ee" }],
      specs: { "Type": "Souris ergonomique MMO", "Capteur": "T1AS Vortex 26K · 26 000 DPI", "Fréquence": "1000 Hz", "Poids": "98 g", "Autonomie": "120 h", "Connexion": "2,4 GHz · Bluetooth", "Boutons": "18 programmables" },
      plus: ["Forme pour droitier avec repose-pouce", "12 boutons latéraux mécaniques", "Parfaite avec la config World of Warcraft"] },
    { id: "glide-air", cat: "souris", nom: "T1AS Glide Air", tag: "Coque nid d'abeille ultra-légère, édition limitée", prix: 129, badge: "Édition limitée", note: 4.8, avis: 63,
      dessin: function (v) { return P.souris({ forme: "air", coque: v.coque, rgb: v.rgb }); },
      variantes: [{ nom: "Noir néon", coque: NOIR, rgb: "#ff2d75", c: "#ff2d75" }, { nom: "Blanc glacier", coque: BLANC, rgb: "#22d3ee", c: "#22d3ee" }],
      specs: { "Type": "Souris gaming sans fil ultra-légère", "Capteur": "T1AS Vortex 30K · 30 000 DPI", "Fréquence": "8000 Hz sans fil", "Poids": "39 g", "Autonomie": "70 h", "Connexion": "2,4 GHz · USB-C", "Switchs": "Optiques · 100 millions de clics" },
      plus: ["La plus légère jamais faite par T1AS", "RGB visible à travers la coque", "Seulement 2000 exemplaires"] },
    { id: "strike-75", cat: "clavier", nom: "T1AS Strike 75 HE", tag: "Clavier magnétique 75 % avec molette en alu", prix: 199, badge: "Nouveau", note: 4.9, avis: 341,
      dessin: function (v) { return P.clavier({ layout: "75", coque: v.coque, caps: v.caps, rgb: v.rgb }); },
      variantes: [{ nom: "Graphite", coque: ["#1c1f27", "#353a49"], caps: ["#2a2f3d", "#1a56d6", "#cfd6e6"], rgb: "#2f6fee", c: "#2a2f3d" },
        { nom: "Arctic", coque: ["#e8ebf1", "#b9bfca"], caps: ["#f6f7fa", "#22d3ee", "#3a3f4d"], rgb: "#22d3ee", c: "#f6f7fa" },
        { nom: "Sakura", coque: ["#f9d6e4", "#e2a3bd"], caps: ["#fff1f6", "#ff5c9a", "#7a3350"], rgb: "#ff2d75", c: "#ffb3cf" }],
      specs: { "Type": "Clavier 75 % magnétique", "Switchs": "Magnétiques T1AS Flux · 0,1 à 4 mm", "Fréquence": "8000 Hz", "Connexion": "USB-C · 2,4 GHz · Bluetooth", "Autonomie": "200 h (RGB éteint)", "Poids": "1,1 kg", "Particularité": "Molette en aluminium" },
      plus: ["Rapid Trigger et Snap Tap comme le Strike 60", "Rangée F et flèches en plus", "Boîtier en aluminium avec mousses insonorisantes"] },
    { id: "strike-tkl", cat: "clavier", nom: "T1AS Strike TKL Pro", tag: "Format sans pavé numérique avec repose-poignets", prix: 152, ancien: 179, badge: "−15 %", note: 4.7, avis: 512,
      dessin: function (v) { return P.clavier({ layout: "tkl", coque: v.coque, caps: v.caps, rgb: v.rgb, repose: true }); },
      variantes: [{ nom: "Noir", coque: ["#16181f", "#30343f"], caps: ["#22262f", "#ff3b30", "#cfd6e6"], rgb: "#ff3b30", c: "#22262f" },
        { nom: "Blanc", coque: ["#eef0f4", "#c3c8d2"], caps: ["#ffffff", "#2f6fee", "#3a3f4d"], rgb: "#2f6fee", c: "#ffffff" }],
      specs: { "Type": "Clavier TKL optique", "Switchs": "Optiques T1AS Light · 1,5 mm", "Fréquence": "4000 Hz", "Connexion": "USB-C", "Poids": "1,3 kg", "Particularité": "Repose-poignets magnétique · molette volume" },
      plus: ["Repose-poignets en mousse à mémoire de forme", "Molette de volume et touches multimédia", "Câble USB-C tressé détachable"] },
    { id: "aura-pro-x", cat: "casque", nom: "T1AS Aura Pro X", tag: "Réduction de bruit active et son spatial", prix: 249, badge: "Nouveau", note: 4.8, avis: 187,
      dessin: function (v) { return P.casque({ coque: v.coque, rgb: v.rgb }); },
      variantes: [{ nom: "Noir", coque: HS_NOIR, rgb: "#2f6fee", c: "#15171e" }, { nom: "Blanc", coque: HS_BLANC, rgb: "#8b5cf6", c: "#f6f7fa" }],
      specs: { "Type": "Casque sans fil haut de gamme", "Haut-parleurs": "Graphène 50 mm", "Réduction de bruit": "Active (ANC) jusqu'à −35 dB", "Autonomie": "70 h", "Connexion": "2,4 GHz · Bluetooth 5.4 · USB-C", "Poids": "320 g", "Micro": "Amovible, super cardioïde" },
      plus: ["Deux connexions en même temps : PC et téléphone", "Batterie échangeable à chaud", "Égaliseur 10 bandes dans T1AS Control"] },
    { id: "aura-lite", cat: "casque", nom: "T1AS Aura Lite", tag: "Léger, filaire, parfait pour débuter", prix: 79, ancien: 99, badge: "−20 %", note: 4.5, avis: 876,
      dessin: function (v) { return P.casque({ coque: v.coque, rgb: v.rgb }); },
      variantes: [{ nom: "Gris", coque: HS_GRIS, rgb: "#22c55e", c: "#555d70" }, { nom: "Noir", coque: HS_NOIR, rgb: "#ff3b30", c: "#15171e" }],
      specs: { "Type": "Casque filaire", "Haut-parleurs": "50 mm", "Connexion": "USB-C · jack 3,5 mm", "Poids": "240 g", "Micro": "Flexible avec antibruit", "Compatibilité": "PC · consoles · téléphone" },
      plus: ["Seulement 240 g", "Coussinets en tissu respirant", "Son 7.1 avec T1AS Control"] },
    { id: "echo-mic", cat: "stream", nom: "T1AS Echo", tag: "Micro USB pour le streaming et les podcasts", prix: 139, badge: "Nouveau", note: 4.8, avis: 156,
      dessin: function (v) { return P.micro({ coque: v.coque, rgb: v.rgb }); },
      variantes: [{ nom: "Noir", coque: ["#2a2f3d", "#0e1016", "#4a5062"], rgb: "#8b5cf6", c: "#2a2f3d" }, { nom: "Blanc", coque: ["#ffffff", "#c9ced8", "#9aa1ae"], rgb: "#22d3ee", c: "#ffffff" }],
      specs: { "Type": "Micro USB à condensateur", "Qualité": "24 bits · 96 kHz", "Directivité": "Cardioïde", "Connexion": "USB-C", "Particularité": "Bouton muet tactile lumineux", "Poids": "380 g" },
      plus: ["Anneau RGB qui devient rouge quand tu es muet", "Filtre antipop intégré", "Réglages du micro dans T1AS Control"] },
    { id: "vision-4k", cat: "stream", nom: "T1AS Vision 4K", tag: "Webcam 4K avec mise au point automatique", prix: 169, badge: "Bientôt", sortie: "2027-02-20", note: 0, avis: 0,
      dessin: function (v) { return P.webcam({ coque: v.coque, rgb: v.rgb }); },
      variantes: [{ nom: "Noir", coque: ["#2a2f3d", "#0e1016", "#4a5062"], rgb: "#2f6fee", c: "#2a2f3d" }],
      specs: { "Type": "Webcam", "Définition": "4K 30 i/s · 1080p 60 i/s", "Mise au point": "Automatique", "Connexion": "USB-C", "Micro": "Double micro stéréo", "Particularité": "Cache de confidentialité" },
      plus: ["Parfaite avec la lampe T1AS Beam", "Correction automatique de la lumière", "Fixation pour écran et trépied"] },
    { id: "glide-pad-xl", cat: "accessoire", nom: "T1AS Glide Pad XL", tag: "Tapis de souris géant avec bord RGB", prix: 49, badge: "", note: 4.6, avis: 1204,
      dessin: function (v) { return P.tapis({ rgb: v.rgb, arcenciel: v.arcenciel }); },
      variantes: [{ nom: "Bleu T1AS", rgb: "#2f6fee", c: "#2f6fee" }, { nom: "Arc-en-ciel", rgb: "#ff2d75", arcenciel: true, c: "conic-gradient(#ff2d75, #8b5cf6, #22d3ee, #22c55e, #ff2d75)" }],
      specs: { "Type": "Tapis de souris RGB", "Dimensions": "900 × 400 × 4 mm", "Surface": "Tissu micro-texturé", "Connexion": "USB-C avec port USB en plus", "Particularité": "Bords cousus anti-effilochage" },
      plus: ["Place pour le clavier et la souris", "Base en caoutchouc antidérapante", "Son éclairage se synchronise avec tes configs"] }
  ];

  var st = T1AS.store("boutique", { panier: [], envies: [], cat: "tout", tri: "nouveau" });
  var S = st.data;
  var variante = {}, comparer = [], ouvert = null;
  PRODUITS.forEach(function (p) { variante[p.id] = 0; });
  function trouver(id) { return PRODUITS.filter(function (p) { return p.id === id; })[0]; }
  function chf(n) { return "CHF " + n.toFixed(2).replace(".", ".").replace(/\.00$/, ".–"); }
  function etoiles(n) {
    if (!n) return '<span class="stars none">Pas encore d\'avis</span>';
    var pct = n / 5 * 100;
    return '<span class="stars" role="img" aria-label="Note ' + String(n).replace(".", ",") + ' sur 5"><span class="stars-bg" aria-hidden="true">★★★★★</span><span class="stars-fg" style="width:' + pct + '%" aria-hidden="true">★★★★★</span></span>';
  }

  // =======================================================
  // Produit vedette (en haut de la page)
  // =======================================================
  var vedette = trouver("glide-pro-2");
  function rendreVedette() {
    var v = vedette.variantes[variante[vedette.id]];
    $("#nv-hero-vis").innerHTML = vedette.dessin(v);
    $("#nv-hero-vis").style.setProperty("--rgb", v.rgb);
  }
  function compteRebours() {
    var reste = Math.max(0, new Date(vedette.sortie + "T00:00:00").getTime() - Date.now());
    var j = Math.floor(reste / 864e5), h = Math.floor(reste / 36e5) % 24, m = Math.floor(reste / 6e4) % 60, s = Math.floor(reste / 1e3) % 60;
    $("#nv-cd").innerHTML = [[j, "jours"], [h, "heures"], [m, "min"], [s, "sec"]].map(function (x) { return "<div><b>" + String(x[0]).padStart(2, "0") + "</b><span>" + x[1] + "</span></div>"; }).join("");
  }

  // =======================================================
  // Grille des produits
  // =======================================================
  function liste() {
    var l = PRODUITS.filter(function (p) { return S.cat === "tout" || p.cat === S.cat; });
    if (S.tri === "prix-asc") l = l.slice().sort(function (a, b) { return a.prix - b.prix; });
    if (S.tri === "prix-desc") l = l.slice().sort(function (a, b) { return b.prix - a.prix; });
    if (S.tri === "note") l = l.slice().sort(function (a, b) { return b.note - a.note; });
    return l;
  }
  function swatches(p, prefixe) {
    return '<fieldset class="nv-var"><legend class="sr-only">Couleur de ' + echap(p.nom) + "</legend>" + p.variantes.map(function (v, i) {
      return '<input type="radio" name="' + prefixe + p.id + '" id="' + prefixe + p.id + "-" + i + '" value="' + i + '" data-p="' + p.id + '"' + (variante[p.id] === i ? " checked" : "") + '>' +
        '<label for="' + prefixe + p.id + "-" + i + '" style="--c:' + v.c + '" title="' + echap(v.nom) + '"><span class="sr-only">' + echap(v.nom) + "</span></label>";
    }).join("") + "</fieldset>";
  }
  function rendreCats() {
    $("#nv-cats").innerHTML = CATS.map(function (c) {
      var n = c[0] === "tout" ? PRODUITS.length : PRODUITS.filter(function (p) { return p.cat === c[0]; }).length;
      return '<button type="button" data-cat="' + c[0] + '" aria-pressed="' + (S.cat === c[0]) + '">' + c[1] + " <span>" + n + "</span></button>";
    }).join("");
    $("#nv-tri").value = S.tri;
  }
  function carte(p, i) {
    var v = p.variantes[variante[p.id]], envie = S.envies.indexOf(p.id) !== -1;
    return '<li class="nv-card" style="--i:' + i + ";--rgb:" + v.rgb + '" data-id="' + p.id + '">' +
      '<div class="nv-stage">' + (p.badge ? '<span class="nv-badge' + (p.badge.charAt(0) === "−" ? " sale" : p.badge === "Bientôt" ? " soon" : "") + '">' + p.badge + "</span>" : "") +
      '<button type="button" class="nv-heart" data-envie="' + p.id + '" aria-pressed="' + envie + '">' + T1AS.icon("heart") + '<span class="sr-only">Ajouter ' + echap(p.nom) + " à ma liste d'envies</span></button>" +
      '<div class="nv-vis">' + p.dessin(v) + "</div></div>" +
      '<div class="nv-info">' +
      '<h3><button type="button" class="nv-open" data-open="' + p.id + '">' + echap(p.nom) + "</button></h3>" +
      '<p class="nv-tag">' + echap(p.tag) + "</p>" +
      '<p class="nv-rating">' + etoiles(p.note) + (p.avis ? "<small>" + p.avis + " avis</small>" : "") + "</p>" +
      swatches(p, "nvv-") +
      '<p class="nv-var-nom">' + echap(v.nom) + "</p>" +
      '<div class="nv-bottom"><p class="nv-prix">' + (p.ancien ? "<s>" + chf(p.ancien) + "</s>" : "") + "<b>" + chf(p.prix) + "</b></p>" +
      '<button type="button" class="app-btn primary sm" data-add="' + p.id + '">' + T1AS.icon("cart") + "<span>" + (p.badge === "Bientôt" ? "Précommander" : "Ajouter") + '<span class="sr-only"> ' + echap(p.nom) + "</span></span></button></div>" +
      '<label class="nv-cmp"><input type="checkbox" data-cmp="' + p.id + '"' + (comparer.indexOf(p.id) !== -1 ? " checked" : "") + (comparer.length >= 3 && comparer.indexOf(p.id) === -1 ? " disabled" : "") + "> Comparer</label>" +
      "</div></li>";
  }
  function rendreGrille() {
    $("#nv-grid").innerHTML = liste().map(carte).join("");
  }
  function majCarte(id) {
    var li = $('#nv-grid [data-id="' + id + '"]'); if (!li) return;
    var p = trouver(id), v = p.variantes[variante[id]];
    li.style.setProperty("--rgb", v.rgb);
    $(".nv-vis", li).innerHTML = p.dessin(v);
    $(".nv-var-nom", li).textContent = v.nom;
  }

  // =======================================================
  // Fiche produit (fenêtre)
  // =======================================================
  var modal = $("#nv-modal"), dernierFocus = null;
  function ouvrir(id) {
    ouvert = trouver(id); dernierFocus = document.activeElement;
    rendreFiche(); modal.hidden = false; document.body.classList.add("no-scroll");
    $("#nv-m-close").focus();
  }
  function rendreFiche() {
    var p = ouvert, v = p.variantes[variante[p.id]];
    $("#nv-m-body").style.setProperty("--rgb", v.rgb);
    $("#nv-m-vis").innerHTML = p.dessin(v);
    $("#nv-m-info").innerHTML =
      '<p class="kicker">' + echap(CATS.filter(function (c) { return c[0] === p.cat; })[0][1]) + (p.badge ? " · " + p.badge : "") + "</p>" +
      '<h2 id="nv-m-titre">' + echap(p.nom) + "</h2>" +
      '<p class="nv-tag">' + echap(p.tag) + "</p>" +
      '<p class="nv-rating">' + etoiles(p.note) + (p.avis ? "<small>" + p.avis + " avis</small>" : "") + "</p>" +
      '<p class="nv-prix big">' + (p.ancien ? "<s>" + chf(p.ancien) + "</s>" : "") + "<b>" + chf(p.prix) + "</b></p>" +
      '<p class="field-label">Couleur : ' + echap(v.nom) + "</p>" + swatches(p, "nvm-") +
      (p.sortie ? '<p class="nv-sortie">' + T1AS.icon("calendar") + "Sortie le " + new Date(p.sortie + "T00:00:00").toLocaleDateString("fr-CH", { day: "numeric", month: "long", year: "numeric" }) + "</p>" : "") +
      '<ul class="nv-plus">' + p.plus.map(function (x) { return "<li>" + T1AS.icon("check") + echap(x) + "</li>"; }).join("") + "</ul>" +
      '<div class="nv-m-actions"><button type="button" class="app-btn primary big" data-add="' + p.id + '">' + T1AS.icon("cart") + "<span>" + (p.badge === "Bientôt" ? "Précommander" : "Ajouter au panier") + "</span></button>" +
      '<button type="button" class="app-btn" data-envie="' + p.id + '" aria-pressed="' + (S.envies.indexOf(p.id) !== -1) + '">' + T1AS.icon("heart") + "<span>Liste d'envies</span></button></div>" +
      "<h3>Caractéristiques</h3><dl class=\"kv\">" + Object.keys(p.specs).map(function (k) { return "<div><dt>" + echap(k) + "</dt><dd>" + echap(p.specs[k]) + "</dd></div>"; }).join("") + "</dl>";
  }
  function fermer() {
    modal.hidden = true; document.body.classList.remove("no-scroll"); ouvert = null;
    if (dernierFocus && document.contains(dernierFocus)) dernierFocus.focus();
  }
  $("#nv-m-close").addEventListener("click", fermer);
  modal.addEventListener("click", function (e) { if (e.target === modal) fermer(); });
  modal.addEventListener("keydown", function (e) { if (e.key === "Escape") fermer(); piege(e, modal); });

  // garde le focus dans la fenêtre ouverte
  function piege(e, box) {
    if (e.key !== "Tab") return;
    var f = $$('button:not([disabled]), input:not([disabled]), select, a[href], [tabindex="0"]', box).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }

  // =======================================================
  // Comparateur (3 produits max)
  // =======================================================
  function rendreCompareBar() {
    var bar = $("#nv-cmp-bar");
    bar.hidden = comparer.length === 0;
    $("#nv-cmp-list").innerHTML = comparer.map(function (id) { var p = trouver(id); return '<li><span>' + echap(p.nom) + '</span><button type="button" class="icon-only" data-uncmp="' + id + '">' + T1AS.icon("x") + '<span class="sr-only">Retirer ' + echap(p.nom) + " du comparateur</span></button></li>"; }).join("");
    $("#nv-cmp-go").disabled = comparer.length < 2;
    $("#nv-cmp-go").lastChild.textContent = "Comparer (" + comparer.length + "/3)";
  }
  function rendreComparaison() {
    var ps = comparer.map(trouver), cles = [];
    ps.forEach(function (p) { Object.keys(p.specs).forEach(function (k) { if (cles.indexOf(k) === -1) cles.push(k); }); });
    var moinsCher = Math.min.apply(null, ps.map(function (p) { return p.prix; }));
    $("#nv-cmp-table").innerHTML =
      '<table class="cmp-table"><caption class="sr-only">Comparaison de ' + ps.length + " produits</caption><thead><tr><td></td>" +
      ps.map(function (p) { var v = p.variantes[variante[p.id]]; return '<th scope="col" style="--rgb:' + v.rgb + '"><div class="cmp-vis">' + p.dessin(v) + "</div>" + echap(p.nom) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      '<tr><th scope="row">Prix</th>' + ps.map(function (p) { return "<td" + (p.prix === moinsCher ? ' class="best"' : "") + "><b>" + chf(p.prix) + "</b>" + (p.prix === moinsCher ? " <small>le moins cher</small>" : "") + "</td>"; }).join("") + "</tr>" +
      '<tr><th scope="row">Note</th>' + ps.map(function (p) { return "<td>" + (p.note ? String(p.note).replace(".", ",") + " / 5" : "–") + "</td>"; }).join("") + "</tr>" +
      cles.map(function (k) { return '<tr><th scope="row">' + echap(k) + "</th>" + ps.map(function (p) { return "<td>" + echap(p.specs[k] || "–") + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</tbody></table>";
  }
  var cmpModal = $("#nv-cmp-modal");
  $("#nv-cmp-go").addEventListener("click", function () { dernierFocus = this; rendreComparaison(); cmpModal.hidden = false; document.body.classList.add("no-scroll"); $("#nv-cmp-close").focus(); });
  function fermerCmp() { cmpModal.hidden = true; document.body.classList.remove("no-scroll"); $("#nv-cmp-go").focus(); }
  $("#nv-cmp-close").addEventListener("click", fermerCmp);
  cmpModal.addEventListener("click", function (e) { if (e.target === cmpModal) fermerCmp(); });
  cmpModal.addEventListener("keydown", function (e) { if (e.key === "Escape") fermerCmp(); piege(e, cmpModal); });
  $("#nv-cmp-bar").addEventListener("click", function (e) {
    var b = e.target.closest("[data-uncmp]"); if (!b) return;
    comparer = comparer.filter(function (x) { return x !== b.getAttribute("data-uncmp"); });
    rendreCompareBar(); rendreGrille();
    var g = $("#nv-cmp-go"); if (comparer.length) g.focus(); else $("#nv-cats button").focus();
  });

  // =======================================================
  // Panier
  // =======================================================
  var panier = $("#nv-cart");
  function nbArticles() { return S.panier.reduce(function (s, x) { return s + x.q; }, 0); }
  function rendreBadges() {
    var n = nbArticles();
    $$(".cart-count").forEach(function (b) { b.textContent = n; b.hidden = n === 0; });
    $("#nv-cart-btn").setAttribute("aria-label", "Panier, " + n + " article" + (n > 1 ? "s" : ""));
  }
  function ajouter(id) {
    var p = trouver(id), vi = variante[id];
    var l = S.panier.filter(function (x) { return x.id === id && x.v === vi; })[0];
    if (l) l.q = Math.min(9, l.q + 1); else S.panier.push({ id: id, v: vi, q: 1 });
    st.save(); rendreBadges(); rendrePanier();
    var btn = $("#nv-cart-btn"); btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    T1AS.toast("<strong>" + echap(p.nom) + "</strong> (" + echap(p.variantes[vi].nom) + ") ajouté au panier");
  }
  function rendrePanier() {
    var sous = 0;
    $("#nv-cart-list").innerHTML = S.panier.length ? S.panier.map(function (x, i) {
      var p = trouver(x.id), v = p.variantes[x.v]; sous += p.prix * x.q;
      return '<li style="--rgb:' + v.rgb + '"><div class="ct-vis">' + p.dessin(v) + "</div>" +
        '<div class="ct-txt"><strong>' + echap(p.nom) + "</strong><span>" + echap(v.nom) + (p.badge === "Bientôt" ? " · précommande" : "") + "</span><b>" + chf(p.prix * x.q) + "</b></div>" +
        '<div class="qty" role="group" aria-label="Quantité de ' + echap(p.nom) + '"><button type="button" data-q="' + i + '" data-d="-1"><span aria-hidden="true">−</span><span class="sr-only">Enlever un</span></button><output aria-live="polite">' + x.q + '</output><button type="button" data-q="' + i + '" data-d="1"><span aria-hidden="true">+</span><span class="sr-only">Ajouter un</span></button></div></li>';
    }).join("") : '<li class="ct-empty">' + T1AS.icon("cart") + "<span>Ton panier est vide.</span></li>";
    var livraison = sous === 0 || sous >= 100 ? 0 : 9.9;
    $("#nv-cart-sum").innerHTML = '<div><dt>Sous-total</dt><dd>' + chf(sous) + "</dd></div><div><dt>Livraison</dt><dd>" + (livraison ? chf(livraison) : sous ? "Offerte" : "–") + "</dd></div>" +
      '<div class="total"><dt>Total TTC</dt><dd>' + chf(sous + livraison) + "</dd></div>";
    $("#nv-cart-free").textContent = sous > 0 && sous < 100 ? "Plus que " + chf(100 - sous) + " pour la livraison offerte." : sous >= 100 ? "Livraison offerte en Suisse." : "";
    $("#nv-cart-free-bar").style.width = Math.min(100, sous) + "%";
    $("#nv-order").disabled = !S.panier.length;
  }
  function ouvrirPanier() { dernierFocus = document.activeElement; $("#nv-done").hidden = true; $("#nv-cart-main").hidden = false; rendrePanier(); panier.hidden = false; document.body.classList.add("no-scroll"); $("#nv-cart-close").focus(); }
  function fermerPanier() { panier.hidden = true; document.body.classList.remove("no-scroll"); if (dernierFocus && document.contains(dernierFocus)) dernierFocus.focus(); }
  $("#nv-cart-btn").addEventListener("click", ouvrirPanier);
  $("#nv-cart-close").addEventListener("click", fermerPanier);
  panier.addEventListener("click", function (e) {
    if (e.target === panier) return fermerPanier();
    var b = e.target.closest("[data-q]"); if (!b) return;
    var i = Number(b.getAttribute("data-q")), l = S.panier[i];
    l.q += Number(b.getAttribute("data-d"));
    var parti = l.q <= 0;
    if (parti) S.panier.splice(i, 1);
    st.save(); rendrePanier(); rendreBadges();
    if (parti) { T1AS.annoncer("Article retiré du panier"); $("#nv-cart-close").focus(); }
    else { var nb = $('#nv-cart-list [data-q="' + i + '"][data-d="' + b.getAttribute("data-d") + '"]'); if (nb) nb.focus(); }
  });
  panier.addEventListener("keydown", function (e) { if (e.key === "Escape") fermerPanier(); piege(e, panier); });
  $("#nv-order").addEventListener("click", function () {
    var n = nbArticles(), num = "T1AS-" + (Date.now() % 1000000).toString().padStart(6, "0");
    S.panier = []; st.save(); rendreBadges();
    $("#nv-cart-main").hidden = true; $("#nv-done").hidden = false;
    $("#nv-done-txt").innerHTML = "Commande <strong>" + num + "</strong> enregistrée (" + n + " article" + (n > 1 ? "s" : "") + "). Tu recevras un e-mail de confirmation. <em>Commande simulée pour le projet.</em>";
    $("#nv-done-ok").focus();
  });
  $("#nv-done-ok").addEventListener("click", fermerPanier);

  // =======================================================
  // Événements de la page
  // =======================================================
  var page = $("#page-nouveautes");
  page.addEventListener("click", function (e) {
    var b;
    if ((b = e.target.closest("[data-cat]"))) { S.cat = b.getAttribute("data-cat"); st.save(); rendreCats(); rendreGrille(); $('#nv-cats [data-cat="' + S.cat + '"]').focus(); return; }
    if ((b = e.target.closest("[data-open]"))) return ouvrir(b.getAttribute("data-open"));
    if ((b = e.target.closest("[data-add]"))) return ajouter(b.getAttribute("data-add"));
    if ((b = e.target.closest("[data-envie]"))) { basculerEnvie(b.getAttribute("data-envie")); return; }
    if (e.target.closest(".nv-vis")) { var li = e.target.closest("[data-id]"); if (li) ouvrir(li.getAttribute("data-id")); }
  });
  function basculerEnvie(id) {
    var i = S.envies.indexOf(id), p = trouver(id);
    if (i === -1) S.envies.push(id); else S.envies.splice(i, 1);
    st.save();
    $$('[data-envie="' + id + '"]').forEach(function (b) { b.setAttribute("aria-pressed", String(i === -1)); });
    T1AS.toast(i === -1 ? "<strong>" + echap(p.nom) + "</strong> ajouté à ta liste d'envies" : "<strong>" + echap(p.nom) + "</strong> retiré de ta liste d'envies");
  }
  modal.addEventListener("click", function (e) {
    var b;
    if ((b = e.target.closest("[data-add]"))) ajouter(b.getAttribute("data-add"));
    if ((b = e.target.closest("[data-envie]"))) basculerEnvie(b.getAttribute("data-envie"));
  });
  function changeVariante(e) {
    var r = e.target; if (!r.matches("[data-p]")) return;
    var id = r.getAttribute("data-p"); variante[id] = Number(r.value);
    majCarte(id);
    if (id === vedette.id) rendreVedette();
    if (ouvert && ouvert.id === id) { rendreFiche(); var x = $('#nvm-' + id + "-" + r.value); if (x) x.focus(); }
    else { var y = $("#" + r.id); if (y) y.focus(); }
  }
  page.addEventListener("change", function (e) {
    if (e.target.matches("[data-cmp]")) {
      var id = e.target.getAttribute("data-cmp");
      if (e.target.checked) { if (comparer.length < 3) comparer.push(id); } else comparer = comparer.filter(function (x) { return x !== id; });
      rendreCompareBar(); rendreGrille();
      var c = $('[data-cmp="' + id + '"]'); if (c) c.focus();
      return;
    }
    changeVariante(e);
  });
  modal.addEventListener("change", changeVariante);
  $("#nv-tri").addEventListener("change", function (e) { S.tri = e.target.value; st.save(); rendreGrille(); });
  $("#nv-hero-var").addEventListener("change", function (e) {
    variante[vedette.id] = Number(e.target.value); rendreVedette(); majCarte(vedette.id);
    $("#nv-hero-var-nom").textContent = vedette.variantes[variante[vedette.id]].nom;
  });

  // =======================================================
  // Démarrage
  // =======================================================
  $("#nv-hero-var").innerHTML = '<legend class="sr-only">Couleur de la Glide Pro 2</legend>' + vedette.variantes.map(function (v, i) {
    return '<input type="radio" name="nvh" id="nvh-' + i + '" value="' + i + '"' + (i === 0 ? " checked" : "") + '><label for="nvh-' + i + '" style="--c:' + v.c + '" title="' + echap(v.nom) + '"><span class="sr-only">' + echap(v.nom) + "</span></label>";
  }).join("");
  var timer = null;
  T1AS.boutique = {
    show: function () {
      rendreVedette(); rendreCats(); rendreGrille(); rendreCompareBar(); rendreBadges(); compteRebours();
      clearInterval(timer); timer = setInterval(function () { if ($("#page-nouveautes").hidden) return clearInterval(timer); compteRebours(); }, 1000);
    },
    banniere: function () {
      var v = vedette.variantes[0];
      return '<a href="#nouveautes" class="promo promo-new" style="--rgb:' + v.rgb + '">' +
        '<span class="promo-vis">' + vedette.dessin(v) + "</span>" +
        '<span class="promo-txt"><span class="promo-k">' + T1AS.icon("sparkle") + "Nouveautés T1AS</span><strong>Glide Pro 2 · 8K</strong><span>47 g, 30 000 DPI. Précommande ouverte, sortie le 15 janvier.</span></span>" +
        '<span class="promo-go">Découvrir ' + T1AS.icon("back", "flip") + "</span></a>";
    }
  };
  rendreBadges();
});
