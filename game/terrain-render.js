// One inked-poster valley, three compositions: cover (lake left, fire right, ring centre),
// land (runway perspective + PAPI + approach lights fills the frame), plan/debrief (same
// valley dimmed behind chart/ledger). Parallax ridges, pine forest, homes, smoke columns.
WB.drawTerrain = (c, s, W, H) => {
  const hor = s.shot === "land" ? 300 : WB.cameraFor(s).horizon;
  const sky = c.createLinearGradient(0, 0, 0, hor + 60);
  sky.addColorStop(0, "#1d4568"); sky.addColorStop(0.5, "#7d7fa8");
  sky.addColorStop(0.78, "#e07a4e"); sky.addColorStop(1, "#ffe3ae");
  c.fillStyle = sky; c.fillRect(0, 0, W, hor + 62);
  c.fillStyle = "#ffe9b8"; c.beginPath(); c.arc(880, 96, 38, 0, 7); c.fill();
  c.fillStyle = "rgba(255,233,184,.25)"; c.beginPath(); c.arc(880, 96, 58, 0, 7); c.fill();
  const ridgeY = (base, amp, seed, x) =>
    hor - base - Math.abs(Math.sin(x / 165 + seed)) * amp - Math.sin(x / 43 + seed) * 13;
  const ridge = (base, amp, col, rim, seed) => {
    const g = c.createLinearGradient(0, hor - base - amp, 0, hor);
    g.addColorStop(0, col); g.addColorStop(1, "#14231b");
    c.fillStyle = g; c.beginPath(); c.moveTo(0, hor);
    for (let x = 0; x <= W; x += 16) c.lineTo(x, ridgeY(base, amp, seed, x));
    c.lineTo(W, hor); c.closePath(); c.fill();
    // sun rim-light along the crest + shaded gullies: depth, not flat bands
    c.strokeStyle = rim; c.lineWidth = 2.5; c.beginPath();
    for (let x = 0; x <= W; x += 16) { const y = ridgeY(base, amp, seed, x);
      x ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
    c.strokeStyle = "rgba(0,0,0,.22)"; c.lineWidth = 5;
    for (let i = 0; i < 9; i++) { const x = 40 + i * 118 + seed * 17;
      c.beginPath(); c.moveTo(x, ridgeY(base, amp, seed, x) + 4);
      c.lineTo(x + 26, hor - 6); c.stroke(); }
  };
  ridge(126, 92, "#3d6284", "rgba(255,217,160,.75)", 1.2);
  ridge(64, 66, "#2f5a40", "rgba(255,205,140,.55)", 4.1);
  ridge(8, 40, "#234434", "rgba(190,230,190,.35)", 2.3);
  const ground = c.createLinearGradient(0, hor, 0, H);
  ground.addColorStop(0, "#38603f"); ground.addColorStop(0.55, "#274a30");
  ground.addColorStop(1, "#16281c");
  c.fillStyle = ground; c.fillRect(0, hor, W, H - hor);
  // pine forest texture (deterministic, so screenshots are stable)
  for (let i = 0; i < 130; i++) {
    const x = (i * 83) % W, y = hor + 18 + ((i * 47) % (H - hor - 90)), hgt = 9 + (i % 5) * 4;
    c.fillStyle = i % 4 ? "#1e3d29" : "#2e5a3a";
    c.beginPath(); c.moveTo(x - 5, y); c.lineTo(x, y - hgt); c.lineTo(x + 5, y); c.closePath(); c.fill();
  }
  if (s.shot === "land") return WB.drawRunway(c, s, W, H, hor);
  if (s.shot === "plan" || s.phase === "debrief") return; // chart/ledger own the frame, no ghost labels
  // scoop lake with wake lines + window label
  c.fillStyle = "#2f8fb8"; c.beginPath(); c.ellipse(208, hor + 122, 202, 46, 0, 0, 7); c.fill();
  c.fillStyle = "#3fa7c9"; c.beginPath(); c.ellipse(208, hor + 116, 188, 40, 0, 0, 7); c.fill();
  // sun glint path + ridge reflection shimmering on the scoop water
  const glint = c.createLinearGradient(120, hor + 84, 330, hor + 160);
  glint.addColorStop(0, "rgba(255,233,184,0)"); glint.addColorStop(0.5, "rgba(255,233,184,.5)");
  glint.addColorStop(1, "rgba(255,233,184,0)");
  c.fillStyle = glint; c.beginPath(); c.ellipse(228, hor + 122, 150, 34, -0.06, 0, 7); c.fill();
  c.strokeStyle = "rgba(220,245,255,.65)"; c.lineWidth = 2;
  for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(70 + i * 26, hor + 100 + i * 8); c.lineTo(190 + i * 30, hor + 96 + i * 8); c.stroke(); }
  c.strokeStyle = "rgba(38,68,52,.55)"; c.lineWidth = 3;
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(96 + i * 44, hor + 138 + (i % 2) * 7);
    c.lineTo(150 + i * 44, hor + 134 + (i % 2) * 7); c.stroke(); }
  c.fillStyle = "rgba(8,28,44,.72)"; c.beginPath();
  c.ellipse(208, hor + 92, 196, 15, 0, 0, 7); c.fill();
  c.fillStyle = "#eaf7ff"; c.font = "bold 15px system-ui"; c.textAlign = "center";
  c.fillText("MIRROR LAKE · SCOOP <260 FT · 92–150 KT", 208, hor + 97);
  // Home Strip 27 ahead in the distance: runway proof on the cover itself
  c.fillStyle = "#39414a"; c.beginPath();
  c.moveTo(572, hor + 60); c.lineTo(618, hor + 14); c.lineTo(656, hor + 14);
  c.lineTo(710, hor + 60); c.closePath(); c.fill();
  c.strokeStyle = "rgba(255,255,255,.95)"; c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(572, hor + 60); c.lineTo(618, hor + 14);
  c.moveTo(710, hor + 60); c.lineTo(656, hor + 14); c.stroke();
  c.fillStyle = "#fff";
  c.fillRect(638, hor + 22, 4, 9); c.fillRect(637, hor + 38, 5, 12);
  c.fillRect(596, hor + 50, 14, 6); c.fillRect(628, hor + 50, 14, 6);
  c.fillRect(660, hor + 50, 14, 6);
  c.font = "bold 17px system-ui"; c.textAlign = "center";
  c.fillText("27", 641, hor + 48);
  c.font = "bold 13px system-ui";
  c.fillStyle = "rgba(8,16,26,.85)"; c.fillRect(578, hor - 12, 124, 21);
  c.fillStyle = "#fff"; c.fillText("HOME STRIP 27", 640, hor + 3);
  // fire line: layered flames, drifting smoke column, homes at risk
  const fire = WB.FIRES[s.fireIdx % 18];
  for (let i = 0; i < 13; i++) { // smoke rises into the gap under the panel, drifts right
    const t = i / 12, x = 762 + t * 168 + Math.sin(i * 1.3) * 12;
    const y = hor + 26 - t * 76, r = 17 + t * 30;
    const sg = c.createRadialGradient(x, y, 2, x, y, r);
    sg.addColorStop(0, "rgba(44,38,44," + (0.78 - t * 0.42) + ")");
    sg.addColorStop(1, "rgba(52,46,50,0)");
    c.fillStyle = sg; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  const flame = (x, y, w, h, lean, col) => { c.fillStyle = col; c.beginPath();
    c.moveTo(x - w, y);
    c.quadraticCurveTo(x - w * 0.7, y - h * 0.55, x + lean, y - h);
    c.quadraticCurveTo(x + w * 0.75, y - h * 0.5, x + w, y);
    c.quadraticCurveTo(x, y + h * 0.08, x - w, y); c.closePath(); c.fill(); };
  for (let i = 0; i < 30; i++) { const x = 690 + ((i * 47) % 316),
      y = hor + 72 + ((i * 31) % 96), hgt = 30 + ((i * 53) % 66), lean = Math.sin(i * 2.1) * 7;
    flame(x, y, 13, hgt, lean, i % 3 ? "#e85a1e" : "#ff7a2f");
    flame(x, y, 8.5, hgt * 0.72, lean * 0.8, "#ffc23c");
    flame(x, y, 4.5, hgt * 0.44, lean * 0.6, "#fff3c4"); }
  for (let i = 0; i < 7; i++) { const x = 706 + i * 42, y = hor + 178; // homes row
    c.fillStyle = "#e8dcc2"; c.fillRect(x, y, 20, 14); c.fillStyle = "#8a4a32";
    c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x + 10, y - 10); c.lineTo(x + 23, y); c.closePath(); c.fill(); }
  c.fillStyle = "rgba(40,14,6,.78)"; c.fillRect(688, hor + 24, 320, 28);
  c.fillStyle = "#fff"; c.font = "bold 17px system-ui"; c.textAlign = "center";
  c.fillText(fire.name.toUpperCase() + " FIRE · " + fire.homes + " HOMES · " + Math.round(fire.contained) + "%", 848, hor + 44, 312);
  // drop ring with wind arrow (drop into wind, priced on the HUD)
  c.strokeStyle = "#ffd75e"; c.lineWidth = 5; c.beginPath(); c.ellipse(596, hor + 102, 78, 27, 0, 0, 7); c.stroke();
  c.strokeStyle = "rgba(255,215,94,.5)"; c.lineWidth = 2; c.beginPath(); c.ellipse(596, hor + 102, 52, 17, 0, 0, 7); c.stroke();
  c.fillStyle = "#ffd75e"; c.font = "bold 14px system-ui"; c.fillText("DROP RING · ~620 FT", 596, hor + 98);
  c.strokeStyle = "#fff"; c.lineWidth = 3; c.beginPath(); c.moveTo(512, hor + 66); c.lineTo(596, hor + 66); c.stroke();
  c.beginPath(); c.moveTo(596, hor + 66); c.lineTo(582, hor + 58); c.moveTo(596, hor + 66); c.lineTo(582, hor + 74); c.stroke();
  c.fillStyle = "#fff"; c.font = "bold 12px system-ui"; c.fillText("WIND " + s.windKt + " KT →", 554, hor + 54);
};
WB.drawRunway = (c, s, W, H, hor) => {
  // Final approach: strip fills the lower frame, PAPI left, threshold + numbers, windsock.
  c.fillStyle = "#33383f"; c.beginPath();
  c.moveTo(300, H); c.lineTo(478, hor + 66); c.lineTo(546, hor + 66); c.lineTo(724, H); c.closePath(); c.fill();
  c.strokeStyle = "#fff"; c.lineWidth = 4;
  c.beginPath(); c.moveTo(300, H); c.lineTo(478, hor + 66); c.moveTo(724, H); c.lineTo(546, hor + 66); c.stroke();
  c.fillStyle = "#fff";
  for (let i = 0; i < 6; i++) { const t = i / 6, y = hor + 84 + t * t * 250, wdt = 3 + t * 9;
    c.fillRect(512 - wdt / 2, y, wdt, 8 + t * 30); }
  for (let i = 0; i < 4; i++) c.fillRect(428 + i * 44, H - 92, 26, 62); // threshold bars
  const stripName = WB.missionFor(s.sortie).strip, stripNum = (stripName.match(/\d+/) || ["27"])[0];
  c.font = "bold 54px system-ui"; c.textAlign = "center"; c.fillText(stripNum, 512, H - 132);
  // PAPI: two white two red = on glidepath, read from sink rate
  const onPath = Math.abs(s.vsi + 420) < 160;
  for (let i = 0; i < 4; i++) { c.fillStyle = (onPath ? i < 2 : i < 1) ? "#fff" : "#ff4a2f";
    c.beginPath(); c.arc(648 + i * 26, hor + 150, 9, 0, 7); c.fill(); }
  c.fillStyle = "#fff"; c.font = "bold 13px system-ui"; c.fillText("PAPI " + (onPath ? "2W 2R · ON PATH" : "TOO LOW"), 687, hor + 126);
  c.fillStyle = "rgba(8,16,26,.88)"; c.fillRect(372, hor + 72, 280, 26); c.fillStyle = "#fff";
  c.fillText(stripName.toUpperCase() + " · 620 M · WIND " + s.windKt + " KT", 512, hor + 90);
  // windsock + strip buildings + parked Voss plane silhouette
  c.strokeStyle = "#ddd"; c.lineWidth = 3; c.beginPath(); c.moveTo(778, hor + 210); c.lineTo(778, hor + 130); c.stroke();
  c.fillStyle = "#ff7a2f"; c.beginPath(); c.moveTo(778, hor + 130); c.lineTo(826, hor + 140); c.lineTo(778, hor + 150); c.closePath(); c.fill();
  c.fillStyle = "#24313f"; c.fillRect(24, hor + 96, 132, 46);
  c.fillStyle = "#ffd75e"; c.font = "bold 13px system-ui"; c.fillText("FIRE BASE", 90, hor + 124);
};
