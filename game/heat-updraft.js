// Fire columns lift you and cook you: free height over the line, paid for in hull if you linger low.
WB.stepUpdraft=s=>{const f=WB.FIRES[s.fireIdx%18],near=Math.abs(f.x-(s.x%1))<0.05;
  s.updraft=near&&s.alt<1100?520*(1-s.alt/1400):0;
  if(near&&s.alt<420){s.hull-=1.6/60;s.heatTicks++;} return s.updraft;};
