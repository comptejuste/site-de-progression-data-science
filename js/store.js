/* =========================================================
   store.js — la seule porte d'entrée vers localStorage
   ---------------------------------------------------------
   localStorage est une petite mémoire du navigateur qui garde
   du texte même quand on ferme l'onglet. Elle est propre à
   CE navigateur sur CET appareil : d'où l'export JSON pour
   sauvegarder ou passer d'un appareil à l'autre.

   Toutes les données du site sont rangées sous UNE clé,
   "carnet-v1", dans un seul objet découpé en sections :

     {
       settings: { theme: "dark" },
       sessions: [...],     // séances de travail (étape 2)
       journal:  {...},     // journal quotidien  (étape 2)
       ...
     }

   Les autres fichiers n'appellent jamais localStorage
   directement : ils passent par Store.get / Store.set.
   Avantage : si un jour on change de façon de stocker,
   on ne modifie que ce fichier.
   ========================================================= */

const Store = (function () {
  const KEY = "carnet-v1";
  const APP_ID = "carnet";      // permet de reconnaître nos fichiers d'export
  const FORMAT_VERSION = 1;     // à augmenter si la structure change un jour

  /** Lit tout l'objet stocké. Renvoie {} si rien n'existe encore. */
  function readAll() {
    try {
      return JSON.parse(localStorage.getItem(KEY)) || {};
    } catch (e) {
      console.error("Données illisibles dans localStorage :", e);
      return {};
    }
  }

  /** Remplace tout l'objet stocké. */
  function writeAll(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (e) {
      // Arrive si la mémoire du navigateur est pleine (environ 5 Mo).
      alert("Impossible d'enregistrer : la mémoire du navigateur est pleine. Exporte tes données puis fais du tri.");
      throw e;
    }
  }

  /** Copie profonde : évite de modifier par erreur une valeur partagée. */
  function clone(value) {
    return value === undefined ? undefined : JSON.parse(JSON.stringify(value));
  }

  return {
    /**
     * Récupère une section. Si elle n'existe pas encore,
     * renvoie une copie de `fallback` (valeur par défaut).
     *   Store.get("sessions", [])
     */
    get(section, fallback) {
      const data = readAll();
      return section in data ? data[section] : clone(fallback);
    },

    /** Enregistre une section entière. */
    set(section, value) {
      const data = readAll();
      data[section] = value;
      writeAll(data);
    },

    /**
     * Lit, modifie avec une fonction, puis enregistre.
     *   Store.update("sessions", [], list => { list.push(nouvelle); return list; });
     */
    update(section, fallback, fn) {
      const next = fn(this.get(section, fallback));
      this.set(section, next);
      return next;
    },

    /** Construit l'objet qui sera écrit dans le fichier d'export. */
    exportData() {
      return {
        app: APP_ID,
        version: FORMAT_VERSION,
        exportedAt: new Date().toISOString(),
        data: readAll(),
      };
    },

    /**
     * Remplace toutes les données par celles d'un fichier importé.
     * Lève une erreur si le fichier n'est pas un export du carnet.
     */
    importData(obj) {
      if (!obj || obj.app !== APP_ID || typeof obj.data !== "object" || obj.data === null) {
        throw new Error("Ce fichier n'est pas une sauvegarde du carnet.");
      }
      if (obj.version > FORMAT_VERSION) {
        throw new Error("Cette sauvegarde vient d'une version plus récente du site.");
      }
      writeAll(obj.data);
    },

    /** Efface tout. */
    clear() {
      localStorage.removeItem(KEY);
    },

    /** Taille occupée, en octets (approximative). */
    size() {
      return (localStorage.getItem(KEY) || "").length;
    },
  };
})();
