/* =========================================================
   answer.js — vérifie une réponse numérique tapée au clavier
   ---------------------------------------------------------
   Le problème : "0,7", "0.7", "7/10" et " 0,70 " sont la même
   réponse. On transforme donc le texte en NOMBRE avant de
   comparer, au lieu de comparer des textes.
   ========================================================= */

const Answer = {
  /**
   * Texte → nombre. Renvoie NaN si le texte n'est pas reconnu.
   *   "−3" → -3   "0,7" → 0.7   "5/6" → 0.8333…   "x = 4" → 4
   */
  parse(text) {
    let s = String(text)
      .toLowerCase()
      .replace(/\s+/g, "")    // espaces
      .replace(/[−–]/g, "-")  // vrais signes moins et tirets typographiques
      .replace(/,/g, ".")     // virgule décimale française
      .replace(/^x=/, "")     // on tolère "x=4"
      .replace(/€$/, "");     // et "100€"

    const number = /^[-+]?(\d+\.?\d*|\.\d+)$/;
    if (number.test(s)) return Number(s);

    // Fraction "a/b"
    const parts = s.split("/");
    if (parts.length === 2 && number.test(parts[0]) && number.test(parts[1]) && Number(parts[1]) !== 0) {
      return Number(parts[0]) / Number(parts[1]);
    }
    return NaN;
  },

  /** "4;-4" → [-4, 4] (liste triée, pour que l'ordre ne compte pas) */
  parseList(text) {
    return String(text)
      .split(/;|\bou\b|\bet\b/)
      .map(t => t.trim())
      .filter(t => t !== "")
      .map(t => this.parse(t))
      .sort((a, b) => a - b);
  },

  /**
   * Compare la réponse donnée à la réponse attendue.
   * Renvoie { ok: true/false, readable: true/false }.
   * readable = false si on n'a pas compris ce qui a été tapé.
   */
  check(given, expected) {
    const g = this.parseList(given);
    const e = this.parseList(expected);
    const readable = g.length > 0 && g.every(n => !Number.isNaN(n));
    // On compare avec une petite tolérance : 1/3 calculé en machine vaut 0.333…3, pas exactement 1/3.
    const ok = readable && g.length === e.length && g.every((n, i) => Math.abs(n - e[i]) < 1e-9);
    return { ok, readable };
  },
};
