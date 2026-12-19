// Landings are graded on sink, speed, alignment (the ball) and weight still
// aboard \u2014 shown live on final, never asserted after the fact. A needs a
// greased arrival light; landing full-tank heavy caps the grade by physics.
WB.gradeBands = [
  { min: 88, grade: "A \u2014 greased" },
  { min: 72, grade: "B \u2014 firm, honest" },
  { min: 52, grade: "C \u2014 heavy arrival" },
  { min: 30, grade: "D \u2014 bent something" },
  { min: -1, grade: "F \u2014 write-off" },
];
WB.gradeLanding = s => {
  const sink = Math.abs(Math.min(0, s.vsi));
  const over = Math.max(0, s.spd - 118);
  const heavy = s.water > 500 ? 18 : 0;
  const pts = Math.min(s.gradeCap || 100,
    Math.max(0, 100 - sink / 24 - over * 1.6 - Math.abs(s.ball) * 22 - heavy));
  const band = WB.gradeBands.find(b => pts > b.min) || WB.gradeBands[4];
  return { pts: Math.round(pts), grade: band.grade,
    sink: Math.round(sink), speed: Math.round(s.spd) };
};
WB.touchdownAdvice = s => {
  const g = WB.gradeLanding(s);
  if (g.sink >= 600) return "sink killing the grade \u2014 flare or go around";
  if (Math.abs(s.ball) >= 0.2) return "ball out \u2014 Q/E rudder before touchdown";
  if (s.water > 500) return "still heavy \u2014 dump or accept the cap";
  return "on profile \u2014 hold it to the numbers";
};
