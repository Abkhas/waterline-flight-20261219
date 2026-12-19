// Best-day persistence. One number in local storage: the highest score a
// finished day has posted. Everything degrades to zero when storage is
// unavailable, so a private window never breaks the debrief.
window.WB = window.WB || {};
WB.BEST_KEY = "waterline-best-score";
WB.loadBest = () => {
  try {
    const raw = localStorage.getItem(WB.BEST_KEY);
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
  } catch (e) { return 0; }
};
// Record the current score if it beats the stored best; always return the
// best now on file so the debrief can print it without a second read.
WB.saveBest = s => {
  const best = WB.loadBest();
  const score = Math.round(s.score || 0);
  if (score <= best) return best;
  try { localStorage.setItem(WB.BEST_KEY, String(score)); } catch (e) { /* private mode */ }
  return score;
};
WB.bestVerdict = s => {
  const best = WB.loadBest();
  if (!best) return "first day on the board — set the mark Voss has to chase";
  return s.score >= best
    ? "new best day: " + WB.fmt(s.score) + " pts, past the old " + WB.fmt(best)
    : WB.fmt(best - s.score) + " pts short of your best day (" + WB.fmt(best) + ")";
};
// Gap to the best, signed, for the HUD chase line.
WB.bestGap = s => Math.round((s.score || 0) - WB.loadBest());
// Clear the stored best (settings/reset); returns the value removed.
WB.clearBest = () => { const old = WB.loadBest();
  try { localStorage.removeItem(WB.BEST_KEY); } catch (e) { /* private mode */ }
  return old; };
