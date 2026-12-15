/* =========================================================
   notes.js — page "Mes notes"
   ---------------------------------------------------------
   Les calculs sont dans js/lib/grades.js. Ici : l'affichage,
   le formulaire, et la courbe dessinée en SVG "à la main".
   Section "gradesView" : { level, period } = dernier affichage choisi.
   Adresses : notes.html#seconde, #premiere, #terminale
   ========================================================= */

const PERIOD_NAMES = { T1: "trimestre 1", T2: "trimestre 2", T3: "trimestre 3", annee: "année entière" };

const view = Store.get("gradesView", { level: "seconde", period: Grades.guessTrimester(Utils.dayKey()) });
const saveView = () => Store.set("gradesView", view);

/** Lit un nombre tapé à la française ("14,5") ou à l'anglaise ("14.5"). */
function readNumber(text) {
  const n = Number(String(text).trim().replace(",", "."));
  return text.trim() !== "" && Number.isFinite(n) ? n : null;
}

/** Toutes les matières à afficher : la liste de l'année + celles retirées qui ont encore des notes. */
function shownSubjects(level) {
  return [...new Set([...Grades.subjects(level), ...Grades.list(level).map(g => g.subject)])];
}


/* =========================================================
   1. MOYENNES
   ========================================================= */
function renderAverages() {
  const { level, period } = view;
  const prev = { T2: "T1", T3: "T2" }[period]; // trimestre précédent, pour l'évolution

  document.getElementById("period-label").textContent = PERIOD_NAMES[period];
  const general = Grades.generalAverage(level, period);
  document.getElementById("general-avg").textContent = Grades.format(general);

  // Petite phrase sous la moyenne générale
  const count = period === "annee" ? Grades.list(level).length : Grades.list(level, period).length;
  let hint = count ? `${count} note${count > 1 ? "s" : ""} sur la période.` : "Aucune note sur cette période pour l'instant.";
  if (prev && general !== null) {
    const before = Grades.generalAverage(level, prev);
    if (before !== null) {
      const d = general - before;
      hint += ` ${d >= 0 ? "+" : "−"}${Grades.format(Math.abs(d))} par rapport au ${PERIOD_NAMES[prev]}.`;
    }
  }
  document.getElementById("general-hint").textContent = hint;

  document.getElementById("avg-body").innerHTML = shownSubjects(level).map(s => {
    const avg = Grades.subjectAverage(level, s, period);
    let trend = "";
    if (prev && avg !== null) {
      const before = Grades.subjectAverage(level, s, prev);
      if (before !== null) {
        const d = avg - before;
        const cls = Math.abs(d) < 0.25 ? "flat" : d > 0 ? "up" : "down";
        trend = `<span class="trend ${cls}">${d >= 0 ? "+" : "−"}${Grades.format(Math.abs(d))}</span>`;
      }
    }
    return `
      <tr${avg === null ? ' class="empty-row"' : ""}>
        <td>${Utils.escape(s)}</td>
        <td class="num">${Grades.format(avg)}</td>
        <td class="bar-col"><span class="avg-bar"><span style="width:${avg === null ? 0 : (avg / 20) * 100}%"></span></span></td>
        <td class="num">${trend}</td>
      </tr>`;
  }).join("");
}


/* =========================================================
   2. COURBE (SVG écrit à la main)
   Principe : on convertit chaque date en position x et chaque
   moyenne en position y, puis on relie les points par un <path>.
   ========================================================= */
const Chart = {
  render() {
    const el = document.getElementById("chart");
    const select = document.getElementById("chart-subject");
    const subject = select.value || null; // "" = moyenne générale
    const level = view.level;
    const series = Grades.runningAverage(level, subject);
    const dots = subject ? Grades.list(level).filter(g => g.subject === subject) : [];

    document.getElementById("chart-legend").textContent = subject
      ? `Ligne : ta moyenne en ${subject} depuis la rentrée. Points creux : chaque note, ramenée sur 20.`
      : "Ligne : ta moyenne générale depuis la rentrée, recalculée après chaque note.";

    if (!series.length) {
      el.innerHTML = `<p class="chart-empty">Pas encore de note ${subject ? "dans cette matière" : "cette année"} : la courbe apparaîtra dès la première.</p>`;
      return;
    }

    // --- Dimensions : on dessine à la taille réelle, pour garder un texte lisible sur téléphone.
    const W = Math.max(280, el.clientWidth);
    const H = 240;
    const m = { top: 14, right: 14, bottom: 30, left: 34 }; // marges pour les graduations

    // --- Échelle horizontale : du premier au dernier jour avec une note.
    const days = series.map(p => Utils.parseDay(p.date).getTime());
    let x0 = Math.min(...days), x1 = Math.max(...days);
    if (x1 - x0 < 14 * 86400000) { x0 -= 7 * 86400000; x1 += 7 * 86400000; } // évite une courbe écrasée
    const x = t => m.left + ((t - x0) / (x1 - x0)) * (W - m.left - m.right);
    // --- Échelle verticale : 0 en bas, 20 en haut (en SVG, y grandit vers le bas).
    const y = v => m.top + (1 - v / 20) * (H - m.top - m.bottom);

    let svg = "";

    // Lignes horizontales tous les 5 points, la ligne des 10 un peu plus marquée.
    for (const v of [0, 5, 10, 15, 20]) {
      svg += `<line class="grid-line${v === 10 ? " ten" : ""}" x1="${m.left}" x2="${W - m.right}" y1="${y(v)}" y2="${y(v)}"/>`;
      svg += `<text class="axis" x="${m.left - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    }

    // Un repère au 1er de chaque mois (en sautant des mois si l'écran est étroit).
    const months = [];
    for (let d = new Date(new Date(x0).getFullYear(), new Date(x0).getMonth() + 1, 1, 12); d.getTime() <= x1; d.setMonth(d.getMonth() + 1)) {
      months.push(new Date(d));
    }
    const step = Math.ceil(months.length / Math.max(1, Math.floor((W - m.left) / 60)));
    months.forEach((d, i) => {
      if (i % step) return;
      const px = x(d.getTime());
      svg += `<line class="month-tick" x1="${px}" x2="${px}" y1="${m.top}" y2="${H - m.bottom}"/>`;
      svg += `<text class="axis" x="${px}" y="${H - m.bottom + 18}" text-anchor="middle">${d.toLocaleDateString("fr-FR", { month: "short" })}</text>`;
    });

    // Notes individuelles (seulement pour une matière).
    for (const g of dots) {
      const v = Grades.on20(g);
      svg += `<circle class="grade-dot" cx="${x(Utils.parseDay(g.date).getTime())}" cy="${y(v)}" r="4">
        <title>${Utils.escape(g.label || "Note")} · ${Utils.parseDay(g.date).toLocaleDateString("fr-FR")} · ${Grades.format(v)}/20</title></circle>`;
    }

    // La courbe : "M" = se placer au premier point, "L" = tracer jusqu'au suivant.
    const pts = series.map(p => [x(Utils.parseDay(p.date).getTime()), y(p.value)]);
    svg += `<path class="avg-line" d="${pts.map(([px, py], i) => (i ? "L" : "M") + px.toFixed(1) + " " + py.toFixed(1)).join(" ")}"/>`;
    series.forEach((p, i) => {
      svg += `<circle class="avg-dot" cx="${pts[i][0]}" cy="${pts[i][1]}" r="3.5">
        <title>${Utils.parseDay(p.date).toLocaleDateString("fr-FR")} · moyenne ${Grades.format(p.value)}</title></circle>`;
    });

    const last = series[series.length - 1];
    el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img"
      aria-label="Évolution de la moyenne ${subject ? "en " + Utils.escape(subject) : "générale"} : ${Grades.format(series[0].value)} au début, ${Grades.format(last.value)} aujourd'hui">${svg}</svg>`;
  },

  fillSelect() {
    const select = document.getElementById("chart-subject");
    const keep = select.value;
    const withGrades = new Set(Grades.list(view.level).map(g => g.subject));
    select.innerHTML = `<option value="">Moyenne générale</option>` +
      shownSubjects(view.level).filter(s => withGrades.has(s))
        .map(s => `<option${s === keep ? " selected" : ""}>${Utils.escape(s)}</option>`).join("");
  }
};

// Redessiner quand la largeur change (rotation du téléphone, fenêtre redimensionnée).
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => Chart.render(), 150);
});
document.getElementById("chart-subject").addEventListener("change", () => Chart.render());


/* =========================================================
   3. LISTE DES NOTES
   ========================================================= */
function renderList() {
  const { level, period } = view;
  const list = (period === "annee" ? Grades.list(level) : Grades.list(level, period)).reverse(); // récentes d'abord
  document.getElementById("list-label").textContent = PERIOD_NAMES[period];
  const box = document.getElementById("grade-list");
  if (!list.length) {
    box.innerHTML = `<p class="hint">Rien pour l'instant. Ajoute ta première note avec le formulaire.</p>`;
    return;
  }
  box.innerHTML = `
    <div class="table-scroll"><table class="grade-table">
      <thead><tr><th>Date</th><th>Matière</th><th>Intitulé</th><th class="num">Note</th><th class="num">Coef.</th>${period === "annee" ? "<th>Trim.</th>" : ""}<th></th></tr></thead>
      <tbody>${list.map(g => `
        <tr>
          <td class="num">${Utils.parseDay(g.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" })}</td>
          <td>${Utils.escape(g.subject)}</td>
          <td class="muted">${Utils.escape(g.label || "")}</td>
          <td class="num"><strong>${String(g.value).replace(".", ",")}</strong>/${String(g.outOf).replace(".", ",")}</td>
          <td class="num">${String(g.coef).replace(".", ",")}</td>
          ${period === "annee" ? `<td class="num">${g.trimester}</td>` : ""}
          <td><button class="btn btn-icon btn-ghost" data-del="${g.id}" aria-label="Supprimer cette note">×</button></td>
        </tr>`).join("")}
      </tbody>
    </table></div>`;
}

document.getElementById("grade-list").addEventListener("click", e => {
  const id = e.target.dataset.del;
  if (!id || !confirm("Supprimer cette note ?")) return;
  Grades.remove(id);
  renderAll();
});


/* =========================================================
   4. FORMULAIRE D'AJOUT
   ========================================================= */
const Form = {
  fillSubjects() {
    const select = document.getElementById("g-subject");
    const keep = select.value;
    select.innerHTML = Grades.subjects(view.level)
      .map(s => `<option${s === keep ? " selected" : ""}>${Utils.escape(s)}</option>`).join("");
  },

  /** Le trimestre proposé suit la période affichée, sinon la date. */
  syncTrimester() {
    const date = document.getElementById("g-date").value || Utils.dayKey();
    document.getElementById("g-trim").value = view.period !== "annee" ? view.period : Grades.guessTrimester(date);
  },

  init() {
    document.getElementById("g-date").value = Utils.dayKey();
    document.getElementById("g-date").addEventListener("change", e => {
      if (e.target.value) document.getElementById("g-trim").value = Grades.guessTrimester(e.target.value);
    });

    document.getElementById("grade-form").addEventListener("submit", e => {
      e.preventDefault();
      const err = document.getElementById("g-error");
      const value = readNumber(document.getElementById("g-value").value);
      const outOf = readNumber(document.getElementById("g-out").value);
      const coef = readNumber(document.getElementById("g-coef").value);
      const date = document.getElementById("g-date").value;

      // On vérifie avant d'enregistrer, avec un message clair.
      let problem = "";
      if (outOf === null || outOf <= 0) problem = "Le barème (« sur ») doit être un nombre positif, par exemple 20.";
      else if (value === null || value < 0 || value > outOf) problem = `La note doit être un nombre entre 0 et ${String(outOf).replace(".", ",")}.`;
      else if (coef === null || coef <= 0) problem = "Le coefficient doit être un nombre positif (souvent 1 ou 2).";
      else if (!date) problem = "Choisis une date.";
      err.textContent = problem;
      if (problem) return;

      const g = Grades.add({
        level: view.level,
        trimester: document.getElementById("g-trim").value,
        subject: document.getElementById("g-subject").value,
        value, outOf, coef, date,
        label: document.getElementById("g-label").value.trim()
      });
      document.getElementById("g-value").value = "";
      document.getElementById("g-label").value = "";
      document.getElementById("g-value").focus();
      Utils.toast(`Note ajoutée en ${g.subject} (${g.trimester}).`);
      renderAll();
    });
  }
};


/* =========================================================
   5. MATIÈRES DE L'ANNÉE
   ========================================================= */
const Subjects = {
  render() {
    const level = view.level;
    const used = new Set(Grades.list(level).map(g => g.subject));
    const hints = {
      seconde: "Tronc commun de seconde. « LVB » : renomme-la en retirant puis ajoutant ta vraie langue.",
      premiere: "Ajoute tes 3 spécialités ici quand tu les auras choisies.",
      terminale: "Ajoute tes 2 spécialités, et l'option maths (complémentaires ou expertes) si tu la prends."
    };
    document.getElementById("subjects-hint").textContent = hints[level];
    document.getElementById("subject-list").innerHTML = Grades.subjects(level).map(s => `
      <li>
        <span>${Utils.escape(s)}</span>
        ${used.has(s)
          ? `<span class="hint">a des notes</span>`
          : `<button class="btn btn-icon btn-ghost" data-remove="${Utils.escape(s)}" aria-label="Retirer ${Utils.escape(s)}">×</button>`}
      </li>`).join("");
  },

  init() {
    document.getElementById("subject-form").addEventListener("submit", e => {
      e.preventDefault();
      const input = document.getElementById("new-subject");
      const name = input.value.trim();
      if (!name) return;
      if (Grades.subjects(view.level).some(s => s.toLowerCase() === name.toLowerCase())) {
        Utils.toast("Cette matière existe déjà.");
        return;
      }
      Grades.update(d => ({ ...d, subjects: { ...d.subjects, [view.level]: [...d.subjects[view.level], name] } }));
      input.value = "";
      renderAll();
    });

    // Une matière qui a des notes ne peut pas être retirée (sinon ses notes deviendraient orphelines).
    document.getElementById("subject-list").addEventListener("click", e => {
      const name = e.target.dataset.remove;
      if (!name) return;
      Grades.update(d => ({ ...d, subjects: { ...d.subjects, [view.level]: d.subjects[view.level].filter(s => s !== name) } }));
      renderAll();
    });
  }
};


/* =========================================================
   AFFICHAGE GÉNÉRAL ET NAVIGATION
   ========================================================= */
function renderAll() {
  document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", String(t.dataset.level === view.level)));
  document.querySelector(`#period input[value="${view.period}"]`).checked = true;
  renderAverages();
  Form.fillSubjects();
  Chart.fillSelect();
  Chart.render();
  renderList();
  Subjects.render();
}

function route() {
  const level = location.hash.slice(1);
  if (LEVELS.some(l => l.id === level)) view.level = level;
  saveView();
  Form.syncTrimester();
  renderAll();
}

document.getElementById("period").addEventListener("change", e => {
  view.period = e.target.value;
  saveView();
  Form.syncTrimester();
  renderAll();
});
window.addEventListener("hashchange", route);

Form.init();
Subjects.init();
if (!location.hash) history.replaceState(null, "", "#" + view.level); // on rouvre la dernière année vue
route();
