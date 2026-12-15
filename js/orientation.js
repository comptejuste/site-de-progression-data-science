/* =========================================================
   orientation.js — comparaison des prépas, brouillon de
   spécialités, liste de tâches par année
   ---------------------------------------------------------
   Section "orientation" du stockage :
     done   : { "s-pp": "2026-12-16" }   tâches cochées (et quand)
     custom : [{ id, year, text }]        tes propres tâches
     specs  : ["Mathématiques", "SES", ...] ton brouillon de spécialités
     tab    : "seconde"                   dernière année ouverte
   ========================================================= */

const ORI_DEFAULT = { done: {}, custom: [], specs: [], tab: "seconde" };
const oriData = () => Store.get("orientation", ORI_DEFAULT);
const oriUpdate = fn => Store.update("orientation", ORI_DEFAULT, fn);


/* =========================================================
   1. TABLEAU ECG / B/L
   ========================================================= */
function renderCompare() {
  const rows = [
    ["Ce qu'on y étudie", "content"],
    ["Au lycée", "lycee"],
    ["Vers l'ENSAE", "ensae"],
    ["Vers l'ENSAI", "ensai"],
    ["Autres débouchés", "other"]
  ];
  const [ecg, bl] = ORIENTATION_PREPAS;
  const mark = text => text.startsWith("Oui") ? "yes" : text.startsWith("Non") ? "no" : "";
  document.getElementById("compare").innerHTML = `
    <thead><tr><th></th>
      <th>${ecg.name}<span class="sub">${ecg.full}</span></th>
      <th>${bl.name}<span class="sub">${bl.full}</span></th></tr></thead>
    <tbody>${rows.map(([label, key]) => `
      <tr><th scope="row">${label}</th>
        <td class="${mark(ecg[key])}">${ecg[key]}</td>
        <td class="${mark(bl[key])}">${bl[key]}</td></tr>`).join("")}
    </tbody>`;
}


/* =========================================================
   2. BROUILLON DE SPÉCIALITÉS
   On donne un avis simple, règle par règle, avec la raison.
   ========================================================= */
function specAdvice(specs) {
  const has = s => specs.includes(s);
  const out = []; // { level: "good" | "warn" | "bad" | "info", text }

  if (specs.length < 3) {
    out.push({ level: "info", text: `Encore ${3 - specs.length} spécialité${specs.length === 2 ? "" : "s"} à choisir (il en faut 3 en première).` });
  }
  if (has("Mathématiques")) {
    out.push({ level: "good", text: "Maths : indispensable pour ECG comme pour B/L. Tu la garderas en terminale, avec l'option maths expertes." });
  } else if (specs.length) {
    out.push({ level: "bad", text: "Sans spécialité maths en première, la prépa B/L est fermée et l'ECG presque impossible. C'est la seule spécialité vraiment obligatoire pour ton projet." });
  }
  if (has("SES") || has("HGGSP")) {
    out.push({ level: "good", text: `${has("SES") ? "SES" : "HGGSP"} : exactement ce que recommandent les prépas ECG et B/L comme deuxième spécialité.` });
  } else if (specs.length >= 2) {
    out.push({ level: "warn", text: "Il manque SES ou HGGSP : les prépas ECG et B/L les recommandent toutes les deux en plus des maths." });
  }
  if (has("SES") && has("HGGSP")) {
    out.push({ level: "info", text: "SES + HGGSP : très cohérent. En terminale, garde maths + SES (plus proche de l'économie de l'ENSAE)." });
  }
  if (has("NSI")) {
    out.push({ level: "info", text: "NSI : utile pour la data, mais aucune des deux prépas ne la demande. Bon choix de 3e spécialité si elle te plaît, à abandonner en terminale." });
  }
  if (has("Physique-chimie") || has("SVT") || has("Sciences de l'ingénieur")) {
    out.push({ level: "info", text: "Une spécialité scientifique en plus ne ferme rien, mais elle ne sert pas pour ECG ou B/L : tu l'abandonneras en terminale." });
  }
  if (specs.length === 3 && has("Mathématiques") && (has("SES") || has("HGGSP"))) {
    out.unshift({ level: "good", text: "Combinaison cohérente : elle garde ouvertes la prépa ECG maths approfondies et la prépa B/L." });
  }
  return out;
}

function renderSpecs() {
  const chosen = oriData().specs;
  const full = 3 <= chosen.length;
  document.getElementById("spec-grid").innerHTML = ORIENTATION_SPECS.map(s => {
    const on = chosen.includes(s);
    const title = ORIENTATION_SPEC_NAMES[s] ? ` title="${ORIENTATION_SPEC_NAMES[s]}"` : "";
    return `<label class="spec${on ? " on" : ""}"${title}>
      <input type="checkbox" value="${s}"${on ? " checked" : ""}${!on && full ? " disabled" : ""}>
      <span>${s}</span></label>`;
  }).join("");

  const icons = { good: "✓", warn: "!", bad: "✕", info: "→" };
  document.getElementById("spec-verdict").innerHTML = chosen.length
    ? `<ul>${specAdvice(chosen).map(a => `<li class="${a.level}"><span class="icon" aria-hidden="true">${icons[a.level]}</span>${a.text}</li>`).join("")}</ul>`
    : `<p class="hint">Suggestion : Mathématiques + SES + une troisième qui te plaît (HGGSP pour le côté éco-politique, NSI pour le côté informatique).</p>`;
}

document.getElementById("spec-grid").addEventListener("change", e => {
  const s = e.target.value;
  oriUpdate(d => ({
    ...d,
    specs: e.target.checked ? [...d.specs, s].slice(0, 3) : d.specs.filter(x => x !== s)
  }));
  renderSpecs();
});


/* =========================================================
   3. LISTE À COCHER PAR ANNÉE
   ========================================================= */
function itemsOf(year) {
  const base = ORIENTATION_TODO.find(y => y.year === year).items;
  const custom = oriData().custom.filter(c => c.year === year).map(c => ({ ...c, custom: true }));
  return [...base, ...custom];
}

function renderTodo() {
  const data = oriData();
  const tab = ORIENTATION_TODO.some(y => y.year === data.tab) ? data.tab : "seconde";

  // Onglets avec l'avancement de chaque année
  document.getElementById("todo-tabs").innerHTML = ORIENTATION_TODO.map(y => {
    const items = itemsOf(y.year);
    const n = items.filter(i => data.done[i.id]).length;
    return `<button type="button" class="tab" role="tab" data-year="${y.year}" aria-selected="${y.year === tab}">
      ${y.title} <span class="badge${n === items.length ? " badge-accent" : ""}">${n}/${items.length}</span></button>`;
  }).join("");

  const all = ORIENTATION_TODO.flatMap(y => itemsOf(y.year));
  document.getElementById("todo-total").textContent = `${all.filter(i => data.done[i.id]).length} / ${all.length} au total`;

  document.getElementById("todo-list").innerHTML = itemsOf(tab).map(i => {
    const done = data.done[i.id];
    return `<li class="${done ? "done" : ""}">
      <label>
        <input type="checkbox" data-id="${i.id}"${done ? " checked" : ""}>
        <span>${Utils.escape(i.text)}${done ? `<span class="done-date">fait le ${Utils.parseDay(done).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" })}</span>` : ""}</span>
      </label>
      ${i.custom ? `<button class="btn btn-icon btn-ghost" data-del="${i.id}" aria-label="Supprimer cette tâche">×</button>` : ""}
    </li>`;
  }).join("");
}

document.getElementById("todo-tabs").addEventListener("click", e => {
  const btn = e.target.closest("[data-year]");
  if (!btn) return;
  oriUpdate(d => ({ ...d, tab: btn.dataset.year }));
  renderTodo();
});

document.getElementById("todo-list").addEventListener("change", e => {
  const id = e.target.dataset.id;
  if (!id) return;
  oriUpdate(d => {
    const done = { ...d.done };
    if (e.target.checked) done[id] = Utils.dayKey(); else delete done[id];
    return { ...d, done };
  });
  renderTodo();
});

document.getElementById("todo-list").addEventListener("click", e => {
  const id = e.target.dataset.del;
  if (!id) return;
  oriUpdate(d => {
    const done = { ...d.done };
    delete done[id];
    return { ...d, done, custom: d.custom.filter(c => c.id !== id) };
  });
  renderTodo();
});

document.getElementById("todo-form").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("todo-new");
  const text = input.value.trim();
  if (!text) return;
  oriUpdate(d => ({ ...d, custom: [...d.custom, { id: "u-" + Utils.uid(), year: d.tab || "seconde", text }] }));
  input.value = "";
  renderTodo();
});


/* =========================================================
   4. SOURCES
   ========================================================= */
document.getElementById("sources").innerHTML = ORIENTATION_SOURCES
  .map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.name} ↗</a></li>`).join("");

renderCompare();
renderSpecs();
renderTodo();
