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
   2. COURBE D'ÉVOLUTION (SVG dessiné "à la main")
   ---------------------------------------------------------
   Axe horizontal : les notes dans l'ordre (pas les dates, car
   des notes importées ensemble ont la même date). L'année est
   découpée en bandes T1, T2, T3.
   Axe vertical : la moyenne du trimestre juste après chaque note.
   La ligne repart à chaque trimestre, comme sur le bulletin.
   Pour une matière, chaque note est aussi un point (plus gros
   si le coefficient est fort).
   ========================================================= */
const Chart = {
  /** Courbe lisse qui passe par tous les points sans dépasser (méthode "monotone"). */
  smooth(pts) {
    if (pts.length < 3) return pts.map(([x, y], i) => (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join(" ");
    const n = pts.length, d = [], m = [];
    for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
    m.push(d[0]);
    for (let i = 1; i < n - 1; i++) m.push(d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2);
    m.push(d[n - 2]);
    let path = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 0; i < n - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], h = (x1 - x0) / 3;
      path += ` C${(x0 + h).toFixed(1)} ${(y0 + m[i] * h).toFixed(1)} ${(x1 - h).toFixed(1)} ${(y1 - m[i + 1] * h).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    return path;
  },

  render() {
    const el = document.getElementById("chart");
    const subject = document.getElementById("chart-subject").value || null; // "" = moyenne générale
    const series = Grades.timeline(view.level, subject);

    document.getElementById("chart-legend").textContent = subject
      ? `Ligne : ta moyenne en ${subject} sur le trimestre, après chaque note. Points : chaque note ramenée sur 20 (plus gros = coefficient plus fort).`
      : "Ligne : ta moyenne générale sur le trimestre, recalculée après chaque note. Les notes sont rangées dans l'ordre, pas à leur date exacte.";

    if (!series.length) {
      el.innerHTML = `<p class="chart-empty">Pas encore de note ${subject ? "dans cette matière" : "cette année"} : la courbe apparaîtra dès la première.</p>`;
      return;
    }

    // --- Dimensions réelles, pour un texte lisible sur téléphone.
    const W = Math.max(280, el.clientWidth);
    const H = 280;
    const m = { top: 30, right: 54, bottom: 16, left: 34 };
    const n = series.length;
    const slot = (W - m.left - m.right) / n;                   // place réservée à chaque note
    const x = i => m.left + slot * (i + 0.5);

    // --- Échelle verticale : on zoome sur la zone utile (par paliers de 5), 20 en haut.
    const values = series.map(p => p.avg).concat(subject ? series.map(p => Grades.on20(p.grade)) : []);
    const yMin = Math.max(0, Math.min(10, Math.floor((Math.min(...values) - 0.5) / 5) * 5));
    const y = v => m.top + (1 - (v - yMin) / (20 - yMin)) * (H - m.top - m.bottom);

    let svg = `<defs><linearGradient id="avg-fill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" class="fill-top"/><stop offset="1" class="fill-bottom"/></linearGradient></defs>`;

    // Bandes des trimestres.
    TRIMESTERS.forEach((t, k) => {
      const idx = series.map((p, i) => p.trimester === t ? i : -1).filter(i => i >= 0);
      if (!idx.length) return;
      const xa = m.left + slot * idx[0], xb = m.left + slot * (idx[idx.length - 1] + 1);
      svg += `<rect class="band${k % 2 ? " odd" : ""}" x="${xa}" y="${m.top - 22}" width="${xb - xa}" height="${H - m.top - m.bottom + 22}" rx="6"/>`;
      svg += `<text class="band-label" x="${xa + 8}" y="${m.top - 8}">${t}</text>`;
    });

    // Lignes horizontales.
    for (let v = yMin; v <= 20; v += (20 - yMin) > 10 ? 5 : 2.5) {
      svg += `<line class="grid-line${v === 10 ? " ten" : ""}" x1="${m.left}" x2="${W - m.right}" y1="${y(v)}" y2="${y(v)}"/>`;
      svg += `<text class="axis" x="${m.left - 8}" y="${y(v) + 4}" text-anchor="end">${String(v).replace(".", ",")}</text>`;
    }

    // Notes individuelles (seulement pour une matière).
    if (subject) {
      series.forEach((p, i) => {
        const g = p.grade, v = Grades.on20(g);
        const r = Math.min(7, Math.max(3, 3 + 2.2 * Math.log2(1 + g.coef)));
        svg += `<circle class="grade-dot" cx="${x(i)}" cy="${y(v)}" r="${r.toFixed(1)}">
          <title>${Utils.escape(g.label || "Note")} : ${this.num(g.value)}/${this.num(g.outOf)} (${Grades.format(v)}/20), coef ${this.num(g.coef)}</title></circle>`;
      });
    }

    // Une courbe par trimestre, avec une aire colorée dessous.
    TRIMESTERS.forEach(t => {
      const idx = series.map((p, i) => p.trimester === t ? i : -1).filter(i => i >= 0);
      if (!idx.length) return;
      const pts = idx.map(i => [x(i), y(series[i].avg)]);
      if (pts.length === 1) pts.unshift([pts[0][0] - slot * 0.4, pts[0][1]]);   // une seule note : petit trait
      const line = this.smooth(pts);
      const base = y(yMin);
      svg += `<path class="avg-area" d="${line} L${pts[pts.length - 1][0].toFixed(1)} ${base} L${pts[0][0].toFixed(1)} ${base} Z"/>`;
      svg += `<path class="avg-line" d="${line}"/>`;
      // Valeur finale du trimestre, au bout de la courbe.
      const last = series[idx[idx.length - 1]], lx = x(idx[idx.length - 1]), ly = y(last.avg);
      svg += `<circle class="avg-end" cx="${lx}" cy="${ly}" r="4.5"><title>Moyenne ${t} : ${Grades.format(last.avg)}</title></circle>`;
      // Le dernier trimestre a son chiffre à droite ; les autres, au-dessus du point (pour ne pas chevaucher le suivant).
      const isLast = idx[idx.length - 1] === n - 1;
      svg += isLast
        ? `<text class="end-label" x="${lx + 8}" y="${ly + 4}">${Grades.format(last.avg)}</text>`
        : `<text class="end-label" x="${lx}" y="${ly - 10}" text-anchor="end">${Grades.format(last.avg)}</text>`;
    });

    // Zones de survol invisibles : la moyenne après chaque note.
    series.forEach((p, i) => {
      svg += `<rect class="hover" x="${m.left + slot * i}" y="${m.top}" width="${slot}" height="${H - m.top - m.bottom}">
        <title>${p.trimester} · après ${Utils.escape(p.grade.subject)} ${this.num(p.grade.value)}/${this.num(p.grade.outOf)} : moyenne ${Grades.format(p.avg)}</title></rect>`;
    });

    const last = series[n - 1];
    el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img"
      aria-label="Évolution de la moyenne ${subject ? "en " + Utils.escape(subject) : "générale"} : ${Grades.format(last.avg)} en ${last.trimester}">${svg}</svg>`;
  },

  num: v => String(Math.round(v * 100) / 100).replace(".", ","),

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
   6. IMPORT DEPUIS UNE CAPTURE D'ÉCOLE DIRECTE
   ---------------------------------------------------------
   La lecture de l'image est dans js/lib/ed-import.js.
   Ici : on montre ce qui a été lu, tu corriges, et seulement
   quand tu cliques sur « Importer », les notes sont ajoutées.
   - Les notes déjà présentes dans le carnet (même matière,
     même trimestre, même note, même barème, même coef) sont
     décochées : renvoyer une capture n'ajoute pas de doublons.
   - Le choix de matière que tu fais est retenu pour la fois
     suivante (grades.importMap).
   ========================================================= */
const Import = {
  groups: null,      // [{ edName, part, average, subject, grades: [{ value, outOf, coef, label, on, doubt, ns, dup }] }]
  busy: false,

  el: id => document.getElementById(id),
  fmt: v => String(Math.round(v * 100) / 100).replace(".", ","),

  async handle(file) {
    if (!file || !file.type.startsWith("image/") || this.busy) return;
    this.busy = true;
    this.el("import-review").innerHTML = "";
    this.el("import-card").classList.add("is-busy");
    const status = this.el("import-status");
    try {
      const rows = await EDImport.read(file, msg => { status.textContent = msg; });
      this.build(rows);
      const n = this.groups.reduce((s, g) => s + g.grades.length, 0);
      status.textContent = n
        ? `${n} notes lues. Vérifie-les (surtout celles marquées « à vérifier »), puis importe.`
        : "Je n'ai trouvé aucune note dans ce tableau.";
      this.render();
    } catch (err) {
      status.textContent = err.message || "La lecture a échoué.";
    } finally {
      this.busy = false;
      this.el("import-card").classList.remove("is-busy");
    }
  },

  build(rows) {
    const memory = Grades.data().importMap || {};
    const subjects = Grades.subjects(view.level);
    this.trimester = view.period !== "annee" ? view.period : Grades.guessTrimester(Utils.dayKey());
    this.date = Utils.dayKey();
    this.groups = rows.filter(r => r.grades.length).map(r => ({
      edName: r.edName,
      part: r.part,
      average: r.average,
      subject: EDImport.guessSubject(r.edName, subjects, memory),
      grades: r.grades.map(g => ({
        value: Number.isFinite(g.value) ? String(g.value).replace(".", ",") : "",
        outOf: String(g.outOf), coef: String(g.coef).replace(".", ","),
        label: r.part ? r.part.charAt(0) + r.part.slice(1).toLowerCase().replace(/ecrite/, "écrite") : "",
        doubt: g.doubt, ns: g.ns, on: !g.ns
      }))
    }));
    // Si les notes lues redonnent exactement la moyenne d'École Directe, elles sont justes :
    // plus besoin de les signaler « à vérifier ».
    this.groups.forEach(gr => { if (this.mine(gr) !== null && gr.average !== null && Math.abs(this.mine(gr) - gr.average) < 0.006) gr.grades.forEach(g => { g.doubt = false; }); });
    this.markDuplicates();
  },

  /** Décoche ce qui est déjà dans le carnet (comptage : 2 fois 10/10 importés → 2 doublons max). */
  markDuplicates() {
    const left = new Map();
    Grades.list(view.level, this.trimester).forEach(g => {
      const k = `${g.subject}|${g.value}|${g.outOf}|${g.coef}`;
      left.set(k, (left.get(k) || 0) + 1);
    });
    this.groups.forEach(gr => gr.grades.forEach(g => {
      const k = `${gr.subject}|${readNumber(g.value)}|${readNumber(g.outOf)}|${readNumber(g.coef)}`;
      const wasDup = g.dup;
      g.dup = (left.get(k) || 0) > 0;
      if (g.dup) { left.set(k, left.get(k) - 1); g.on = false; }
      else if (wasDup) g.on = !g.ns;
    }));
  },

  /** Moyenne des notes lues d'une ligne, pour la comparer à celle d'École Directe. */
  mine(gr) {
    const list = gr.grades.filter(g => !g.ns).map(g => ({ value: readNumber(g.value), outOf: readNumber(g.outOf), coef: readNumber(g.coef) }))
      .filter(g => g.value !== null && g.outOf > 0 && g.coef > 0);
    return list.length ? Grades.weighted(list) : null;
  },

  check(gr) {
    const mine = this.mine(gr);
    if (gr.average === null || mine === null) return "";
    return Math.abs(mine - gr.average) < 0.06
      ? `<span class="imp-ok">✓ même moyenne qu'École Directe (${this.fmt(gr.average)})</span>`
      : `<span class="imp-warn">École Directe affiche ${this.fmt(gr.average)}, ces notes donnent ${this.fmt(mine)}. Une note a peut-être été mal lue (ou la moyenne d'École Directe n'est pas à jour).</span>`;
  },

  render() {
    const box = this.el("import-review");
    if (!this.groups || !this.groups.length) { box.innerHTML = ""; return; }
    const subjects = Grades.subjects(view.level);
    const levelName = LEVELS.find(l => l.id === view.level).name;
    const options = gr => {
      const list = subjects.includes(gr.subject) ? subjects : [...subjects, gr.subject];
      return list.map(s => `<option value="${Utils.escape(s)}"${s === gr.subject ? " selected" : ""}>${Utils.escape(s)}${subjects.includes(s) ? "" : " (nouvelle matière)"}</option>`).join("");
    };
    const count = this.groups.reduce((s, g) => s + g.grades.filter(x => x.on).length, 0);
    box.innerHTML = `
      <div class="imp-head">
        <span>Dans <strong>${levelName}</strong>,</span>
        <label>trimestre <select id="imp-trim">${TRIMESTERS.map(t => `<option${t === this.trimester ? " selected" : ""}>${t}</option>`).join("")}</select></label>
        <label>date <input type="date" id="imp-date" value="${this.date}"></label>
      </div>
      <p class="hint">École Directe n'affiche pas la date de chaque note sur ce tableau : elles seront toutes datées du jour choisi.</p>
      ${this.groups.map((gr, gi) => `
        <div class="imp-group">
          <div class="imp-subject">
            <span class="imp-ed">${Utils.escape(gr.edName)}${gr.part ? " · " + Utils.escape(gr.part) : ""}</span>
            <span class="imp-arrow" aria-hidden="true">→</span>
            <select data-g="${gi}" data-f="subject" aria-label="Matière du carnet pour ${Utils.escape(gr.edName)}">${options(gr)}</select>
          </div>
          <div class="imp-check" id="imp-check-${gi}">${this.check(gr)}</div>
          ${gr.grades.map((g, i) => `
            <div class="imp-row${g.on ? "" : " is-off"}">
              <input type="checkbox" data-g="${gi}" data-i="${i}" data-f="on"${g.on ? " checked" : ""} aria-label="Importer cette note">
              <input type="text" inputmode="decimal" class="imp-num" data-g="${gi}" data-i="${i}" data-f="value" value="${g.value}" aria-label="Note">
              <span class="imp-sep">/</span>
              <input type="text" inputmode="decimal" class="imp-num" data-g="${gi}" data-i="${i}" data-f="outOf" value="${g.outOf}" aria-label="Sur">
              <span class="imp-sep">coef</span>
              <input type="text" inputmode="decimal" class="imp-num" data-g="${gi}" data-i="${i}" data-f="coef" value="${g.coef}" aria-label="Coefficient">
              <input type="text" class="imp-label" data-no-dictee data-g="${gi}" data-i="${i}" data-f="label" value="${Utils.escape(g.label)}" placeholder="intitulé (facultatif)" aria-label="Intitulé">
              ${g.dup ? `<span class="badge">déjà dans le carnet</span>` : ""}
              ${g.ns ? `<span class="badge">non significative</span>` : ""}
              ${g.doubt && !g.dup ? `<span class="badge badge-warn">à vérifier</span>` : ""}
            </div>`).join("")}
        </div>`).join("")}
      <div class="imp-actions">
        <button class="btn btn-primary" id="imp-go"${count ? "" : " disabled"}>Importer ${count} note${count > 1 ? "s" : ""}</button>
        <button class="btn btn-ghost" id="imp-cancel">Annuler</button>
        <p class="form-error" id="imp-error" role="alert"></p>
      </div>`;
  },

  /** Une modification dans le tableau : on met à jour l'état (sans tout redessiner pendant la frappe). */
  edit(e) {
    const t = e.target, f = t.dataset.f;
    if (!f || !this.groups) return;
    const gr = this.groups[t.dataset.g];
    if (f === "subject") {
      gr.subject = t.value;
      this.markDuplicates();
      this.render();
      return;
    }
    const g = gr.grades[t.dataset.i];
    if (f === "on") {
      g.on = t.checked;
      t.closest(".imp-row").classList.toggle("is-off", !g.on);
      const n = this.groups.reduce((s, x) => s + x.grades.filter(y => y.on).length, 0);
      this.el("imp-go").textContent = `Importer ${n} note${n > 1 ? "s" : ""}`;
      this.el("imp-go").disabled = !n;
      return;
    }
    g[f] = t.value;
    this.el("imp-check-" + t.dataset.g).innerHTML = this.check(gr);
  },

  commit() {
    const err = this.el("imp-error");
    const date = this.el("imp-date").value;
    if (!date) { err.textContent = "Choisis une date."; return; }
    const todo = [];
    for (const gr of this.groups) {
      for (const g of gr.grades.filter(x => x.on)) {
        const value = readNumber(g.value), outOf = readNumber(g.outOf), coef = readNumber(g.coef);
        if (outOf === null || outOf <= 0 || value === null || value < 0 || value > outOf || coef === null || coef <= 0) {
          err.textContent = `${gr.subject} : la note « ${g.value || "?"} / ${g.outOf} » n'est pas valable. Corrige-la ou décoche-la.`;
          return;
        }
        todo.push({ level: view.level, trimester: this.trimester, subject: gr.subject, value, outOf, coef, date, label: g.label.trim() });
      }
    }
    // Nouvelles matières, puis souvenir des choix de matière, puis les notes.
    Grades.update(d => {
      const subjects = d.subjects[view.level] || [];
      const added = [...new Set(todo.map(g => g.subject))].filter(s => !subjects.includes(s));
      const importMap = { ...(d.importMap || {}) };
      this.groups.forEach(gr => { importMap[gr.edName] = gr.subject; });
      return { ...d, importMap, subjects: { ...d.subjects, [view.level]: [...subjects, ...added] } };
    });
    todo.forEach(g => Grades.add(g));
    this.groups = null;
    this.el("import-review").innerHTML = "";
    this.el("import-status").textContent = `✓ ${todo.length} note${todo.length > 1 ? "s" : ""} importée${todo.length > 1 ? "s" : ""} en ${this.trimester}.`;
    renderAll();
  },

  init() {
    const drop = this.el("import-drop");
    this.el("import-file").addEventListener("change", e => { this.handle(e.target.files[0]); e.target.value = ""; });
    drop.addEventListener("dragover", e => { e.preventDefault(); drop.classList.add("is-over"); });
    drop.addEventListener("dragleave", () => drop.classList.remove("is-over"));
    drop.addEventListener("drop", e => {
      e.preventDefault(); drop.classList.remove("is-over");
      this.handle(e.dataTransfer.files[0]);
    });
    // Ctrl+V n'importe où sur la page, si le presse-papiers contient une image.
    document.addEventListener("paste", e => {
      const item = [...(e.clipboardData?.items || [])].find(i => i.type.startsWith("image/"));
      if (!item) return;
      e.preventDefault();
      this.el("import-card").scrollIntoView({ behavior: "smooth", block: "start" });
      this.handle(item.getAsFile());
    });
    const review = this.el("import-review");
    review.addEventListener("input", e => { if (e.target.type !== "checkbox" && e.target.tagName !== "SELECT") this.edit(e); });
    review.addEventListener("change", e => {
      if (e.target.id === "imp-trim") { this.trimester = e.target.value; this.markDuplicates(); this.render(); return; }
      if (e.target.id === "imp-date") { this.date = e.target.value; return; }
      if (e.target.type === "checkbox" || e.target.tagName === "SELECT") this.edit(e);
    });
    review.addEventListener("click", e => {
      if (e.target.id === "imp-go") this.commit();
      if (e.target.id === "imp-cancel") { this.groups = null; review.innerHTML = ""; this.el("import-status").textContent = ""; }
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
  if (Import.groups) { Import.markDuplicates(); Import.render(); }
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
Import.init();
if (!location.hash) history.replaceState(null, "", "#" + view.level); // on rouvre la dernière année vue
route();
