/* =========================================================
   dictee.js — un bouton micro dans chaque champ de texte
   ---------------------------------------------------------
   On parle, le texte s'écrit dans le champ. On utilise la
   reconnaissance vocale intégrée au navigateur (Web Speech API).

   À savoir :
   - Ça marche dans Chrome, Edge et Safari. Firefox ne la propose
     pas : dans ce cas, aucun bouton n'apparaît.
   - Dans Chrome, le son est envoyé aux serveurs de Google pour
     être transformé en texte. Rien n'est enregistré dans le carnet.
   - Il faut que la page soit servie en http(s) (GitHub Pages ou
     le petit serveur local), pas ouverte en file://.

   Quels champs ? Tous les <textarea> et <input type="text">,
   sauf ceux qui portent data-no-dictee (éditeur de code, réponses
   de maths) et les champs de nombres (inputmode="decimal").
   La langue vient de l'attribut lang du champ (lang="en" pour
   un mot anglais), sinon c'est le français.
   ========================================================= */

const Dictee = (function () {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const SELECTOR = 'textarea:not([data-no-dictee]), input[type="text"]:not([data-no-dictee]):not([inputmode="decimal"])';

  // Android répète des morceaux de phrase en mode continu :
  // là-bas, on s'arrête après chaque phrase (un clic = une phrase).
  const CONTINUOUS = !/Android/i.test(navigator.userAgent);

  // La reconnaissance du navigateur ne met pas la ponctuation.
  // On peut la dicter : « virgule », « point », « à la ligne »…
  // Les expressions les plus longues d'abord, pour que
  // « point d'interrogation » ne devienne pas « . d'interrogation ».
  const PONCTUATION_FR = [
    [/\s*point d'interrogation/gi, " ?"],
    [/\s*point d'exclamation/gi, " !"],
    [/\s*points de suspension/gi, "…"],
    [/\s*deux points/gi, " :"],
    [/\s*point[- ]virgule/gi, " ;"],
    [/\s*virgule/gi, ","],
    [/\s*à la ligne\s*/gi, "\n"],
    [/\s*nouveau paragraphe\s*/gi, "\n\n"],
    [/\s*point\b/gi, "."],
  ];

  let rec = null;      // la reconnaissance en cours (une seule à la fois)
  let field = null;    // le champ qui reçoit le texte
  let button = null;   // le bouton qui l'a lancée
  let live = null;     // petite ligne qui montre ce qui est en train d'être compris
  let lastWrap = null; // la boîte du dernier champ dicté (pour y afficher un message d'erreur)

  /* ---------- Mise en place des boutons ---------- */

  function attach(el) {
    if (el.dataset.dicteeReady || el.closest(".CodeMirror")) return;
    el.dataset.dicteeReady = "1";

    // On entoure le champ d'une boîte pour poser le bouton dedans, en haut à droite.
    const wrap = document.createElement("span");
    wrap.className = "dictee-wrap" + (el.tagName === "TEXTAREA" ? " is-area" : "");
    el.parentNode.insertBefore(wrap, el);
    wrap.appendChild(el);

    const btn = document.createElement("button");
    btn.type = "button";                 // sinon il enverrait le formulaire
    btn.className = "dictee-btn";
    btn.setAttribute("aria-label", "Dicter au micro");
    btn.title = "Dicter au micro";
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12h-2Z"/></svg>';
    btn.addEventListener("click", () => toggle(el, btn));
    wrap.appendChild(btn);
  }

  function scan(root) {
    if (root.matches && root.matches(SELECTOR)) attach(root);
    if (root.querySelectorAll) root.querySelectorAll(SELECTOR).forEach(attach);
  }

  /* ---------- Démarrer / arrêter ---------- */

  function toggle(el, btn) {
    const same = rec && field === el;
    stop();
    if (!same) start(el, btn);
  }

  function start(el, btn) {
    field = el;
    button = btn;
    lastWrap = btn.parentNode;
    rec = new Recognition();
    rec.lang = (el.closest("[lang]") || document.documentElement).lang.startsWith("en") ? "en-US" : "fr-FR";
    rec.continuous = CONTINUOUS;
    rec.interimResults = true;

    btn.classList.add("is-on");
    btn.setAttribute("aria-label", "Arrêter la dictée");
    showLive("Je t'écoute… (clique à nouveau sur le micro pour arrêter)");

    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) insert(r[0].transcript);
        else interim += r[0].transcript;
      }
      if (interim) showLive("« " + interim + " »");
    };
    rec.onerror = (e) => {
      const messages = {
        "not-allowed": "Le micro est bloqué : autorise-le pour ce site (icône à gauche de l'adresse).",
        "service-not-allowed": "Le micro est bloqué : autorise-le pour ce site (icône à gauche de l'adresse).",
        "audio-capture": "Aucun micro trouvé.",
        "network": "La dictée a besoin d'internet.",
      };
      if (messages[e.error]) { const msg = messages[e.error]; stop(); showLive(msg, true); }
    };
    rec.onend = () => { if (rec) stop(); };   // fin naturelle (silence, fin de phrase)

    try { rec.start(); } catch (err) { stop(); }
  }

  function stop() {
    if (rec) { const r = rec; rec = null; r.onend = null; try { r.stop(); } catch (err) {} }
    if (button) {
      button.classList.remove("is-on");
      button.setAttribute("aria-label", "Dicter au micro");
    }
    hideLive();
    field = button = null;
  }

  /* ---------- Écrire le texte dicté dans le champ ---------- */

  function insert(text) {
    if (!field) return;
    text = text.trim();
    if (rec && rec.lang === "fr-FR") {
      PONCTUATION_FR.forEach(([re, rep]) => { text = text.replace(re, rep); });
      text = text.replace(/^[ ,.]+/, "");   // pas de ponctuation en tout début
    }
    if (field.tagName === "INPUT") text = text.replace(/\n+/g, " ");

    // On insère à l'endroit du curseur, avec un espace si besoin
    // et une majuscule en début de phrase.
    const start = field.selectionStart ?? field.value.length;
    const end = field.selectionEnd ?? field.value.length;
    const before = field.value.slice(0, start);
    const startsSentence = /(^|[.!?…]\s*|\n\s*)$/.test(before);
    // Majuscules en début de phrase, sauf pour un mot anglais seul (vocabulaire).
    const isEnglishWord = field.tagName === "INPUT" && rec && rec.lang === "en-US";
    if (!isEnglishWord) {
      if (startsSentence) text = text.charAt(0).toUpperCase() + text.slice(1);
      text = text.replace(/([.!?…]\s+|\n\s*)([a-zà-ÿ])/g, (m, sep, c) => sep + c.toUpperCase());
    }
    const needsSpace = before && !/[\s(«]$/.test(before) && !/^[,.\n…]/.test(text);
    if (needsSpace) text = " " + text;

    field.setRangeText(text, start, end, "end");
    if (field.maxLength > 0 && field.value.length > field.maxLength) {
      field.value = field.value.slice(0, field.maxLength);
    }
    // Préviens les autres scripts (sauvegarde automatique, compteur de mots…).
    field.dispatchEvent(new Event("input", { bubbles: true }));
  }

  /* ---------- Petite ligne d'état sous le champ ---------- */

  function showLive(text, isError) {
    if (!live) {
      live = document.createElement("span");
      live.className = "dictee-live";
      live.setAttribute("role", "status");
    }
    live.classList.toggle("is-error", !!isError);
    live.textContent = text;
    if (lastWrap && live.parentNode !== lastWrap) lastWrap.appendChild(live);
    if (isError) setTimeout(() => { if (!rec && live) live.remove(); }, 6000);
  }

  function hideLive() {
    if (live && !live.classList.contains("is-error")) live.remove();
  }

  /* ---------- Lancement ---------- */

  function init() {
    if (!Recognition || location.protocol === "file:") return;   // navigateur sans dictée : pas de bouton
    scan(document.body);
    // Les champs ajoutés plus tard par les scripts de la page reçoivent aussi leur bouton.
    new MutationObserver((muts) => {
      muts.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) scan(n); }));
    }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && rec) stop(); });
  }

  init();
  return { stop };
})();
