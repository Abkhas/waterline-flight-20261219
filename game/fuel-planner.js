// Fuel planning: what the radials burn, how long the tanks last, and the
// moment the gauge stops being information and becomes an order. Bingo is
// a hard floor — below it every extra drop is bought with the aircraft.
window.WB = window.WB || {};
// Burn in kg per minute: throttle dominates, a full water tank adds drag
// and weight, hot engines drink more. Cruise heavy sits near 8 kg/min.
WB.burnRate = s => {
  const throttleBurn = 1.6 + WB.clamp(s.throttle || 0, 0, 1) * 8.2;
  const weightTax = 1 + WB.tankFrac(s) * 0.38;
  const heatTax = (s.engineHeat || 0) > 104 ? 1.22 : (s.engineHeat || 0) > 92 ? 1.12 : 1;
  return Math.round(throttleBurn * weightTax * heatTax * 10) / 10;
};
WB.enduranceMin = s => Math.floor(Math.max(0, s.fuel || 0) / Math.max(1, WB.burnRate(s)));
// Minutes of flying left before the bingo floor, at the current burn.
WB.minutesToBingo = s => Math.max(0,
  Math.floor(((s.fuel || 0) - WB.CONFIG.bingoFuel) / Math.max(1, WB.burnRate(s))));
// One simulation step: burn, refresh the endurance readout, latch bingo
// the first time the floor is crossed so the warning can sound once.
WB.stepFuel = (s, dt) => {
  if (s.phase !== "fly") return s.fuel;
  s.fuel = Math.max(0, (s.fuel || 0) - WB.burnRate(s) * (dt / 60));
  s.enduranceMin = WB.enduranceMin(s);
  const wasBingo = !!s.bingo;
  s.bingo = s.fuel <= WB.CONFIG.bingoFuel;
  if (s.bingo && !wasBingo && s.log)
    s.log.push("⛽ BINGO — " + WB.fmt(s.fuel) + " kg left, land or lose the aircraft");
  return s.fuel;
};
WB.fuelVerdict = s => s.bingo ? "BINGO — land or lose the aircraft"
  : WB.minutesToBingo(s) < 12 ? "fuel tight · " + WB.minutesToBingo(s) + " min to bingo"
  : "fuel ok · " + WB.enduranceMin(s) + " min endurance";
// Can this sortie still afford a detour of the given minutes and land
// above bingo? The priced-decision panel asks exactly this question.
WB.canAffordDetour = (s, minutes) =>
  (s.fuel || 0) - WB.burnRate(s) * minutes > WB.CONFIG.bingoFuel;
