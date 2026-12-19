// Six tonnes of water is a different aeroplane: scoop run, climb penalty, drop accuracy, dump-to-live.
WB.scoopCheck=s=>{const lake=WB.LAKES.reduce((a,l)=>Math.abs(l.x-(s.x%1))<Math.abs(a.x-(s.x%1))?l:a);
  return {lake,ok:s.alt<260&&s.spd>92&&s.spd<150&&Math.abs(lake.x-(s.x%1))<lake.width,
    why:s.alt>=260?"too high to scoop":s.spd<=92?"too slow — will settle":s.spd>=150?"too fast — scoop doors tear":"in the scoop window"};};
WB.doScoop=s=>{const c=WB.scoopCheck(s);
  if(!c.ok){s.hull-=7;s.score-=180;s.log.push("BAD SCOOP: "+c.why+"  -180, hull -7");return false;}
  s.water=WB.CONFIG.tankLitres;s.score+=240;s.log.push("SCOOPED 6,000 L at "+c.lake.name+"  +240");return true;};
WB.doDrop=s=>{if(s.water<500){s.score-=150;s.log.push("EMPTY DROP — nothing in the tank  -150");return false;}
  const fire=WB.FIRES[s.fireIdx%18],acc=WB.clamp(1-Math.abs(s.alt-620)/900-s.dropError*0.5-Math.abs(s.windKt)/90,0.08,1);
  const hit=Math.round(acc*100);fire.contained=Math.min(100,fire.contained+hit*0.7);
  s.score+=Math.round(hit*9);s.water=0;s.drops++;
  s.log.push("DROP on "+fire.name+": "+hit+"% on the line  +"+Math.round(hit*9));return true;};
