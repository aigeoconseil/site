/*
 * Accueil de Noël 2026 (demande de Georges, 21/12/2026).
 * Bloc séparé : il ne lit ni ne modifie black-friday-2026.js, les prix ou la déduction.
 *
 * Fenêtre : du 2026-12-21T23:00:00Z inclus au 2026-12-28T23:00:00Z exclu
 * (du 22 au 28 décembre inclus, heure de Paris).
 * Hors fenêtre, sans JavaScript, ou si NOEL_ACTIF vaut false : accueil normal, rien n'est modifié.
 * L'accueil normal est la version par défaut : ce fichier ne fait qu'ajouter, puis retirer.
 *
 * Fin : la page revient seule à l'accueil normal à l'heure de fin, même dans un onglet resté
 * ouvert (minuterie, contrôle chaque minute, au retour sur l'onglet et au retour arrière).
 * Retrait manuel immédiat : passer NOEL_ACTIF à false et publier ce seul fichier.
 * Aperçu avant la fenêtre (préproduction, recette) : ajouter ?apercu-noel=1 à l'adresse.
 * L'aperçu ne fonctionne plus après la fin de la fenêtre.
 */
(function () {
  "use strict";

  var NOEL_ACTIF = true; // seul réglage d'activation

  var DEBUT = Date.parse("2026-12-21T23:00:00Z");
  var FIN = Date.parse("2026-12-28T23:00:00Z");

  var TEXTE_SURTITRE = "Votre entreprise aussi mérite un cadeau de Noël.";
  var TEXTE_AIDE = "3 situations testées avec une IA · sans compte · résultat en ligne";

  var hero = document.querySelector("#accueil .hero");
  if (!hero) return;

  var apercu = /[?&]apercu-noel=1(?:&|$)/.test(window.location.search);
  var applique = false;
  var minuterie = null;
  var avant = {};

  function doitAfficher(maintenant) {
    if (!NOEL_ACTIF) return false;
    if (!(maintenant < FIN)) return false;
    return maintenant >= DEBUT || apercu;
  }

  var CSS =
    "html.noel-on #accueil .hero-art .a1{display:none}" +
    ".noel-coffret{position:absolute;right:max(72px,6vw);top:292px;width:150px;pointer-events:none;user-select:none}" +
    ".noel-coffret svg{display:block;width:100%;height:auto;overflow:visible}" +
    ".noel-coffret .boite{fill:#1D1D23}.noel-coffret .couvercle{fill:#2A2A32}" +
    ".noel-coffret .arete{fill:none;stroke:#3C3C47;stroke-width:1.5}" +
    "[data-theme=\"dark\"] .noel-coffret .boite{fill:#24242C}[data-theme=\"dark\"] .noel-coffret .couvercle{fill:#30303A}[data-theme=\"dark\"] .noel-coffret .arete{stroke:#4A4A57}" +
    ".noel-coffret .etiquette{fill:#FFFFFF;stroke:#D8D6D0;stroke-width:1}" +
    "[data-theme=\"dark\"] .noel-coffret .etiquette{fill:#F2F2F4;stroke:none}" +
    ".noel-coffret .etiquette-texte{font:600 9.5px var(--font-body,system-ui);fill:#121216}" +
    ".noel-coffret .noeud-g,.noel-coffret .noeud-d{transform-box:fill-box}" +
    ".noel-coffret .noeud-g{transform-origin:100% 100%;animation:noel-noeud-g 1.4s .6s cubic-bezier(.3,.7,.3,1) 1 both}" +
    ".noel-coffret .noeud-d{transform-origin:0% 100%;animation:noel-noeud-d 1.4s .6s cubic-bezier(.3,.7,.3,1) 1 both}" +
    ".noel-coffret .pans{transform-box:fill-box;transform-origin:50% 0;animation:noel-pans 1.4s .6s cubic-bezier(.3,.7,.3,1) 1 both}" +
    "@keyframes noel-noeud-g{from{transform:none}to{transform:rotate(-38deg) translate(-6px,4px)}}" +
    "@keyframes noel-noeud-d{from{transform:none}to{transform:rotate(38deg) translate(6px,4px)}}" +
    "@keyframes noel-pans{from{transform:none}to{transform:scaleY(1.22)}}" +
    "@media (prefers-reduced-motion:reduce){.noel-coffret .noeud-g,.noel-coffret .noeud-d,.noel-coffret .pans{animation:none}}" +
    "@media (max-width:1339px){.noel-coffret{width:88px;right:24px;top:6px}.noel-coffret .etiquette,.noel-coffret .etiquette-texte,.noel-coffret .ficelle{display:none}}" +
    "@media (max-width:640px){.noel-coffret{width:54px;right:12px;top:-8px}.noel-coffret .etiquette,.noel-coffret .etiquette-texte,.noel-coffret .ficelle{display:none}}" +
    "section.noel-preuve{padding:6px 0 34px;border-bottom:0}" +
    "section.noel-preuve::after{display:none}" +
    ".noel-carte{max-width:720px;margin:0 auto;padding:22px 26px;border-left:3px solid var(--accent,#6C10BF)}" +
    ".noel-carte .noel-titre{margin:0 0 8px;font-family:var(--font-title,system-ui);font-size:20px;font-weight:600;line-height:1.3}" +
    ".noel-carte p{margin:0}.noel-carte .noel-constat{font-size:16px;line-height:1.55}" +
    ".noel-carte .noel-precision{margin-top:8px;font-size:14px;color:var(--muted,#6B6B73)}";

  var SVG =
    '<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="noel-ruban" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#6C10BF"/><stop offset=".55" stop-color="#990DD2"/><stop offset="1" stop-color="#D20DAD"/>' +
    "</linearGradient></defs>" +
    '<rect class="boite" x="22" y="62" width="96" height="78" rx="5"/>' +
    '<rect class="couvercle" x="16" y="48" width="108" height="20" rx="4"/>' +
    '<rect class="arete" x="22" y="62" width="96" height="78" rx="5"/>' +
    '<rect x="64" y="48" width="12" height="92" fill="url(#noel-ruban)"/>' +
    '<rect x="16" y="54" width="108" height="9" fill="url(#noel-ruban)"/>' +
    '<g class="pans"><path d="M70 48 L58 70 L64 71 Z" fill="url(#noel-ruban)"/><path d="M70 48 L82 70 L76 71 Z" fill="url(#noel-ruban)"/></g>' +
    '<path class="noeud-g" d="M70 48 C58 26 36 30 42 44 C46 52 60 50 70 48 Z" fill="url(#noel-ruban)"/>' +
    '<path class="noeud-d" d="M70 48 C82 26 104 30 98 44 C94 52 80 50 70 48 Z" fill="url(#noel-ruban)"/>' +
    '<circle cx="70" cy="48" r="5" fill="#6C10BF"/>' +
    '<path class="ficelle" d="M118 66 C130 70 132 80 128 88" fill="none" stroke="#9A9AA6" stroke-width="1"/>' +
    '<g transform="rotate(8 128 100)"><rect class="etiquette" x="96" y="88" width="64" height="26" rx="4"/>' +
    '<text class="etiquette-texte" x="128" y="101" text-anchor="middle">À votre</text>' +
    '<text class="etiquette-texte" x="128" y="111" text-anchor="middle">entreprise</text></g>' +
    "</svg>";

  var CARTE =
    '<div class="wrap"><div class="card noel-carte">' +
    '<p class="noel-titre" id="noel-preuve-titre">On a commencé par nous.</p>' +
    '<p class="noel-constat">Dans ce test du 9 décembre, AIGEO n\'a été nommé sur aucune des 3 questions testées avec OpenAI.</p>' +
    '<p class="noel-precision">Un test ponctuel, pas un verdict sur toute notre visibilité.</p>' +
    "</div></div>";

  function appliquer() {
    if (!document.getElementById("noel-2026-style")) {
      var style = document.createElement("style");
      style.id = "noel-2026-style";
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    var surtitre = hero.querySelector(".eyebrow");
    if (surtitre) { avant.surtitre = surtitre.textContent; surtitre.textContent = TEXTE_SURTITRE; }
    var aide = document.getElementById("hero-scan-help");
    if (aide) { avant.aide = aide.textContent; aide.textContent = TEXTE_AIDE; }
    var art = hero.querySelector(".hero-art");
    if (art && !art.querySelector(".noel-coffret")) {
      var coffret = document.createElement("div");
      coffret.className = "noel-coffret";
      coffret.innerHTML = SVG;
      art.appendChild(coffret);
    }
    if (!document.getElementById("noel-preuve")) {
      var section = document.createElement("section");
      section.id = "noel-preuve";
      section.className = "noel-preuve";
      section.setAttribute("aria-labelledby", "noel-preuve-titre");
      section.innerHTML = CARTE;
      hero.parentNode.insertBefore(section, hero.nextSibling);
    }
    document.documentElement.classList.add("noel-on");
    applique = true;
  }

  function retirer() {
    var surtitre = hero.querySelector(".eyebrow");
    if (surtitre && "surtitre" in avant) surtitre.textContent = avant.surtitre;
    var aide = document.getElementById("hero-scan-help");
    if (aide && "aide" in avant) aide.textContent = avant.aide;
    var coffret = hero.querySelector(".noel-coffret");
    if (coffret) coffret.parentNode.removeChild(coffret);
    var section = document.getElementById("noel-preuve");
    if (section) section.parentNode.removeChild(section);
    var style = document.getElementById("noel-2026-style");
    if (style) style.parentNode.removeChild(style);
    document.documentElement.classList.remove("noel-on");
    applique = false;
  }

  function planifier() {
    if (minuterie) clearTimeout(minuterie);
    minuterie = null;
    var maintenant = Date.now();
    var prochaine = null;
    if (NOEL_ACTIF && maintenant < FIN) prochaine = (applique || maintenant >= DEBUT) ? FIN : DEBUT;
    if (prochaine !== null) {
      minuterie = setTimeout(mettreAJour, Math.min(Math.max(prochaine - maintenant, 0) + 50, 2147000000));
    }
  }

  function mettreAJour() {
    var afficher = doitAfficher(Date.now());
    if (afficher && !applique) appliquer();
    else if (!afficher && applique) retirer();
    planifier();
  }

  mettreAJour();
  document.addEventListener("visibilitychange", function () { if (!document.hidden) mettreAJour(); });
  window.addEventListener("pageshow", mettreAJour);
  window.addEventListener("focus", mettreAJour);
  setInterval(mettreAJour, 60000);
})();
