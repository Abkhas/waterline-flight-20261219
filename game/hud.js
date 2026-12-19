// Cover HUD: decision + number + loss in one line, priced options, giant ALT/SPD/HDG, footer proof strip.
WB.drawHUD=(c,s,W,H)=>{c.textAlign="left";
  c.fillStyle="rgba(8,16,26,.88)";c.fillRect(0,0,W,64);
  c.fillStyle="#ffd75e";c.font="bold 30px system-ui";c.fillText("WATERLINE",18,40);
  c.fillStyle="#fff";c.font="bold 19px system-ui";
  c.fillText("Full tank, ridge ahead: stall at 118 kt — or dump 3,000 L, lose the line?",232,40);
  // giant trio
  const trio=[["ALT",WB.fmt(s.alt)+" FT"],["SPD",Math.round(s.spd)+" KT"],["HDG",String(Math.round(s.hdg)).padStart(3,"0")+"°"]];
  trio.forEach((t,i)=>{const x=18+i*168;c.fillStyle="rgba(8,16,26,.82)";c.fillRect(x,76,156,66);
    c.fillStyle="#9fd8f2";c.font="bold 13px system-ui";c.fillText(t[0],x+12,96);
    c.fillStyle="#fff";c.font="bold 32px system-ui";c.fillText(t[1],x+12,132);});
  // priced decision panel (right)
  const d=WB.DECISIONS[s.decisionIdx%3];
  c.fillStyle="rgba(8,16,26,.9)";c.fillRect(668,76,338,196);c.strokeStyle="#ffd75e";c.lineWidth=2;c.strokeRect(668,76,338,196);
  c.fillStyle="#ffd75e";c.font="bold 15px system-ui";c.fillText("DECIDE — "+d.q,682,100,312);
  d.opts.forEach((o,i)=>{const y=126+i*48;c.fillStyle="#fff";c.font="bold 16px system-ui";
    c.fillText(o.k+"  "+o.label,682,y,312);c.fillStyle="#ffb59d";c.font="bold 13px system-ui";c.fillText(o.price,706,y+18,292);});
  // mission + rival + fuel verdict
  c.fillStyle="rgba(8,16,26,.85)";c.fillRect(18,152,492,58);
  c.fillStyle="#fff";c.font="bold 15px system-ui";c.fillText(WB.missionText(s),30,176,470);
  c.fillStyle=s.bingo?"#ff8a70":"#bfe9c9";c.font="bold 14px system-ui";
  c.fillText(WB.rivalLine(s)+" · "+WB.fuelVerdict(s),30,198,470);
  // gauges bottom-left, footer proof
  WB.gauge(c,74,548,44,"FUEL",s.fuel,0,2400,"kg");WB.gauge(c,182,548,44,"WATER",s.water,0,6000,"L");
  WB.gauge(c,290,548,44,"HEAT",s.engineHeat,0,100,"%",true);WB.gauge(c,398,548,44,"HULL",s.hull,0,100,"%");
  c.fillStyle="rgba(8,16,26,.92)";c.fillRect(0,H-34,W,34);c.fillStyle="#e8f2fa";c.font="bold 14px system-ui";c.textAlign="center";
  c.fillText("12 sorties · 18 fires · 9 lakes · 7 strips · W/S throttle · ↑↓ pitch · A/D turn · SPACE scoop/drop · 1/2/3 decide · blind pressing costs hull & points",W/2,H-12);};
