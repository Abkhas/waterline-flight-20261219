// Best score persists locally; a run is resumable in spirit, never in a way
// that fakes a grade. Only a finished day (debrief) may raise the best.
WB.BEST_KEY = "waterline-best";
WB.loadBest = () => {
  try { return Number(localStorage.getItem(WB.BEST_KEY) || 0); }
  catch (e) { return 0; }
};
WB.saveBest = s => {
  const best = WB.loadBest();
  const score = Math.round(s.score);
  if (score > best) {
    try { localStorage.setItem(WB.BEST_KEY, String(score)); } catch (e) {}
    return score;
  }
  return best;
};
WB.bestVerdict = s => s.score >= WB.loadBest()
  ? "new best day" : "best stands at " + WB.fmt(WB.loadBest());
