// End-of-day debrief: score vs Voss, drops, containment, damage, landing grade, one honest lesson.
WB.debriefLines=s=>[WB.rivalLine(s),"Drops on line: "+s.drops+" · fires contained: "+
  WB.FIRES.filter(f=>f.contained>60).length+"/18","Fuel left: "+WB.fmt(s.fuel)+" kg · hull "+Math.round(s.hull)+"%",
  "Landing: "+WB.gradeLanding(s).grade+" ("+WB.gradeLanding(s).pts+"/100)",
  "What happened: "+WB.investigate(s)[0],
  s.rivalGap>=0?"Lesson: heavy climbs paid because you priced them first.":"Lesson: Voss won the minutes you spent unpriced."];
