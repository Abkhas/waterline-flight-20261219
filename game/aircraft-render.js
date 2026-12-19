// The Mule-9, three-quarter chase: tapered hull, high wing with struts, twin radial
// nacelles with blurred prop discs, tail, scoop doors + water state readable at a glance.
// Capt. Voss's grey Mule-7 flies the same frame smaller — the race is visible, not a number.
WB.drawPlane = (c, x, y, scale, bank, hullCol, wingCol, label, waterFrac, dropping) => {
  c.save(); c.translate(x, y); c.rotate(bank * Math.PI / 180 * 0.5); c.scale(scale, scale);
  c.fillStyle = "rgba(0,0,0,.28)"; c.beginPath(); c.ellipse(10, 66, 158, 15, 0, 0, 7); c.fill();
  // far wing + tailplane
  c.fillStyle = wingCol; c.beginPath(); c.moveTo(-38, -14); c.lineTo(44, -58); c.lineTo(82, -52); c.lineTo(26, -4); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-138, 2); c.lineTo(-186, -22); c.lineTo(-178, -6); c.lineTo(-128, 12); c.closePath(); c.fill();
  // fuselage, tapered nose to tail, belly step for the scoop hull
  const body = c.createLinearGradient(0, -26, 0, 30);
  body.addColorStop(0, hullCol); body.addColorStop(1, "#7e2c18");
  c.fillStyle = body; c.beginPath();
  c.moveTo(-152, -2); c.quadraticCurveTo(-60, -24, 60, -20); c.quadraticCurveTo(150, -16, 176, 2);
  c.quadraticCurveTo(150, 20, 60, 26); c.lineTo(-30, 28); c.lineTo(-52, 18); c.lineTo(-128, 16);
  c.quadraticCurveTo(-152, 10, -152, -2); c.closePath(); c.fill();
  c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(-140, 8, 292, 5); // cheatline
  // vertical tail with flash
  c.fillStyle = hullCol; c.beginPath(); c.moveTo(-150, -4); c.lineTo(-190, -58); c.lineTo(-156, -62); c.lineTo(-120, -14); c.closePath(); c.fill();
  c.fillStyle = "#ffd75e"; c.beginPath(); c.moveTo(-172, -52); c.lineTo(-152, -54); c.lineTo(-138, -28); c.lineTo(-156, -26); c.closePath(); c.fill();
  // near wing + struts
  c.fillStyle = wingCol; c.beginPath(); c.moveTo(-66, -8); c.lineTo(8, -62); c.lineTo(64, -56); c.lineTo(24, 2); c.closePath(); c.fill();
  c.strokeStyle = "rgba(20,30,40,.7)"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-30, 16); c.lineTo(6, -34); c.moveTo(34, 16); c.lineTo(44, -32); c.stroke();
  // cockpit + windows
  c.fillStyle = "#16283a"; c.beginPath(); c.ellipse(118, -12, 36, 14, -0.12, 0, 7); c.fill();
  c.fillStyle = "rgba(190,230,250,.9)"; c.beginPath(); c.ellipse(128, -15, 20, 8, -0.12, 0, 7); c.fill();
  c.fillStyle = "#16283a"; [-96, -70, 66, 88].forEach(wx => { c.beginPath(); c.arc(wx, -4, 6, 0, 7); c.fill(); });
  // twin radials: nacelle, blurred prop disc, hub
  [-52, 30].forEach(ex => {
    c.fillStyle = "#2b2b2b"; c.beginPath(); c.ellipse(ex, -34, 19, 19, 0, 0, 7); c.fill();
    c.fillStyle = "rgba(230,240,248,.30)"; c.beginPath(); c.ellipse(ex + 8, -34, 9, 40, 0.35, 0, 7); c.fill();
    c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 2.5;
    c.beginPath(); c.ellipse(ex + 8, -34, 9, 40, 0.35, 0, 7); c.stroke();
    c.fillStyle = "#ffd75e"; c.beginPath(); c.arc(ex + 8, -34, 5, 0, 7); c.fill();
  });
  c.font = "bold 20px system-ui"; c.textAlign = "center";
  c.strokeStyle = "rgba(90,26,10,.9)"; c.lineWidth = 4; c.strokeText(label, -18, 22);
  c.fillStyle = "#fff"; c.fillText(label, -18, 22);
  // tank doors + water bar on the hull
  c.fillStyle = "#20303f"; c.fillRect(-58, 28, 104, 13);
  c.fillStyle = "#3fa7c9"; c.fillRect(-58, 28, 104 * WB.clamp(waterFrac, 0, 1), 13);
  c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = 1.5; c.strokeRect(-58, 28, 104, 13);
  if (dropping) { const g = c.createLinearGradient(0, 40, 0, 170);
    g.addColorStop(0, "rgba(160,220,248,.95)"); g.addColorStop(1, "rgba(120,205,240,.25)");
    c.fillStyle = g; c.beginPath(); c.moveTo(-46, 42); c.lineTo(46, 42); c.lineTo(96, 172); c.lineTo(-92, 172); c.closePath(); c.fill(); }
  c.restore();
};
WB.drawAircraft = (c, s, x, y, scale) => {
  // Voss first (behind), grey, higher and smaller, labelled — boss/rival in frame
  const vx = s.shot === "land" ? 852 : 552, vy = s.shot === "land" ? 322 : 272;
  WB.drawPlane(c, vx, vy, 0.46, -8, "#5a6a76", "#93a5b2", "VOSS", 0.6, false);
  c.fillStyle = "#fff"; c.font = "bold 13px system-ui"; c.textAlign = "center";
  c.fillText("CAPT. VOSS · MULE-7", vx, vy - 42);
  WB.drawPlane(c, x, y, scale, s.bank, "#d94f30", "#f2e3c2", "MULE-9", s.water / 6000, s.dropping);
  if (s.scooping) { c.strokeStyle = "rgba(200,240,255,.95)"; c.lineWidth = 4;
    for (let i = 0; i < 8; i++) { c.beginPath(); c.moveTo(x - 90 + i * 24, y + 52);
      c.lineTo(x - 120 + i * 32, y - 6 - (i % 3) * 24); c.stroke(); } }
};
