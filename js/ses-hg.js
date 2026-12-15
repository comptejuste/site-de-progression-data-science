/* =========================================================
   ses-hg.js — fiches, révision espacée et cartes perso
   ---------------------------------------------------------
   Données lues : SESHG_DECKS (data/ses-hg.js)
   Données enregistrées :
     "leitner"     : état des cartes (voir js/lib/leitner.js)
     "customCards" : [{ id, deck, q, a }] tes propres cartes
     "seshgPicked" : liste des thèmes cochés pour réviser
     "seshgKnown"  : thèmes qui existaient lors de ce choix
   Adresses : #fiches/ses-prod, #reviser, #cartes
   ========================================================= */

const SUBJECTS = ["SES", "Histoire", "Géographie"];

/** Toutes les cartes d'un thème : celles du site + les tiennes. */
function cardsOf(deck) {
  const custom = Store.get("customCards", []).filter(c => c.deck === deck.id);
  return [...deck.cards, ...custom];
}

function allCardIds(decks = SESHG_DECKS) {
  return decks.flatMap(d => cardsOf(d).map(c => c.id));
}

function dueCount(deck) {
  return cardsOf(deck).filter(c => Leitner.isDue(c.id)).length;
}

function refreshDueBadge() {
  const n = SESHG_DECKS.reduce((t, d) => t + dueCount(d), 0);
  document.getElementById("due-badge").textContent = n || "";
}


/* =========================================================
   ROUTEUR
   ========================================================= */
function route() {
  const [tab, param] = location.hash.slice(1).split("/");
  const current = ["fiches", "reviser", "cartes"].includes(tab) ? tab : "fiches";

  document.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", String(t.dataset.tab === current)));
  document.querySelectorAll(".panel").forEach(p => (p.hidden = p.id !== "panel-" + current));

  if (current === "fiches") Fiches.render(param || SESHG_DECKS[0].id);
  if (current === "reviser") {
    Review.stop(); // si une séance était en cours, on revient au choix
    if (param) Review.preselect(param);
    Review.renderSetup();
  }
  if (current === "cartes") Custom.render();
  refreshDueBadge();
}
window.addEventListener("hashchange", route);


/* =========================================================
   1. FICHES
   ========================================================= */
const Fiches = {
  render(deckId) {
    const deck = SESHG_DECKS.find(d => d.id === deckId) || SESHG_DECKS[0];

    document.getElementById("deck-list").innerHTML = SUBJECTS.map(subject => `
      <div data-subject="${subject}" style="display:contents">
        <h3>${subject}</h3>
        ${SESHG_DECKS.filter(d => d.subject === subject).map(d =>
          `<a href="#fiches/${d.id}"${d.id === deck.id ? ' aria-current="page"' : ""}>${d.title}</a>`).join("")}
      </div>`).join("");

    const n = cardsOf(deck).length;
    const el = document.getElementById("deck-fiche");
    el.dataset.subject = deck.subject;
    el.innerHTML = `
      <span class="subject-tag">${deck.subject}</span>
      <h2>${deck.title}</h2>
      ${deck.fiche}
      <div class="fiche-foot btn-row">
        <a class="btn btn-primary" href="#reviser/${deck.id}">Réviser les ${n} cartes de ce thème →</a>
      </div>`;

    // Colonne de droite (grand écran) : les questions du thème et leur boîte.
    // Les réponses restent cachées : c'est le principe des cartes.
    const states = Leitner.all();
    const aside = document.getElementById("deck-cards");
    aside.dataset.subject = deck.subject;
    aside.innerHTML = `
      <p class="card-label">Les ${n} cartes de ce thème</p>
      <ol class="deck-q">${cardsOf(deck).map(c => {
        const st = states[c.id];
        return `<li><span>${Utils.escape(c.q)}</span>
          <span class="deck-box${st ? "" : " new"}">${st ? "boîte " + st.box : "nouvelle"}</span></li>`;
      }).join("")}</ol>`;
  },
};


/* =========================================================
   2. RÉVISION
   ========================================================= */
/* Les 10 premiers thèmes du site (avant l'ajout de décembre 2026). */
const FIRST_DECKS = ["ses-prod", "ses-marche", "ses-fin", "ses-socia", "ses-emploi",
  "his-antiq", "his-monde", "his-rev", "geo-env", "geo-mob"];

const Review = {
  queue: [],   // cartes restant à voir dans la séance
  failed: new Set(), // cartes ratées pendant cette séance
  done: 0,     // cartes validées "Je savais"
  total: 0,
  current: null,
  showing: false,

  /* Thèmes cochés pour la révision. Un thème ajouté au site depuis
     ta dernière séance (absent de "seshgKnown") est coché d'office. */
  picked() {
    const all = SESHG_DECKS.map(d => d.id);
    const saved = Store.get("seshgPicked", null);
    if (!saved) return all;
    const known = Store.get("seshgKnown", FIRST_DECKS);
    return [...saved, ...all.filter(id => !known.includes(id) && !saved.includes(id))];
  },

  /** Arrivée depuis "Réviser ce thème" : seul ce thème est coché. */
  preselect(deckId) {
    if (SESHG_DECKS.some(d => d.id === deckId)) { Store.set("seshgPicked", [deckId]); Store.set("seshgKnown", SESHG_DECKS.map(d => d.id)); }
  },

  renderSetup() {
    const picked = this.picked();
    document.getElementById("deck-picker").innerHTML = SUBJECTS.map(subject => `
      <div class="picker-group" data-subject="${subject}">
        <h3>${subject}</h3>
        ${SESHG_DECKS.filter(d => d.subject === subject).map(d => {
          const due = dueCount(d);
          return `<label>
            <input type="checkbox" value="${d.id}" ${picked.includes(d.id) ? "checked" : ""}>
            <span>${d.title}</span>
            <span class="picker-count${due ? " has-due" : ""}">${due} à revoir / ${cardsOf(d).length}</span>
          </label>`;
        }).join("")}
      </div>`).join("");
    this.renderBoxes();
  },

  renderBoxes() {
    const counts = Leitner.boxCounts(allCardIds());
    const max = Math.max(1, ...Object.values(counts));
    const labels = ["nouvelles", "boîte 1", "boîte 2", "boîte 3", "boîte 4", "boîte 5"];
    document.getElementById("box-stats").innerHTML = labels.map((label, i) => `
      <div class="box${i === 0 ? " is-new" : ""}">
        <span class="box-n">${counts[i]}</span>
        <div class="box-fill" style="height:${(counts[i] / max) * 75}%; --o:${0.45 + i * 0.11}"></div>
        <span class="box-label">${label}</span>
      </div>`).join("");
  },

  start() {
    const ids = [...document.querySelectorAll("#deck-picker input:checked")].map(i => i.value);
    Store.set("seshgPicked", ids);
    Store.set("seshgKnown", SESHG_DECKS.map(d => d.id));
    const includeAll = document.getElementById("review-all").checked;

    // On rassemble les cartes des thèmes choisis, dues (ou toutes), puis on mélange.
    const cards = SESHG_DECKS
      .filter(d => ids.includes(d.id))
      .flatMap(d => cardsOf(d).map(c => ({ ...c, deckTitle: d.title, subject: d.subject })))
      .filter(c => includeAll || Leitner.isDue(c.id));

    if (!cards.length) {
      Utils.toast(ids.length ? "Rien à réviser aujourd'hui dans ces thèmes 🎉" : "Coche au moins un thème");
      return;
    }

    this.queue = cards.sort(() => Math.random() - 0.5);
    this.total = cards.length;
    this.done = 0;
    this.failed = new Set();
    document.getElementById("review-setup").hidden = true;
    document.getElementById("box-stats-card").hidden = true;
    document.getElementById("review").hidden = false;
    this.next();
  },

  next() {
    const fc = document.getElementById("flashcard");
    if (!this.queue.length) {
      fc.dataset.subject = "";
      fc.innerHTML = `<div class="review-done">
        <p class="card-label">Séance terminée</p>
        <p class="fc-question">${this.total} carte(s) révisée(s).</p>
        <p class="muted">Les cartes ratées sont repassées en boîte 1. Reviens demain pour les suivantes.</p></div>`;
      ["fc-show", "fc-no", "fc-yes"].forEach(id => (document.getElementById(id).hidden = true));
      document.getElementById("review-progress").textContent = "";
      document.getElementById("review-bar").style.width = "100%";
      refreshDueBadge();
      return;
    }

    this.current = this.queue.shift();
    this.showing = false;
    const { box } = Leitner.get(this.current.id);
    fc.dataset.subject = this.current.subject;
    fc.innerHTML = `
      <p class="card-label">${this.current.deckTitle} · ${Leitner.get(this.current.id).due ? "boîte " + box : "nouvelle"}</p>
      <p class="fc-question"></p>
      <p class="fc-answer" hidden></p>`;
    // textContent : une carte que tu as tapée toi-même ne peut pas casser la page.
    fc.querySelector(".fc-question").textContent = this.current.q;
    fc.querySelector(".fc-answer").textContent = this.current.a;

    document.getElementById("fc-show").hidden = false;
    document.getElementById("fc-no").hidden = true;
    document.getElementById("fc-yes").hidden = true;
    document.getElementById("review-progress").textContent =
      `${this.done} / ${this.total} sues · ${this.queue.length + 1} restante(s)`;
    document.getElementById("review-bar").style.width = (this.done / this.total) * 100 + "%";
    document.getElementById("fc-show").focus();
  },

  reveal() {
    if (!this.current || this.showing) return;
    this.showing = true;
    document.querySelector("#flashcard .fc-answer").hidden = false;
    document.getElementById("fc-show").hidden = true;
    document.getElementById("fc-no").hidden = false;
    document.getElementById("fc-yes").hidden = false;
  },

  grade(knew) {
    if (!this.current || !this.showing) return;
    const id = this.current.id;
    if (knew && this.failed.has(id)) {
      Leitner.relearned(id);   // ratée plus tôt dans la séance : boîte 1, revue demain
    } else {
      Leitner.answer(id, knew);
    }
    Work.bump("cards:" + Utils.dayKey(), { subject: "ses", minutes: Work.CREDIT.card, title: "Cartes SES & HG" });
    if (knew) {
      this.done++;
    } else {
      this.failed.add(id);
      this.queue.push(this.current); // ratée : elle revient en fin de séance
    }
    this.current = null;
    this.next();
  },

  stop() {
    this.queue = [];
    this.current = null;
    document.getElementById("review").hidden = true;
    document.getElementById("review-setup").hidden = false;
    document.getElementById("box-stats-card").hidden = false;
    ["fc-show"].forEach(id => (document.getElementById(id).hidden = false));
  },
};

document.getElementById("review-start").addEventListener("click", () => Review.start());
document.getElementById("review-stop").addEventListener("click", () => { Review.stop(); Review.renderSetup(); refreshDueBadge(); });
document.getElementById("fc-show").addEventListener("click", () => Review.reveal());
document.getElementById("fc-no").addEventListener("click", () => Review.grade(false));
document.getElementById("fc-yes").addEventListener("click", () => Review.grade(true));

// Raccourcis clavier pendant une séance : Espace = retourner, 1 = raté, 2 = su.
document.addEventListener("keydown", e => {
  if (document.getElementById("review").hidden || e.target.matches("input, textarea, select")) return;
  if (e.key === " ") { e.preventDefault(); Review.reveal(); }
  if (e.key === "1") Review.grade(false);
  if (e.key === "2") Review.grade(true);
});


/* =========================================================
   3. MES CARTES
   ========================================================= */
const Custom = {
  render() {
    const cards = Store.get("customCards", []);
    const list = document.getElementById("custom-list");
    if (!cards.length) {
      list.innerHTML = `<p class="muted small">Aucune carte pour l'instant.</p>`;
      return;
    }
    list.innerHTML = cards.map(c => {
      const deck = SESHG_DECKS.find(d => d.id === c.deck);
      return `<div class="custom-card">
        <div class="cc-text">
          <span class="badge">${deck ? deck.title : "?"}</span>
          <div class="cc-q">${Utils.escape(c.q)}</div>
          <div class="cc-a">${Utils.escape(c.a)}</div>
        </div>
        <button class="btn btn-ghost btn-icon" data-del="${c.id}" aria-label="Supprimer la carte">×</button>
      </div>`;
    }).join("");
  },
};

document.getElementById("c-deck").innerHTML = SUBJECTS.map(subject =>
  `<optgroup label="${subject}">${SESHG_DECKS.filter(d => d.subject === subject)
    .map(d => `<option value="${d.id}">${d.title}</option>`).join("")}</optgroup>`).join("");

document.getElementById("card-form").addEventListener("submit", e => {
  e.preventDefault();
  const q = document.getElementById("c-q").value.trim();
  const a = document.getElementById("c-a").value.trim();
  if (!q || !a) return;
  Store.update("customCards", [], list => [
    ...list,
    { id: "c-" + Utils.uid(), deck: document.getElementById("c-deck").value, q, a },
  ]);
  document.getElementById("c-q").value = "";
  document.getElementById("c-a").value = "";
  document.getElementById("c-q").focus();
  Custom.render();
  refreshDueBadge();
  Utils.toast("Carte ajoutée : elle apparaîtra dans ta prochaine révision");
});

document.getElementById("custom-list").addEventListener("click", e => {
  const id = e.target.dataset.del;
  if (!id || !confirm("Supprimer cette carte ?")) return;
  Store.update("customCards", [], list => list.filter(c => c.id !== id));
  Store.update("leitner", {}, s => { delete s[id]; return s; }); // on oublie aussi son état
  Custom.render();
  refreshDueBadge();
});

/* ---------- Démarrage ---------- */
route();
