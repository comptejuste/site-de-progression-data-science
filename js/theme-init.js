/* =========================================================
   theme-init.js — applique le thème AVANT l'affichage
   ---------------------------------------------------------
   Ce petit script est chargé dans le <head>, sans "defer".
   S'il était chargé à la fin de la page, on verrait un éclair
   blanc avant le passage au mode sombre. Il lit donc le
   réglage directement dans localStorage, sans attendre store.js.
   ========================================================= */
(function () {
  var theme = "system";
  try {
    var saved = JSON.parse(localStorage.getItem("carnet-v1") || "{}");
    if (saved.settings && saved.settings.theme) theme = saved.settings.theme;
  } catch (e) { /* données illisibles : on garde le thème par défaut */ }

  // "system" = on suit le réglage clair/sombre du téléphone ou de l'ordinateur.
  if (theme === "system") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", theme);
})();
