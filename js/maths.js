/* =========================================================
   maths.js — fiches, exercices et quiz
   ---------------------------------------------------------
   Données lues (fichiers data/) :
     MATHS_CHAPTERS, MATHS_FICHES, MATHS_EXERCICES, MATHS_QUIZ
   Données enregistrées (Store) :
     "mathsExercises" : { "cal-1": "ok", "fon-3": "revoir", ... }
     "mathsQuiz"      : [{ date, chapter, score, total }, ...]

   L'adresse de la page décide de ce qui s'affiche :
     maths.html#fiches/fonctions   → la fiche Fonctions
     maths.html#exercices/probas   → les exercices de probas
     maths.html#quiz               → le quiz
   ========================================================= */

const chapterTitle = id => (MATHS_CHAPTERS.find(c => c.id === id) || {}).title || id;

// renderMath(el) est défini dans js/lib/katex-render.js

/** Mélange une liste (algorithme de Fisher-Yates). Renvoie une copie. */
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Fabrique une rangée de puces de chapitres. `withAll` ajoute "Tous". */
function chipsHTML(selected, withAll) {
  const items = withAll ? [{ id: "all", title: "Tous" }, ...MATHS_CHAPTERS] : MATHS_CHAPTERS;
  return items
    .map(c => `<button class="chip" data-chapter="${c.id}" aria-pressed="${c.id === selected}">${c.title}</button>`)
    .join("");
}


/* =========================================================
   ROUTEUR : lit l'adresse (#onglet/chapitre) et affiche
   ========================================================= */
function readHash() {
  const [tab, chapter, target] = location.hash.slice(1).split("/");
  return {
    tab: ["fiches", "exercices", "quiz"].includes(tab) ? tab : "fiches",
    chapter: chapter || null,
    target: target || null, // maths.html#exercices/calcul/cal-3 → va droit à l'exercice cal-3
  };
}

function route() {
  const { tab, chapter } = readHash();

  document.querySelectorAll(".tab").forEach(t =>
    t.setAttribute("aria-selected", String(t.dataset.tab === tab))
  );
  document.querySelectorAll(".panel").forEach(p => (p.hidden = p.id !== "panel-" + tab));

  if (tab === "fiches") Fiches.render(chapter || "calcul");
  if (tab === "exercices") {
    const { target } = readHash();
    if (target) document.querySelector('input[name="level"][value="0"]').checked = true; // sinon le filtre de niveau pourrait le cacher
    Exercises.render(chapter || "all");
    if (target) Exercises.focus(target);
  }
  if (tab === "quiz") Quiz.renderHistory();
}

window.addEventListener("hashchange", route);


/* =========================================================
   1. FICHES
   ========================================================= */
const Fiches = {
  render(id) {
    const fiche = MATHS_FICHES.find(f => f.id === id) || MATHS_FICHES[0];
    const nbEx = MATHS_EXERCICES.filter(e => e.chapter === fiche.id).length;

    document.getElementById("fiche-chips").innerHTML = chipsHTML(fiche.id, false);

    const article = document.getElementById("fiche");
    article.innerHTML = `
      <h2>${fiche.title}</h2>
      <p class="muted">${fiche.summary}</p>
      ${fiche.html}
      <div class="fiche-foot btn-row">
        <a class="btn btn-primary" href="#exercices/${fiche.id}">S'entraîner : ${nbEx} exercices →</a>
        <a class="btn" href="#quiz">Quiz</a>
      </div>`;
    renderMath(article);
    this.renderAside(fiche);
  },

  /**
   * Colonne de droite (grand écran) : le sommaire de la fiche
   * et les exercices du chapitre avec ton avancement.
   */
  renderAside(fiche) {
    const status = Store.get("mathsExercises", {});
    const titles = [...document.querySelectorAll("#fiche h3")];
    const exs = MATHS_EXERCICES.filter(e => e.chapter === fiche.id);
    const ok = exs.filter(e => status[e.id] === "ok").length;
    const mark = { ok: "✓", revoir: "↺" };

    document.getElementById("fiche-aside").innerHTML = `
      <div class="card">
        <p class="card-label">Sommaire</p>
        <ol class="toc">${titles.map((h, i) => `<li><button type="button" data-toc="${i}">${h.textContent}</button></li>`).join("")}</ol>
      </div>
      <div class="card">
        <p class="card-label">Exercices · ${ok}/${exs.length} réussis</p>
        <ul class="aside-ex">${exs.map(e => `
          <li class="${status[e.id] ? "is-" + status[e.id] : ""}">
            <span class="aside-mark">${mark[status[e.id]] || "○"}</span>
            <a href="#exercices/${fiche.id}/${e.id}">${e.title}</a>
            <span class="aside-level">${"●".repeat(e.level)}</span>
          </li>`).join("")}
        </ul>
      </div>`;
  },
};

// Sommaire : on fait défiler jusqu'au titre (pas de lien #, l'adresse sert déjà aux onglets).
document.getElementById("fiche-aside").addEventListener("click", e => {
  const i = e.target.dataset.toc;
  if (i !== undefined) document.querySelectorAll("#fiche h3")[i].scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("fiche-chips").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (chip) location.hash = "fiches/" + chip.dataset.chapter;
});


/* =========================================================
   2. EXERCICES
   ========================================================= */
const Exercises = {
  chapter: "all",

  level() {
    return Number(document.querySelector('input[name="level"]:checked').value);
  },

  render(chapter) {
    this.chapter = chapter;
    const status = Store.get("mathsExercises", {});
    const level = this.level();

    document.getElementById("ex-chips").innerHTML = chipsHTML(chapter, true);

    const list = MATHS_EXERCICES.filter(
      e => (chapter === "all" || e.chapter === chapter) && (level === 0 || e.level === level)
    );

    // Bilan : combien de réussis sur les exercices affichés.
    const okCount = list.filter(e => status[e.id] === "ok").length;
    const revoir = list.filter(e => status[e.id] === "revoir").length;
    document.getElementById("ex-progress").textContent =
      `${list.length} exercice(s) · ${okCount} réussi(s) · ${revoir} à revoir`;

    const box = document.getElementById("ex-list");
    box.innerHTML = list.map(ex => {
      const st = status[ex.id];
      const dots = "●".repeat(ex.level) + `<span class="off">${"●".repeat(3 - ex.level)}</span>`;
      return `
        <article class="card exercise${st ? " is-" + st : ""}" data-id="${ex.id}">
          <div class="ex-head">
            <span class="level" title="Niveau ${ex.level} sur 3">${dots}</span>
            <h3>${ex.title}</h3>
            ${chapter === "all" ? `<span class="badge">${chapterTitle(ex.chapter)}</span>` : ""}
          </div>
          <div class="statement">${ex.statement}</div>
          <div class="btn-row ex-actions">
            <button class="btn" data-action="toggle" aria-expanded="false">Afficher la correction</button>
            <button class="btn${st === "ok" ? " is-on" : ""}" data-action="ok">✓ Réussi</button>
            <button class="btn${st === "revoir" ? " is-on-warn" : ""}" data-action="revoir">↺ À revoir</button>
          </div>
          <div class="solution" hidden>${ex.solution}</div>
        </article>`;
    }).join("") || `<p class="muted">Aucun exercice pour ce filtre.</p>`;

    renderMath(box);
  },

  /** Fait défiler jusqu'à un exercice et le met en évidence (lien depuis le tableau de bord). */
  focus(id) {
    const card = document.querySelector(`.exercise[data-id="${id}"]`);
    if (!card) return;
    card.classList.add("is-target");
    card.scrollIntoView({ block: "start" });
  },

  /** Clique sur "Réussi" ou "À revoir" ; recliquer sur le même bouton annule. */
  setStatus(id, value) {
    Store.update("mathsExercises", {}, s => {
      if (s[id] === value) delete s[id];
      else s[id] = value;
      return s;
    });
    // Temps de travail : l'exercice compte dès qu'il est marqué, et plus du tout si on annule.
    if (Store.get("mathsExercises", {})[id]) {
      const ex = MATHS_EXERCICES.find(e => e.id === id);
      Work.credit("maths:" + id, { subject: "maths", minutes: Work.CREDIT.maths, title: ex ? ex.title : id });
    } else {
      Work.uncredit("maths:" + id);
    }
  },
};

document.getElementById("ex-chips").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (chip) location.hash = "exercices/" + chip.dataset.chapter;
});
document.getElementById("ex-levels").addEventListener("change", () => Exercises.render(Exercises.chapter));

document.getElementById("ex-list").addEventListener("click", e => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const card = btn.closest(".exercise");

  if (btn.dataset.action === "toggle") {
    // Afficher / masquer la correction sans tout redessiner.
    const sol = card.querySelector(".solution");
    sol.hidden = !sol.hidden;
    btn.textContent = sol.hidden ? "Afficher la correction" : "Masquer la correction";
    btn.setAttribute("aria-expanded", String(!sol.hidden));
  } else {
    Exercises.setStatus(card.dataset.id, btn.dataset.action);
    // On garde les corrections ouvertes ouvertes après le redessin.
    const open = [...document.querySelectorAll(".exercise")]
      .filter(c => !c.querySelector(".solution").hidden)
      .map(c => c.dataset.id);
    Exercises.render(Exercises.chapter);
    open.forEach(id => {
      const c = document.querySelector(`.exercise[data-id="${id}"]`);
      if (c) c.querySelector('[data-action="toggle"]').click();
    });
  }
});


/* =========================================================
   3. QUIZ
   ========================================================= */
const Quiz = {
  current: null, // { chapter, questions: [...] } pendant un quiz

  start() {
    const chapter = document.getElementById("quiz-chapter").value;
    const count = Number(document.getElementById("quiz-count").value);
    const pool = MATHS_QUIZ.filter(q => chapter === "all" || q.chapter === chapter);

    this.current = {
      chapter,
      questions: shuffle(pool).slice(0, count).map(q => ({
        ...q,
        // Pour un QCM, on mélange aussi l'ordre d'affichage des choix
        // (en gardant leur numéro d'origine pour la correction).
        order: q.type === "qcm" ? shuffle(q.choices.map((_, i) => i)) : null,
      })),
    };
    this.renderQuestions();
  },

  renderQuestions() {
    const form = document.getElementById("quiz-form");
    const qs = this.current.questions;

    form.innerHTML = qs.map((q, i) => {
      const input = q.type === "qcm"
        ? `<div class="choices">${q.order.map(c => `
              <label class="choice"><input type="radio" name="q${i}" value="${c}"> <span>${q.choices[c]}</span></label>`).join("")}
           </div>`
        : `<input type="text" class="q-input" data-no-dictee name="q${i}" autocomplete="off" inputmode="text" aria-label="Ta réponse">`;
      return `
        <div class="card question" data-index="${i}">
          <span class="q-num">Question ${i + 1}/${qs.length} · ${chapterTitle(q.chapter)}</span>
          <p class="q-text">${q.q}</p>
          ${input}
          <div class="feedback" hidden></div>
        </div>`;
    }).join("") + `
      <div class="btn-row">
        <button class="btn btn-primary" type="submit">Corriger</button>
        <button class="btn btn-ghost" type="button" id="quiz-cancel">Abandonner</button>
      </div>`;

    form.hidden = false;
    document.getElementById("quiz-setup").hidden = true;
    renderMath(form);
    form.querySelector("input").focus();
  },

  /** Corrige toutes les questions, affiche le score et l'enregistre. */
  grade() {
    const form = document.getElementById("quiz-form");
    let score = 0;

    this.current.questions.forEach((q, i) => {
      const card = form.querySelector(`.question[data-index="${i}"]`);
      let ok, detail = "";

      if (q.type === "qcm") {
        const checked = form.querySelector(`input[name="q${i}"]:checked`);
        ok = checked && Number(checked.value) === q.answer;
        // Met en évidence la bonne réponse.
        form.querySelectorAll(`input[name="q${i}"]`).forEach(inp => {
          if (Number(inp.value) === q.answer) inp.closest(".choice").classList.add("is-answer");
        });
        if (!ok) detail = `Bonne réponse : ${q.choices[q.answer]}.`;
      } else {
        const given = form.querySelector(`input[name="q${i}"]`).value;
        const res = Answer.check(given, q.answer);
        ok = res.ok;
        if (!ok) {
          // Affichage à la française : "0.7" → "0,7", "4;-4" → "4 ; -4"
          const shown = q.answer.replace(/\./g, ",").replace(/;/g, " ; ");
          detail = `Réponse attendue : <code>${shown}</code>.`;
          if (given.trim() && !res.readable) detail += " (Format non reconnu : écris un nombre ou une fraction comme 5/6.)";
        }
      }

      if (ok) score++;
      card.classList.add(ok ? "is-ok" : "is-ko");
      const fb = card.querySelector(".feedback");
      fb.innerHTML = `<span class="verdict">${ok ? "Juste" : "Faux"}.</span> ${detail}
                      <span class="explain">${q.explain}</span>`;
      fb.hidden = false;
    });

    // On bloque les réponses une fois corrigé.
    form.querySelectorAll("input").forEach(inp => (inp.disabled = true));

    const total = this.current.questions.length;
    Store.update("mathsQuiz", [], h => [
      ...h,
      { date: new Date().toISOString(), chapter: this.current.chapter, score, total },
    ]);

    // Remplace les boutons par le résultat.
    form.querySelector(".btn-row").outerHTML = `
      <div class="card quiz-result">
        <p class="card-label">Résultat</p>
        <p class="stat">${score}<small>/ ${total}</small></p>
        <p class="muted">${this.comment(score / total)}</p>
        <button class="btn btn-primary" type="button" id="quiz-again">Nouveau quiz</button>
      </div>`;
    renderMath(form);
    form.querySelector(".quiz-result").scrollIntoView({ behavior: "smooth", block: "center" });
    this.current = null;
    this.renderHistory();
  },

  comment(ratio) {
    if (ratio === 1) return "Parfait. Passe aux exercices de niveau 3.";
    if (ratio >= 0.8) return "Très bien. Relis les explications des erreurs.";
    if (ratio >= 0.5) return "Correct. Revois la fiche du chapitre où tu as perdu des points.";
    return "Reprends la fiche, puis les exercices de niveau 1 avant de retenter.";
  },

  reset() {
    this.current = null;
    const form = document.getElementById("quiz-form");
    form.hidden = true;
    form.innerHTML = "";
    document.getElementById("quiz-setup").hidden = false;
  },

  renderHistory() {
    const history = Store.get("mathsQuiz", []);
    const box = document.getElementById("quiz-history");

    if (!history.length) {
      box.innerHTML = `<p class="muted small">Aucun quiz terminé pour l'instant.</p>`;
      return;
    }

    // Moyenne par chapitre (en %), seulement pour les chapitres déjà testés.
    const byChapter = {};
    for (const h of history) {
      (byChapter[h.chapter] = byChapter[h.chapter] || []).push(h.score / h.total);
    }
    const summary = Object.entries(byChapter).map(([ch, list]) => {
      const avg = Math.round((list.reduce((a, b) => a + b, 0) / list.length) * 100);
      return `<div><span class="num">${avg} %</span><span class="small muted">${ch === "all" ? "Tous chapitres" : chapterTitle(ch)} · ${list.length} quiz</span></div>`;
    }).join("");

    const rows = history.slice(-12).reverse().map(h => {
      const pct = Math.round((h.score / h.total) * 100);
      const date = new Date(h.date).toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
      return `<tr>
        <td class="num">${date}</td>
        <td>${h.chapter === "all" ? "Tous" : chapterTitle(h.chapter)}</td>
        <td class="num">${h.score}/${h.total}</td>
        <td><span class="pct-bar" style="width:${pct * 0.6}px"></span><span class="num small">${pct} %</span></td>
      </tr>`;
    }).join("");

    box.innerHTML = `
      <div class="history-summary">${summary}</div>
      <table>
        <thead><tr><th>Date</th><th>Chapitre</th><th>Score</th><th>%</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>`;
  },
};

// Liste des chapitres dans le menu déroulant du quiz.
document.getElementById("quiz-chapter").innerHTML =
  `<option value="all">Tous les chapitres</option>` +
  MATHS_CHAPTERS.map(c => `<option value="${c.id}">${c.title}</option>`).join("");

document.getElementById("quiz-start").addEventListener("click", () => Quiz.start());
document.getElementById("quiz-form").addEventListener("submit", e => {
  e.preventDefault();
  Quiz.grade();
});
document.getElementById("quiz-form").addEventListener("click", e => {
  if (e.target.id === "quiz-cancel" && confirm("Abandonner ce quiz ? Il ne sera pas noté.")) Quiz.reset();
  if (e.target.id === "quiz-again") Quiz.reset();
});

/* ---------- Démarrage ---------- */
route();
