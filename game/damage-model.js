// Hull damage bookkeeping. Every scrape, hard arrival and smoke-gap clip
// goes through here so the log, the hull percentage and the debrief all
// agree about what hurt the aircraft and when.
window.WB = window.WB || {};
WB.applyDamage = (s, amount, cause) => {
  const hit = Math.max(0, Math.round(amount || 0));
  if (!hit) return s.hull;
  s.hull = WB.clamp((s.hull ?? 100) - hit, 0, 100);
  s.damageLog = s.damageLog || [];
  s.damageLog.push({ cause: cause || "unspecified scrape", amount: hit, t: Math.round(s.t || 0) });
  s.shake = Math.min(8, (s.shake || 0) + hit * 0.35);
  if (s.log) s.log.push("⚠ " + (cause || "damage") + " — hull " + Math.round(s.hull) + "%");
  return s.hull;
};
// Totals per cause, worst first, for the debrief ledger.
WB.damageByCause = s => {
  const totals = {};
  (s.damageLog || []).forEach(d => { totals[d.cause] = (totals[d.cause] || 0) + d.amount; });
  return Object.entries(totals)
    .map(([cause, amount]) => ({ cause, amount }))
    .sort((a, b) => b.amount - a.amount);
};
WB.damageSummary = s => s.damageLog && s.damageLog.length
  ? s.damageLog.length + " hits · worst " + WB.damageByCause(s)[0].cause +
    " -" + WB.damageByCause(s)[0].amount + " · hull " + Math.round(s.hull) + "%"
  : "no damage logged · hull " + Math.round(s.hull ?? 100) + "%";
WB.hullVerdict = s => s.hull > 80 ? "hull sound"
  : s.hull > 55 ? "hull dented, flyable"
  : s.hull > 30 ? "hull patched and praying"
  : s.hull > 0 ? "hull critical — land now"
  : "hull gone";
// Repair is priced, never free: each hull point costs score at turnaround.
WB.repairPrice = s => Math.round((100 - WB.clamp(s.hull ?? 100, 0, 100)) * 6);
// Guard: below 30 hull one more hard arrival ends the day — say so plainly.
WB.oneHitFromGone = s => (s.hull ?? 100) > 0 && (s.hull ?? 100) <= 30;
