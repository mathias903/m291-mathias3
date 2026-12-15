// =========================================================
// T1AS Control · lampe de bureau T1AS Beam (à ajouter avec « Ajouter un appareil »)
// =========================================================
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  var $ = T1AS.$, vis = T1AS.vis;
  var st = T1AS.store("lampe", { ajoutee: false, on: true, bright: 70, k: 4500 });
  var S = st.data;
  var PRESETS = [["Bougie", 2700], ["Chaleureux", 3200], ["Neutre", 4500], ["Lumière du jour", 5600], ["Froid", 6500]];

  function rendre() {
    $("#lp-view").innerHTML = vis.lampe({ on: S.on, bright: S.bright, couleur: vis.kelvin(S.k) });
    $("#lp-on").checked = S.on;
    $("#lp-bright").value = S.bright; $("#lp-bright-out").textContent = S.bright + " %";
    $("#lp-k").value = S.k; $("#lp-k-out").textContent = S.k + " K";
    $("#lp-bright").disabled = !S.on; $("#lp-k").disabled = !S.on;
    T1AS.$$("#lp-presets button").forEach(function (b) { b.setAttribute("aria-pressed", String(Number(b.getAttribute("data-k")) === S.k)); });
  }
  $("#lp-presets").innerHTML = PRESETS.map(function (p) { return '<button type="button" data-k="' + p[1] + '" aria-pressed="false">' + p[0] + " · " + p[1] + " K</button>"; }).join("");
  $("#lp-presets").addEventListener("click", function (e) { var b = e.target.closest("[data-k]"); if (!b) return; S.k = Number(b.getAttribute("data-k")); S.on = true; st.save(); rendre(); });
  $("#lp-on").addEventListener("change", function (e) { S.on = e.target.checked; st.save(); rendre(); T1AS.annoncer("Lampe " + (S.on ? "allumée" : "éteinte")); });
  $("#lp-bright").addEventListener("input", function (e) { S.bright = Number(e.target.value); st.save(); rendre(); $("#lp-bright").focus(); });
  $("#lp-k").addEventListener("input", function (e) { S.k = Number(e.target.value); st.save(); rendre(); $("#lp-k").focus(); });

  T1AS.devices.lampe = {
    id: "lampe", ordre: 5, nom: "T1AS Beam", type: "Lampe pour le streaming",
    infos: "LED 2700 à 6500 K · USB-C",
    present: function () { return S.ajoutee; },
    ajouter: function () { S.ajoutee = true; st.save(); },
    sections: [{ id: "lumiere", nom: "Lumière", icon: "lamp", vue: "lp-lumiere" }],
    couleur: function () { return vis.kelvin(S.k); },
    meta: function () { return T1AS.icon("usb") + "<span>USB-C</span>" + T1AS.icon("light") + "<span>" + (S.on ? S.bright + " % · " + S.k + " K" : "Éteinte") + "</span>"; },
    vignette: function () { return '<div class="lp-wrap">' + vis.lampe({ on: S.on, bright: S.bright, couleur: vis.kelvin(S.k) }) + "</div>"; },
    show: rendre,
    etat: function () { return { on: S.on, bright: S.bright, k: S.k }; },
    appliquer: function (c) { ["on", "bright", "k"].forEach(function (x) { if (c[x] != null) S[x] = c[x]; }); st.save(); }
  };
});
