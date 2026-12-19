// Capt. Voss flies the same valley on the same clock in the grey Mule-7. She is not a
// rubber band: she scores on her own drops, slows in the storm, and punishes idle minutes.
WB.stepRival = (s, dt = 1 / 60) => {
  if (s.phase !== "fly") { s.rivalGap = s.score - s.rivalScore; return s.rivalGap; }
  const pace = (2.35 - s.storm * 0.7) * (s.homesLost > 12 ? 0.85 : 1); // pts/sec of honest flying
  s.rivalScore += pace * dt * 3.1;
  s.rivalT = (s.rivalT || 0) + dt;
  if (s.rivalT > 150) { // her drop lands, announced so the race is legible
    s.rivalT = 0; const pts = 540 + Math.round(s.storm * -120) + (s.sortie % 3) * 90;
    s.rivalScore += pts;
    s.log.push("▲ Voss dropped on " + WB.FIRES[(s.fireIdx + 7) % 18].name + "  +" + pts + " — " + WB.rivalLine(s));
  }
  s.rivalGap = s.score - s.rivalScore;
  return s.rivalGap;
};
WB.rivalLine = s => (s.score - s.rivalScore >= 0 ? "You lead Capt. Voss by " : "Capt. Voss leads you by ")
  + WB.fmt(Math.abs(Math.round(s.score - s.rivalScore))) + " pts";
