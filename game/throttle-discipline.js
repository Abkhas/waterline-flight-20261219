// Slamming the throttle overheats the twin radials; smooth hands keep power.
// Blind key-mashing is negative-EV here by design, and the gauge proves it.
WB.heatFromSlam = (s, dt) => Math.abs(s.throttle - s.throttlePrev) > 0.25
  ? 9 * dt * 10 : 0;
WB.stepThrottle = (s, dt) => {
  const slam = WB.heatFromSlam(s, dt);
  const sustained = s.throttle > 0.92 ? 3.2 * dt : -4.5 * dt;
  s.engineHeat = WB.clamp(s.engineHeat + slam + sustained, 0, 100);
  if (s.engineHeat > 86 && !s.heatWarned) {
    s.heatWarned = true;
    s.log.push("ENGINE HEAT 86% \u2014 throttle discipline or lose a cylinder");
  }
  if (s.engineHeat >= 100) { s.hull -= 6 * dt; s.score -= 2 * dt; }
  s.throttlePrev = s.throttle;
  return s.engineHeat;
};
WB.powerAvailable = s => s.engineHeat > 92 ? 0.62
  : s.engineHeat > 80 ? 0.82 : 1;
WB.heatVerdict = s => s.engineHeat > 92 ? "power cut \u2014 cool the radials"
  : s.engineHeat > 80 ? "heat costing power" : "radials happy";
