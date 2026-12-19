// Chase camera: lag behind bank/pitch, shake only when the aircraft complains
// (stall buffet, engine heat, smoke-gap scrape). Horizon moves with pitch so
// climb and dive read in the frame before they read on the gauges.
WB.cameraLag = s => WB.clamp(0.18 + Math.abs(s.bank) / 240, 0.18, 0.42);
WB.cameraShake = s => {
  const buffet = s.stalled ? 1 : 0;
  const heat = s.engineHeat > 90 ? 0.45 : 0;
  return WB.clamp(Math.max(s.shake || 0, buffet, heat), 0, 1);
};
WB.cameraFor = s => {
  const shake = WB.cameraShake(s);
  return {
    zoom: 1 + Math.min(0.12, s.spd / 1600),
    shakeX: (Math.random() - 0.5) * shake * 7,
    shakeY: (Math.random() - 0.5) * shake * 5,
    horizon: 330 - s.pitch * 46 - s.bank * 0.4,
    lag: WB.cameraLag(s),
  };
};
WB.framingFor = s => s.shot === "land" ? "final-approach"
  : s.shot === "plan" ? "valley-chart" : "heavy-climb chase";
