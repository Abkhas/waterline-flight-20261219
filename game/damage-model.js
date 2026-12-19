// Hull, heat and hard arrivals accumulate; the debrief reads this ledger, it does not invent one.
WB.applyDamage=(s,amount,cause)=>{s.hull=WB.clamp(s.hull-amount,0,100);s.damageLog.push({cause,amount,t:Math.round(s.t)});
  if(s.hull<=0)s.phase="crashed";return s.hull;};
WB.damageSummary=s=>s.damageLog.length?s.damageLog.map(d=>d.cause+" -"+d.amount).join(" · "):"No damage recorded";
