// When it goes wrong the game says what happened, in order, from the recorded state.
WB.investigate=s=>{const causes=[];
  if(s.fuel<=0)causes.push("fuel exhaustion after bingo was passed");
  if(s.stalled)causes.push("stall at "+Math.round(s.spd)+" kt with "+WB.fmt(s.water)+" L aboard");
  if(s.engineHeat>92)causes.push("engine overheat from throttle slamming");
  if(s.damageLog.length)causes.push(WB.damageSummary(s));
  return causes.length?causes:["controlled arrival — no crash to investigate"];};
