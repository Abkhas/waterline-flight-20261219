// Lit analogue instruments, flown not drawn: needles move with the model every frame.
WB.gauge=(c,x,y,r,label,value,min,max,unit,danger)=>{const a0=Math.PI*0.75,a1=Math.PI*2.25;
  const t=WB.clamp((value-min)/(max-min),0,1),a=a0+(a1-a0)*t;
  c.save();
  c.shadowColor=danger&&t>0.82?"rgba(255,90,60,.95)":"rgba(255,215,94,.8)";
  c.shadowBlur=16;
  c.beginPath();c.arc(x,y,r,0,7);
  const face=c.createRadialGradient(x,y-r*0.4,4,x,y,r);
  face.addColorStop(0,"#24384c");face.addColorStop(0.7,"#131f2c");face.addColorStop(1,"#0a121c");
  c.fillStyle=face;c.fill();
  c.lineWidth=3.5;c.strokeStyle=danger&&t>0.82?"#ff5a3c":"#ffd75e";c.stroke();
  c.shadowBlur=0;
  for(let i=0;i<=10;i++){const aa=a0+(a1-a0)*i/10;c.beginPath();
    c.moveTo(x+Math.cos(aa)*(r-7),y+Math.sin(aa)*(r-7));c.lineTo(x+Math.cos(aa)*r,y+Math.sin(aa)*r);
    c.strokeStyle="#9fb4c4";c.lineWidth=i%5?1:2;c.stroke();}
  c.beginPath();c.moveTo(x-Math.cos(a)*8,y-Math.sin(a)*8);
  c.lineTo(x+Math.cos(a)*(r-8),y+Math.sin(a)*(r-8));
  c.strokeStyle="#fff";c.lineWidth=4.5;c.stroke();
  c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*(r-8),y+Math.sin(a)*(r-8));
  c.strokeStyle="#ffd75e";c.lineWidth=2.5;c.stroke();
  c.beginPath();c.arc(x,y,4.5,0,7);c.fillStyle="#ffd75e";c.fill();
  c.fillStyle="#fff";c.font="bold 16px system-ui";c.textAlign="center";
  c.fillText(WB.fmt(value),x,y+r*0.58);c.fillStyle="#eaf7ff";c.font="bold 11px system-ui";
  c.fillText(label+" "+unit,x,y+r+13);c.restore();};
