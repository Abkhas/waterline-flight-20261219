// Boot + loop + shot presets. Default state is mid-sortie live play (42%), never a cold menu.
WB.newState=shot=>{const s={shot:shot||"cover",t:412,x:0.42,alt:1480,spd:141,hdg:87,pitch:0.28,turn:0.18,rudder:0.14,
  bank:11,throttle:0.78,throttlePrev:0.78,fuel:1240,water:6000,hull:93,engineHeat:61,score:6840,rivalScore:6120,rivalGap:720,
  sortie:4,fireIdx:6,drops:5,decisionIdx:0,decision:true,phase:"fly",log:[...WB.TUTORIAL],damageLog:[{cause:"smoke-gap scrape",amount:4,t:301}],
  vsi:640,windKt:14,storm:0.38,gust:0,updraft:0,shake:0,skid:0,ball:0,dropError:0.12,enduranceMin:96,bingo:false,
  stalled:false,scooping:false,dropping:false,paused:false,heatWarned:false,heatTicks:0,keys:{}};
  if(shot==="plan"){s.alt=2860;s.spd=128;s.water=0;s.decisionIdx=1;s.score=4210;}
  if(shot==="land"){s.alt=180;s.spd=112;s.water=0;s.vsi=-420;s.decisionIdx=2;s.pitch=-0.2;}
  if(shot==="debrief"){s.phase="debrief";s.alt=0;s.spd=0;s.water=0;}
  return s;};
WB.boot=()=>{const cv=document.getElementById("game"),c=cv.getContext("2d");
  const shot=new URLSearchParams(location.search).get("shot")||"cover";
  const s=WB.newState(shot);WB.bindInput(s);window.__WB_STATE=s;
  let last=performance.now();
  const frame=now=>{const dt=Math.min(0.05,(now-last)/1000);last=now;
    if(!s.paused&&s.phase==="fly"){s.t+=dt;WB.pollInput(s,dt);WB.stepWeather(s);WB.stepUpdraft(s);
      WB.stepFlight(s,dt);WB.stepThrottle(s,dt);WB.stepTurn(s,dt);WB.stepFuel(s,dt);WB.stepRival(s);
      if(s.alt<=0&&s.vsi<-900)WB.applyDamage(s,40,"hard arrival");
      if(s.alt<=0&&s.spd<125&&s.phase==="fly"){s.phase="debrief";WB.saveBest(s);}}
    const cam=WB.cameraFor(s);c.save();c.translate(cam.shakeX,cam.shakeY);
    WB.drawTerrain(c,s,1024,640);WB.drawAircraft(c,s,392,318,1.18);WB.drawEffects(c,s,1024,640);
    if(s.phase==="debrief"){c.fillStyle="rgba(8,16,26,.93)";c.fillRect(150,90,724,430);
      c.fillStyle="#ffd75e";c.font="bold 38px system-ui";c.textAlign="center";c.fillText("DEBRIEF — WHAT HAPPENED",512,148);
      c.fillStyle="#fff";c.font="bold 21px system-ui";WB.debriefLines(s).forEach((l,i)=>c.fillText(l,512,205+i*44,680));
      c.font="bold 16px system-ui";c.fillText("R to fly again · best "+WB.fmt(WB.saveBest(s)),512,492);}
    else WB.drawHUD(c,s,1024,640);
    // log rail (proof of systems firing)
    if(s.phase!=="debrief"){c.fillStyle="rgba(8,16,26,.78)";c.fillRect(512,470,494,118);c.fillStyle="#dff1fb";c.font="13px system-ui";c.textAlign="left";
    s.log.slice(-5).forEach((l,i)=>c.fillText(l,526,494+i*20,468));}
    c.restore();requestAnimationFrame(frame);};
  requestAnimationFrame(frame);};
addEventListener("DOMContentLoaded",WB.boot);
