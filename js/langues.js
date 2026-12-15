/* =========================================================
   langues.js — article anglais de la semaine + note en français
   ---------------------------------------------------------
   Données lues : LANGUES_ARTICLES (data/langues.js)
   Données enregistrées dans la section "langues" :
     read  : { "2026-W51": "2026-12-15" }   semaines où l'article est lu
     notes : { "2026-W51": { text, updated } }
     vocab : [{ id, en, fr, week }]
   Adresse : langues.html#2026-W51 affiche une semaine précise.
   ========================================================= */

const DEFAULT_DATA = { read: {}, notes: {}, vocab: [] };
const NOTE_GOAL = { min: 150, max: 250 }; // longueur visée, en mots
const MAX_WEEKS_BACK = 52;                 // on ne remonte pas plus d'un an

const getData = () => Store.get("langues", DEFAULT_DATA);
const updateData = fn => Store.update("langues", DEFAULT_DATA, fn);


/* =========================================================
   SEMAINES
   Une semaine est identifiée par une clé "AAAA-Wnn" (norme ISO :
   la semaine 1 est celle qui contient le premier jeudi de l'année).
   ========================================================= */
const Weeks = {
  /** Clé "2026-W51" de la semaine qui commence le lundi `monday`. */
  key(monday) {
    return Utils.isoWeekKey(monday); // voir js/lib/utils.js
  },

  /** Inverse de key() : "2026-W51" → lundi de cette semaine (ou null si invalide). */
  mondayOf(key) {
    const m = /^(\d{4})-W(\d{2})$/.exec(key || "");
    if (!m) return null;
    // Le 4 janvier est toujours dans la semaine 1.
    const week1 = Utils.startOfWeek(new Date(Number(m[1]), 0, 4, 12));
    return Utils.addDays(week1, (Number(m[2]) - 1) * 7);
  },

  /**
   * Numéro de l'article pour une semaine. On compte les semaines depuis
   * un lundi de référence : ainsi la rotation continue sans sauter au 1er janvier.
   */
  articleIndex(monday) {
    const ref = new Date(2024, 0, 1, 12); // lundi 1er janvier 2024
    const weeks = Math.round((monday - ref) / (7 * 86400000));
    const n = LANGUES_ARTICLES.length;
    return ((weeks % n) + n) % n; // modulo toujours positif
  },

  /** "du 14 au 20 déc." */
  range(monday) {
    const sunday = Utils.addDays(monday, 6);
    const opts = { day: "numeric", month: "short" };
    return `du ${monday.toLocaleDateString("fr-FR", opts)} au ${sunday.toLocaleDateString("fr-FR", opts)}`;
  }
};

const thisMonday = () => Utils.startOfWeek(new Date());
let current = thisMonday(); // lundi de la semaine affichée


/* =========================================================
   ARTICLE
   ========================================================= */
const Article = {
  /**
   * Rend les mots du glossaire cliquables dans le texte.
   * On remplace seulement la PREMIÈRE apparition de chaque mot.
   * Les expressions longues passent d'abord ("compound interest"
   * avant "interest"), et chaque remplacement est mis de côté sous
   * forme de marqueur pour ne pas être remplacé une deuxième fois.
   */
  linkGlossary(paras, glossary) {
    let html = paras.map(p => Utils.escape(p));
    const saved = [];
    const terms = [...glossary].sort((a, b) => b.en.length - a.en.length);

    for (const term of terms) {
      const pattern = term.en.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // protège les caractères spéciaux
      const re = new RegExp(`\\b(${pattern})\\b`, "i");
      const i = html.findIndex(p => re.test(p));
      if (i === -1) continue;
      html[i] = html[i].replace(re, match => {
        saved.push(`<button type="button" class="gl" aria-expanded="false" data-fr="${Utils.escape(term.fr)}">${match}</button>`);
        return `\u0000${saved.length - 1}\u0000`;
      });
    }
    return html.map(p => "<p>" + p.replace(/\u0000(\d+)\u0000/g, (_, n) => saved[n]) + "</p>").join("");
  },

  render() {
    const a = LANGUES_ARTICLES[Weeks.articleIndex(current)];
    const wk = Weeks.key(current);
    const readOn = getData().read[wk];
    const el = document.getElementById("article");

    el.innerHTML = `
      <p class="article-meta"><span>${a.topic}</span> · <span>level ${a.level}</span> · <span>${Math.max(2, Math.round(a.paras.join(" ").split(/\s+/).length / 100))} min</span></p>
      <h2>${a.title}</h2>
      <p class="article-tip" lang="fr">Clique sur un mot souligné pour voir sa traduction. Essaie d'abord de deviner.</p>
      <div class="article-body">${this.linkGlossary(a.paras, a.glossary)}</div>

      <h3 lang="fr">Compréhension</h3>
      <ol class="questions">
        ${a.questions.map(q => `
          <li><details><summary>${Utils.escape(q.q)}</summary><p>${Utils.escape(q.a)}</p></details></li>`).join("")}
      </ol>

      <h3 lang="fr">Glossaire</h3>
      <dl class="glossary">
        ${a.glossary.map(g => `<div><dt>${Utils.escape(g.en)}</dt><dd lang="fr">${Utils.escape(g.fr)}</dd></div>`).join("")}
      </dl>

      <div class="article-foot" lang="fr">
        <button class="btn ${readOn ? "" : "btn-primary"}" id="read-toggle" aria-pressed="${!!readOn}">${readOn ? "✓ Lu le " + Utils.parseDay(readOn).toLocaleDateString("fr-FR", { day: "numeric", month: "long" }) : "J'ai lu l'article"}</button>
        <a class="more" href="${a.more.url}" target="_blank" rel="noopener">
          <span class="card-label">Pour aller plus loin · vrai site en anglais ↗</span>
          <strong>${a.more.name}</strong>
          <span>${a.more.why}</span>
        </a>
      </div>`;

    // Un clic sur un mot affiche / cache sa traduction juste après lui.
    el.querySelectorAll(".gl").forEach(btn => btn.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", String(btn.getAttribute("aria-expanded") !== "true"));
    }));

    document.getElementById("read-toggle").addEventListener("click", () => {
      updateData(d => {
        const read = { ...d.read };
        if (read[wk]) delete read[wk]; else read[wk] = Utils.dayKey();
        return { ...d, read };
      });
      this.render();
    });
  }
};


/* =========================================================
   NOTE EN FRANÇAIS
   Même principe que le journal du planning : on enregistre
   500 ms après la dernière frappe, et on "vide" l'enregistrement
   en attente avant de changer de semaine.
   ========================================================= */
const Note = {
  timer: null,
  weekKey: null, // semaine à laquelle appartient le texte affiché

  countWords(text) {
    const words = text.trim().split(/\s+/).filter(Boolean);
    return words.length;
  },

  showCount() {
    const n = this.countWords(document.getElementById("note-text").value);
    const el = document.getElementById("word-count");
    el.textContent = `${n} mot${n > 1 ? "s" : ""} · objectif ${NOTE_GOAL.min} à ${NOTE_GOAL.max}`;
    el.dataset.state = n === 0 ? "" : n < NOTE_GOAL.min ? "short" : n <= NOTE_GOAL.max ? "ok" : "long";
  },

  save() {
    clearTimeout(this.timer);
    this.timer = null;
    const wk = this.weekKey;
    const text = document.getElementById("note-text").value;
    updateData(d => {
      const notes = { ...d.notes };
      if (text.trim()) notes[wk] = { text, updated: new Date().toISOString() };
      else delete notes[wk];
      return { ...d, notes };
    });
    document.getElementById("save-state").textContent = text.trim() ? "Enregistré" : "";
    PastNotes.render();
  },

  /** Enregistre tout de suite si une sauvegarde attendait. */
  flush() {
    if (this.timer) this.save();
  },

  render() {
    this.flush();
    this.weekKey = Weeks.key(current);
    const a = LANGUES_ARTICLES[Weeks.articleIndex(current)];
    const saved = getData().notes[this.weekKey];
    document.getElementById("note-prompt").textContent = a.note;
    document.getElementById("note-text").value = saved ? saved.text : "";
    document.getElementById("save-state").textContent = saved
      ? "Modifié le " + new Date(saved.updated).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })
      : "";
    this.showCount();
  },

  init() {
    const area = document.getElementById("note-text");
    area.addEventListener("input", () => {
      this.showCount();
      document.getElementById("save-state").textContent = "…";
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.save(), 500);
    });
    window.addEventListener("pagehide", () => this.flush());
  }
};


/* =========================================================
   NOTES PRÉCÉDENTES
   ========================================================= */
const PastNotes = {
  render() {
    const notes = getData().notes;
    const keys = Object.keys(notes).sort().reverse(); // "AAAA-Wnn" se trie bien
    const ul = document.getElementById("past-notes");
    if (!keys.length) {
      ul.innerHTML = `<li class="empty">Aucune note pour l'instant. La première est juste au-dessus.</li>`;
      return;
    }
    ul.innerHTML = keys.map(k => {
      const monday = Weeks.mondayOf(k);
      const text = notes[k].text.trim();
      const excerpt = text.length > 140 ? text.slice(0, 140).trim() + "…" : text;
      return `
        <li${k === Weeks.key(current) ? ' aria-current="true"' : ""}>
          <a href="#${k}">
            <span class="num">S${k.slice(-2)} · ${k.slice(0, 4)}</span>
            <span class="past-range">${monday ? Weeks.range(monday) : ""} · ${Note.countWords(text)} mots</span>
            <span class="past-excerpt">${Utils.escape(excerpt)}</span>
          </a>
        </li>`;
    }).join("");
  }
};


/* =========================================================
   VOCABULAIRE
   ========================================================= */
const Vocab = {
  render() {
    const list = getData().vocab;
    const ul = document.getElementById("vocab-list");
    if (!list.length) {
      ul.innerHTML = `<li class="empty">Note ici les mots que tu veux retenir.</li>`;
      return;
    }
    ul.innerHTML = list.map(v => `
      <li>
        <span lang="en"><strong>${Utils.escape(v.en)}</strong></span>
        <span class="vocab-fr">${Utils.escape(v.fr)}</span>
        <button class="btn btn-icon btn-ghost" data-del="${v.id}" aria-label="Supprimer ${Utils.escape(v.en)}">×</button>
      </li>`).join("");
  },

  init() {
    document.getElementById("vocab-form").addEventListener("submit", e => {
      e.preventDefault();
      const en = document.getElementById("vocab-en");
      const fr = document.getElementById("vocab-fr");
      if (!en.value.trim() || !fr.value.trim()) return;
      const item = { id: Utils.uid(), en: en.value.trim(), fr: fr.value.trim(), week: Weeks.key(current) };
      updateData(d => ({ ...d, vocab: [item, ...d.vocab] })); // le plus récent en haut
      en.value = fr.value = "";
      en.focus();
      this.render();
    });
    document.getElementById("vocab-list").addEventListener("click", e => {
      const id = e.target.dataset.del;
      if (!id) return;
      updateData(d => ({ ...d, vocab: d.vocab.filter(v => v.id !== id) }));
      this.render();
    });
  }
};


/* =========================================================
   NAVIGATION ENTRE LES SEMAINES
   ========================================================= */
function renderWeek() {
  const isThisWeek = Weeks.key(current) === Weeks.key(thisMonday());
  const [, num] = Weeks.key(current).split("-W");
  document.getElementById("week-num").textContent = `Semaine ${Number(num)}`;
  document.getElementById("week-range").textContent = Weeks.range(current) + (isThisWeek ? " · cette semaine" : "");
  document.getElementById("week-next").disabled = isThisWeek; // pas d'article du futur
  document.getElementById("week-prev").disabled = current <= Utils.addDays(thisMonday(), -7 * MAX_WEEKS_BACK);
  document.getElementById("week-today").hidden = isThisWeek;

  Article.render();
  Note.render();
  PastNotes.render();
}

/** Lit la semaine dans l'adresse (#2026-W51), sinon prend la semaine en cours. */
function route() {
  const monday = Weeks.mondayOf(location.hash.slice(1));
  const min = Utils.addDays(thisMonday(), -7 * MAX_WEEKS_BACK);
  current = monday && monday <= thisMonday() && monday >= min ? monday : thisMonday();
  renderWeek();
}

function goTo(monday) {
  location.hash = Weeks.key(monday); // déclenche route() via hashchange
}

document.getElementById("week-prev").addEventListener("click", () => goTo(Utils.addDays(current, -7)));
document.getElementById("week-next").addEventListener("click", () => goTo(Utils.addDays(current, 7)));
document.getElementById("week-today").addEventListener("click", () => goTo(thisMonday()));
window.addEventListener("hashchange", route);

Note.init();
Vocab.init();
Vocab.render();
route();
