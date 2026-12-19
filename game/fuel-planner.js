// Fuel is the clock: burn rises with throttle and tank weight; bingo is a
// decision shown before it bites, not a surprise flameout over the ridge.
WB.burnRate = s => (2.1 + s.throttle * 7.4) * (1 + s.water / 9000)
  * (s.engineHeat > 85 ? 1.25 : 1); // kg/min at current throttle + weight
WB.enduranceMin = s => s.fuel / Math.max(1, WB.burnRate(s));
WB.minutesToBingo = s => Math.max(0,
  (s.fuel - WB.CONFIG.bingoFuel) / Math.max(1, WB.burnRate(s)));
WB.stepFuel = (s, dt) => {
  s.fuel = Math.max(0, s.fuel - WB.burnRate(s) * dt / 6);
  s.enduranceMin = WB.enduranceMin(s);
  s.bingo = s.fuel <= WB.CONFIG.bingoFuel;
  if (s.fuel <= 0) {
    s.throttle = 0;
    s.log.push("FLAMEOUT \u2014 glide to a strip");
  }
  return s.fuel;
};
WB.fuelVerdict = s => s.bingo ? "BINGO \u2014 land or lose the aircraft"
  : s.fuel < 800 ? "LOW \u2014 one more drop, then home" : "FUEL OK";
