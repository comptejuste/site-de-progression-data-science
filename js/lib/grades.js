/* =========================================================
   grades.js — notes et calculs de moyennes
   ---------------------------------------------------------
   Section "grades" du stockage :
     grades   : [{ id, level, trimester, subject, value, outOf, coef, date, label }]
     subjects : { seconde: [...], premiere: [...], terminale: [...] }

   Règles de calcul (les mêmes que sur la plupart des bulletins) :
   - une note est d'abord ramenée sur 20 : 7/10 → 14/20 ;
   - moyenne d'une matière sur un trimestre = moyenne des notes
     pondérée par leurs coefficients ;
   - moyenne d'une matière sur l'année = moyenne de ses moyennes
     trimestrielles (seulement les trimestres où il y a des notes) ;
   - moyenne générale = moyenne simple des moyennes des matières
     (sans coefficient par matière, comme sur un bulletin de lycée).
   ========================================================= */

const LEVELS = [
  { id: "seconde", name: "Seconde" },
  { id: "premiere", name: "Première" },
  { id: "terminale", name: "Terminale" }
];
const TRIMESTERS = ["T1", "T2", "T3"];

/* Tronc commun de chaque année. Les spécialités sont à ajouter
   soi-même en première et terminale, une fois choisies. */
const DEFAULT_SUBJECTS = {
  seconde: ["Français", "Mathématiques", "Histoire-géographie", "Anglais", "LVB", "SES",
            "SVT", "Physique-chimie", "SNT", "EMC", "EPS"],
  premiere: ["Français", "Histoire-géographie", "Anglais", "LVB", "Enseignement scientifique", "EMC", "EPS"],
  terminale: ["Philosophie", "Histoire-géographie", "Anglais", "LVB", "Enseignement scientifique", "EMC", "EPS"]
};

const Grades = {
  data() {
    return Store.get("grades", { grades: [], subjects: DEFAULT_SUBJECTS });
  },
  update(fn) {
    return Store.update("grades", { grades: [], subjects: DEFAULT_SUBJECTS }, fn);
  },

  subjects(level) {
    return this.data().subjects[level] || [];
  },

  /** Notes d'une année (et d'un trimestre si précisé), triées par date. */
  list(level, trimester) {
    return this.data().grades
      .filter(g => g.level === level && (!trimester || g.trimester === trimester))
      .sort((a, b) => a.date.localeCompare(b.date));
  },

  add(grade) {
    const item = { id: Utils.uid(), ...grade };
    this.update(d => ({ ...d, grades: [...d.grades, item] }));
    return item;
  },

  remove(id) {
    this.update(d => ({ ...d, grades: d.grades.filter(g => g.id !== id) }));
  },

  /** Note ramenée sur 20. */
  on20(g) {
    return (g.value / g.outOf) * 20;
  },

  /** Moyenne pondérée d'une liste de notes (null si la liste est vide). */
  weighted(list) {
    const totalCoef = list.reduce((s, g) => s + g.coef, 0);
    if (!totalCoef) return null;
    return list.reduce((s, g) => s + this.on20(g) * g.coef, 0) / totalCoef;
  },

  /** Moyenne simple de nombres, en ignorant les null. */
  mean(values) {
    const ok = values.filter(v => v !== null);
    return ok.length ? ok.reduce((s, v) => s + v, 0) / ok.length : null;
  },

  /** Moyenne d'une matière sur "T1", "T2", "T3" ou "annee". */
  subjectAverage(level, subject, period) {
    if (period === "annee") {
      return this.mean(TRIMESTERS.map(t => this.subjectAverage(level, subject, t)));
    }
    return this.weighted(this.list(level, period).filter(g => g.subject === subject));
  },

  /** Moyenne générale sur une période. On prend aussi les matières supprimées
      de la liste si elles ont encore des notes. */
  generalAverage(level, period) {
    const names = new Set([...this.subjects(level), ...this.list(level).map(g => g.subject)]);
    return this.mean([...names].map(s => this.subjectAverage(level, s, period)));
  },

  /**
   * Toutes les notes de l'année « dans l'ordre », pour la courbe, avec la moyenne
   * du trimestre juste après chaque note (subject = null → moyenne générale).
   *
   * Problème : des notes importées en une fois ont toutes la même date.
   * On ne sait pas dans quel ordre exact elles sont tombées d'une matière à
   * l'autre, mais on sait l'ordre DANS chaque matière (celui d'École Directe).
   * Pour un même jour, on répartit donc chaque matière régulièrement :
   * la 1re note de maths sur 8 se place à 1/16, la 1re de SNT (seule) à 1/2…
   * On n'invente aucune date : on choisit seulement un ordre raisonnable.
   */
  timeline(level, subject) {
    const all = this.data().grades.filter(g => g.level === level && (!subject || g.subject === subject));
    const out = [];
    for (const t of TRIMESTERS) {
      const inT = all.filter(g => g.trimester === t);
      const dates = [...new Set(inT.map(g => g.date))].sort();
      const ordered = [];
      dates.forEach(date => {
        const day = inT.filter(g => g.date === date);
        const pos = new Map();
        [...new Set(day.map(g => g.subject))].forEach(s => {
          const list = day.filter(g => g.subject === s);
          list.forEach((g, i) => pos.set(g, (i + 0.5) / list.length));
        });
        ordered.push(...day.slice().sort((a, b) => pos.get(a) - pos.get(b)));   // tri stable
      });
      ordered.forEach((g, i) => {
        const sofar = ordered.slice(0, i + 1);
        const avg = subject
          ? this.weighted(sofar)
          : this.mean([...new Set(sofar.map(x => x.subject))].map(s => this.weighted(sofar.filter(x => x.subject === s))));
        out.push({ grade: g, trimester: t, avg });
      });
    }
    return out;
  },

  /** Trimestre probable d'après la date (modifiable dans le formulaire). */
  guessTrimester(dateKey) {
    const month = Number(dateKey.slice(5, 7));
    if (month >= 9 && month <= 11) return "T1";
    if (month === 12 || month <= 2) return "T2";
    return "T3";
  },

  /** 13.456 → "13,46" */
  format(v) {
    return v === null || v === undefined ? "—" : v.toFixed(2).replace(".", ",");
  }
};
