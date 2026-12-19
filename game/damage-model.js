// Hull, heat and hard arrivals accumulate in one ledger; the debrief reads
// this ledger back, it does not invent one. Every point of hull has a cause.
WB.applyDamage = (s, amount, cause) => {
  const hit = Math.max(0, Math.round(amount));
  s.hull = WB.clamp(s.hull - hit, 0, 100);
  if (hit > 0) s.damageLog.push({ cause, amount: hit, t: Math.round(s.t) });
  if (s.hull <= 0) s.phase = "crashed";
  return s.hull;
};
WB.damageByCause = s => {
  const by = {};
  s.damageLog.forEach(d => { by[d.cause] = (by[d.cause] || 0) + d.amount; });
  return Object.entries(by).sort((a, b) => b[1] - a[1]);
};
WB.damageSummary = s => s.damageLog.length
  ? WB.damageByCause(s).map(([cause, amt]) => cause + " -" + amt).join(" \u00b7 ")
  : "No damage recorded";
WB.hullVerdict = s => s.hull > 80 ? "hull sound"
  : s.hull > 55 ? "hull scarred, flyable"
  : s.hull > 25 ? "hull critical \u2014 land soon" : "hull failing";
