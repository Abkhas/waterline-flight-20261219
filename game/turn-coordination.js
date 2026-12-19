// Coordinated turns: bank without rudder skids, bleeds speed and swings the
// drop line off the fire. The ball on the grade panel is this file's output.
WB.stepTurn = (s, dt) => {
  s.skid = WB.clamp(Math.abs(s.bank) / 32 - Math.abs(s.rudder), 0, 1);
  if (s.skid > 0.55) {
    s.spd -= 9 * dt;
    s.dropError = WB.clamp(s.dropError + dt * 0.4, 0, 1);
  } else {
    s.dropError = WB.clamp(s.dropError - dt * 0.25, 0, 1);
  }
  s.ball = WB.clamp(s.bank / 32 - s.rudder, -1, 1);
  return s.ball;
};
WB.coordinationVerdict = s => Math.abs(s.ball) < 0.2 ? "ball centred"
  : s.ball > 0 ? "ball out right \u2014 more Q" : "ball out left \u2014 more E";
WB.dropDriftFt = s => Math.round(s.dropError * 180 + Math.abs(s.ball) * 60);
