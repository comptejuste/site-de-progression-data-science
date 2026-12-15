/* =========================================================
   reglages.js — thème, export, import, remise à zéro
   ========================================================= */

/* ---------- Thème ---------- */
const themeInputs = document.querySelectorAll('input[name="theme"]');

// Coche le bouton qui correspond au réglage enregistré.
themeInputs.forEach(input => {
  input.checked = input.value === Theme.saved();
  input.addEventListener("change", () => Theme.set(input.value));
});

// Si on clique sur le bouton du menu, on remet les radios à jour.
document.addEventListener("themechange", () => {
  themeInputs.forEach(input => (input.checked = input.value === Theme.saved()));
});

/* ---------- Seuil de la série ---------- */
const streakInput = document.getElementById("streak-min");
streakInput.value = Work.streakThreshold();
streakInput.addEventListener("change", () => {
  const v = Math.min(240, Math.max(5, Math.round(Number(streakInput.value) || Work.DEFAULT_STREAK_MINUTES)));
  streakInput.value = v;
  Store.update("settings", {}, s => ({ ...s, streakMinutes: v }));
  Utils.toast(`Un jour compte à partir de ${v} min`);
});

/* ---------- Infos de stockage ---------- */
function refreshInfo() {
  const bytes = Store.size();
  document.getElementById("storage-size").textContent =
    bytes < 1024 ? `${bytes} o` : `${(bytes / 1024).toFixed(1)} Ko`;

  const last = Store.get("settings", {}).lastExport;
  document.getElementById("last-export").textContent = last
    ? new Date(last).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" })
    : "jamais";
}

/* ---------- Export ----------
   On fabrique un fichier en mémoire (Blob), on crée un lien
   invisible qui pointe dessus, et on "clique" dessus : le
   navigateur propose alors de télécharger le fichier. */
document.getElementById("export-btn").addEventListener("click", () => {
  // On note la date d'export AVANT d'exporter, pour qu'elle figure dans le fichier.
  Store.update("settings", {}, s => ({ ...s, lastExport: new Date().toISOString() }));

  const json = JSON.stringify(Store.exportData(), null, 2); // indenté = lisible
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `carnet-sauvegarde-${Utils.dayKey()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  refreshInfo();
  Utils.toast("Sauvegarde téléchargée");
});

/* ---------- Import ---------- */
document.getElementById("import-file").addEventListener("change", async event => {
  const file = event.target.files[0];
  event.target.value = ""; // permet de réimporter le même fichier plus tard
  if (!file) return;

  try {
    const obj = JSON.parse(await file.text());

    const date = obj.exportedAt
      ? new Date(obj.exportedAt).toLocaleString("fr-FR", { dateStyle: "long", timeStyle: "short" })
      : "date inconnue";
    if (!confirm(`Remplacer toutes tes données actuelles par la sauvegarde du ${date} ?`)) return;

    Store.importData(obj);
    Theme.apply(Theme.saved()); // le thème importé peut être différent
    themeInputs.forEach(input => (input.checked = input.value === Theme.saved()));
    refreshInfo();
    Utils.toast("Données importées");
  } catch (err) {
    // JSON.parse échoue si le fichier n'est pas du JSON ; importData si ce n'est pas notre format.
    alert("Import impossible : " + (err instanceof SyntaxError ? "le fichier n'est pas un JSON valide." : err.message));
  }
});

/* ---------- Remise à zéro ---------- */
document.getElementById("reset-btn").addEventListener("click", () => {
  if (!confirm("Effacer TOUTES tes données de ce navigateur ?")) return;
  if (!confirm("Vraiment ? Cette action est définitive si tu n'as pas exporté.")) return;
  Store.clear();
  Theme.apply("system");
  themeInputs.forEach(input => (input.checked = input.value === "system"));
  refreshInfo();
  Utils.toast("Données effacées");
});

refreshInfo();
