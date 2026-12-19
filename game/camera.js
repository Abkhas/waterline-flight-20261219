// Chase camera with lag and shake only when the aircraft is actually complaining (stall/heat).
WB.cameraFor=s=>({zoom:1+Math.min(0.12,s.spd/1600),shakeX:(Math.random()-0.5)*s.shake*7,
  shakeY:(Math.random()-0.5)*s.shake*5,horizon:330-s.pitch*46-s.bank*0.4});
