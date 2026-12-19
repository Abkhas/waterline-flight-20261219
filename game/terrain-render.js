// One inked-poster valley, three compositions: cover (lake left, fire right, ring centre),
// land (runway perspective + PAPI + approach lights fills the frame), plan/debrief (same
// valley dimmed behind chart/ledger). Parallax ridges, pine forest, homes, smoke columns.
WB.drawTerrain = (c, s, W, H) => {
  const hor = s.shot === "land" ? 300 : WB.cameraFor(s).horizon;
  const sky = c.createLinearGradient(0, 0, 0, hor + 60);
  sky.addColorStop(0, "#16324f"); sky.addColorStop(0.55, "#c96a4a"); sky.addColorStop(1, "#ffd9a0");
  c.fillStyle = sky; c.fillRect(0, 0, W, hor + 62);
  c.fillStyle = "#ffe9b8"; c.beginPath(); c.arc(880, 96, 38, 0, 7); c.fill();
  c.fillStyle = "rgba(255,233,184,.25)"; c.beginPath(); c.arc(880, 96, 58, 0, 7); c.fill();
  const ridge = (base, amp, col, seed) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, hor);
    for (let x = 0; x <= W; x += 24) c.lineTo(x, hor - base - Math.abs(Math.sin(x / 165 + seed)) * amp - Math.sin(x / 43 + seed) * 13);
    c.lineTo(W, hor); c.closePath(); c.fill(); };
  ridge(126, 92, "#33506e", 1.2); ridge(64, 66, "#274435", 4.1); ridge(8, 40, "#1d3327", 2.3);
  const ground = c.createLinearGradient(0, hor, 0, H);
  ground.addColorStop(0, "#2c4a33"); ground.addColorStop(1, "#16281c");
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
  c.strokeStyle = "rgba(220,245,255,.65)"; c.lineWidth = 2;
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(70 + i * 26, hor + 104 + i * 9); c.lineTo(190 + i * 30, hor + 100 + i * 9); c.stroke(); }
  c.fillStyle = "#eaf7ff"; c.font = "bold 15px system-ui"; c.textAlign = "center";
  c.fillText("MIRROR LAKE · SCOOP <260 FT · 92–150 KT", 208, hor + 98);
  // fire line: flames, smoke column, homes at risk
  const fire = WB.FIRES[s.fireIdx % 18];
  for (let i = 0; i < 9; i++) { c.fillStyle = "rgba(38,34,38,.5)";
    c.beginPath(); c.arc(742 + i * 30, hor - 18 - i * 15, 22 + i * 5, 0, 7); c.fill(); }
  for (let i = 0; i < 30; i++) { const x = 690 + ((i * 47) % 316), y = hor + 70 + ((i * 31) % 96), hgt = 26 + ((i * 53) % 62);
    c.fillStyle = i % 3 ? "#ff7a2f" : "#ffc23c";
    c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x + Math.sin(i * 2.1) * 5, y - hgt); c.lineTo(x + 11, y); c.closePath(); c.fill(); }
  for (let i = 0; i < 7; i++) { const x = 706 + i * 42, y = hor + 178; // homes row
    c.fillStyle = "#e8dcc2"; c.fillRect(x, y, 20, 14); c.fillStyle = "#8a4a32";
    c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x + 10, y - 10); c.lineTo(x + 23, y); c.closePath(); c.fill(); }
  c.fillStyle = "#fff"; c.font = "bold 17px system-ui";
  c.fillText(fire.name.toUpperCase() + " FIRE · " + fire.homes + " HOMES · " + Math.round(fire.contained) + "%", 842, hor + 46, 350);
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
