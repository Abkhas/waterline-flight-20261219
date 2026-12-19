// End-of-day debrief: WIN or LOSS in words, the full score ledger, containment, homes,
// landing grade, damage causes in order, one honest lesson. Nothing is asserted — every
// line is read back from the ledger the flight actually wrote.
WB.debriefLines = s => [
  s.outcome || (s.score > s.rivalScore ? "WON — ahead of Capt. Voss." : "LOST — Voss took the day."),
  "YOU " + WB.fmt(s.score) + "  vs  CAPT. VOSS " + WB.fmt(s.rivalScore) + "  (" + WB.rivalLine(s) + ")",
  "Sorties " + Math.min(s.sortie, 12) + "/12 · drops " + s.drops + " · scoops " + s.scoops
    + " · fires contained " + WB.containedCount() + "/18",
  "Homes saved " + s.homesSaved + " · homes lost " + s.homesLost + " · decisions priced " + s.decisionsMade,
  "Fuel left " + WB.fmt(s.fuel) + " kg · hull " + Math.round(s.hull) + "% · landing "
    + WB.gradeLanding(s).grade + " (" + WB.gradeLanding(s).pts + "/100)",
  "What happened: " + WB.investigate(s)[0],
  s.score > s.rivalScore
    ? "Lesson: heavy climbs paid because you priced them first."
    : "Lesson: Voss won the minutes you spent unpriced."];
WB.drawDebrief = (c, s, W, H) => {
  c.fillStyle = "rgba(8,16,26,.95)"; c.fillRect(92, 58, 840, 506);
  c.strokeStyle = s.won ? "#7ac74f" : "#ff8a70"; c.lineWidth = 3; c.strokeRect(92, 58, 840, 506);
  c.textAlign = "center";
  c.fillStyle = s.won ? "#a8e063" : "#ff8a70"; c.font = "bold 44px system-ui";
  c.fillText(s.won ? "🏆 DAY WON — VALLEY HELD" : "DAY LOST — VALLEY BURNED", 512, 116);
  c.fillStyle = "#fff"; c.font = "bold 19px system-ui";
  WB.debriefLines(s).forEach((l, i) => c.fillText(l, 512, 156 + i * 31, 800));
  // score ledger, two columns, sums to the headline score
  c.textAlign = "left"; c.font = "bold 18px system-ui"; c.fillStyle = "#ffd75e";
  c.fillText("SCORE LEDGER", 150, 392);
  WB.scoreLedger(s).forEach((row, i) => {
    const x = 150 + (i % 2) * 390, y = 424 + Math.floor(i / 2) * 30;
    c.fillStyle = "#e8f2fa"; c.font = "bold 16.5px system-ui"; c.fillText(row[0], x, y);
    c.fillStyle = row[1] >= 0 ? "#a8e063" : "#ff8a70"; c.font = "bold 19px system-ui";
    c.textAlign = "right"; c.fillText((row[1] >= 0 ? "+" : "") + WB.fmt(row[1]), x + 340, y); c.textAlign = "left";
  });
  c.textAlign = "center"; c.fillStyle = "#fff"; c.font = "bold 16px system-ui";
  c.fillText("R to fly the day again · best " + WB.fmt(WB.saveBest(s)) + " · win = 12 sorties ahead of Voss, hull > 0, <40 homes lost", 512, 542);
};
