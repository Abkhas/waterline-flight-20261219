// Landing grades. Every sortie ends on a strip, and the grade is priced
// into the score, so the panel previews it live: sink rate, touchdown
// speed against the stall, ball centred, and whether you landed heavy.
window.WB = window.WB || {};
WB.gradeBands = [
  { min: 90, grade: "A+", note: "greased it — Voss felt that one" },
  { min: 80, grade: "A", note: "textbook arrival" },
  { min: 65, grade: "B", note: "firm but honest" },
  { min: 50, grade: "C", note: "crossed-up or fast; the strip forgave you" },
  { min: 35, grade: "D", note: "heavy arrival, mechanics wince" },
  { min: 0, grade: "F", note: "that was a controlled crash" }
];
// Score the arrival out of 100. A needs sink under 300 fpm and speed under
// 118 kt with the ball centred; landing with water aboard taxes everything.
WB.gradeLanding = s => {
  const sink = Math.abs(Math.round(s.vsi || 0));
  const speed = Math.round(s.spd || 0);
  const stall = WB.stallSpeed ? WB.stallSpeed(s) : WB.CONFIG.stallCleanKt;
  let pts = 100;
  pts -= WB.clamp((sink - 240) / 9, 0, 46);                    // sink past a kiss
  pts -= WB.clamp(Math.abs(speed - 108) * 0.9, 0, 30);         // fast or hanging
  pts -= WB.clamp(Math.abs(s.ball || 0) * 34, 0, 26);          // crossed-up
  pts -= WB.tankFrac(s) * 22;                                  // landed heavy
  if (speed < stall + 4) pts -= 12;
  if (WB.crosswindKt && WB.crosswindKt(s) > 18) pts -= 6; // gusty crosswind arrival                             // mushing in
  pts = Math.round(WB.clamp(pts, 0, s.gradeCap ?? 100));
  const band = WB.gradeBands.find(b => pts >= b.min) || WB.gradeBands[WB.gradeBands.length - 1];
  return { grade: band.grade, pts, sink, speed, note: band.note,
           stallKt: stall, heavy: (s.water || 0) > 500 };
};
WB.touchdownAdvice = s => {
  const g = WB.gradeLanding(s);
  if (g.heavy) return "Dump the water first — landing heavy caps the grade and bends gear.";
  if (Math.abs(s.ball || 0) >= 0.2) return "Ball out: Q/E to centre it, or go around for -260 kg.";
  if (g.sink >= 500) return "Sink " + g.sink + " fpm is an arrival, not a landing — flare earlier.";
  if (g.speed >= 118) return g.speed + " kt is too fast for an A; bleed speed, keep the stall in sight.";
  return "On profile: sink " + g.sink + " fpm, " + g.speed + " kt, ball centred — put it down.";
};
// Points the grade is worth at turnaround, shown before the pilot commits.
WB.landingValue = s => WB.gradeLanding(s).pts * 4;
