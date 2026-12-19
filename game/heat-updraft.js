// Fire columns lift you and cook you: free height over the line, paid for in
// hull if you linger low. The priced drop altitude (~620 ft) sits above the
// cook zone and inside the lift, which is why the ring is where it is.
WB.columnStrength = (s, fire) => {
  const near = Math.abs(fire.x - (s.x % 1)) < 0.05;
  if (!near || s.alt >= 1400) return 0;
  return Math.round(520 * (1 - s.alt / 1400) * (0.5 + fire.intensity / 100));
};
WB.cookZoneFt = 420;
WB.stepUpdraft = s => {
  const fire = WB.FIRES[s.fireIdx % 18];
  s.updraft = WB.columnStrength(s, fire);
  const near = Math.abs(fire.x - (s.x % 1)) < 0.05;
  if (near && s.alt < WB.cookZoneFt) { s.hull -= 1.6 / 60; s.heatTicks++; }
  return s.updraft;
};
WB.updraftVerdict = s => s.updraft > 260 ? "column lifting hard"
  : s.updraft > 60 ? "column lift under you" : "no column lift";
