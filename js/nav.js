/* =========================================================
   nav.js — menu commun à toutes les pages + bouton de thème
   ---------------------------------------------------------
   Plutôt que de copier le même menu dans 9 fichiers HTML
   (et d'oublier d'en modifier un), on le décrit une fois
   ici et on le fabrique au chargement de chaque page.

   Chaque page indique qui elle est avec <body data-page="...">,
   ce qui permet de surligner le bon lien.
   ========================================================= */

(function () {
  // Pour ajouter une page au menu, il suffit d'ajouter une ligne ici.
  const PAGES = [
    { id: "accueil",     href: "index.html",       label: "Tableau de bord" },
    { id: "maths",       href: "maths.html",       label: "Maths" },
    { id: "python",      href: "python.html",      label: "Python" },
    { id: "ses-hg",      href: "ses-hg.html",      label: "SES & HG" },
    { id: "langues",     href: "langues.html",     label: "Langues & culture" },
    { id: "notes",       href: "notes.html",       label: "Mes notes" },
    { id: "planning",    href: "planning.html",    label: "Planning & journal" },
    { id: "orientation", href: "orientation.html", label: "Orientation" },
    { id: "reglages",    href: "reglages.html",    label: "Réglages & sauvegarde" },
  ];

  const current = document.body.dataset.page;
  const nav = document.getElementById("site-nav");
  if (!nav) return;

  const links = PAGES.map((p, i) => {
    const num = String(i).padStart(2, "0");           // 00, 01, 02...
    const active = p.id === current ? ' aria-current="page"' : "";
    return `<li><a href="${p.href}"${active}><span class="nav-num">${num}</span>${p.label}</a></li>`;
  }).join("");

  nav.className = "sidebar";
  nav.setAttribute("aria-label", "Menu principal");
  nav.innerHTML = `
    <a class="brand" href="index.html">
      <span class="brand-name">Carnet</span>
      <span class="brand-sub">cap data · finance</span>
    </a>
    <button class="btn btn-ghost btn-icon menu-toggle" aria-expanded="false" aria-controls="nav-list">
      Menu
    </button>
    <ul class="nav-list" id="nav-list">${links}</ul>
    <div class="sidebar-foot">
      <button class="btn btn-ghost btn-icon" id="theme-toggle" title="Changer de thème"></button>
    </div>
  `;

  /* ---- Menu dépliable sur téléphone ---- */
  const toggle = nav.querySelector(".menu-toggle");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  /* ---- Bouton clair / sombre ----
     Le bouton bascule entre clair et sombre. Le réglage
     "suivre le système" se choisit dans la page Réglages. */
  const themeBtn = nav.querySelector("#theme-toggle");

  function refreshThemeLabel() {
    const isDark = document.documentElement.dataset.theme === "dark";
    themeBtn.textContent = isDark ? "☀ Mode clair" : "☾ Mode sombre";
  }

  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    Theme.set(next);
    refreshThemeLabel();
  });

  refreshThemeLabel();
  document.addEventListener("themechange", refreshThemeLabel);
})();

/* ---------------------------------------------------------
   Theme : petit objet partagé pour lire/changer le thème.
   Utilisé par le bouton du menu et par la page Réglages.
   --------------------------------------------------------- */
const Theme = {
  /** Réglage enregistré : "light", "dark" ou "system". */
  saved() {
    return Store.get("settings", {}).theme || "system";
  },

  /** Enregistre et applique un réglage. */
  set(choice) {
    Store.update("settings", {}, s => ({ ...s, theme: choice }));
    this.apply(choice);
  },

  /** Applique un réglage sur la page sans l'enregistrer. */
  apply(choice) {
    let theme = choice;
    if (choice === "system") {
      theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    document.documentElement.dataset.theme = theme;
    document.dispatchEvent(new Event("themechange"));
  },
};
