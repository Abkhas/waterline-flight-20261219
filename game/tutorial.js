// Ninety-second teach-in, shown in the log rail one line at a time: scoop
// low, climb priced, drop into wind, land graded. Each line names its number.
WB.TUTORIAL = [
  "1 \u00b7 Dive to Mirror Lake, SPACE under 260 ft at 92\u2013150 kt to scoop 6,000 L.",
  "2 \u00b7 Full tank stalls at 118 kt. Price the ridge with 1/2/3 before you climb.",
  "3 \u00b7 Drop at ~620 ft into wind over the ring. Empty or wild drops cost points.",
  "4 \u00b7 Bingo fuel means land. Sink, speed and the ball decide your grade.",
];
WB.tutorialStepFor = s => {
  if (s.water <= 0 && s.phase === "fly") return WB.TUTORIAL[0];
  if (s.water > 0 && s.alt < 900) return WB.TUTORIAL[1];
  if (s.water > 0) return WB.TUTORIAL[2];
  return WB.TUTORIAL[3];
};
WB.tutorialDone = s => s.sortie >= 2 || s.decisionsMade >= 3;
