// Coordinated turns: bank without rudder skids, bleeds speed and swings the drop line off the fire.
WB.stepTurn=(s,dt)=>{s.skid=WB.clamp(Math.abs(s.bank)/32-Math.abs(s.rudder),0,1);
  if(s.skid>0.55){s.spd-=9*dt;s.dropError=WB.clamp(s.dropError+dt*0.4,0,1);}
  else s.dropError=WB.clamp(s.dropError-dt*0.25,0,1);
  s.ball=WB.clamp(s.bank/32-s.rudder,-1,1); return s.ball;};
