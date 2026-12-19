// Smoke, spray and stall buffet: effects report state, they never decorate
// over it. If it flashes, the model is actually in that condition.
WB.drawStallWarning = (c, s, W) => {
  if (!s.stalled) return;
  c.fillStyle = "rgba(255,60,40,.16)"; c.fillRect(0, 0, W, 640);
  c.fillStyle = "#fff"; c.font = "bold 30px system-ui"; c.textAlign = "center";
  c.fillText("STALL \u2014 NOSE DOWN, ADD POWER", W / 2, 86);
};
WB.drawScoopSpray = (c, s) => {
  if (!s.scooping) return;
  c.strokeStyle = "rgba(190,235,250,.9)"; c.lineWidth = 4;
  for (let i = 0; i < 7; i++) {
    c.beginPath();
    c.moveTo(300 + i * 22, 470);
    c.lineTo(270 + i * 30, 410 - (i % 3) * 22);
    c.stroke();
  }
};
WB.drawHeatShimmer = (c, s) => {
  if (s.engineHeat <= 86) return;
  c.fillStyle = "rgba(255,122,47,.20)";
  c.font = "bold 15px system-ui"; c.textAlign = "center";
  c.fillText("ENGINE HEAT " + Math.round(s.engineHeat) + "%", 512, 108);
};
WB.drawEffects = (c, s, W, H) => {
  WB.drawStallWarning(c, s, W);
  WB.drawScoopSpray(c, s);
  WB.drawHeatShimmer(c, s);
};
