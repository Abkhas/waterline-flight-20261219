// Twelve sorties, three goal shapes: douse, protect homes, land graded.
// Variety is the depth proof \u2014 no two sorties ask the same question twice.
WB.missionFor = i => WB.SORTIES[i % 12];
WB.missionText = s => {
  const m = WB.missionFor(s.sortie);
  return "SORTIE " + m.n + "/12 \u00b7 scoop " + m.lake + " \u2192 douse "
    + m.fire + " \u2192 " + m.strip + " (" + m.goal + ")";
};
WB.goalShapes = () => {
  const shapes = {};
  WB.SORTIES.forEach(m => { shapes[m.goal] = (shapes[m.goal] || 0) + 1; });
  return shapes;
};
WB.nextSortieBrief = s => s.sortie >= 11
  ? "Final sortie \u2014 the day is decided on this landing."
  : "Next: " + WB.missionText({ ...s, sortie: s.sortie + 1 });
WB.advanceMission = s => {
  s.sortie++;
  s.fireIdx = (s.fireIdx + 3) % 18;
  if (s.sortie >= 12) s.phase = "debrief";
  else s.log.push(WB.missionText(s));
  return s.sortie;
};
