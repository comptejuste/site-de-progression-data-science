/* =========================================================
   dashboard.js — le tableau de bord d'accueil
   ---------------------------------------------------------
   Cette page ne stocke presque rien elle-même : elle LIT
   les données des autres sections (séances via Work) et
   les résume. Seuls les objectifs et l'objectif d'heures
   hebdomadaires lui appartiennent.
   ========================================================= */

const DEFAULT_WEEK_GOAL = 6; // heures par semaine, modifiable sur la page

/* ---------- Date du jour ---------- */
document.getElementById("today-label").textContent =
  "§ 00 — " + Utils.formatDay(new Date());

/* =========================================================
   1. CHIFFRES CLÉS
   ========================================================= */
function renderStats() {
  const doneMin = Work.minutesDoneInWeek();
  const goalH = Store.get("settings", {}).weekGoalHours || DEFAULT_WEEK_GOAL;

  // Heures de la semaine + barre de progression (plafonnée à 100 %).
  document.getElementById("week-hours").textContent = Utils.formatMinutes(doneMin);
  document.getElementById("week-bar").style.width = Math.min(100, (doneMin / (goalH * 60)) * 100) + "%";
  document.getElementById("week-goal").value = goalH;

  // Série.
  const streak = Work.streak();
  const best = Work.bestStreak();
  const todayMin = Work.minutesByDay()[Utils.dayKey()] || 0;
  const threshold = Work.streakThreshold();

  document.getElementById("streak").textContent = streak;
  document.getElementById("streak-unit").textContent = streak > 1 ? "jours" : "jour";

  let hint;
  if (todayMin >= threshold) hint = "Journée validée ✓";
  else hint = `Encore ${threshold - todayMin} min aujourd'hui pour valider la journée`;
  if (best > 0) hint += ` · record : ${best} j`;
  document.getElementById("streak-hint").textContent = hint;

  renderBars(threshold);
}

/* Petit histogramme : minutes faites chaque jour de la semaine. */
function renderBars(threshold) {
  const byDay = Work.minutesByDay();
  const monday = Utils.startOfWeek();
  const todayKey = Utils.dayKey();

  const days = [];
  for (let i = 0; i < 7; i++) {
    const date = Utils.addDays(monday, i);
    const key = Utils.dayKey(date);
    days.push({ key, min: byDay[key] || 0, letter: "LMMJVSD"[i] });
  }

  // Échelle : la plus haute barre de la semaine, mais au moins 2 × le seuil
  // pour que la ligne du seuil ne soit pas collée en haut.
  const max = Math.max(threshold * 2, ...days.map(d => d.min));
  const thresholdPct = (threshold / max) * 100;
  document.getElementById("bars-legend").innerHTML =
    `<span style="color:var(--warn)">- - -</span> seuil de la série (${threshold} min)`;

  document.getElementById("bars").innerHTML = days.map(d => {
    const classes = ["bar"];
    if (d.key === todayKey) classes.push("is-today");
    if (d.key > todayKey) classes.push("is-future");
    else if (d.min === 0) classes.push("is-empty");
    const h = (d.min / max) * 100;
    return `
      <div class="${classes.join(" ")}" title="${Utils.formatMinutes(d.min)}">
        <div class="bar-track" style="--th:${thresholdPct}%">
          <div class="bar-fill" style="height:${h}%"></div>
        </div>
        <span class="bar-day">${d.letter}</span>
      </div>`;
  }).join("");
}

document.getElementById("week-goal").addEventListener("change", e => {
  const v = Math.min(60, Math.max(0.5, Number(e.target.value) || DEFAULT_WEEK_GOAL));
  Store.update("settings", {}, s => ({ ...s, weekGoalHours: v }));
  renderStats();
});

/* =========================================================
   2. PROCHAINES SÉANCES
   ========================================================= */
function renderUpcoming() {
  const list = Work.upcoming(6);
  const ul = document.getElementById("upcoming");
  const today = Utils.dayKey();
  const tomorrow = Utils.dayKey(Utils.addDays(new Date(), 1));

  if (!list.length) {
    ul.innerHTML = `<li><span class="task-when">—</span>
      <span class="muted">Rien de prévu. <a href="planning.html#planning">Planifie une séance</a>.</span></li>`;
    return;
  }

  ul.innerHTML = list.map(s => {
    const subject = Work.SUBJECTS[s.subject] || Work.SUBJECTS.autre;
    const day =
      s.date === today ? "Auj." :
      s.date === tomorrow ? "Demain" :
      Utils.parseDay(s.date).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" });
    return `
      <li class="${s.late ? "task-late" : ""}">
        <span class="task-when">${day} ${s.start}</span>
        <span class="task-what" style="--subject-color:${subject.color}">
          <strong>${subject.label}</strong>
          <span class="muted small">· ${Utils.formatMinutes(s.duration)}${s.late ? " · à rattraper" : ""}</span>
          ${s.title ? `<br><span class="small">${Utils.escape(s.title)}</span>` : ""}
        </span>
      </li>`;
  }).join("");
}

/* =========================================================
   3. OBJECTIFS
   ---------------------------------------------------------
   Store "goals" = [{ id, text, horizon, done }]
   ========================================================= */
const HORIZONS = {
  semaine:   "Cette semaine",
  trimestre: "Ce trimestre",
  annee:     "Cette année",
  long:      "À long terme",
};

// Au tout premier lancement, quelques objectifs de départ, modifiables.
// (Store.get renvoie null seulement si "goals" n'a jamais été enregistré.)
if (Store.get("goals", null) === null) {
  Store.set("goals", [
    { id: Utils.uid(), text: "Explorer la page Orientation et lister les spécialités possibles", horizon: "semaine", done: false },
    { id: Utils.uid(), text: "Choisir mes spécialités de première", horizon: "trimestre", done: false },
    { id: Utils.uid(), text: "Finir les leçons Python de base", horizon: "annee", done: false },
    { id: Utils.uid(), text: "Intégrer une prépa ECG ou B/L", horizon: "long", done: false },
  ]);
}

const goalHorizon = document.getElementById("goal-horizon");
goalHorizon.innerHTML = Object.entries(HORIZONS)
  .map(([k, label]) => `<option value="${k}">${label}</option>`).join("");

function renderGoals() {
  const goals = Store.get("goals", []);
  const box = document.getElementById("goals");

  if (!goals.length) {
    box.innerHTML = `<p class="muted small">Aucun objectif pour l'instant.</p>`;
    return;
  }

  // Un groupe par échéance, dans l'ordre de HORIZONS ; les objectifs atteints en bas.
  box.innerHTML = Object.entries(HORIZONS).map(([key, label]) => {
    const ofGroup = goals.filter(g => g.horizon === key).sort((a, b) => a.done - b.done);
    if (!ofGroup.length) return "";
    return `
      <div class="goal-group">
        <h3>${label}</h3>
        ${ofGroup.map(g => `
          <div class="goal${g.done ? " is-done" : ""}">
            <input type="checkbox" id="g-${g.id}" data-id="${g.id}" ${g.done ? "checked" : ""}>
            <label for="g-${g.id}">${Utils.escape(g.text)}</label>
            <button data-del="${g.id}" aria-label="Supprimer l'objectif">×</button>
          </div>`).join("")}
      </div>`;
  }).join("");
}

document.getElementById("goals").addEventListener("change", e => {
  const id = e.target.dataset.id;
  if (!id) return;
  Store.update("goals", [], list => list.map(g => (g.id === id ? { ...g, done: e.target.checked } : g)));
  renderGoals();
});

document.getElementById("goals").addEventListener("click", e => {
  const id = e.target.dataset.del;
  if (!id || !confirm("Supprimer cet objectif ?")) return;
  Store.update("goals", [], list => list.filter(g => g.id !== id));
  renderGoals();
});

document.getElementById("goal-form").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("goal-text");
  const text = input.value.trim();
  if (!text) return;
  Store.update("goals", [], list => [...list, { id: Utils.uid(), text, horizon: goalHorizon.value, done: false }]);
  input.value = "";
  renderGoals();
});

/* ---------- Démarrage ---------- */

/* =========================================================
   4. OÙ J'EN SUIS
   Une tuile par section, avec l'action la plus utile
   à faire maintenant. Chaque tuile est un lien.
   ========================================================= */
function renderOverview() {
  const tiles = [];

  // Cartes SES-HG à revoir aujourd'hui (cartes du site + les tiennes).
  const custom = Store.get("customCards", []);
  const cardIds = [...SESHG_DECKS.flatMap(d => d.cards.map(c => c.id)), ...custom.map(c => c.id)];
  const due = cardIds.filter(id => Leitner.isDue(id)).length;
  const states = Leitner.all();
  const started = cardIds.filter(id => states[id]).length; // déjà vues au moins une fois
  tiles.push({
    href: "ses-hg.html#reviser", label: "SES & HG",
    value: due, unit: due > 1 ? "cartes à revoir" : "carte à revoir",
    note: started ? `${started} carte${started > 1 ? "s" : ""} déjà en boîte` : "Aucune carte commencée"
  });

  // Dernier quiz de maths.
  const quiz = Store.get("mathsQuiz", []);
  const last = quiz[quiz.length - 1];
  tiles.push(last
    ? { href: "maths.html#quiz", label: "Maths · dernier quiz", value: `${last.score}/${last.total}`, unit: "",
        note: `le ${new Date(last.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}` }
    : { href: "maths.html#quiz", label: "Maths · quiz", value: "—", unit: "", note: "Pas encore de quiz : lance le premier" });

  // Python : leçons réussies et prochaine leçon.
  const done = Store.get("python", { codes: {}, done: {} }).done;
  const nDone = PYTHON_LESSONS.filter(l => done[l.id]).length;
  const next = PYTHON_LESSONS.find(l => !done[l.id]);
  tiles.push({
    href: next ? "python.html#" + next.id : "python.html", label: "Python",
    value: `${nDone}/${PYTHON_LESSONS.length}`, unit: "leçons",
    note: next ? "Suivante : " + next.title : "Toutes réussies, bravo"
  });

  // Langues : article lu ? note écrite ?
  const wk = Utils.isoWeekKey();
  const lang = Store.get("langues", { read: {}, notes: {}, vocab: [] });
  const noteWords = lang.notes[wk] ? lang.notes[wk].text.trim().split(/\s+/).length : 0;
  const langDone = (lang.read[wk] ? 1 : 0) + (noteWords ? 1 : 0);
  tiles.push({
    href: "langues.html", label: "Langues · cette semaine",
    value: `${langDone}/2`, unit: "faits",
    note: `${lang.read[wk] ? "Article lu ✓" : "Article à lire"} · ${noteWords ? noteWords + " mots écrits" : "note à écrire"}`
  });

  // Notes : moyenne générale du trimestre affiché en dernier.
  const view = Store.get("gradesView", { level: "seconde", period: Grades.guessTrimester(Utils.dayKey()) });
  const avg = Grades.generalAverage(view.level, view.period);
  const levelName = LEVELS.find(l => l.id === view.level).name;
  tiles.push({
    href: "notes.html#" + view.level, label: `Moyenne · ${levelName}`,
    value: Grades.format(avg), unit: avg === null ? "" : "/20",
    note: avg === null ? "Aucune note sur cette période" : (view.period === "annee" ? "sur l'année" : "trimestre " + view.period.slice(1))
  });

  // Orientation : prochaine tâche non cochée, dans l'ordre des années.
  const ori = Store.get("orientation", { done: {}, custom: [] });
  const todo = ORIENTATION_TODO.flatMap(y => y.items);
  const nextTask = todo.find(i => !ori.done[i.id]);
  tiles.push({
    href: "orientation.html", label: "Orientation",
    value: `${todo.filter(i => ori.done[i.id]).length}/${todo.length}`, unit: "étapes",
    note: nextTask ? "Prochaine : " + nextTask.text : "Tout est coché"
  });

  document.getElementById("overview").innerHTML = tiles.map(t => `
    <a class="tile" href="${t.href}">
      <span class="tile-label">${t.label}</span>
      <span class="tile-value num">${t.value}<small>${t.unit}</small></span>
      <span class="tile-note">${Utils.escape(t.note)}</span>
    </a>`).join("");
}

renderStats();
renderUpcoming();
renderGoals();
renderOverview();
