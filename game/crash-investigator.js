// After-action investigation: reads the final state and names, in order,
// what actually ended or nearly ended the day. The debrief quotes line one;
// the rest are the supporting findings a board would write up.
window.WB = window.WB || {};
WB.investigate = s => {
  const findings = [];
  if (s.hull <= 0) findings.push("Hull gone — the Mule-9 does not fly home.");
  if (s.fuel <= 0) findings.push("Flameout: tanks dry away from a strip.");
  else if (s.bingo) findings.push("Landed on bingo fuel with no reserve for a go-around.");
  if ((s.homesLost || 0) >= WB.CONFIG.homesLimit)
    findings.push(s.homesLost + " homes burned while the tank was elsewhere.");
  if (s.stalled && (s.water || 0) > 4000)
    findings.push("Stalled heavy: 6,000 L aboard pushes the stall to 118 kt.");
  const worst = (s.damageLog || []).slice().sort((a, b) => b.amount - a.amount)[0];
  if (worst && worst.amount >= 9)
    findings.push("Worst damage: " + worst.cause + " (-" + worst.amount + " hull).");
  if ((s.wastePts || 0) > 900)
    findings.push("Water wasted off the line: " + WB.fmt(s.wastePts) + " pts of drops missed.");
  if ((s.engineHeat || 0) > 104)
    findings.push("Radials cooked at " + Math.round(s.engineHeat) + "° — throttle slamming taxed the climb.");
  if (s.score <= s.rivalScore)
    findings.push("Capt. Voss out-flew the day by " + WB.fmt(s.rivalScore - s.score) + " pts.");
  if (!findings.length)
    findings.push("Clean day: hull, fuel and homes all survived the storm front.");
  return findings;
};
WB.primaryCause = s => WB.investigate(s)[0];
// The one lesson worth carrying into tomorrow, win or lose.
WB.lessonFor = s => s.score > s.rivalScore
  ? "Ahead of Voss — but price every fork before you press 1/2/3 again."
  : s.bingo ? "Bingo is a landing order, not a suggestion: one drop less, home safe."
  : (s.water || 0) > 4000 && s.stalled ? "Heavy means fast: never let a full tank sag toward 118 kt."
  : "Voss wins on discipline, not daring — scoop low, drop on the line, land centred.";
