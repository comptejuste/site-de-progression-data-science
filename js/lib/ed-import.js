/* =========================================================
   ed-import.js — lire les notes sur une capture d'École Directe
   ---------------------------------------------------------
   Pas d'IA en ligne, pas de clé : tout se passe dans le navigateur.

   1. On repère le tableau grâce à ses traits gris (les bordures
      des cases), au pixel près. Ça marche quels que soient les
      onglets ouverts, le zoom ou le nombre de notes.
   2. On découpe chaque case et on la fait lire par Tesseract.js,
      un logiciel de lecture de texte dans les images (OCR), chargé
      seulement quand on importe une capture.
      - case "Disciplines" : lecture du texte (nom de la matière) ;
      - case "Evaluations" : on ne la lit pas d'un bloc. On repère
        d'abord chaque chiffre (taches d'encre) et sa position :
          gros, sur la ligne      → la note          8,5
          plus petit, plus bas    → "sur combien"    /10
          plus petit, plus haut   → le coefficient   (0.5)
        Puis on fait lire chaque petit morceau séparément, deux fois,
        à deux tailles. Si les deux lectures diffèrent, la note est
        signalée « à vérifier ».
   3. On assemble : 8,5 + /10 + (0.5) → 8,5 sur 10, coefficient 0,5.

   Rien n'est enregistré ici : notes.js affiche un tableau de
   vérification et c'est toi qui valides.
   ========================================================= */

const EDImport = (function () {
  const TESSERACT_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@6/dist/tesseract.min.js";
  const LANG_PATH = "https://cdn.jsdelivr.net/npm/@tesseract.js-data/fra/4.0.0_best_int";

  /* ---------- Chargement de Tesseract (une seule fois) ---------- */

  let workersPromise = null;
  function loadScript(url) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = url; s.onload = resolve;
      s.onerror = () => reject(new Error("Impossible de charger l'outil de lecture (connexion internet ?)."));
      document.head.appendChild(s);
    });
  }
  function workers() {
    if (!workersPromise) {
      workersPromise = (async () => {
        if (!window.Tesseract) await loadScript(TESSERACT_URL);
        const opts = { langPath: LANG_PATH };
        const text = await Tesseract.createWorker("fra", 1, opts);
        await text.setParameters({ tessedit_pageseg_mode: "6" });
        const digits = await Tesseract.createWorker("fra", 1, opts);
        await digits.setParameters({ tessedit_char_whitelist: "0123456789,./()", tessedit_pageseg_mode: "7" });
        return { text, digits };
      })().catch(err => { workersPromise = null; throw err; });
    }
    return workersPromise;
  }

  /* ---------- Image → pixels ---------- */

  function loadImage(blob) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(img.src); resolve(img); };
      img.onerror = () => reject(new Error("Ce fichier n'est pas une image lisible."));
      img.src = URL.createObjectURL(blob);
    });
  }

  function pixels(img) {
    const c = document.createElement("canvas");
    c.width = img.naturalWidth; c.height = img.naturalHeight;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.drawImage(img, 0, 0);
    return { canvas: c, data: g.getImageData(0, 0, c.width, c.height).data, W: c.width, H: c.height };
  }

  /* ---------- 1. Trouver le tableau ---------- */

  // Gris clair et neutre = bordure de case ou fond d'en-tête (pas le blanc du fond, pas le texte).
  function isGray(px, x, y) {
    const i = (y * px.W + x) * 4, r = px.data[i], g = px.data[i + 1], b = px.data[i + 2];
    const s = r + g + b;
    return s > 450 && s < 741 && Math.max(r, g, b) - Math.min(r, g, b) < 25;
  }
  function isInk(px, x, y) {
    const i = (y * px.W + x) * 4;
    return px.data[i] + px.data[i + 1] + px.data[i + 2] < 400;
  }

  function findGrid(px) {
    // Traits verticaux : pour chaque colonne de pixels, la plus longue suite de gris.
    const cols = [];
    for (let x = 0; x < px.W; x++) {
      let run = 0, best = 0, bestEnd = 0;
      for (let y = 0; y < px.H; y++) {
        if (isGray(px, x, y)) { run++; if (run > best) { best = run; bestEnd = y; } } else run = 0;
      }
      if (best > px.H * 0.12 && best > 80) cols.push({ x, y0: bestEnd - best + 1, y1: bestEnd });
    }
    // Regrouper les colonnes voisines (un trait peut faire 2 pixels de large)…
    const lines = [];
    cols.forEach(c => {
      const last = lines[lines.length - 1];
      if (last && c.x - last.x1 <= 2) { last.x1 = c.x; } else lines.push({ x0: c.x, x1: c.x, y0: c.y0, y1: c.y1 });
    });
    // …puis garder les traits qui ont la même hauteur : ce sont ceux du tableau
    // (la barre de défilement ou le bord de la page n'ont pas la même).
    let best = [];
    lines.forEach(a => {
      const group = lines.filter(b => Math.abs(a.y0 - b.y0) < 12 && Math.abs(a.y1 - b.y1) < 12);
      if (group.length > best.length) best = group;
    });
    if (best.length < 2) return null;
    const vx = best.map(l => Math.round((l.x0 + l.x1) / 2));
    const top = Math.min(...best.map(l => l.y0)), bottom = Math.max(...best.map(l => l.y1));

    // Traits horizontaux : une ligne de pixels grise entre le premier et le dernier trait vertical.
    const xa = vx[0] + 3, xb = vx[vx.length - 1] - 3;
    const hy = [];
    for (let y = top; y <= bottom; y++) {
      let gray = 0, n = 0;
      for (let x = xa; x <= xb; x += 3) { n++; if (isGray(px, x, y)) gray++; }
      if (gray / n > 0.93) hy.push(y);
    }
    // Bandes : un trait fin (1–3 px) ou le fond gris de l'en-tête (plus épais).
    const bands = [];
    hy.forEach(y => {
      const last = bands[bands.length - 1];
      if (last && y - last.y1 <= 1) last.y1 = y; else bands.push({ y0: y, y1: y });
    });
    // Bords gauche et droit du tableau : on suit un trait horizontal fin vers l'extérieur.
    const thin = bands.find(b => b.y1 - b.y0 < 4) || bands[0];
    let left = vx[0], right = vx[vx.length - 1];
    if (thin) {
      const y = thin.y0;
      while (left > 1 && isGray(px, left - 1, y)) left--;
      while (right < px.W - 2 && isGray(px, right + 1, y)) right++;
    }
    const xs = [left, ...vx, right].filter((x, i, a) => i === 0 || x - a[i - 1] > 10);

    // Rangées = espaces entre deux bandes.
    const header = bands.find(b => b.y1 - b.y0 >= 6) || null;
    const edges = [{ y0: top, y1: top }, ...bands, { y0: bottom, y1: bottom }];
    const rows = [];
    for (let i = 0; i < edges.length - 1; i++) {
      const y0 = edges[i].y1 + 1, y1 = edges[i + 1].y0 - 1;
      if (y1 - y0 >= 12) rows.push({ y0, y1 });
    }
    return { xs, rows, header };
  }

  /* ---------- 2. Découper et lire une case ---------- */

  // Copie d'une zone, agrandie k fois, en noir et blanc (Tesseract lit mieux).
  function crop(px, x0, y0, x1, y1, k) {
    const w = x1 - x0, h = y1 - y0, pad = 8;
    const c = document.createElement("canvas");
    c.width = (w + 2 * pad) * k; c.height = (h + 2 * pad) * k;
    const g = c.getContext("2d", { willReadFrequently: true });
    g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
    g.imageSmoothingQuality = "high";
    g.drawImage(px.canvas, x0, y0, w, h, pad * k, pad * k, w * k, h * k);
    const d = g.getImageData(0, 0, c.width, c.height), a = d.data;
    for (let i = 0; i < a.length; i += 4) {
      const v = 0.3 * a[i] + 0.59 * a[i + 1] + 0.11 * a[i + 2] < 150 ? 0 : 255;
      a[i] = a[i + 1] = a[i + 2] = v;
    }
    g.putImageData(d, 0, 0);
    return c;
  }

  // Où commence l'encre dans la case (pour reconnaître les sous-lignes alignées à droite),
  // et combien il y en a (une case vide n'est pas lue).
  function ink(px, x0, y0, x1, y1) {
    let count = 0, first = null;
    for (let x = x0; x < x1; x++) {
      for (let y = y0; y < y1; y += 1) {
        if (isInk(px, x, y)) { count++; if (first === null) first = x; }
      }
    }
    return { count, first };
  }


  /* ---------- Case "Evaluations" : taches d'encre → morceaux ---------- */

  // Taches d'encre (composantes connexes) d'une zone. Coordonnées dans l'image.
  function blobs(px, x0, y0, x1, y1) {
    const W = x1 - x0, H = y1 - y0, seen = new Uint8Array(W * H), out = [];
    const inkAt = (x, y) => isInk(px, x0 + x, y0 + y);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (seen[y * W + x] || !inkAt(x, y)) continue;
      const b = { x0: x, x1: x, y0: y, y1: y, n: 0 }, stack = [x, y];
      seen[y * W + x] = 1;
      while (stack.length) {
        const cy = stack.pop(), cx = stack.pop();
        b.n++;
        if (cx < b.x0) b.x0 = cx; if (cx > b.x1) b.x1 = cx;
        if (cy < b.y0) b.y0 = cy; if (cy > b.y1) b.y1 = cy;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const nx = cx + dx, ny = cy + dy;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen[ny * W + nx] || !inkAt(nx, ny)) continue;
          seen[ny * W + nx] = 1; stack.push(nx, ny);
        }
      }
      out.push({ x0: b.x0 + x0, x1: b.x1 + x0, y0: b.y0 + y0, y1: b.y1 + y0, n: b.n });
    }
    return out.sort((a, b) => a.x0 - b.x0);
  }

  // Si la case contient plusieurs lignes de notes, on la coupe en bandes.
  function textLines(px, x0, y0, x1, y1) {
    const filled = [];
    for (let y = y0; y < y1; y++) {
      let n = 0;
      for (let x = x0; x < x1; x++) if (isInk(px, x, y)) { n++; break; }
      filled.push(n > 0);
    }
    const lines = [];
    let start = null;
    filled.forEach((f, i) => {
      if (f && start === null) start = i;
      if ((!f || i === filled.length - 1) && start !== null) {
        const end = f ? i : i - 1;
        const last = lines[lines.length - 1];
        if (last && start - last.y1 + y0 <= 2) last.y1 = end + y0;     // trou de 1 px : même ligne
        else lines.push({ y0: start + y0, y1: end + y0 });
        start = null;
      }
    });
    return lines.filter(l => l.y1 - l.y0 >= 5);
  }

  // Classe chaque tache : "main" (la note), "sub" (/10) ou "sup" (coefficient),
  // puis regroupe les taches voisines de même classe en morceaux.
  function tokens(raw) {
    // Un trait fin peut être coupé en plusieurs taches : on recolle celles qui se chevauchent
    // en x, et les petits bouts collés l'un à l'autre (une barre "/" écrite en gris clair).
    const bl = [];
    const bit = b => b.x1 - b.x0 <= 2 && b.y1 - b.y0 <= 3;
    raw.forEach(b => {
      const last = bl[bl.length - 1];
      if (last && ((b.x0 <= last.x1 && b.x1 >= last.x0) || (bit(b) && last.bit && b.x0 <= last.x1 + 1))) {
        last.x0 = Math.min(last.x0, b.x0); last.x1 = Math.max(last.x1, b.x1);
        last.y0 = Math.min(last.y0, b.y0); last.y1 = Math.max(last.y1, b.y1);
        last.bit = last.bit && bit(b);
      } else bl.push({ ...b, bit: bit(b) });
    });
    const W = b => b.x1 - b.x0 + 1, H = b => b.y1 - b.y0 + 1;
    const big = bl.filter(b => W(b) >= 3 && H(b) >= 5);
    if (!big.length) return [];
    const mode = arr => { const m = new Map(); arr.forEach(v => m.set(v, (m.get(v) || 0) + 1));
      return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0][0]; };
    // Ligne de base B des notes, et hauteur hm de leurs chiffres.
    const maxH = Math.max(...big.map(H));
    // (on écarte les traits fins / ( ) qui fausseraient la ligne de base)
    const wide = big.filter(b => W(b) > maxH * 0.4);
    const B = mode((wide.length ? wide : big).filter(b => H(b) >= maxH * 0.8).map(b => b.y1));
    const onBase = big.filter(b => Math.abs(b.y1 - B) <= 1 && W(b) > maxH * 0.4).map(H);
    const hm = onBase.length ? mode(onBase) : maxH;
    const step = Math.max(1.5, 0.15 * hm);
    const tiny = b => W(b) <= Math.max(3, hm * 0.4) && H(b) <= Math.max(4, hm * 0.6);   // virgule, point
    const thin = b => W(b) <= 0.5 * hm && H(b) >= 0.9 * hm;                                 // / ( )
    let prev = null;
    bl.forEach(b => {
      b.tiny = tiny(b); b.thin = !b.tiny && thin(b);
      if (b.tiny) b.cls = prev ? prev.cls : "main";
      else if (b.y1 >= B + step) b.cls = "sub";
      else if (b.y1 <= B - step) b.cls = "sup";
      else b.cls = "main";
      prev = b;
    });
    const out = [];
    bl.forEach(b => {
      const t = out[out.length - 1];
      // Une barre "/" ouvre toujours un nouveau "sur combien".
      const opensSub = b.cls === "sub" && b.thin;
      if (t && t.cls === b.cls && !opensSub && b.x0 - t.x1 <= 0.6 * hm) {
        t.x1 = Math.max(t.x1, b.x1); t.y0 = Math.min(t.y0, b.y0); t.y1 = Math.max(t.y1, b.y1); t.blobs.push(b);
      } else out.push({ cls: b.cls, x0: b.x0, x1: b.x1, y0: b.y0, y1: b.y1, blobs: [b] });
    });
    return out;
  }

  // Lit un morceau. On ne fait lire que les chiffres (sans / ni parenthèses),
  // deux fois à deux tailles ; la virgule est placée d'après sa position sur l'image.
  async function readToken(worker, px, t) {
    const digitsBl = t.blobs.filter(b => !b.thin && !b.tiny);
    const res = { value: NaN, ns: false, doubt: true };
    if (!digitsBl.length) return res;
    res.ns = t.cls === "main" && t.blobs[0].thin;              // "(12)" : note non significative
    const x0 = Math.min(...digitsBl.map(b => b.x0)), x1 = Math.max(...digitsBl.map(b => b.x1));
    const y0 = Math.min(...digitsBl.map(b => b.y0)), y1 = Math.max(...digitsBl.map(b => b.y1));
    const h = y1 - y0 + 1, reads = [];
    for (const target of [34, 46]) {
      const k = Math.max(2, Math.round(target / h));
      const r = await worker.recognize(crop(px, x0 - 2, y0 - 2, x1 + 3, y1 + 3, k));
      reads.push(r.data.text.replace(/[^\d]/g, ""));
    }
    // Position de la virgule : nombre de chiffres (taches) à sa gauche.
    const sep = t.blobs.find(b => b.tiny && b.x0 > x0 && b.x1 < x1);
    const left = sep ? digitsBl.filter(b => b.x1 < sep.x0).length : 0;
    const withSep = d => (sep && left > 0 && left < d.length) ? d.slice(0, left) + "." + d.slice(left) : d;
    let a = reads[0], b = reads[1];
    // Lecture ratée (souvent un chiffre seul) : on relit chiffre par chiffre, en mode "un caractère".
    if (a.length !== digitsBl.length && b.length !== digitsBl.length) {
      await worker.setParameters({ tessedit_pageseg_mode: "10" });
      let one = "";
      for (const bl of digitsBl) {
        const k = Math.max(3, Math.round(46 / (bl.y1 - bl.y0 + 1)));
        one += (await worker.recognize(crop(px, bl.x0 - 3, bl.y0 - 3, bl.x1 + 4, bl.y1 + 4, k))).data.text.replace(/[^\d]/g, "");
      }
      await worker.setParameters({ tessedit_pageseg_mode: "7" });
      if (one.length === digitsBl.length) a = b = one;
    }
    const d = a === b ? a : (a.length === digitsBl.length ? a : b);
    res.doubt = a !== b || !d;
    res.value = d ? Number(withSep(d)) : NaN;
    if (sep && digitsBl.length !== d.length) res.doubt = true;  // une tache = plusieurs chiffres collés ?
    return res;
  }

  async function readEvaluations(worker, px, x0, y0, x1, y1) {
    const grades = [];
    for (const line of textLines(px, x0, y0, x1, y1)) {
      for (const t of tokens(blobs(px, x0, line.y0, x1, line.y1 + 1))) {
        const r = await readToken(worker, px, t);
        if (t.cls === "main") {
          grades.push({ value: r.value, outOf: 20, coef: 1, ns: r.ns, doubt: r.doubt });
          continue;
        }
        const g = grades[grades.length - 1];
        if (!g) continue;
        if (r.doubt) g.doubt = true;
        if (t.cls === "sub") {
          if (Number.isInteger(r.value) && r.value > 0) g.outOf = r.value; else g.doubt = true;
        } else {
          const c = r.value > 0 && r.value <= 10 ? r.value : fixCoef(String(r.value));
          if (c) g.coef = c; else g.doubt = true;
        }
      }
    }
    grades.forEach(g => { if (!(g.value >= 0) || g.value > g.outOf) g.doubt = true; });
    return grades;
  }

  /* ---------- 3. Texte → notes ---------- */

  const num = s => Number(String(s).replace(",", "."));

  // Le petit coefficient est parfois lu sans son point : "15" → 1,5 ; "025" → 0,25.
  function fixCoef(s) {
    if (!s) return null;
    s = s.replace(",", ".");
    if (!s.includes(".") && s.length >= 2) s = s[0] === "0" ? "0." + s.slice(1) : s[0] + "." + s.slice(1);
    const v = Number(s);
    return v > 0 && v <= 10 ? v : null;
  }

  /* ---------- Matières : nom École Directe → matière du carnet ---------- */

  const plain = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();

  // Nom propre de la matière : on enlève le nom du prof (Mme X, M. Y).
  function cleanName(raw) {
    const tokens = raw.replace(/\s+/g, " ").trim().split(" ");
    const keep = [];
    for (const t of tokens) {
      const letters = t.replace(/[^A-Za-z]/g, "");
      // "M.", "Mme"… (même mal lus) ou un symbole isolé : c'est le début du nom du prof.
      if (/^(M|MM|MME|MMES|MLLE|MR|ME|LIME)$/i.test(letters) || /[a-z]/.test(t) || (!letters && !/^[&\d]+$/.test(t))) break;
      keep.push(t);
    }
    return (keep.join(" ") || raw).replace(/[^A-Za-zÀ-ÿ0-9 .&'-]/g, "").trim();
  }

  // Règles : un mot-clé du nom École Directe → matières possibles du carnet,
  // de la plus précise à la plus générale. La première qui existe dans ta liste gagne ;
  // si aucune n'existe, on propose de créer la première.
  const LANG = /ESPAGNOL|ALLEMAND|ITALIEN|PORTUGAIS|CHINOIS|ARABE|RUSSE|LATIN|GREC/;
  const RULES = [
    [/SECTION|EURO|DNL/, ["Anglais section", "Section européenne", "DNL"]],
    [/ANGLAIS/, ["Anglais", "LVA"]],
    [LANG, m => [m[0][0] + m[0].slice(1).toLowerCase(), "LVB", "LV2"]],
    [/LV2|LVB/, ["LVB", "LV2"]],
    [/PHILO/, ["Philosophie"]],
    [/FRAN/, ["Français"]],
    [/HIST|GEO/, ["Histoire-géographie"]],
    [/MATH/, ["Mathématiques", "Maths"]],
    [/PHYSIQUE.?CHIM|PHYS.?CHIM/, ["Physique-chimie"]],
    [/VIE|TERRE|SVT/, ["SVT"]],
    [/ECONO|SES/, ["SES"]],
    [/NUMERIQ|SNT/, ["SNT"]],
    [/MORAL|CIVIQ|EMC/, ["EMC"]],
    [/ED.?PHYS|SPORT|EPS/, ["EPS"]],
    [/ENS.*SCIENTIF/, ["Enseignement scientifique"]],
  ];
  function guessSubject(edName, subjects, memory) {
    if (memory && memory[edName] && subjects.includes(memory[edName])) return memory[edName];
    const p = plain(edName);
    for (const [re, names] of RULES) {
      const m = p.match(re);
      if (!m) continue;
      const list = typeof names === "function" ? names(m) : names;
      for (const n of list) {
        const found = subjects.find(s => plain(s) === plain(n));
        if (found) return found;
      }
      return list[0];
    }
    return subjects.find(s => plain(s).length >= 3 && p.includes(plain(s))) || edName;
  }

  /* ---------- Tout ensemble ---------- */

  async function read(blob, onProgress = () => {}) {
    onProgress("Chargement de l'outil de lecture (la première fois, quelques secondes)…");
    const img = await loadImage(blob);
    const px = pixels(img);
    const grid = findGrid(px);
    if (!grid) throw new Error("Je ne trouve pas le tableau des notes sur cette image. Fais la capture de la page « Notes », onglet « Evaluations », sur ordinateur.");
    const { text, digits } = await workers();

    // Quelle colonne est quoi ? On lit l'en-tête s'il est visible.
    const cells = grid.xs.slice(0, -1).map((x, i) => ({ x0: x, x1: grid.xs[i + 1] }));
    let nameCol = 0, avgCol = cells.length >= 3 ? 1 : -1, evalCol = -1;
    if (grid.header) {
      const h = grid.header;
      for (let i = 0; i < cells.length; i++) {
        const c = cells[i];
        const t = plain((await text.recognize(crop(px, c.x0 + 2, h.y0, c.x1 - 2, h.y1 + 1, 2))).data.text);
        if (/DISCIP/.test(t)) nameCol = i;
        else if (/MOYEN/.test(t)) avgCol = i;
        else if (/VALUAT|DEVOIR|NOTES/.test(t)) evalCol = i;
      }
    }
    if (evalCol < 0) {   // sinon : la colonne la plus large après les moyennes
      evalCol = cells.map((c, i) => ({ i, w: c.x1 - c.x0 })).filter(c => c.i > Math.max(nameCol, avgCol))
        .sort((a, b) => b.w - a.w)[0]?.i ?? cells.length - 1;
    }
    const N = cells[nameCol], A = avgCol >= 0 ? cells[avgCol] : null, E = cells[evalCol];

    const rows = [];
    let parent = null;
    for (let r = 0; r < grid.rows.length; r++) {
      onProgress(`Lecture de la ligne ${r + 1} sur ${grid.rows.length}…`);
      const { y0, y1 } = grid.rows[r];
      const nameInk = ink(px, N.x0 + 2, y0, N.x1 - 2, y1);
      if (nameInk.count < 15) continue;
      const rawName = (await text.recognize(crop(px, N.x0 + 2, y0, N.x1 - 2, y1 + 1, 2))).data.text;
      if (/discipline/i.test(rawName)) continue;               // l'en-tête lui-même
      // Sous-ligne ("Expression écrite") : alignée à droite dans sa case.
      const isSub = nameInk.first - N.x0 > (N.x1 - N.x0) * 0.3 && parent;
      const name = isSub ? rawName.replace(/\s+/g, " ").trim() : cleanName(rawName);
      if (!isSub) parent = name;

      let grades = [];
      if (ink(px, E.x0 + 2, y0, E.x1 - 2, y1).count > 8) {
        grades = await readEvaluations(digits, px, E.x0 + 2, y0, E.x1 - 2, y1);
      }
      let average = null;
      if (A && ink(px, A.x0 + 2, y0, A.x1 - 2, y1).count > 8) {
        const t = (await digits.recognize(crop(px, A.x0 + 2, y0, A.x1 - 2, y1 + 1, 3))).data.text.trim();
        if (/^\d{1,2}([.,]\d{1,2})?$/.test(t)) average = num(t);
      }
      rows.push({ edName: isSub ? parent : name, part: isSub ? name : "", grades, average });
    }
    return rows;
  }

  // _test : outils internes, utilisés seulement par les tests.
  return { read, guessSubject, _test: { loadImage, pixels, findGrid, blobs, tokens, textLines, readToken, workers } };
})();
