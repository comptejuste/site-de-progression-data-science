/* =========================================================
   utils.js — petites fonctions utilisées partout
   ========================================================= */

const Utils = {
  /* ---------- Dates ----------
     On représente un jour par une chaîne "AAAA-MM-JJ" (ex : "2026-12-15").
     Avantage : ces chaînes se trient dans l'ordre chronologique
     et se comparent avec < et >, comme des nombres. */

  /** Jour local au format "AAAA-MM-JJ". (toISOString donnerait le jour en heure UTC, faux le soir.) */
  dayKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  },

  /** Transforme "AAAA-MM-JJ" en objet Date (à midi, pour éviter les soucis d'heure d'été). */
  parseDay(key) {
    const [y, m, d] = key.split("-").map(Number);
    return new Date(y, m - 1, d, 12);
  },

  /** Ajoute n jours (n peut être négatif) à une date. */
  addDays(date, n) {
    const copy = new Date(date);
    copy.setDate(copy.getDate() + n);
    return copy;
  },

  /** Lundi de la semaine qui contient `date`. */
  startOfWeek(date = new Date()) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12);
    const dayIndex = (d.getDay() + 6) % 7; // lundi = 0 ... dimanche = 6
    return this.addDays(d, -dayIndex);
  },

  /** Numéro de semaine ISO (1 à 53), utile pour "l'article de la semaine". */
  isoWeek(date = new Date()) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const day = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - day);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  },

  /**
   * Clé de semaine "2026-W51". L'année est celle du jeudi de la semaine
   * (règle ISO), ce qui compte fin décembre et début janvier.
   */
  isoWeekKey(date = new Date()) {
    const year = this.addDays(this.startOfWeek(date), 3).getFullYear();
    return `${year}-W${String(this.isoWeek(date)).padStart(2, "0")}`;
  },

  /** "mardi 15 décembre" */
  formatDay(date) {
    return date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
  },

  /** 95 → "1h35", 120 → "2h", 40 → "40 min" */
  formatMinutes(min) {
    const h = Math.floor(min / 60);
    const m = Math.round(min % 60);
    if (h === 0) return `${m} min`;
    return m === 0 ? `${h}h` : `${h}h${String(m).padStart(2, "0")}`;
  },

  /* ---------- Divers ---------- */

  /** Identifiant unique simple, pour retrouver un élément dans une liste. */
  uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  },

  /**
   * Protège un texte avant de l'insérer dans du HTML.
   * Sans ça, écrire "<b>" dans le journal casserait l'affichage.
   */
  escape(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  /** Affiche un message bref en bas de l'écran. */
  toast(message) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2600);
  },
};
