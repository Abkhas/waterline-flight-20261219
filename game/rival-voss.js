// Capt. Voss flies the same valley on the same clock; her score is the race you can see losing.
WB.stepRival=s=>{s.rivalScore=WB.CONFIG.rivalScore+Math.round(Math.max(0,s.t-412)*2.6)+s.sortie*40;
  s.rivalGap=s.score-s.rivalScore;return s.rivalGap;};
WB.rivalLine=s=>(s.rivalGap>=0?"You lead Voss by ":"Voss leads you by ")+WB.fmt(Math.abs(s.rivalGap))+" pts";
