// Valley chart: all 18 fires, 9 lakes, 7 strips on one readable map — the scale proof,
// drawn from the same world data the physics uses, so the chart can never lie about the game.
WB.drawMap = (c, s, x, y, w, h) => {
  c.save();
  c.fillStyle = "rgba(16,42,64,.96)"; c.fillRect(x, y, w, h);
  c.strokeStyle = "#ffd75e"; c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.fillStyle = "#ffd75e"; c.font = "bold 18px system-ui"; c.textAlign = "left";
  c.fillText("VALLEY CHART — 18 fires · 9 scoop lakes · 7 strips", x + 14, y + 24);
  const mx = v => x + 18 + v * (w - 36), my = v => y + 44 + v * (h - 96);
  // river the lakes sit on
  c.strokeStyle = "#3fa7c9"; c.lineWidth = 9; c.beginPath();
  for (let i = 0; i <= 24; i++) { const px = mx(i / 24), py = my(0.62 + Math.sin(i / 3.1) * 0.10); i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.stroke();
  // ridge line the heavy climb must clear
  c.strokeStyle = "#8aa0b4"; c.lineWidth = 3; c.setLineDash([9, 7]); c.beginPath();
  for (let i = 0; i <= 24; i++) { const px = mx(i / 24), py = my(0.30 + Math.sin(i / 2.4) * 0.09); i ? c.lineTo(px, py) : c.moveTo(px, py); }
  c.stroke(); c.setLineDash([]);
  c.fillStyle = "#cfe3f2"; c.font = "bold 13px system-ui"; c.fillText("RIDGE 2,900 FT — full tank stalls 118 kt", x + 16, my(0.16));
  WB.LAKES.forEach((l, i) => {
    c.fillStyle = "#3fa7c9"; c.beginPath(); c.ellipse(mx(l.x), my(0.62 + Math.sin(l.x * 24 / 3.1) * 0.10), 19, 9, 0, 0, 7); c.fill();
    if (i % 3 === 0) { c.fillStyle = "#bfe9f7"; c.font = "bold 12px system-ui"; c.textAlign = "center"; c.fillText(l.name, mx(l.x), my(0.80)); }
  });
  WB.FIRES.forEach((f, i) => {
    const fx = mx(f.x), fy = my(0.42 + ((i * 37) % 10) / 55);
    c.fillStyle = f.contained >= 70 ? "#7ac74f" : f.intensity > 75 ? "#ff4a2f" : "#ff9a2f";
    c.beginPath(); c.moveTo(fx - 8, fy + 7); c.lineTo(fx, fy - 13 - f.intensity / 8); c.lineTo(fx + 8, fy + 7); c.closePath(); c.fill();
    if (i === s.fireIdx % 18) { c.strokeStyle = "#ffd75e"; c.lineWidth = 2; c.beginPath(); c.arc(fx, fy, 15, 0, 7); c.stroke();
      c.fillStyle = "#ffd75e"; c.font = "bold 13px system-ui"; c.textAlign = "center"; c.fillText(f.name.toUpperCase() + " " + Math.round(f.contained) + "%", fx, fy - 22); }
  });
  WB.STRIPS.forEach((st, i) => {
    const sx = mx(st.x), sy = my(0.90);
    c.fillStyle = "#e8f2fa"; c.fillRect(sx - 14, sy - 4, 28, 8);
    if (i % 2 === 0) { c.font = "bold 12px system-ui"; c.textAlign = "center"; c.fillText(st.name, sx, sy + 19); }
  });
  // planned route: lake -> fire -> strip, dashed, with the aircraft on it
  const m = WB.missionFor(s.sortie);
  const lake = WB.LAKES.find(l => l.name === m.lake) || WB.LAKES[0];
  const fire = WB.FIRES[s.fireIdx % 18], strip = WB.STRIPS.find(t => t.name === m.strip) || WB.STRIPS[0];
  c.strokeStyle = "#ffd75e"; c.lineWidth = 2.5; c.setLineDash([6, 5]); c.beginPath();
  c.moveTo(mx(lake.x), my(0.62)); c.lineTo(mx(fire.x), my(0.47)); c.lineTo(mx(strip.x), my(0.90)); c.stroke(); c.setLineDash([]);
  const ax = mx(WB.clamp(s.x % 1, 0.03, 0.97)), ay = my(0.50);
  c.fillStyle = "#fff"; c.beginPath(); c.moveTo(ax + 11, ay); c.lineTo(ax - 8, ay - 6); c.lineTo(ax - 4, ay); c.lineTo(ax - 8, ay + 6); c.closePath(); c.fill();
  c.font = "bold 13px system-ui"; c.textAlign = "left"; c.fillText("YOU · MULE-9", ax + 14, ay + 4);
  c.fillStyle = "#ffb59d"; c.fillText("▲ VOSS", mx(0.80), my(0.40));
  c.restore();
};
