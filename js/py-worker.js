/* =========================================================
   py-worker.js — exécute Python dans un "Web Worker"
   ---------------------------------------------------------
   Un Web Worker est un programme JavaScript qui tourne À CÔTÉ
   de la page, dans son propre fil d'exécution. Intérêt : si
   ton code Python boucle à l'infini, la page ne gèle pas, et
   python.js peut "tuer" le worker au bout de quelques secondes.

   Dialogue avec la page (messages) :
     page → worker : { id, type: "run", code, tests, packages }
     worker → page : { type: "ready" }               (Pyodide chargé)
                     { type: "started", id }         (exécution commence)
                     { id, type: "result", output, error, results }
   ========================================================= */

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.28.0/full/";
importScripts(PYODIDE_URL + "pyodide.js");

/* Le "harnais" : une fonction Python qui exécute le code de
   l'élève, capture ce qu'il affiche, traduit les erreurs en
   français, puis lance les tests. */
const HARNESS = `
import sys, io, json, traceback

_HINTS = {
    "NameError": "un nom n'est pas défini : faute de frappe, ou variable utilisée avant d'être créée ?",
    "SyntaxError": "la phrase Python est mal écrite : deux-points oubliés, parenthèse ou guillemet non fermé ?",
    "IndentationError": "décalage (indentation) incorrect : le bloc après un ':' doit être décalé de 4 espaces.",
    "TypeError": "opération entre types incompatibles, par exemple texte + nombre (utilise str() ou int()).",
    "ZeroDivisionError": "division par zéro.",
    "IndexError": "position hors de la liste : une liste de 3 éléments va de 0 à 2.",
    "KeyError": "cette clé n'existe pas dans le dictionnaire.",
    "ValueError": "valeur incorrecte, par exemple int('abc').",
    "AttributeError": "cette méthode n'existe pas pour ce type d'objet.",
}

def _carnet_run(code, tests_json):
    ns = {"__name__": "__main__"}
    buf = io.StringIO()
    old = sys.stdout
    sys.stdout = buf
    error = None
    try:
        exec(compile(code, "<ton code>", "exec"), ns)
    except SyntaxError as e:          # comprend IndentationError
        name = type(e).__name__
        error = f"Ligne {e.lineno} — {name} : {e.msg}\\n→ {_HINTS.get(name, '')}"
    except Exception as e:
        name = type(e).__name__
        # On cherche la dernière ligne de TON code dans la pile d'appels.
        lines = [f.lineno for f in traceback.extract_tb(e.__traceback__) if f.filename == "<ton code>"]
        where = f"Ligne {lines[-1]} — " if lines else ""
        error = f"{where}{name} : {e}\\n→ {_HINTS.get(name, '')}"
    finally:
        sys.stdout = old

    output = buf.getvalue()
    results = []
    if tests_json and error is None:
        for t in json.loads(tests_json):
            env = dict(ns)
            env["_out"] = output          # ce que le programme a affiché
            env["_code"] = code           # le code écrit
            try:
                ok = bool(eval(t["check"], env))
                results.append({"desc": t["desc"], "ok": ok})
            except Exception as e:
                results.append({"desc": t["desc"], "ok": False, "error": f"{type(e).__name__} : {e}"})
    return json.dumps({"output": output, "error": error, "results": results})
`;

let pyodideReady = (async () => {
  const py = await loadPyodide({ indexURL: PYODIDE_URL });
  py.runPython(HARNESS);
  self.postMessage({ type: "ready" });
  return py;
})();

self.onmessage = async event => {
  const { id, code, tests, packages } = event.data;
  const py = await pyodideReady;

  // Certaines leçons ont besoin d'un paquet (ex : pandas). On le charge
  // AVANT de signaler le début : le temps de téléchargement ne compte pas
  // dans la limite de temps.
  if (packages && packages.length) {
    self.postMessage({ type: "loading", id, packages });
    await py.loadPackage(packages);
  }

  self.postMessage({ type: "started", id });
  const run = py.globals.get("_carnet_run");
  const json = run(code, tests ? JSON.stringify(tests) : null);
  self.postMessage({ id, type: "result", ...JSON.parse(json) });
};
