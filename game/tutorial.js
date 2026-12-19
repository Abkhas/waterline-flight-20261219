// First-sortie coaching. Short orders in the order a new pilot needs them:
// scoop low, climb heavy and fast, drop on the line, land centred. Once
// the pilot has flown or decided enough, the coach shuts up.
window.WB = window.WB || {};
WB.TUTORIAL = [
  "SCOOP: skim a lake under 260 ft at 92–150 kt, then SPACE. Full tank = stall 118 kt.",
  "CLIMB heavy and fast — never let a full tank sag toward the 118 kt stall.",
  "DROP at ~620 ft into the wind, ball centred (Q/E), then SPACE on the fire ring.",
  "DECIDE with 1/2/3 when a fork appears — every price is shown before you press.",
  "LAND graded: sink under 300 fpm, under 118 kt, ball centred. X dumps water to live.",
  "BINGO fuel means land now. Twelve sorties, ahead of Capt. Voss, hull above zero."
];
// The coaching line that matches what the aircraft is doing right now.
WB.tutorialStepFor = s => {
  if (WB.tutorialDone(s)) return "";
  if (s.bingo) return WB.TUTORIAL[5];
  if ((s.water || 0) < 500 && (s.alt || 0) > WB.CONFIG.scoopMaxFt) return WB.TUTORIAL[0];
  if ((s.water || 0) > 4000 && (s.spd || 0) < 132) return WB.TUTORIAL[1];
  if ((s.engineHeat || 0) > 92) return "Engines hot: ease the throttle, cool the radials, climb on the column.";
  if ((s.water || 0) > 500) return WB.TUTORIAL[2];
  if (s.decision) return WB.TUTORIAL[3];
  if ((s.alt || 0) < 500) return WB.TUTORIAL[4];
  return WB.TUTORIAL[0];
};
// Two sorties or three priced decisions and the pilot is on their own.
WB.tutorialDone = s => (s.sortie || 0) >= 2 || (s.decisionsMade || 0) >= 3;
// Progress through the coaching, for the day panel.
WB.tutorialProgress = s => WB.tutorialDone(s) ? "coach signed off"
  : "coach: sortie " + ((s.sortie || 0) + 1) + " · " + (s.decisionsMade || 0) + "/3 decisions";
