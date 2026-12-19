// The Mule-9, three-quarter chase: twin radials, high wing, tank doors, water state readable at a glance.
WB.drawAircraft=(c,s,x,y,scale)=>{c.save();c.translate(x,y);c.rotate(s.bank*Math.PI/180*0.55);c.scale(scale,scale);
  c.fillStyle="rgba(0,0,0,.25)";c.beginPath();c.ellipse(6,58,150,16,0,0,7);c.fill();
  c.fillStyle="#d94f30";c.beginPath();c.moveTo(-150,6);c.lineTo(118,-14);c.lineTo(168,2);c.lineTo(118,20);c.lineTo(-128,24);c.closePath();c.fill(); // fuselage
  c.fillStyle="#f2e3c2";c.beginPath();c.moveTo(-70,-6);c.lineTo(6,-52);c.lineTo(58,-46);c.lineTo(18,0);c.closePath();c.fill(); // wing
  c.fillStyle="#b23a22";c.beginPath();c.moveTo(-150,6);c.lineTo(-188,-44);c.lineTo(-158,-48);c.lineTo(-122,-2);c.closePath();c.fill(); // tail
  c.fillStyle="#20303f";c.beginPath();c.ellipse(112,-8,34,15,-0.15,0,7);c.fill(); // cockpit glass
  [-58,26].forEach(ex=>{c.fillStyle="#2b2b2b";c.beginPath();c.ellipse(ex,-30,17,17,0,0,7);c.fill();
    c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=3;c.beginPath();c.ellipse(ex,-30,7,30,0.4,0,7);c.stroke();});
  c.fillStyle="#ffd75e";c.font="bold 19px system-ui";c.textAlign="center";c.fillText("MULE-9",-24,16);
  c.fillStyle="#20303f";c.fillRect(-52,22,96,12);
  c.fillStyle="#3fa7c9";c.fillRect(-52,22,96*(s.water/6000),12); // tank doors / water bar on the hull
  if(s.dropping){c.fillStyle="rgba(120,205,240,.85)";c.beginPath();c.moveTo(-40,36);c.lineTo(44,36);c.lineTo(88,150);c.lineTo(-84,150);c.closePath();c.fill();}
  c.restore();};
