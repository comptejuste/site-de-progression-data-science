/* =========================================================
   leitner.js — la répétition espacée (boîtes de Leitner)
   ---------------------------------------------------------
   Principe : chaque carte est dans une boîte de 1 à 5.
   - Tu connais la réponse → la carte monte d'une boîte
     et revient plus tard (plus la boîte est haute, plus tard).
   - Tu ne la connais pas → retour en boîte 1, à revoir aujourd'hui.
   Ainsi tu passes ton temps sur ce que tu ne sais pas encore,
   et tu revois ce que tu sais juste avant de l'oublier.

   Store "leitner" = { "sp1": { box: 3, due: "2026-12-20" }, ... }
   Une carte absente de cet objet est "nouvelle" (boîte 1, à voir).
   ========================================================= */

const Leitner = {
  // Nombre de jours avant de revoir une carte, selon sa boîte.
  INTERVALS: { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16 },

  all() {
    return Store.get("leitner", {});
  },

  /** État d'une carte : { box, due } ; due = null pour une carte jamais vue. */
  get(cardId) {
    return this.all()[cardId] || { box: 1, due: null };
  },

  /** La carte est-elle à réviser aujourd'hui ? */
  isDue(cardId, today = Utils.dayKey()) {
    const { due } = this.get(cardId);
    return due === null || due <= today;
  },

  /**
   * Enregistre une réponse.
   * knew = true  → boîte suivante, revue dans INTERVALS[boîte] jours ;
   * knew = false → boîte 1, à revoir aujourd'hui même.
   * Renvoie le nouvel état.
   */
  answer(cardId, knew) {
    const { box } = this.get(cardId);
    const newBox = knew ? Math.min(5, box + 1) : 1;
    const days = knew ? this.INTERVALS[newBox] : 0;
    const next = { box: newBox, due: Utils.dayKey(Utils.addDays(new Date(), days)) };
    Store.update("leitner", {}, s => ({ ...s, [cardId]: next }));
    return next;
  },

  /**
   * Carte ratée puis retrouvée dans la même séance : elle reste en
   * boîte 1 et revient demain (elle n'est pas encore vraiment sue).
   */
  relearned(cardId) {
    const next = { box: 1, due: Utils.dayKey(Utils.addDays(new Date(), 1)) };
    Store.update("leitner", {}, s => ({ ...s, [cardId]: next }));
    return next;
  },

  /** Combien de cartes dans chaque boîte : { 0: nouvelles, 1: …, 5: … } */
  boxCounts(cardIds) {
    const state = this.all();
    const counts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const id of cardIds) counts[state[id] ? state[id].box : 0]++;
    return counts;
  },
};
