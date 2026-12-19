// Valley weather: a veering wind, gusts off the ridge, and a storm front
// that closes the day. Wind is priced into every drop and every landing,
// so the brief states it plainly and the model keeps moving it.
window.WB = window.WB || {};
// Current wind as direction and strength; direction veers slowly with the
// storm, which is why the morning brief is stale by the third sortie.
WB.windAt = s => ({
  kt: Math.round(s.windKt || 0),
  fromDeg: Math.round((235 + (s.storm || 0) * 70 + Math.sin((s.t || 0) / 240) * 18 + 360) % 360),
  gustKt: WB.gustAt(s)
});
WB.gustAt = s => Math.round(Math.sin((s.t || 0) * 1.7) * (s.storm || 0) * 38);
// Crosswind component on the current heading, for the landing preview.
WB.crosswindKt = s => Math.round(
  Math.abs(Math.sin(((s.hdg || 0) - 90) * Math.PI / 180)) * (s.windKt || 0));
// Step the weather: storm builds across the day, wind freshens and veers,
// gusts roughen the ride and nudge the aim point around.
WB.stepWeather = s => {
  const dayFrac = WB.clamp((s.dayT || 0) / (WB.DAY_SECONDS || 1500), 0, 1);
  s.storm = WB.clamp(0.22 + dayFrac * 0.72 + Math.sin((s.t || 0) / 300) * 0.05, 0, 1);
  s.windKt = Math.round(8 + s.storm * 22 + Math.sin((s.t || 0) / 170) * 3);
  s.gust = WB.gustAt(s);
  if (Math.abs(s.gust) > 18) s.shake = Math.min(5, (s.shake || 0) + 0.02);
  return s.windKt;
};
WB.weatherBrief = s => "Wind " + Math.round(s.windKt || 0) + " kt veering · storm front " +
  WB.pct(s.storm || 0, 1) + " across the valley · gusts " + WB.sign(WB.gustAt(s)) + " kt";
WB.dropWindTax = s => Math.round(WB.clamp((s.windKt || 0) / 220, 0, 0.16) * 100); // % accuracy wind steals
WB.stormVerdict = s => (s.storm || 0) > 0.8 ? "storm closing the valley"
  : (s.storm || 0) > 0.55 ? "storm building — Voss feels it too"
  : (s.storm || 0) > 0.3 ? "wind freshening, drops will drift"
  : "valley air workable";
