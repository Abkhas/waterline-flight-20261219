// Campaign layer: the day has a clock, fires spread, homes are lost, and the day is WON or LOST.
// Win: finish 12 sorties (or contain 10 fires) ahead of Capt. Voss with hull > 0.
// Lose: hull 0, flameout away from a strip, 40 homes lost, or Voss ahead when the storm closes the valley.
WB.DAY_SECONDS = 1500;                 // 25-minute flying day, storm front is the hard stop
WB.objectiveFor = s => {
  const m = WB.missionFor(s.sortie), fire = WB.FIRES[s.fireIdx % 18];
  if (s.phase === "debrief") return s.outcome || "Day over — read the debrief";
  if (s.bingo && s.water < 500) return "BINGO: land at " + m.strip + " now, or glide in dead-stick";
  if (s.shot === "land" || (s.alt < 400 && fire.contained >= 70)) return "LAND graded at " + m.strip + " — sink, speed, ball";
  if (s.water < 500) return "SCOOP " + m.lake + " — under 260 ft, 92–150 kt, SPACE";
  if (fire.contained < 70) return "DROP on " + fire.name + " ring at ~620 ft into " + s.windKt + " kt wind — SPACE";
  return "RETURN: land graded at " + m.strip + " (sink < 500 fpm, ball centred)";
};
WB.containedCount = () => WB.FIRES.filter(f => f.contained >= 70).length;
WB.homesSaved = s => s.homesSaved, WB.homesLost = s => s.homesLost;
WB.stepCampaign = (s, dt) => {
  if (s.phase !== "fly") return;
  s.dayT += dt;
  // Fire spread: uncontained fires grow; every ~90 s the worst fire takes homes. Drops are the only brake.
  s.spreadT += dt;
  WB.FIRES.forEach(f => { if (f.contained < 70) f.intensity = Math.min(100, f.intensity + dt * 0.22); });
  if (s.spreadT > 90) {
    s.spreadT = 0;
    const worst = WB.FIRES.filter(f => f.contained < 70).sort((a, b) => b.intensity - a.intensity)[0];
    if (worst && worst.homes > 0) {
      const lost = Math.min(worst.homes, 1 + Math.floor(worst.intensity / 34));
      worst.homes -= lost; s.homesLost += lost; s.score -= lost * 220;
      s.log.push("🔥 " + worst.name + " took " + lost + " homes  -" + (lost * 220) + " — contain it or lose the valley");
    }
  }
  // Decision clock: a priced fork every ~45 s of flying, never two at once.
  s.decisionT += dt;
  if (!s.decision && s.decisionT > 45) { s.decision = true; s.decisionT = 0; s.log.push("⚖ DECIDE with 1/2/3 — every price is shown before you press"); }
  // Endings, checked in the open so the debrief can name the exact one.
  if (s.hull <= 0) WB.endDay(s, false, "LOST — hull gone. The Mule-9 does not fly home.");
  else if (s.homesLost >= 40) WB.endDay(s, false, "LOST — 40 homes burned while the tank was elsewhere.");
  else if (s.dayT >= WB.DAY_SECONDS) WB.endDay(s, s.score > s.rivalScore && WB.containedCount() >= 6,
    s.score > s.rivalScore ? "WON — storm closed the valley with you ahead of Voss." : "LOST — storm closed the valley, Voss ahead.");
  else if (s.sortie >= 12) WB.endDay(s, s.score > s.rivalScore, s.score > s.rivalScore
    ? "WON — 12 sorties flown, ahead of Capt. Voss." : "LOST — 12 sorties flown, Voss took the day.");
};
WB.endDay = (s, won, why) => {
  if (s.phase === "debrief") return;
  s.phase = "debrief"; s.won = won; s.outcome = why;
  s.score += won ? 1500 : 0; s.log.push(why + (won ? "  +1,500 day bonus" : ""));
  WB.saveBest(s);
};
// A sortie completes on a graded landing after a drop, or by containing its fire; then the next
// lake/fire/strip triple is briefed. Refuel/repair between sorties is priced, never free.
WB.completeSortie = s => {
  const g = WB.gradeLanding(s);
  s.landingPts += g.pts; s.score += g.pts * 4;
  s.log.push("🛬 Landing " + g.grade + " (" + g.pts + "/100, sink " + g.sink + " fpm)  +" + (g.pts * 4));
  const refuel = Math.round((WB.CONFIG.startFuel - s.fuel) * 0.35), repair = Math.round((100 - s.hull) * 6);
  s.score -= refuel + repair; s.fuel = WB.CONFIG.startFuel; s.hull = Math.min(100, s.hull + 22);
  s.log.push("Turnaround priced: fuel -" + refuel + " · repair -" + repair + " · hull patched to " + Math.round(s.hull) + "%");
  s.sortie++; s.fireIdx = (s.fireIdx + 3) % 18; s.decision = true; s.decisionT = 0;
  if (s.sortie >= 12) { WB.stepCampaign(s, 0); return; }
  s.alt = 900; s.spd = 128; s.water = 0; s.vsi = 300;
  s.log.push("▶ " + WB.missionText(s));
};
WB.scoreLedger = s => [
  ["Drops on the line", s.dropPts], ["Homes saved bonus", s.homesSaved * 60],
  ["Landing grades", s.landingPts * 4], ["Decisions priced", s.decisionPts],
  ["Waste & damage", -s.wastePts], ["Homes lost", -s.homesLost * 220],
  ["Day bonus", s.won ? 1500 : 0]];
