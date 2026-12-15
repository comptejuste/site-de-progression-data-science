/* =========================================================
   katex-render.js — affiche les formules $...$ d'un élément
   ---------------------------------------------------------
   Utilisé par les pages Maths et Python. Nécessite que
   KaTeX et son extension "auto-render" soient chargés avant.
   ========================================================= */

function renderMath(el) {
  if (!window.renderMathInElement) return; // pas d'internet : on laisse le texte brut
  renderMathInElement(el, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "$", right: "$", display: false },
    ],
    throwOnError: false,
  });
}
