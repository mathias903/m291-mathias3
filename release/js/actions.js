// =========================================================
// T1AS Control · éditeur d'actions (touches et boutons) + macros
// =========================================================
(function () {
  "use strict";
  var $ = T1AS.$, echap = T1AS.echap;

  // ---------- Macros (partagées entre clavier et souris) ----------
  var macros = T1AS.store("macros", {
    liste: [
      { nom: "GG WP", etapes: [["down", "KeyG", 0], ["up", "KeyG", 60], ["down", "KeyG", 40], ["up", "KeyG", 60], ["down", "Space", 40], ["up", "Space", 50], ["down", "KeyW", 40], ["up", "KeyW", 60], ["down", "KeyP", 40], ["up", "KeyP", 60], ["down", "Enter", 40], ["up", "Enter", 50]] },
      { nom: "Copier-coller", etapes: [["down", "ControlLeft", 0], ["down", "KeyC", 40], ["up", "KeyC", 60], ["down", "KeyV", 120], ["up", "KeyV", 60], ["up", "ControlLeft", 30]] }
    ]
  });
  T1AS.macros = macros;

  function nomCode(code) {
    var k = T1AS.vis.TOUCHES.filter(function (t) { return t.code === code; })[0];
    if (k) return k.label || k.nom;
    return code.replace(/^Key|^Digit/, "").replace("Left", " g.").replace("Right", " d.");
  }
  T1AS.nomCode = nomCode;

  // Texte d'une combinaison de touches, ex. « Ctrl + Maj + S »
  function combinaison(e) {
    var p = [];
    if (e.ctrlKey) p.push("Ctrl");
    if (e.altKey) p.push("Alt");
    if (e.shiftKey) p.push("Maj");
    if (e.metaKey) p.push("Win");
    if (["Control", "Alt", "Shift", "Meta"].indexOf(e.key) === -1) p.push(e.key.length === 1 ? e.key.toUpperCase() : nomCode(e.code));
    return p.join(" + ");
  }

  // ---------- Éditeur d'action ----------
  // o = { conteneur, action, onChange, souris(bool), verrou(bool: action non modifiable) }
  T1AS.editeurAction = function (o) {
    var id = "ea" + Math.random().toString(36).slice(2, 7);
    var a = o.action || { type: "defaut" };
    var types = T1AS.ACTIONS.filter(function (x) { return o.souris || x.id !== "dpi"; });
    function options(liste, val) {
      return liste.map(function (v) { return '<option' + (v === val ? " selected" : "") + ">" + echap(v) + "</option>"; }).join("");
    }
    function rendre() {
      var champ = "";
      if (a.type === "touche") {
        champ = '<label for="' + id + '-v">Touche envoyée</label><select class="app-select" id="' + id + '-v">' +
          options(T1AS.vis.TOUCHES.filter(function (t) { return t.code !== "Fn"; }).map(function (t) { return t.nom; }), a.val) + "</select>";
      } else if (a.type === "raccourci") {
        champ = '<span class="field-label">Raccourci</span><button type="button" class="app-btn record-btn" id="' + id + '-v">' + (a.val ? echap(a.val) : "Clique puis appuie sur ta combinaison") + "</button>";
      } else if (a.type === "macro") {
        champ = macros.data.liste.length
          ? '<label for="' + id + '-v">Macro</label><select class="app-select" id="' + id + '-v">' + options(macros.data.liste.map(function (m) { return m.nom; }), a.val) + "</select>"
          : '<p class="hint">Aucune macro pour l\'instant. Crée-en une dans l\'onglet Touches du clavier.</p>';
      } else if (a.type === "media") {
        champ = '<label for="' + id + '-v">Commande</label><select class="app-select" id="' + id + '-v">' + options(T1AS.MEDIA, a.val) + "</select>";
      } else if (a.type === "appli") {
        champ = '<label for="' + id + '-v">Appli à ouvrir</label><select class="app-select" id="' + id + '-v">' + options(T1AS.APPLIS, a.val) + "</select>";
      } else if (a.type === "dpi") {
        champ = '<label for="' + id + '-v">Fonction DPI</label><select class="app-select" id="' + id + '-v">' + options(T1AS.DPI_ACT, a.val) + "</select>";
      }
      o.conteneur.innerHTML =
        '<div class="slider"><label for="' + id + '-t">Action</label><select class="app-select" id="' + id + '-t"' + (o.verrou ? " disabled" : "") + ">" +
        types.map(function (t) { return '<option value="' + t.id + '"' + (t.id === a.type ? " selected" : "") + ">" + t.nom + "</option>"; }).join("") + "</select></div>" +
        (champ ? '<div class="slider">' + champ + "</div>" : "") +
        (o.verrou ? '<p class="hint">Le clic gauche ne peut pas être modifié, pour ne jamais perdre le contrôle de la souris.</p>' : "");
      var t = $("#" + id + "-t", o.conteneur);
      t.addEventListener("change", function () {
        a = { type: t.value };
        if (a.type === "touche") a.val = "Espace";
        if (a.type === "macro" && macros.data.liste[0]) a.val = macros.data.liste[0].nom;
        if (a.type === "media") a.val = T1AS.MEDIA[0];
        if (a.type === "appli") a.val = T1AS.APPLIS[0];
        if (a.type === "dpi") a.val = T1AS.DPI_ACT[0];
        o.onChange(a); rendre(); $("#" + id + "-t", o.conteneur).focus();
      });
      var v = $("#" + id + "-v", o.conteneur);
      if (v && v.tagName === "SELECT") v.addEventListener("change", function () { a.val = v.value; o.onChange(a); });
      if (v && v.tagName === "BUTTON") {
        v.addEventListener("click", function () {
          v.textContent = "Appuie sur ta combinaison… (Échap pour annuler)";
          v.classList.add("recording");
          function ecoute(e) {
            if (["Control", "Alt", "Shift", "Meta"].indexOf(e.key) !== -1) return;
            e.preventDefault();
            document.removeEventListener("keydown", ecoute, true);
            v.classList.remove("recording");
            if (e.key !== "Escape") { a.val = combinaison(e); o.onChange(a); }
            v.textContent = a.val || "Clique puis appuie sur ta combinaison";
          }
          document.addEventListener("keydown", ecoute, true);
        });
      }
    }
    rendre();
  };

  // ---------- Gestionnaire de macros (onglet Touches du clavier) ----------
  T1AS.gestionMacros = function (zone, onChange) {
    var enreg = null;
    function rendre() {
      var l = macros.data.liste;
      zone.innerHTML =
        '<ul class="macro-list">' + (l.length ? l.map(function (m, i) {
          var duree = m.etapes.reduce(function (s, e) { return s + e[2]; }, 0);
          return '<li><div><strong>' + echap(m.nom) + "</strong><small>" + m.etapes.length + " actions · " + duree + " ms</small>" +
            '<p class="macro-steps" id="mst-' + i + '">' + m.etapes.map(function (e, j) { return '<span data-j="' + j + '">' + (e[0] === "down" ? "↓ " : "↑ ") + echap(nomCode(e[1])) + "</span>"; }).join("") + "</p></div>" +
            '<div class="row-actions"><button type="button" class="app-btn sm" data-play="' + i + '">' + T1AS.icon("play") + '<span>Lire<span class="sr-only"> ' + echap(m.nom) + '</span></span></button>' +
            '<button type="button" class="app-btn sm danger" data-del="' + i + '">' + T1AS.icon("trash") + '<span class="sr-only">Supprimer ' + echap(m.nom) + "</span></button></div></li>";
        }).join("") : '<li class="empty-li">Aucune macro.</li>') + "</ul>" +
        '<div class="macro-new">' +
        '<div class="slider"><label for="macro-nom">Nom de la nouvelle macro</label><input id="macro-nom" class="app-input" maxlength="20" placeholder="Ex. : Construire rapide"></div>' +
        '<button type="button" class="app-btn primary" id="macro-rec">' + T1AS.icon("record") + "<span>Enregistrer</span></button>" +
        '<p class="macro-live" id="macro-live" role="status" aria-live="polite"></p></div>';
    }
    function arreter() {
      document.removeEventListener("keydown", capte, true);
      document.removeEventListener("keyup", capte, true);
      var e = enreg; enreg = null;
      if (e && e.etapes.length) {
        macros.data.liste.push({ nom: e.nom, etapes: e.etapes }); macros.save();
        T1AS.toast("Macro <strong>" + echap(e.nom) + "</strong> enregistrée (" + e.etapes.length + " actions)");
        onChange && onChange();
      }
      rendre();
    }
    function capte(ev) {
      if (!enreg) return;
      if (ev.target && ev.target.id === "macro-rec") { if (ev.key === "Enter" || ev.key === " ") return; }
      ev.preventDefault();
      if (ev.key === "Escape") return arreter();
      if (ev.repeat) return;
      var now = performance.now();
      enreg.etapes.push([ev.type === "keydown" ? "down" : "up", ev.code, enreg.etapes.length ? Math.round(now - enreg.t) : 0]);
      enreg.t = now;
      var live = $("#macro-live");
      if (live) live.textContent = "Enregistrement… " + enreg.etapes.length + " actions. Clique sur Arrêter ou appuie sur Échap.";
    }
    zone.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.id === "macro-rec") {
        if (enreg) return arreter();
        var nom = ($("#macro-nom").value || "").trim() || "Macro " + (macros.data.liste.length + 1);
        enreg = { nom: nom, etapes: [], t: 0 };
        b.innerHTML = T1AS.icon("stop") + "<span>Arrêter</span>"; b.classList.add("recording");
        $("#macro-live").textContent = "Enregistrement… tape ta séquence au clavier.";
        document.addEventListener("keydown", capte, true);
        document.addEventListener("keyup", capte, true);
        return;
      }
      if (b.hasAttribute("data-del")) {
        var m = macros.data.liste.splice(Number(b.getAttribute("data-del")), 1)[0];
        macros.save(); rendre(); onChange && onChange();
        T1AS.toast("Macro <strong>" + echap(m.nom) + "</strong> supprimée");
        return;
      }
      if (b.hasAttribute("data-play")) {
        var i = Number(b.getAttribute("data-play")), mac = macros.data.liste[i];
        var spans = T1AS.$$("#mst-" + i + " span"), t = 0;
        spans.forEach(function (s) { s.classList.remove("on"); });
        mac.etapes.forEach(function (e, j) {
          t += Math.max(e[2], 60);
          setTimeout(function () { if (spans[j]) spans[j].classList.add("on"); }, T1AS.calme ? 0 : t);
        });
        T1AS.annoncer("Lecture de la macro " + mac.nom);
      }
    });
    rendre();
  };
})();
