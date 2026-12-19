// One inked-poster valley: layered ridges, a scoop lake, the fire line, strip and target ring ahead.
WB.drawTerrain=(c,s,W,H)=>{const hor=WB.cameraFor(s).horizon;
  const sky=c.createLinearGradient(0,0,0,hor);sky.addColorStop(0,"#1d3a5f");sky.addColorStop(0.65,"#e8875a");sky.addColorStop(1,"#ffd9a0");
  c.fillStyle=sky;c.fillRect(0,0,W,hor+2);
  c.fillStyle="#ffe9b8";c.beginPath();c.arc(858,92,40,0,7);c.fill();
  const ridge=(base,amp,col,seed)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,hor);
    for(let x=0;x<=W;x+=32)c.lineTo(x,hor-base-Math.abs(Math.sin(x/170+seed))*amp-Math.sin(x/47+seed)*14);
    c.lineTo(W,hor);c.closePath();c.fill();};
  ridge(118,86,"#33506e",1.2);ridge(58,64,"#274435",4.1);ridge(6,38,"#1d3327",2.3);
  c.fillStyle="#24402e";c.fillRect(0,hor,W,H-hor);
  // lake (scoop window) left, fire line right, strip + ring ahead centre-right
  c.fillStyle="#3fa7c9";c.beginPath();c.ellipse(215,hor+118,205,44,0,0,7);c.fill();
  c.fillStyle="#bfe9f7";c.font="bold 15px system-ui";c.textAlign="center";c.fillText("MIRROR LAKE · SCOOP <260 FT",215,hor+122);
  for(let i=0;i<26;i++){const x=700+((i*47)%300),y=hor+66+((i*31)%92),h=26+((i*53)%58);
    c.fillStyle=i%3?"#ff7a2f":"#ffc23c";c.beginPath();c.moveTo(x-11,y);c.lineTo(x,y-h);c.lineTo(x+11,y);c.closePath();c.fill();}
  c.fillStyle="rgba(40,36,40,.55)";for(let i=0;i<9;i++){c.beginPath();c.arc(730+i*34,hor-26-i*13,24+i*5,0,7);c.fill();}
  c.fillStyle="#fff";c.font="bold 16px system-ui";c.fillText("PINEGATE FIRE · 14 HOMES",845,hor+52);
  c.strokeStyle="#ffd75e";c.lineWidth=5;c.beginPath();c.ellipse(618,hor+96,74,26,0,0,7);c.stroke();
  c.fillStyle="#ffd75e";c.font="bold 14px system-ui";c.fillText("DROP RING",618,hor+92);
  c.fillStyle="#3a3f45";c.beginPath();c.moveTo(468,hor+208);c.lineTo(560,hor+128);c.lineTo(606,hor+128);c.lineTo(560,hor+208);c.closePath();c.fill();
  c.strokeStyle="#fff";c.lineWidth=3;c.setLineDash([12,10]);c.beginPath();c.moveTo(514,hor+208);c.lineTo(583,hor+128);c.stroke();c.setLineDash([]);
  c.fillStyle="#fff";c.font="bold 13px system-ui";c.fillText("HOME STRIP 27",452,hor+170);};
