// Camera feel: how far the view lags behind the bank, how hard the airframe
// shakes in a thermal column, and where the horizon sits for each shot.
// Pure functions of state — rendering code just consumes the result.
window.WB = window.WB || {};
// Heavier bank, lazier camera: the view should feel like it is dragging
// six tonnes of water around the turn with you.
WB.cameraLag = s => WB.clamp(0.18 + Math.abs(s.bank || 0) / 240, 0.18, 0.42);
// Shake grows with updraft strength and with a stall buffet; a smooth
// cruise over the lake barely trembles.
WB.cameraShake = s => {
  const thermal = WB.clamp(Math.abs(s.updraft || 0) / 420, 0, 1);
  const buffet = s.stalled ? 0.85 : 0;
  const mag = Math.min(9, Math.max(thermal * 5, buffet * 6) + (s.shake || 0)); // cap: readable HUD
  const wobble = Math.sin((s.t || 0) * 31) * mag;
  const judder = Math.cos((s.t || 0) * 47) * mag * 0.6;
  return { x: wobble, y: judder, mag: Math.round(mag * 10) / 10 };
};
// Horizon drops as you climb and tilts away from the bank, so a heavy
// climbing turn reads as effort rather than a postcard.
WB.cameraFor = s => {
  const climb = WB.clamp((s.alt || 0) / WB.CONFIG.ceilingFt, 0, 1);
  const shake = WB.cameraShake(s);
  return {
    horizon: Math.round(392 - climb * 150 - (s.pitch || 0) * 46),
    shakeX: shake.x,
    shakeY: shake.y,
    lag: WB.cameraLag(s),
    bankTilt: -WB.clamp(s.bank || 0, -38, 38) * 0.35,
    framing: WB.framingFor(s)
  };
};
WB.framingFor = s => s.shot === "land" ? "final-approach"
  : s.shot === "plan" ? "valley-chart"
  : s.shot === "debrief" ? "day-ledger"
  : (s.water || 0) > 500 ? "heavy-climb" : "lake-run";
// One-line description for debug overlays and the debrief sheet.
WB.cameraVerdict = s => WB.framingFor(s) + " · lag " +
  WB.cameraLag(s).toFixed(2) + " · shake " + WB.cameraShake(s).mag + " px";
