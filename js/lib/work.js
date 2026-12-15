/* =========================================================
   work.js — tout ce qui concerne le temps de travail
   ---------------------------------------------------------
   Une "séance" est un objet rangé dans Store "sessions" :

     {
       id: "lq3k2a9xk",
       date: "2026-12-15",    // jour de la séance
       start: "17:30",        // heure de début
       duration: 45,          // en minutes
       subject: "maths",      // une clé de Work.SUBJECTS
       title: "Exos fonctions",
       done: true,            // faite ? (c'est ce qui compte dans les heures)
       source: "planning"     // "planning" ou "timer" (minuteur)
     }

   Règles choisies :
   - heures travaillées = séances "done", qu'elles viennent du
     planning (cochées) ou du minuteur (toujours "done") ;
   - un jour compte dans la série s'il totalise au moins
     settings.streakMinutes minutes (20 par défaut).

   Ce fichier ne touche pas à l'affichage : il calcule.
   Le planning ET le tableau de bord s'en servent.
   ========================================================= */

const Work = {
  /* Matières proposées. La couleur sert de repère visuel dans le planning. */
  SUBJECTS: {
    maths:    { label: "Maths",       color: "#1e6a4e" },
    python:   { label: "Python",      color: "#2f5d8a" },
    ses:      { label: "SES",         color: "#8a5a2f" },
    hg:       { label: "Histoire-géo", color: "#7a4f7d" },
    anglais:  { label: "Anglais",     color: "#a0442f" },
    francais: { label: "Français",    color: "#5d6a2f" },
    culture:  { label: "Culture G",   color: "#3f7d7a" },
    autre:    { label: "Autre",       color: "#6b6b6b" },
  },

  DEFAULT_STREAK_MINUTES: 20,

  /* ---------- Lecture / écriture ---------- */

  all() {
    return Store.get("sessions", []);
  },

  add(session) {
    const s = { id: Utils.uid(), done: false, source: "planning", title: "", ...session };
    Store.update("sessions", [], list => [...list, s]);
    return s;
  },

  /** Modifie une séance : Work.patch(id, { done: true }) */
  patch(id, changes) {
    Store.update("sessions", [], list =>
      list.map(s => (s.id === id ? { ...s, ...changes } : s))
    );
  },

  remove(id) {
    Store.update("sessions", [], list => list.filter(s => s.id !== id));
  },

  subjectLabel(key) {
    return (this.SUBJECTS[key] || this.SUBJECTS.autre).label;
  },

  streakThreshold() {
    return Store.get("settings", {}).streakMinutes || this.DEFAULT_STREAK_MINUTES;
  },

  /* ---------- Calculs ---------- */

  /** Séances d'une semaine (lundi → dimanche), triées par jour puis heure. */
  sessionsOfWeek(monday) {
    const from = Utils.dayKey(monday);
    const to = Utils.dayKey(Utils.addDays(monday, 6));
    return this.all()
      .filter(s => s.date >= from && s.date <= to)
      .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
  },

  /** Total de minutes FAITES pendant la semaine qui commence à `monday`. */
  minutesDoneInWeek(monday = Utils.startOfWeek()) {
    return this.sessionsOfWeek(monday)
      .filter(s => s.done)
      .reduce((sum, s) => sum + s.duration, 0);
  },

  /**
   * Minutes faites par jour, sous forme d'objet :
   *   { "2026-12-14": 65, "2026-12-15": 30 }
   */
  minutesByDay() {
    const map = {};
    for (const s of this.all()) {
      if (s.done) map[s.date] = (map[s.date] || 0) + s.duration;
    }
    return map;
  },

  /**
   * Série de jours consécutifs ayant atteint le seuil.
   * On compte à rebours depuis aujourd'hui. Si aujourd'hui n'est
   * pas encore validé, on part d'hier : la journée n'est pas
   * finie, la série n'est donc pas encore cassée.
   */
  streak() {
    const byDay = this.minutesByDay();
    const min = this.streakThreshold();
    const ok = date => (byDay[Utils.dayKey(date)] || 0) >= min;

    let day = new Date();
    if (!ok(day)) day = Utils.addDays(day, -1);

    let count = 0;
    while (ok(day)) {
      count++;
      day = Utils.addDays(day, -1);
    }
    return count;
  },

  /** Meilleure série jamais atteinte (on parcourt tous les jours validés dans l'ordre). */
  bestStreak() {
    const min = this.streakThreshold();
    const days = Object.entries(this.minutesByDay())
      .filter(([, m]) => m >= min)
      .map(([d]) => d)
      .sort();
    let best = 0, run = 0, prev = null;
    for (const d of days) {
      // Le jour est-il le lendemain du précédent ? Alors la série continue.
      const follows = prev && Utils.dayKey(Utils.addDays(Utils.parseDay(prev), 1)) === d;
      run = follows ? run + 1 : 1;
      best = Math.max(best, run);
      prev = d;
    }
    return best;
  },

  /** Séances prévues, pas encore faites, à partir de maintenant (pour le tableau de bord). */
  upcoming(limit = 5) {
    const now = Utils.dayKey() + new Date().toTimeString().slice(0, 5); // "2026-12-1517:30"
    return this.all()
      .filter(s => !s.done && s.date + s.start >= Utils.dayKey())
      .sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))
      .map(s => ({ ...s, late: s.date + s.start < now }))  // déjà passée aujourd'hui ?
      .slice(0, limit);
  },
};
