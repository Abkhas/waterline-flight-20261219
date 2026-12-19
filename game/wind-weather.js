// A valley wind that veers with altitude and a storm front that arrives
// whether you are ready or not. Drop into wind or the line walks off homes.
WB.windAt = s => {
  const base = WB.SORTIES[s.sortie % 12].windKt;
  return Math.round(base + Math.sin(s.t / 23) * 5 + s.alt / 420);
};
WB.gustAt = s => Math.round(Math.sin(s.t * 1.7) * s.storm * 38);
WB.crosswindKt = s => Math.round(Math.abs(Math.sin((s.hdg - 90) * Math.PI / 180)) * s.windKt);
WB.stepWeather = s => {
  s.windKt = WB.windAt(s);
  s.storm = Math.min(1, s.t / 900);
  s.gust = WB.gustAt(s);
  return s.windKt;
};
WB.weatherBrief = s => "Wind " + s.windKt + " kt veering \u00b7 storm front "
  + Math.round(s.storm * 100) + "% across the valley";
WB.stormVerdict = s => s.storm > 0.8 ? "storm closing the valley"
  : s.storm > 0.5 ? "storm halfway across" : "storm still distant";
