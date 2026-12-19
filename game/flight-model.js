// Arcade-true flight model: pitch trades speed for height; a full tank raises stall speed and sink.
WB.stallSpeed=s=>WB.CONFIG.stallCleanKt+(WB.CONFIG.stallFullKt-WB.CONFIG.stallCleanKt)*(s.water/WB.CONFIG.tankLitres);
WB.stepFlight=(s,dt)=>{
  const stall=WB.stallSpeed(s);
  s.spd+=((s.throttle*WB.CONFIG.maxKt)-s.spd)*0.35*dt - s.pitch*22*dt - (s.water/6000)*6*dt;
  s.spd=WB.clamp(s.spd,38,215);
  const lift=WB.clamp((s.spd-stall)/45,-1,1);
  s.vsi=s.pitch*1450*lift - (s.spd<stall?620:0) - (s.water/6000)*180 + s.updraft;
  s.alt=WB.clamp(s.alt+s.vsi*dt/60,0,WB.CONFIG.ceilingFt);
  s.x+= (s.spd/3600)*dt*0.055*Math.cos((s.hdg-90)*Math.PI/180)*8;
  s.bank=WB.lerp(s.bank,s.turn*32,dt*4); s.hdg=(s.hdg+s.turn*14*dt*(s.spd/120)+360)%360;
  s.stalled=s.spd<stall; if(s.stalled)s.shake=Math.min(1,s.shake+dt*2); else s.shake*=0.92;
  return s;};

WB.stallMarginKt = s => Math.round(s.spd - WB.stallSpeed(s));
WB.energyState = s => s.spd < WB.stallSpeed(s) ? "stalled \u2014 nose down"
  : WB.stallMarginKt(s) < 18 ? "thin margin over the stall"
  : s.vsi > 300 ? "climbing with energy in hand" : "cruising energy";
WB.climbMarginFt = s => Math.round(s.alt - 2900); // vs the ridge line
WB.weightPenaltyKt = s => Math.round((s.water / WB.CONFIG.tankLitres) * 36);
