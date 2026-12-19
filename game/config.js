// WATERLINE shared constants and tiny numeric helpers. Every other module reads
// these numbers instead of hard-coding its own copy, so the cover, the HUD and
// the smoke test all quote the same aircraft.
window.WB = window.WB || {};
WB.CONFIG = {
  title: "WATERLINE",
  craft: "MULE-9 water bomber",
  sorties: 12,          // one flying day, twelve graded trips
  fires: 18,            // named fires walking toward homes
  lakes: 9,             // scoop water bodies
  strips: 7,            // landing strips, none of them generous
  tankLitres: 6000,     // a full belly of lake water
  stallCleanKt: 82,     // stall speed with an empty tank
  stallFullKt: 118,     // stall speed carrying all 6,000 L
  maxKt: 188,           // flat-out, radials screaming
  ceilingFt: 6800,      // valley rim; above this the smoke wins
  startFuel: 1800,      // kg on board at each turnaround
  bingoFuel: 400,       // kg: below this, land or lose the aircraft
  dropAltFt: 620,       // the height where a drop lands on the line
  scoopMaxFt: 260,      // scoop run must be under this
  homesLimit: 40        // lose this many homes and the day is lost
};
WB.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
WB.lerp = (a, b, t) => a + (b - a) * WB.clamp(t, 0, 1);
WB.fmt = (n, d = 0) => Number(n || 0).toLocaleString("en-US",
  { minimumFractionDigits: d, maximumFractionDigits: d });
WB.PHASES = ["fly", "debrief", "crashed"];
WB.sign = n => (n >= 0 ? "+" : "") + WB.fmt(n);
WB.pct = (v, max) => Math.round(WB.clamp(max ? v / max : 0, 0, 1) * 100) + "%";
// Fraction of the tank currently aboard, 0 clean to 1 full. Stall speed, burn
// rate and climb all key off this one ratio.
WB.tankFrac = s => WB.clamp((s.water || 0) / WB.CONFIG.tankLitres, 0, 1);
WB.isPhase = (s, name) => WB.PHASES.includes(name) && s.phase === name;
// Stall speed for a given load, for panels that quote it without a state.
WB.stallForLitres = litres => Math.round(WB.CONFIG.stallCleanKt +
  (WB.CONFIG.stallFullKt - WB.CONFIG.stallCleanKt) *
  WB.clamp(litres / WB.CONFIG.tankLitres, 0, 1));
