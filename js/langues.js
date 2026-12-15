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
   * Numéro de l'article pour une semaine.
   *
   * Jusqu'à la semaine du 14 décembre 2026, il n'y avait que 10 articles :
   * on comptait les semaines depuis le lundi 1er janvier 2024, modulo 10.
   * On garde ce calcul pour ces semaines-là, pour que chaque note déjà écrite
   * reste à côté de son article.
   *
   * À partir du 14 décembre 2026 : on garde l'article de cette semaine-là,
   * puis viennent les nouveaux articles (11e, 12e...), puis les 9 anciens,
   * et on recommence. Ainsi, aucun article ne revient avant d'avoir lu tous les autres.
   */
  articleIndex(monday) {
    const week = 7 * 86400000;
    const OLD = 10;                                   // nombre d'articles de la première série
    const ref = new Date(2024, 0, 1, 12);             // lundi 1er janvier 2024
    const start = new Date(2026, 11, 14, 12);         // lundi 14 décembre 2026
    const mod = (a, n) => ((a % n) + n) % n;          // modulo toujours positif
    if (monday < start) return mod(Math.round((monday - ref) / week), OLD);

    const first = mod(Math.round((start - ref) / week), OLD);       // article de la semaine du 14 déc.
    const order = [first];
    for (let i = OLD; i < LANGUES_ARTICLES.length; i++) order.push(i);  // les nouveaux
    for (let i = 0; i < OLD; i++) if (i !== first) order.push(i);      // puis les anciens
    return order[mod(Math.round((monday - start) / week), order.length)];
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
        saved.push(`<button type="button" class="gl" data-w="${Utils.escape(match.toLowerCase())}">${match}</button>`);
        return `\u0000${saved.length - 1}\u0000`;
      });
    }
    return html.map(p => "<p>" + this.wrapWords(p).replace(/\u0000(\d+)\u0000/g, (_, n) => saved[n]) + "</p>").join("");
  },

  /**
   * Entoure chaque mot d'un <span class="w"> pour pouvoir cliquer dessus.
   * Le texte est déjà échappé : on saute les entités comme &quot;
   * (sinon "quot" deviendrait un mot), et les lettres collées à un
   * chiffre ("16th").
   */
  wrapWords(html) {
    return html.replace(/&[a-z]+;|\d+[A-Za-z]+|[A-Za-zÀ-ÿ]+(?:'[A-Za-zÀ-ÿ]+)?/g, m =>
      m.startsWith("&") || /^\d/.test(m) ? m : `<span class="w" data-w="${m.toLowerCase()}">${m}</span>`);
  },

  render() {
    const a = LANGUES_ARTICLES[Weeks.articleIndex(current)];
    const wk = Weeks.key(current);
    const readOn = getData().read[wk];
    const el = document.getElementById("article");

    el.innerHTML = `
      <p class="article-meta"><span>${a.topic}</span> · <span>level ${a.level}</span> · <span>${Math.max(2, Math.round(a.paras.join(" ").split(/\s+/).length / 100))} min</span></p>
      <h2>${this.wrapWords(Utils.escape(a.title))}</h2>
      <p class="article-tip" lang="fr">Clique sur n'importe quel mot pour voir sa traduction. Les mots soulignés sont les mots clés de l'article.
        Le bon réflexe : essaie de deviner une seconde avant de cliquer, et ajoute à ton vocabulaire les mots que tu veux retenir.</p>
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

    Popup.article = a;

    document.getElementById("read-toggle").addEventListener("click", () => {
      updateData(d => {
        const read = { ...d.read };
        if (read[wk]) delete read[wk]; else read[wk] = Utils.dayKey();
        return { ...d, read };
      });
      if (getData().read[wk]) Work.credit("article:" + wk, { subject: "anglais", minutes: Work.CREDIT.article, title: "Article : " + a.title });
      else Work.uncredit("article:" + wk);
      this.render();
    });
  }
};


/* =========================================================
   TRADUCTION AU CLIC
   Une seule bulle pour toute la page, placée sous le mot cliqué.
   Ordre de recherche : glossaire de l'article (sens précis dans
   le texte), puis le dictionnaire data/langues-dico.js.
   ========================================================= */
const Popup = {
  article: null, // article affiché, pour lire son glossaire
  el: null,
  word: null,

  translate(word) {
    const w = word.toLowerCase();
    const gl = this.article && this.article.glossary.find(g => g.en.toLowerCase() === w);
    if (gl) return gl.fr;
    return LANGUES_DICO[w] || LANGUES_DICO[w.replace(/'s$/, "")] || null;
  },

  open(target) {
    this.close();
    const word = target.textContent;
    const fr = this.translate(word);
    const known = getData().vocab.some(v => v.en.toLowerCase() === word.toLowerCase());
    this.word = { en: word, fr };

    const box = document.createElement("div");
    box.className = "word-pop";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "Traduction de " + word);
    box.innerHTML = `
      <p class="pop-en" lang="en">${Utils.escape(word)}</p>
      <p class="pop-fr">${fr ? Utils.escape(fr) : "Pas encore traduit dans le carnet."}</p>
      <div class="pop-actions">
        ${fr ? `<button type="button" class="btn" data-pop="add"${known ? " disabled" : ""}>${known ? "✓ Dans ton vocabulaire" : "+ Mon vocabulaire"}</button>` : ""}
        <a class="small" href="https://www.wordreference.com/enfr/${encodeURIComponent(word.toLowerCase())}" target="_blank" rel="noopener">WordReference ↗</a>
      </div>`;
    document.body.appendChild(box);

    // Position : sous le mot, sans dépasser de l'écran.
    const r = target.getBoundingClientRect();
    const left = Math.min(Math.max(8, r.left + window.scrollX), window.scrollX + document.documentElement.clientWidth - box.offsetWidth - 8);
    box.style.left = left + "px";
    box.style.top = (r.bottom + window.scrollY + 6) + "px";

    target.classList.add("is-open");
    this.el = box;
    this.target = target;
  },

  close() {
    if (this.el) this.el.remove();
    if (this.target) this.target.classList.remove("is-open");
    this.el = this.target = null;
  }
};

document.getElementById("article").addEventListener("click", e => {
  const t = e.target.closest(".w, .gl");
  if (!t) return;
  e.stopPropagation();
  if (Popup.target === t) Popup.close(); else Popup.open(t);
});
document.addEventListener("click", e => {
  if (!Popup.el) return;
  if (e.target.closest(".word-pop")) {
    if (e.target.dataset.pop === "add") {
      Vocab.addItem(Popup.word.en.toLowerCase(), Popup.word.fr);
      e.target.textContent = "✓ Dans ton vocabulaire";
      e.target.disabled = true;
    }
    return;
  }
  Popup.close();
});
document.addEventListener("keydown", e => { if (e.key === "Escape") Popup.close(); });
window.addEventListener("resize", () => Popup.close());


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
    if (text.trim()) Work.credit("note:" + wk, { subject: "francais", minutes: Work.CREDIT.note, title: "Note de la semaine" });
    else Work.uncredit("note:" + wk);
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

  /** Ajoute un mot (depuis le formulaire ou depuis la bulle de traduction). */
  addItem(en, fr) {
    const item = { id: Utils.uid(), en, fr, week: Weeks.key(current) };
    updateData(d => ({ ...d, vocab: [item, ...d.vocab] })); // le plus récent en haut
    this.render();
  },

  init() {
    document.getElementById("vocab-form").addEventListener("submit", e => {
      e.preventDefault();
      const en = document.getElementById("vocab-en");
      const fr = document.getElementById("vocab-fr");
      if (!en.value.trim() || !fr.value.trim()) return;
      this.addItem(en.value.trim(), fr.value.trim());
      en.value = fr.value = "";
      en.focus();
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
  Popup.close();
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
