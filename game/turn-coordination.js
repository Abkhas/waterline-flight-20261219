// Turn coordination: bank, rudder and the little ball that tells the truth.
// A crossed-up turn skids the drop sideways, so the ball is not decoration —
// it is where six thousand litres actually land.
window.WB = window.WB || {};
// Step the ball toward its skid value: bank without rudder pushes it out,
// rudder input (Q/E) centres it, and a heavy tank makes everything lazier.
WB.stepTurn = (s, dt) => {
  const bankSkid = WB.clamp((s.bank || 0) / 46, -0.9, 0.9);
  const rudderFix = WB.clamp(s.rudder || 0, -1, 1) * 0.85;
  const target = WB.clamp(bankSkid - rudderFix, -1, 1);
  const rate = dt * (3.2 - WB.tankFrac(s) * 1.1);
  s.ball = WB.clamp(WB.lerp(s.ball || 0, target, rate), -1, 1);
  s.skid = Math.round(Math.abs(s.ball) * 100) / 100;
  // Uncoordinated flight also spoils the aim point the drop will use.
  s.dropError = WB.clamp((s.dropError || 0)
    + (Math.abs(s.ball) > 0.35 ? dt * 0.05 : -dt * 0.03), 0, 1);
  return s.ball;
};
WB.coordinationVerdict = s => Math.abs(s.ball || 0) < 0.2 ? "ball centred"
  : Math.abs(s.ball || 0) < 0.45 ? "ball out — Q/E before you drop"
  : "crossed-up: the drop will walk sideways";
// How far, in feet, a drop released now would drift off the aim line from
// skid and aim error combined. The HUD quotes this before SPACE is pressed.
WB.dropDriftFt = s => Math.round((s.dropError || 0) * 180 + Math.abs(s.ball || 0) * 60);
// Rudder needed to centre the ball at the current bank, for the tutorial.
WB.rudderForBall = s => Math.round(WB.clamp((s.bank || 0) / 46 / 0.85, -1, 1) * 100) / 100;
// Drop-safe gate: ball near centre and drift under a fire-ring radius.
WB.dropSafe = s => Math.abs(s.ball || 0) < 0.25 && WB.dropDriftFt(s) < 90;
