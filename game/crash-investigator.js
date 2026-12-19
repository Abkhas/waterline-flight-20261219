// When it goes wrong the game says what happened, in order, from the recorded
// state \u2014 fuel, stall, heat, then the damage ledger. No mystery losses.
WB.investigate = s => {
  const causes = [];
  if (s.fuel <= 0) causes.push("fuel exhaustion after bingo was passed");
  if (s.stalled) causes.push("stall at " + Math.round(s.spd)
    + " kt with " + WB.fmt(s.water) + " L aboard");
  if (s.engineHeat > 92) causes.push("engine overheat from throttle slamming");
  if (s.homesLost >= 40) causes.push("40 homes burned \u2014 the valley, not the aircraft, was lost");
  if (s.damageLog.length) causes.push(WB.damageSummary(s));
  return causes.length ? causes : ["controlled arrival \u2014 no crash to investigate"];
};
WB.primaryCause = s => WB.investigate(s)[0];
WB.lessonFor = s => s.score > s.rivalScore
  ? "heavy climbs paid because you priced them first."
  : "Voss won the minutes you spent unpriced.";
