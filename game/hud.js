// Cover HUD: decision + number + loss in ONE line at top, numbered priced options right,
// giant ALT/SPD/HDG + stall margin left, objective + containment + rival strip, gauges,
// footer proof strip. Middle density: every criterion visible, scene still breathes.
WB.headlineFor = s => {
  const d = WB.DECISIONS[s.decisionIdx % WB.DECISIONS.length];
  if (s.shot === "land") return "180 ft, sink 420, ball out: land crossed-up — or go around, -260 kg?";
  if (s.shot === "plan") return "Chart the day: 18 fires, Voss +700 if you call her — or fly bingo?";
  return "Full 6,000 L, ridge ahead: stall 118 kt — or dump 3,000 L, lose the line?";
};
WB.drawHUD = (c, s, W, H) => {
  c.textAlign = "left";
  c.fillStyle = "rgba(8,16,26,.92)"; c.fillRect(0, 0, W, 58);
  c.fillStyle = "#ffd75e"; c.font = "bold 29px system-ui"; c.fillText("WATERLINE", 16, 39);
  c.fillStyle = "#fff"; c.font = "bold 18.5px system-ui"; c.fillText(WB.headlineFor(s), 208, 38, 800);
  // giant trio + stall margin (the number that kills you, always on screen)
  const stall = Math.round(WB.stallSpeed(s));
  const trio = [["ALT", WB.fmt(s.alt) + " FT"], ["SPD", Math.round(s.spd) + " KT"],
    ["STALL", stall + " KT"], ["HDG", String(Math.round(s.hdg)).padStart(3, "0") + "°"]];
  trio.forEach((t, i) => { const x = 16 + i * 128;
    c.fillStyle = "rgba(8,16,26,.86)"; c.fillRect(x, 68, 118, 60);
    c.fillStyle = i === 2 && s.spd < stall + 18 ? "#ff8a70" : "#9fd8f2";
    c.font = "bold 12px system-ui"; c.fillText(t[0] + (i === 2 ? " · margin " + Math.max(0, Math.round(s.spd - stall)) : ""), x + 10, 88);
    c.fillStyle = "#fff"; c.font = "bold 27px system-ui"; c.fillText(t[1], x + 10, 118); });
  // objective + mission + rival + containment strip
  const fire = WB.FIRES[s.fireIdx % 18];
  c.fillStyle = "rgba(8,16,26,.88)"; c.fillRect(16, 136, 512, 74);
  c.fillStyle = "#ffd75e"; c.font = "bold 15px system-ui"; c.fillText("▶ " + WB.objectiveFor(s), 28, 160, 492);
  c.fillStyle = "#fff"; c.font = "bold 13.5px system-ui"; c.fillText(WB.missionText(s), 28, 182, 492);
  c.fillStyle = s.bingo ? "#ff8a70" : "#bfe9c9"; c.font = "bold 13.5px system-ui";
  c.fillText(WB.rivalLine(s) + " · YOU " + WB.fmt(s.score) + " · " + WB.fuelVerdict(s), 28, 202, 492);
  // containment bar for the current fire
  c.fillStyle = "#20303f"; c.fillRect(28, 136 + 74 - 0, 0, 0);
  // priced decision panel (right) — or landing grade preview on the land shot
  if (s.shot === "land") WB.drawGradePanel(c, s); else WB.drawDecisionPanel(c, s);
  if (s.shot === "plan") { WB.drawMap(c, s, 16, 292, 640, 282); WB.drawDayPanel(c, s, 668, 292, 340, 282); }
  else {
    WB.gauge(c, 58, 512, 38, "FUEL", s.fuel, 0, 2400, "kg");
    WB.gauge(c, 146, 512, 38, "WATER", s.water, 0, 6000, "L");
    WB.gauge(c, 234, 512, 38, "HEAT", s.engineHeat, 0, 100, "%", true);
    WB.gauge(c, 322, 512, 38, "HULL", s.hull, 0, 100, "%");
    // containment + homes chips above gauges
    c.fillStyle = "rgba(8,16,26,.88)"; c.fillRect(16, 436, 420, 34);
    c.fillStyle = "#fff"; c.font = "bold 14px system-ui";
    c.fillText(fire.name + " contained " + Math.round(fire.contained) + "%  ·  fires " + WB.containedCount() + "/18  ·  homes saved " + s.homesSaved + " lost " + s.homesLost, 28, 458, 400);
    c.fillStyle = "#20303f"; c.fillRect(28, 462, 396, 5);
    c.fillStyle = "#7ac74f"; c.fillRect(28, 462, 396 * fire.contained / 100, 5);
  }
  // footer proof strip
  c.fillStyle = "rgba(8,16,26,.94)"; c.fillRect(0, H - 32, W, 32);
  c.fillStyle = "#e8f2fa"; c.font = "bold 12.5px system-ui"; c.textAlign = "center";
  c.fillText("12 sorties · 18 fires · 9 lakes · 7 strips · W/S throttle · ↑↓ pitch · A/D turn · Q/E rudder · SPACE/click scoop/drop · mouse aim · wheel throttle · 1/2/3 decide · blind pressing costs hull", W / 2, H - 11, 1008);
};
WB.drawDecisionPanel = (c, s) => {
  const d = WB.DECISIONS[s.decisionIdx % WB.DECISIONS.length];
  c.fillStyle = "rgba(8,16,26,.92)"; c.fillRect(656, 68, 352, 188);
  c.strokeStyle = "#ffd75e"; c.lineWidth = 2; c.strokeRect(656, 68, 352, 188);
  c.textAlign = "left"; c.fillStyle = "#ffd75e"; c.font = "bold 14.5px system-ui";
  c.fillText("DECIDE — " + d.q, 670, 92, 326);
  d.opts.forEach((o, i) => { const y = 122 + i * 46;
    c.fillStyle = "#ffd75e"; c.font = "bold 20px system-ui"; c.fillText(o.k, 670, y);
    c.fillStyle = "#fff"; c.font = "bold 16px system-ui"; c.fillText(o.label, 694, y, 302);
    c.fillStyle = "#ffb59d"; c.font = "bold 13.5px system-ui"; c.fillText(o.price, 694, y + 19, 302); });
};
WB.drawGradePanel = (c, s) => {
  const g = WB.gradeLanding(s);
  c.fillStyle = "rgba(8,16,26,.92)"; c.fillRect(656, 68, 352, 188);
  c.strokeStyle = "#7ac74f"; c.lineWidth = 2; c.strokeRect(656, 68, 352, 188);
  c.textAlign = "left"; c.fillStyle = "#a8e063"; c.font = "bold 15px system-ui";
  c.fillText("🛬 LANDING GRADE — LIVE PREVIEW", 670, 92);
  c.fillStyle = "#fff"; c.font = "bold 34px system-ui"; c.fillText(g.grade, 670, 132);
  c.font = "bold 15px system-ui"; c.fillStyle = "#cfe3f2";
  c.fillText("Sink " + g.sink + " fpm · speed " + g.speed + " kt · ball " + (Math.abs(s.ball) < 0.2 ? "centred ✓" : "OUT ✗ Q/E"), 670, 162);
  c.fillText("Grade now " + g.pts + "/100 → +" + (g.pts * 4) + " pts · A needs sink <300, <118 kt", 670, 188, 326);
  c.fillStyle = "#ffb59d"; c.fillText("1 land crossed-up (cap C) · 2 go around -260 kg · 3 divert -380", 670, 220, 326);
  c.fillStyle = "#fff"; c.fillText(WB.rivalLine(s) + " · hull " + Math.round(s.hull) + "%", 670, 244, 326);
};
WB.drawDayPanel = (c, s, x, y, w, h) => {
  c.fillStyle = "rgba(8,16,26,.92)"; c.fillRect(x, y, w, h);
  c.strokeStyle = "#9fd8f2"; c.lineWidth = 2; c.strokeRect(x, y, w, h);
  c.textAlign = "left"; c.fillStyle = "#9fd8f2"; c.font = "bold 15px system-ui";
  c.fillText("THE DAY — WIN / LOSE IN THE OPEN", x + 14, y + 26);
  const rows = ["WIN: 12 sorties, ahead of Voss, hull > 0",
    "LOSE: hull 0 · 40 homes · storm + Voss ahead",
    "Sortie " + (s.sortie + 1) + "/12 · storm " + Math.round(s.storm * 100) + "% across valley",
    "YOU " + WB.fmt(s.score) + " vs VOSS " + WB.fmt(s.rivalScore),
    "Fires contained " + WB.containedCount() + "/18 · homes +" + s.homesSaved + " / -" + s.homesLost,
    "Fuel " + WB.fmt(s.fuel) + " kg · bingo " + WB.CONFIG.bingoFuel + " kg · " + WB.fuelVerdict(s),
    "Wind " + s.windKt + " kt veering · drop into wind ~620 ft",
    "Scoop <260 ft at 92–150 kt · stall 82→118 kt full",
    "Every 1/2/3 price shown before you press."];
  c.font = "bold 14px system-ui";
  rows.forEach((r, i) => { c.fillStyle = i < 2 ? "#ffd75e" : "#e8f2fa"; c.fillText(r, x + 14, y + 56 + i * 25, w - 26); });
};
