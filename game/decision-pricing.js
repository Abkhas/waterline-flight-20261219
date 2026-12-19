// Priced decisions: every option shows its cost in fuel, hull or points before you press 1/2/3.
WB.DECISIONS=[
 {q:"Tank full, ridge ahead, Voss already turning for the line.",opts:[
   {k:"1",label:"Climb heavy over the ridge",price:"-140 kg fuel · stall +36 kt",apply:s=>{s.fuel-=140;s.pitch=0.7;}},
   {k:"2",label:"Dump half, climb light, re-scoop",price:"-3,000 L · -260 pts",apply:s=>{s.water/=2;s.score-=260;}},
   {k:"3",label:"Thread the smoke gap low",price:"hull risk -12 · +400 if clean",apply:s=>{s.score+=400;s.hull-=4;}}]},
 {q:"Bingo fuel. One fire still walks toward 14 homes.",opts:[
   {k:"1",label:"One last drop, glide home",price:"-310 kg · flameout risk",apply:s=>{s.fuel-=310;s.score+=350;}},
   {k:"2",label:"Land now, keep the aircraft",price:"-500 pts · hull safe",apply:s=>{s.score-=500;s.phase="land";}},
   {k:"3",label:"Call Voss to cover the homes",price:"Voss +700 · you keep flying",apply:s=>{s.rivalScore+=700;}}]},
 {q:"Storm front cuts the valley. Strip 27 is downwind.",opts:[
   {k:"1",label:"Land downwind, long and fast",price:"grade cap B · +200",apply:s=>{s.score+=200;}},
   {k:"2",label:"Hold 6 min for the veer",price:"-420 kg fuel",apply:s=>{s.fuel-=420;}},
   {k:"3",label:"Divert to Quarry Flat",price:"-300 pts · safe grade",apply:s=>{s.score-=300;}}]}];
WB.chooseDecision=(s,i)=>{const d=WB.DECISIONS[s.decisionIdx%3],o=d.opts[i];if(!o)return false;
  o.apply(s);s.log.push("DECISION "+o.k+": "+o.label+" ("+o.price+")");s.decision=null;s.decisionIdx++;return true;};
