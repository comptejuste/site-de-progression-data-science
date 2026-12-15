/* =========================================================
   python.js — leçons, éditeur et exécution du code
   ---------------------------------------------------------
   Données lues : PYTHON_LESSONS (data/python-lecons.js)
   Données enregistrées (Store "python") :
     {
       codes: { "py-05": "total = 0\n..." },   // ton code, par leçon
       done:  { "py-05": "2026-12-16" }        // leçons réussies (tous tests OK)
     }
   L'adresse choisit la leçon : python.html#py-05
   ========================================================= */

const SANDBOX = {
  id: "bac-a-sable",
  part: "Libre",
  title: "Bac à sable",
  content: `<p>Un espace libre pour essayer ce que tu veux, sans consigne ni test. Ton code est gardé ici aussi.</p>
            <p class="small muted">Limite : <code>input()</code> ne fonctionne pas dans le navigateur. Mets tes valeurs directement dans des variables.</p>`,
  exercise: { prompt: "", starter: "# Écris ce que tu veux ici\nprint(\"Bonjour !\")\n", tests: [] },
};
const LESSONS = [...PYTHON_LESSONS, SANDBOX];

const TIME_LIMIT_MS = 5000; // au-delà, on considère que c'est une boucle infinie


/* =========================================================
   1. EXÉCUTION : dialogue avec le Web Worker (js/py-worker.js)
   ========================================================= */
const PyRunner = {
  worker: null,
  ready: false,
  nextId: 1,
  pending: null, // { id, resolve, timer } pendant une exécution

  start() {
    this.ready = false;
    setStatus("Python : chargement… (≈ 10 Mo la première fois)", "busy");
    this.worker = new Worker("js/py-worker.js");
    this.worker.onmessage = e => this.onMessage(e.data);
    this.worker.onerror = e => {
      setStatus("Python : impossible de charger (connexion internet ?)", "busy");
      console.error(e);
    };
  },

  onMessage(msg) {
    if (msg.type === "ready") {
      this.ready = true;
      setStatus("Python : prêt", "ready");
      return;
    }
    if (!this.pending || msg.id !== this.pending.id) return;

    if (msg.type === "loading") {
      printConsole(`Téléchargement de ${msg.packages.join(", ")}… (une seule fois)\n`, "info");
    }
    if (msg.type === "started") {
      // Le chronomètre démarre seulement quand le code commence vraiment.
      this.pending.timer = setTimeout(() => this.timeout(), TIME_LIMIT_MS);
    }
    if (msg.type === "result") {
      clearTimeout(this.pending.timer);
      const { resolve } = this.pending;
      this.pending = null;
      resolve(msg);
    }
  },

  /** Lance du code. Renvoie une promesse du résultat { output, error, results }. */
  run(code, tests, packages) {
    return new Promise(resolve => {
      const id = this.nextId++;
      this.pending = { id, resolve, timer: null };
      this.worker.postMessage({ id, code, tests, packages });
    });
  },

  /** Trop long : on arrête le worker et on en relance un neuf. */
  timeout() {
    const { resolve } = this.pending;
    this.pending = null;
    this.worker.terminate();
    resolve({
      output: "",
      error: `Arrêté au bout de ${TIME_LIMIT_MS / 1000} secondes.\n→ Boucle infinie ? Vérifie que la condition de ton while finit par devenir fausse.`,
      results: [],
    });
    this.start();
  },
};

function setStatus(text, kind) {
  const el = document.getElementById("py-status");
  el.textContent = text;
  el.className = "py-status small" + (kind ? " is-" + kind : "");
}

function printConsole(text, cls) {
  const box = document.getElementById("console");
  const span = document.createElement("span");
  if (cls) span.className = cls;
  span.textContent = text; // textContent : le texte n'est jamais interprété comme du HTML
  box.appendChild(span);
}


/* =========================================================
   2. ÉDITEUR (CodeMirror 5)
   ========================================================= */
const editor = CodeMirror.fromTextArea(document.getElementById("editor"), {
  mode: "python",
  lineNumbers: true,
  indentUnit: 4,          // Python : 4 espaces par niveau
  tabSize: 4,
  matchBrackets: true,
  viewportMargin: Infinity, // l'éditeur grandit avec le code
  extraKeys: {
    // Tab insère 4 espaces (et pas un caractère tabulation).
    Tab: cm => cm.somethingSelected() ? cm.indentSelection("add") : cm.replaceSelection("    "),
    "Shift-Tab": cm => cm.indentSelection("subtract"),
    "Ctrl-Enter": () => execute(false),
    "Cmd-Enter": () => execute(false),
  },
});

// Enregistre ton code à chaque modification (après une petite pause).
let saveTimer = null;
let loadingLesson = false; // vrai pendant qu'on charge une leçon : rien à enregistrer

function saveCode(id, code) {
  Store.update("python", { codes: {}, done: {} }, p => {
    p.codes[id] = code;
    return p;
  });
}

let pendingSave = null; // { id, code } en attente d'enregistrement

/** Enregistre tout de suite ce qui est en attente. */
function flushSave() {
  clearTimeout(saveTimer);
  if (pendingSave) saveCode(pendingSave.id, pendingSave.code);
  pendingSave = null;
}

/* ---------- Barre de symboles ----------
   Pour les claviers sans pavé numérique (ou sur téléphone) :
   un clic insère le symbole à l'endroit du curseur.
   Pour ( ) [ ] { } et les guillemets, on insère la paire
   et on place le curseur au milieu : il ne reste qu'à écrire dedans.
   Si du texte est sélectionné, il est entouré par la paire. */
const SYMBOLS = [
  { t: "( )", open: "(", close: ")" }, { t: "[ ]", open: "[", close: "]" }, { t: "{ }", open: "{", close: "}" },
  { t: "\" \"", open: "\"", close: "\"", label: "guillemets" }, { t: "' '", open: "'", close: "'", label: "apostrophes" },
  { t: ":" }, { t: "=" }, { t: "==" }, { t: "!=" }, { t: "<" }, { t: ">" }, { t: "<=" }, { t: ">=" },
  { t: "+" }, { t: "-" }, { t: "*" }, { t: "/" }, { t: "//" }, { t: "%" }, { t: "**" },
  { t: "," }, { t: "." }, { t: "_" }, { t: "#" },
  { t: "⇥", ins: "    ", label: "tabulation (4 espaces)" },
  { t: "print()", open: "print(", close: ")" }
];
const symBar = document.getElementById("sym-bar");
symBar.innerHTML = SYMBOLS.map((s, i) =>
  `<button type="button" class="sym" data-i="${i}" aria-label="${Utils.escape(s.label || s.t)}">${Utils.escape(s.t)}</button>`).join("");
// mousedown + preventDefault : l'éditeur garde le focus (et le curseur) pendant le clic.
symBar.addEventListener("mousedown", e => { if (e.target.closest(".sym")) e.preventDefault(); });
symBar.addEventListener("click", e => {
  const b = e.target.closest(".sym");
  if (!b) return;
  const s = SYMBOLS[b.dataset.i];
  if (s.open) {
    const sel = editor.getSelection();
    editor.replaceSelection(s.open + sel + s.close);
    if (!sel) {   // curseur entre les deux
      const c = editor.getCursor();
      editor.setCursor({ line: c.line, ch: c.ch - s.close.length });
    }
  } else {
    const txt = s.ins || s.t;
    // Espaces autour des opérateurs, comme on l'écrit en Python (sauf . : , _ # qui se collent).
    const spaced = /^(=|==|!=|<|>|<=|>=|\+|-|\*|\/|\/\/|%|\*\*)$/.test(txt);
    const before = editor.getRange({ line: editor.getCursor().line, ch: Math.max(0, editor.getCursor().ch - 1) }, editor.getCursor());
    editor.replaceSelection(spaced ? (before === " " || before === "" ? "" : " ") + txt + " " : txt);
  }
  editor.focus();
});

editor.on("change", () => {
  if (loadingLesson) return;
  // On mémorise la leçon MAINTENANT : le code part toujours au bon endroit.
  pendingSave = { id: current.id, code: editor.getValue() };
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushSave, 500);
});

// Avant de quitter ou recharger la page : on n'attend pas la fin de la pause.
window.addEventListener("pagehide", flushSave);


/* =========================================================
   3. AFFICHAGE D'UNE LEÇON
   ========================================================= */
let current = LESSONS[0];

function progress() {
  return Store.get("python", { codes: {}, done: {} });
}

function renderNav() {
  const done = progress().done;
  const parts = [...new Set(LESSONS.map(l => l.part))];

  document.getElementById("lesson-list").innerHTML = parts.map(part => `
    <h3>${part}</h3>
    <ol>${LESSONS.filter(l => l.part === part).map(l => {
      const n = PYTHON_LESSONS.indexOf(l) + 1; // 0 pour le bac à sable
      return `<li><a href="#${l.id}"${l.id === current.id ? ' aria-current="page"' : ""}>
        <span class="lesson-num">${n ? String(n).padStart(2, "0") : "∞"}</span>
        <span>${l.title}</span>
        ${done[l.id] ? '<span class="lesson-done" title="Réussie">✓</span>' : ""}
      </a></li>`;
    }).join("")}</ol>`).join("") +
    `<p class="py-progress">${Object.keys(done).length} / ${PYTHON_LESSONS.length} leçons réussies</p>`;

  // Menu déroulant pour le téléphone.
  document.getElementById("lesson-select").innerHTML = LESSONS.map(l =>
    `<option value="${l.id}"${l.id === current.id ? " selected" : ""}>${done[l.id] ? "✓ " : ""}${l.title}</option>`
  ).join("");
}

function showLesson(id) {
  flushSave(); // le code de la leçon qu'on quitte est enregistré d'abord
  current = LESSONS.find(l => l.id === id) || LESSONS[0];
  const ex = current.exercise;
  const isSandbox = current === SANDBOX;

  const lesson = document.getElementById("lesson");
  lesson.innerHTML = `<h2>${current.title}</h2>${current.content}`;
  renderMath(lesson);

  document.getElementById("ex-label").textContent = isSandbox ? "Éditeur libre" : "Exercice";
  const prompt = document.getElementById("ex-prompt");
  prompt.innerHTML = ex.prompt;
  renderMath(prompt);

  // Pas de tests, d'indice ni de solution dans le bac à sable.
  ["check-btn", "hint-btn", "solution-btn"].forEach(b => (document.getElementById(b).hidden = isSandbox));

  // On reprend ton code s'il existe, sinon le code de départ.
  const saved = progress().codes[current.id];
  loadingLesson = true;
  editor.setValue(saved !== undefined ? saved : ex.starter);
  loadingLesson = false;
  editor.clearHistory(); // "annuler" ne doit pas revenir au code de la leçon précédente

  document.getElementById("console").textContent = "";
  document.getElementById("tests").innerHTML = "";
  document.getElementById("hint").hidden = true;

  renderNav();
}


/* =========================================================
   4. EXÉCUTER / VÉRIFIER
   ========================================================= */
let running = false;

async function execute(withTests) {
  if (running) return;
  if (!PyRunner.ready) {
    Utils.toast("Python se charge encore, patiente quelques secondes");
    return;
  }
  running = true;
  setStatus("Python : exécution…", "busy");
  document.getElementById("console").textContent = "";
  document.getElementById("tests").innerHTML = "";

  const tests = withTests ? current.exercise.tests : null;
  const res = await PyRunner.run(editor.getValue(), tests, current.packages);

  if (res.output) printConsole(res.output);
  if (res.error) printConsole((res.output ? "\n" : "") + res.error, "err");
  if (!res.output && !res.error) printConsole("(rien n'a été affiché : utilise print() pour voir un résultat)", "info");

  if (withTests) showTests(res);

  running = false;
  if (PyRunner.ready) setStatus("Python : prêt", "ready");
}

function showTests(res) {
  const ul = document.getElementById("tests");

  if (res.error) {
    ul.innerHTML = `<li class="ko"><span class="mark">✗</span><span>Le code s'arrête sur une erreur : corrige-la d'abord (voir la sortie).</span></li>`;
    return;
  }

  const passed = res.results.filter(r => r.ok).length;
  const total = res.results.length;

  ul.innerHTML = res.results.map(r => `
    <li class="${r.ok ? "ok" : "ko"}">
      <span class="mark">${r.ok ? "✓" : "✗"}</span>
      <span>${Utils.escape(r.desc)}${r.error ? `<span class="detail">${Utils.escape(r.error)}</span>` : ""}</span>
    </li>`).join("") +
    `<li class="tests-summary">${passed === total ? "Bravo, tous les tests passent !" : `${passed} / ${total} tests réussis`}</li>`;

  if (passed === total && total > 0) {
    const firstTime = !progress().done[current.id];
    Store.update("python", { codes: {}, done: {} }, p => {
      p.done[current.id] = p.done[current.id] || Utils.dayKey();
      return p;
    });
    renderNav();
    Work.credit("python:" + current.id, { subject: "python", minutes: Work.CREDIT.python, title: current.title });
    if (firstTime) Utils.toast("Leçon réussie ✓");
  }
}


/* =========================================================
   5. BOUTONS ET NAVIGATION
   ========================================================= */
document.getElementById("run-btn").addEventListener("click", () => execute(false));
document.getElementById("check-btn").addEventListener("click", () => execute(true));

document.getElementById("hint-btn").addEventListener("click", () => {
  const box = document.getElementById("hint");
  box.textContent = "Indice : " + current.exercise.hint;
  box.hidden = !box.hidden;
});

document.getElementById("solution-btn").addEventListener("click", () => {
  if (!confirm("Remplacer ton code par la solution ? (Essaie encore un peu avant, avec l'indice !)")) return;
  editor.setValue(current.exercise.solution);
});

document.getElementById("reset-btn").addEventListener("click", () => {
  if (!confirm("Effacer ton code et revenir au code de départ ?")) return;
  editor.setValue(current.exercise.starter);
});

document.getElementById("lesson-select").addEventListener("change", e => {
  location.hash = e.target.value;
});

// Changement d'adresse (#py-05) → on affiche la leçon.
window.addEventListener("hashchange", () => showLesson(location.hash.slice(1)));

// Les couleurs de l'éditeur dépendent du thème : on le redessine quand il change.
document.addEventListener("themechange", () => editor.refresh());


/* ---------- Démarrage ---------- */
showLesson(location.hash.slice(1) || LESSONS[0].id);
PyRunner.start();
