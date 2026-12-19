// Throttle discipline. The radials forgive steady hands and punish slamming:
// big lever movements spike the cylinder-head temperature, and past the red
// line the engines protect themselves by cutting available power.
window.WB = window.WB || {};
// Heat added this step by lever abuse alone. A jump over a quarter of the
// quadrant in one movement is a slam, and slams cost temperature.
WB.heatFromSlam = (s, dt) => {
  const jump = Math.abs((s.throttle || 0) - (s.throttlePrev ?? s.throttle ?? 0));
  return jump > 0.25 ? (jump - 0.25) * 90 * Math.min(1, dt * 60) : 0;
};
// Step engine temperature toward its equilibrium for the current throttle,
// plus slam heat, minus cooling airflow at speed. Warn once at the red line.
WB.stepThrottle = (s, dt) => {
  const equilibrium = 34 + WB.clamp(s.throttle || 0, 0, 1) * 66
    + WB.tankFrac(s) * 6;                       // heavy climbs run hot
  const cooling = WB.clamp(((s.spd || 0) - 90) / 240, 0, 0.35) + ((s.water||0)<500 ? 0.05 : 0); // clean airframe cools faster
  s.engineHeat = WB.clamp(
    (s.engineHeat ?? 55) + (equilibrium - (s.engineHeat ?? 55)) * dt * 0.22
    + WB.heatFromSlam(s, dt) - cooling * dt * 9, 20, 118);
  if (s.engineHeat > 92 && !s.heatWarned) {
    s.heatWarned = true;
    if (s.log) s.log.push("🌡 Engines hot — power cut, cool the radials or lose climb");
  }
  if (s.engineHeat < 84) s.heatWarned = false;
  s.throttlePrev = s.throttle;
  return s.engineHeat;
};
// Fraction of rated power the engines will actually give right now.
WB.powerAvailable = s => s.engineHeat > 104 ? 0.45
  : s.engineHeat > 92 ? 0.62
  : s.engineHeat > 84 ? 0.85
  : 1;
WB.heatVerdict = s => s.engineHeat > 104 ? "engines cooking — throttle back NOW"
  : s.engineHeat > 92 ? "power cut — cool the radials"
  : s.engineHeat > 84 ? "radials hot, ease the lever"
  : "engines in the green";
