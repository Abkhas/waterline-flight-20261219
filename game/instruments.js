// Lit analogue instruments, flown not drawn: needles move with the model every frame.
WB.gauge=(c,x,y,r,label,value,min,max,unit,danger)=>{const a0=Math.PI*0.75,a1=Math.PI*2.25;
  const t=WB.clamp((value-min)/(max-min),0,1),a=a0+(a1-a0)*t;
  c.save();c.beginPath();c.arc(x,y,r,0,7);c.fillStyle="#101820";c.fill();
  c.lineWidth=3;c.strokeStyle=danger&&t>0.82?"#ff5a3c":"#e8c87a";c.stroke();
  for(let i=0;i<=10;i++){const aa=a0+(a1-a0)*i/10;c.beginPath();
    c.moveTo(x+Math.cos(aa)*(r-7),y+Math.sin(aa)*(r-7));c.lineTo(x+Math.cos(aa)*r,y+Math.sin(aa)*r);
    c.strokeStyle="#9fb4c4";c.lineWidth=i%5?1:2;c.stroke();}
  c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*(r-10),y+Math.sin(a)*(r-10));
  c.strokeStyle="#ffd75e";c.lineWidth=3;c.stroke();
  c.fillStyle="#fff";c.font="bold 15px system-ui";c.textAlign="center";
  c.fillText(WB.fmt(value),x,y+r*0.55);c.fillStyle="#cfe3f2";c.font="bold 10px system-ui";
  c.fillText(label+" "+unit,x,y+r+13);c.restore();};
