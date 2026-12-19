// Smoke, spray and stall buffet: effects report state, they never decorate over it.
WB.drawEffects=(c,s,W,H)=>{if(s.stalled){c.fillStyle="rgba(255,60,40,.16)";c.fillRect(0,0,W,H);
    c.fillStyle="#fff";c.font="bold 30px system-ui";c.textAlign="center";
    c.fillText("STALL — NOSE DOWN, ADD POWER",W/2,86);}
  if(s.scooping){c.strokeStyle="rgba(190,235,250,.9)";c.lineWidth=4;
    for(let i=0;i<7;i++){c.beginPath();c.moveTo(300+i*22,470);c.lineTo(270+i*30,410-(i%3)*22);c.stroke();}}};
