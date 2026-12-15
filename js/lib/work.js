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
       source: "planning"     // "planning", "timer" (minuteur) ou "auto"
     }

   Les séances "auto" sont créées toutes seules quand tu finis un
   exercice, une leçon, une lecture… (voir Work.credit plus bas).
   Elles portent en plus un champ ref ("maths:cal-1") : une même
   tâche ne compte donc qu'une fois, même si tu la recoches.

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

  /* Temps compté d'office pour chaque tâche finie (en minutes).
     Ce sont des estimations : modifie-les si elles ne te
     ressemblent pas. */
  CREDIT: {
    maths: 15,     // un exercice marqué « Réussi » ou « À revoir »
    python: 20,    // une leçon dont tous les tests passent
    pythonPractice: 10, // un exercice d'entraînement Python réussi
    article: 10,   // l'article d'anglais de la semaine lu
    note: 15,      // la note de la semaine écrite
    card: 1,       // une carte SES-HG révisée
  },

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

  /* ---------- Temps compté automatiquement ---------- */

  /** Le minuteur tourne-t-il ? Dans ce cas, c'est lui qui mesure le temps. */
  timerRunning() {
    const t = Store.get("timer", null);
    return !!(t && t.phase === "focus");
  },

  /**
   * Compte le temps d'une tâche finie, une seule fois par tâche :
   *   Work.credit("maths:cal-1", { subject: "maths", minutes: 15, title: "…" })
   * Rien n'est ajouté si la tâche est déjà comptée, ou si le
   * minuteur tourne (sinon le temps serait compté deux fois).
   * `date` (facultatif) sert à rattraper une tâche faite un autre jour.
   */
  credit(ref, { subject, minutes, title = "", date, by } = {}) {
    if (!minutes || this.all().some(s => s.ref === ref)) return;
    if (!date && this.timerRunning()) return;
    this.add({
      date: date || Utils.dayKey(),
      start: date ? "12:00" : new Date().toTimeString().slice(0, 5),
      duration: minutes, subject, title, ref, source: "auto", done: true,
      ...(by ? { by } : {}),
    });
  },

  /**
   * Retire le temps d'une tâche décochée. Avec `by`, seulement si
   * c'est ce même endroit qui l'avait compté : décocher une ligne du
   * tableau de bord n'efface pas un exercice vraiment marqué en maths.
   */
  uncredit(ref, by) {
    Store.update("sessions", [], list => list.filter(s => s.ref !== ref || (by && s.by !== by)));
  },

  /**
   * Ajoute des minutes à une séance auto qui grossit au fil de la
   * journée (les cartes : 1 minute par carte révisée).
   */
  bump(ref, { subject, minutes, title = "" }) {
    if (this.timerRunning()) return;
    if (!this.all().some(s => s.ref === ref)) {
      this.credit(ref, { subject, minutes, title });
      return;
    }
    Store.update("sessions", [], list =>
      list.map(s => (s.ref === ref ? { ...s, duration: s.duration + minutes } : s))
    );
  },

  /**
   * Rattrapage, une seule fois : les tâches finies AVANT que ce
   * comptage existe reçoivent leur temps. Les exercices de maths
   * ne gardent pas leur date : ils sont comptés aujourd'hui.
   */
  backfill() {
    if (Store.get("workCreditsV1", false)) return;
    const maths = Store.get("mathsExercises", {});
    const exTitle = id => {
      const ex = (window.MATHS_EXERCICES || []).find(e => e.id === id);
      return ex ? ex.title : id;
    };
    for (const id of Object.keys(maths)) {
      this.credit("maths:" + id, { subject: "maths", minutes: this.CREDIT.maths, title: exTitle(id), date: Utils.dayKey() });
    }
    const py = Store.get("python", { done: {} }).done || {};
    for (const [id, day] of Object.entries(py)) {
      const lesson = (window.PYTHON_LESSONS || []).find(l => l.id === id);
      this.credit("python:" + id, { subject: "python", minutes: this.CREDIT.python, title: lesson ? lesson.title : "Leçon " + id, date: day });
    }
    const lang = Store.get("langues", { read: {}, notes: {} });
    for (const [wk, day] of Object.entries(lang.read || {})) {
      this.credit("article:" + wk, { subject: "anglais", minutes: this.CREDIT.article, title: "Article de la semaine", date: day });
    }
    for (const [wk, n] of Object.entries(lang.notes || {})) {
      const day = n && n.updated ? Utils.dayKey(new Date(n.updated)) : Utils.dayKey();
      this.credit("note:" + wk, { subject: "francais", minutes: this.CREDIT.note, title: "Note de la semaine", date: day });
    }
    Store.set("workCreditsV1", true);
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

// Rattrapage unique, une fois toutes les données de la page chargées.
document.addEventListener("DOMContentLoaded", () => Work.backfill());
