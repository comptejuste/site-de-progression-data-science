/* =========================================================
   planning.js — minuteur, planning de la semaine, journal
   ---------------------------------------------------------
   Le fichier est découpé en trois blocs indépendants.
   Les calculs (heures, série) sont dans js/lib/work.js.
   ========================================================= */

Work.backfill(); // compte une fois le temps des tâches finies avant le comptage auto


/* ---------- Listes de matières dans les <select> ---------- */
function fillSubjectSelect(select, selected = "maths") {
  select.innerHTML = Object.entries(Work.SUBJECTS)
    .map(([key, s]) => `<option value="${key}"${key === selected ? " selected" : ""}>${s.label}</option>`)
    .join("");
}
fillSubjectSelect(document.getElementById("timer-subject"));
fillSubjectSelect(document.getElementById("f-subject"));


/* =========================================================
   1. MINUTEUR
   ---------------------------------------------------------
   Idée clé : on ne compte PAS les secondes une par une
   (les navigateurs ralentissent les onglets en arrière-plan,
   le compte serait faux). On enregistre l'heure de fin
   prévue (endsAt) et on calcule "fin − maintenant".
   L'état est aussi sauvegardé : recharger la page ne perd
   pas le minuteur en cours.

   État (Store "timer"), ou null quand rien ne tourne :
   {
     phase: "focus" | "break",
     focusMin: 25, breakMin: 5,
     subject: "maths",
     running: true,
     endsAt: 1734280000000,   // si running : fin prévue (ms)
     remaining: 812,          // si en pause : secondes restantes
     startedAt: 1734278500000 // début de la concentration (ms)
   }
   ========================================================= */
const Timer = (function () {
  const RING_LENGTH = 339.3; // circonférence du cercle SVG (voir planning.css)
  const el = {
    card: document.getElementById("minuteur"),
    time: document.getElementById("timer-time"),
    phase: document.getElementById("timer-phase"),
    ring: document.querySelector(".ring-fg"),
    subject: document.getElementById("timer-subject"),
    presets: document.getElementById("timer-presets"),
    custom: document.getElementById("custom-duration"),
    customFocus: document.getElementById("custom-focus"),
    customBreak: document.getElementById("custom-break"),
    start: document.getElementById("timer-start"),
    pause: document.getElementById("timer-pause"),
    stop: document.getElementById("timer-stop"),
  };
  const baseTitle = document.title;

  let state = Store.get("timer", null);

  function save() {
    Store.set("timer", state);
  }

  /** Durées choisies dans les boutons 25/5, 50/10 ou Perso. */
  function readPreset() {
    const value = el.presets.querySelector("input:checked").value;
    if (value === "custom") {
      const clamp = (v, max) => Math.min(max, Math.max(1, Math.round(Number(v) || 1)));
      return { focus: clamp(el.customFocus.value, 180), brk: clamp(el.customBreak.value, 60) };
    }
    const [focus, brk] = value.split("-").map(Number);
    return { focus, brk };
  }

  function phaseTotalSec(s) {
    return (s.phase === "focus" ? s.focusMin : s.breakMin) * 60;
  }

  function remainingSec(s) {
    if (!s) return readPreset().focus * 60;
    if (!s.running) return s.remaining;
    return Math.max(0, Math.round((s.endsAt - Date.now()) / 1000));
  }

  function format(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  /** Met l'affichage à jour à partir de l'état. */
  function render() {
    const rem = remainingSec(state);
    const total = state ? phaseTotalSec(state) : rem;

    el.time.textContent = format(rem);
    el.ring.style.strokeDashoffset = RING_LENGTH * (1 - rem / total);

    const isBreak = state && state.phase === "break";
    el.card.classList.toggle("is-break", !!isBreak);
    el.phase.textContent = isBreak ? "Pause" : "Concentration";

    // Boutons : Démarrer / Reprendre / Pause / Arrêter selon la situation.
    const running = state && state.running;
    el.start.hidden = !!running;
    el.start.textContent = state ? "Reprendre" : "Démarrer";
    el.pause.hidden = !running;
    el.stop.hidden = !state;

    // Pendant une séance, on verrouille les réglages pour éviter les incohérences.
    el.subject.disabled = !!state;
    el.presets.querySelectorAll("input").forEach(i => (i.disabled = !!state));
    el.customFocus.disabled = el.customBreak.disabled = !!state;
    if (state) el.subject.value = state.subject;

    // Le temps restant s'affiche aussi dans l'onglet du navigateur.
    document.title = running ? `${format(rem)} · ${isBreak ? "Pause" : "Travail"}` : baseTitle;
  }

  /** Petit "bip" généré par le navigateur, sans fichier audio. */
  function beep() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, 0.25].forEach(delay => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.value = 880;
        gain.gain.setValueAtTime(0.15, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.2);
        osc.connect(gain).connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + 0.2);
      });
    } catch (e) { /* pas de son possible : tant pis */ }
  }

  /** Ajoute la séance de concentration au planning, déjà cochée "faite". */
  function logSession(minutes) {
    const start = new Date(state.startedAt);
    Work.add({
      date: Utils.dayKey(start),
      start: start.toTimeString().slice(0, 5),
      duration: minutes,
      subject: state.subject,
      title: "",
      source: "timer",
      done: true,
    });
    Planning.render();
  }

  /** Appelé quand le temps d'une phase est écoulé. */
  function finishPhase() {
    beep();
    if (state.phase === "focus") {
      logSession(state.focusMin);
      Utils.toast(`Bravo ! ${state.focusMin} min ajoutées. Place à la pause.`);
      // La pause démarre là où la concentration s'est terminée
      // (utile si on revient sur la page longtemps après).
      state = { ...state, phase: "break", endsAt: state.endsAt + state.breakMin * 60000 };
      save();
      if (remainingSec(state) === 0) finishPhase(); // pause déjà finie elle aussi
    } else {
      Utils.toast("Pause terminée. Prêt pour la suite ?");
      state = null;
      save();
    }
  }

  function start() {
    if (!state) {
      const { focus, brk } = readPreset();
      state = {
        phase: "focus",
        focusMin: focus,
        breakMin: brk,
        subject: el.subject.value,
        running: true,
        endsAt: Date.now() + focus * 60000,
        startedAt: Date.now(),
      };
    } else {
      // Reprise après une pause : nouvelle heure de fin = maintenant + temps restant.
      state = { ...state, running: true, endsAt: Date.now() + state.remaining * 1000 };
      delete state.remaining;
    }
    save();
    render();
  }

  function pause() {
    state = { ...state, running: false, remaining: remainingSec(state) };
    delete state.endsAt;
    save();
    render();
  }

  function stop() {
    if (state.phase === "focus") {
      const workedMin = Math.floor((state.focusMin * 60 - remainingSec(state)) / 60);
      if (workedMin >= 1 && confirm(`Enregistrer les ${workedMin} min déjà travaillées ?`)) {
        logSession(workedMin);
      }
    }
    state = null;
    save();
    render();
  }

  /* Toutes les 250 ms : on rafraîchit l'affichage et on vérifie la fin. */
  function tick() {
    if (state && state.running && remainingSec(state) === 0) finishPhase();
    render();
  }

  el.start.addEventListener("click", start);
  el.pause.addEventListener("click", pause);
  el.stop.addEventListener("click", stop);
  el.presets.addEventListener("change", () => {
    el.custom.hidden = el.presets.querySelector("input:checked").value !== "custom";
    render();
  });
  el.customFocus.addEventListener("input", render);

  return {
    init() {
      tick();
      setInterval(tick, 250);
    },
  };
})();


/* =========================================================
   2. PLANNING DE LA SEMAINE
   ========================================================= */
const Planning = (function () {
  let weekOffset = 0; // 0 = cette semaine, -1 = la précédente, +1 = la suivante...

  const grid = document.getElementById("week-grid");
  const form = document.getElementById("session-form");
  const dateInput = document.getElementById("f-date");

  function currentMonday() {
    return Utils.addDays(Utils.startOfWeek(), weekOffset * 7);
  }

  /** "14 – 20 déc. 2026" */
  function weekLabel(monday) {
    const sunday = Utils.addDays(monday, 6);
    const opts = { day: "numeric", month: "short" };
    return `${monday.toLocaleDateString("fr-FR", { day: "numeric" })} – ${sunday.toLocaleDateString("fr-FR", opts)} ${sunday.getFullYear()}`;
  }

  function sessionHTML(s) {
    const subject = Work.SUBJECTS[s.subject] || Work.SUBJECTS.autre;
    return `
      <div class="session${s.done ? " is-done" : ""}" style="--subject-color:${subject.color}">
        <div class="session-top">
          <input type="checkbox" data-action="toggle" data-id="${s.id}" ${s.done ? "checked" : ""}
                 aria-label="Séance faite">
          <span class="session-time">${s.start}</span>
          <button class="session-del" data-action="delete" data-id="${s.id}" aria-label="Supprimer la séance">×</button>
        </div>
        <span class="session-subject">${subject.label}</span>
        <span class="session-meta">${Utils.formatMinutes(s.duration)}${s.source === "timer" ? " · minuteur" : s.source === "auto" ? " · auto" : ""}</span>
        ${s.title ? `<span class="session-title">${Utils.escape(s.title)}</span>` : ""}
      </div>`;
  }

  function render() {
    const monday = currentMonday();
    const sessions = Work.sessionsOfWeek(monday);
    const today = Utils.dayKey();

    document.getElementById("week-title").textContent = weekLabel(monday);

    let html = "";
    for (let i = 0; i < 7; i++) {
      const date = Utils.addDays(monday, i);
      const key = Utils.dayKey(date);
      const ofDay = sessions.filter(s => s.date === key);
      const doneMin = ofDay.filter(s => s.done).reduce((t, s) => t + s.duration, 0);
      const name = date.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric" });

      html += `
        <div class="day${key === today ? " is-today" : ""}">
          <div class="day-head">
            <span class="day-name">${name}</span>
            ${doneMin ? `<span class="day-total">${Utils.formatMinutes(doneMin)}</span>` : ""}
          </div>
          ${ofDay.length ? ofDay.map(sessionHTML).join("") : `<p class="day-empty">—</p>`}
        </div>`;
    }
    grid.innerHTML = html;

    const planned = sessions.reduce((t, s) => t + s.duration, 0);
    document.getElementById("week-done").textContent = Utils.formatMinutes(Work.minutesDoneInWeek(monday));
    document.getElementById("week-planned").textContent = Utils.formatMinutes(planned);

    // Date proposée dans le formulaire : aujourd'hui si on regarde cette semaine, sinon le lundi affiché.
    dateInput.value = weekOffset === 0 ? today : Utils.dayKey(monday);
  }

  /* Un seul écouteur pour toute la grille ("délégation d'événements") :
     plus simple que d'en attacher un à chaque case à cocher. */
  grid.addEventListener("click", e => {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const id = target.dataset.id;

    if (target.dataset.action === "toggle") {
      Work.patch(id, { done: target.checked });
      render();
    }
    if (target.dataset.action === "delete" && confirm("Supprimer cette séance ?")) {
      Work.remove(id);
      render();
    }
  });

  form.addEventListener("submit", e => {
    e.preventDefault(); // sinon le navigateur rechargerait la page
    const date = dateInput.value;
    Work.add({
      date,
      start: document.getElementById("f-start").value,
      duration: Number(document.getElementById("f-duration").value),
      subject: document.getElementById("f-subject").value,
      title: document.getElementById("f-title").value.trim(),
    });
    document.getElementById("f-title").value = "";

    // Si la séance est dans une autre semaine, on y va pour la voir.
    weekOffset = Math.round((Utils.startOfWeek(Utils.parseDay(date)) - Utils.startOfWeek()) / (7 * 86400000));
    render();
    dateInput.value = date;
    Utils.toast("Séance ajoutée");
  });

  /* Recopie les séances PRÉVUES (pas celles du minuteur) de la semaine d'avant. */
  document.getElementById("copy-week").addEventListener("click", () => {
    const monday = currentMonday();
    const previous = Work.sessionsOfWeek(Utils.addDays(monday, -7)).filter(s => s.source === "planning");
    if (!previous.length) {
      Utils.toast("Aucune séance prévue la semaine précédente");
      return;
    }
    if (!confirm(`Recopier ${previous.length} séance(s) dans la semaine affichée ?`)) return;
    previous.forEach(s =>
      Work.add({
        date: Utils.dayKey(Utils.addDays(Utils.parseDay(s.date), 7)),
        start: s.start,
        duration: s.duration,
        subject: s.subject,
        title: s.title,
      })
    );
    render();
  });

  document.getElementById("week-prev").addEventListener("click", () => { weekOffset--; render(); });
  document.getElementById("week-next").addEventListener("click", () => { weekOffset++; render(); });
  document.getElementById("week-today").addEventListener("click", () => { weekOffset = 0; render(); });

  return { render };
})();


/* =========================================================
   3. JOURNAL
   ---------------------------------------------------------
   Store "journal" = { "2026-12-15": "texte du jour", ... }
   ========================================================= */
const Journal = (function () {
  const dateInput = document.getElementById("j-date");
  const textArea = document.getElementById("j-text");
  const status = document.getElementById("j-status");
  const list = document.getElementById("j-list");
  let saveTimer = null;
  let currentDate = null; // jour affiché ; on ne lit pas dateInput.value au moment
                          // d'enregistrer, car il a peut-être déjà changé

  function load(date) {
    flush(); // enregistre d'abord ce qui était en cours sur l'ancien jour
    currentDate = date;
    dateInput.value = date;
    textArea.value = Store.get("journal", {})[date] || "";
    status.textContent = "Enregistrement automatique.";
  }

  function flush() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; save(); }
  }

  function save() {
    const date = currentDate;
    const text = textArea.value.trim();
    Store.update("journal", {}, j => {
      if (text) j[date] = textArea.value;
      else delete j[date]; // une entrée vidée est supprimée
      return j;
    });
    status.textContent = "Enregistré à " + new Date().toTimeString().slice(0, 5);
    renderList();
  }

  function renderList() {
    const entries = Object.entries(Store.get("journal", {}))
      .sort((a, b) => b[0].localeCompare(a[0])) // du plus récent au plus ancien
      .slice(0, 20);

    list.innerHTML = entries.length
      ? entries.map(([date, text]) => {
          const excerpt = text.length > 90 ? text.slice(0, 90) + "…" : text;
          return `<li><button data-date="${date}">
                    <span class="j-date">${Utils.formatDay(Utils.parseDay(date))}</span>
                    <span class="j-excerpt">${Utils.escape(excerpt)}</span>
                  </button></li>`;
        }).join("")
      : `<li class="muted small">Pas encore d'entrée.</li>`;
  }

  // On attend 600 ms après la dernière frappe avant d'enregistrer ("debounce").
  textArea.addEventListener("input", () => {
    status.textContent = "…";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => { saveTimer = null; save(); }, 600);
  });
  // Sécurité : on enregistre aussi quand on quitte le champ.
  textArea.addEventListener("blur", flush);

  dateInput.addEventListener("change", () => load(dateInput.value || Utils.dayKey()));
  list.addEventListener("click", e => {
    const btn = e.target.closest("button[data-date]");
    if (btn) { load(btn.dataset.date); textArea.focus(); }
  });

  return {
    init() {
      load(Utils.dayKey());
      renderList();
    },
  };
})();


/* ---------- Démarrage ---------- */
Planning.render();
Timer.init();
Journal.init();
