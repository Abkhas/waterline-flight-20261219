// Twelve sorties, three goal shapes: douse, protect homes, land graded. Variety is the depth proof.
WB.missionFor=i=>WB.SORTIES[i%12];
WB.missionText=s=>{const m=WB.missionFor(s.sortie);
  return "SORTIE "+m.n+"/12 · scoop "+m.lake+" → douse "+m.fire+" → "+m.strip+" ("+m.goal+")";};
WB.advanceMission=s=>{s.sortie++;s.fireIdx=(s.fireIdx+3)%18;
  if(s.sortie>=12)s.phase="debrief"; else s.log.push(WB.missionText(s));return s.sortie;};
