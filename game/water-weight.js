// The water itself: scooping it, carrying it, dropping it, dumping it.
// Weight is the whole game — a full tank lifts the stall from 82 to 118 kt,
// so every litre aboard is both the weapon and the threat.
window.WB = window.WB || {};
// Is a scoop run legal right now, and if not, what will it cost?
WB.scoopCheck = s => {
  const low = (s.alt || 0) <= WB.CONFIG.scoopMaxFt;
  const speedOk = (s.spd || 0) >= 92 && (s.spd || 0) <= 150;
  return { ok: low && speedOk && (s.water || 0) < 500, low, speedOk,
    reason: (s.water || 0) >= 500 ? "tank already carries water"
      : !low ? "too high — scoop under " + WB.CONFIG.scoopMaxFt + " ft"
      : !speedOk ? "scoop speed is 92–150 kt, you have " + Math.round(s.spd || 0)
      : "on the step — SPACE scoops 6,000 L" };
};
// Scoop: a clean run fills the tank and pays; a sloppy one still fills it
// but bends the hull and fines the score. Blind pressing is negative-EV.
WB.doScoop = s => {
  const check = WB.scoopCheck(s);
  s.scoops = (s.scoops || 0) + 1;
  s.water = WB.CONFIG.tankLitres;
  if (check.ok) {
    s.score += 240;
    if (s.log) s.log.push("💧 SCOOPED 6,000 L — stall now 118 kt  +240");
    if (WB.scoopTone) WB.scoopTone();
    return true;
  }
  const fine = check.low ? 180 : 320;
  s.score -= fine;
  WB.applyDamage(s, check.low ? 6 : 11, check.low ? "scoop doors slammed" : "scoop from altitude");
  if (s.log) s.log.push("💧 Rough scoop (" + check.reason + ")  -" + fine);
  return false;
};
// Fraction of a drop on the line: best at 620 ft, ball centred, aim true;
// wind and skid walk the water sideways off the fire.
WB.dropAccuracy = s => WB.clamp(
  1 - Math.abs((s.alt || 0) - WB.CONFIG.dropAltFt) / 900
    - (s.dropError || 0) * 0.5 - Math.abs(s.ball || 0) * 0.28
    - WB.clamp((s.windKt || 0) / 220, 0, 0.16), 0.05, 1);
// Drop: an empty tank is a pure fine and does not count as a drop; a real
// drop scores by accuracy and pushes the fire toward contained.
WB.doDrop = s => {
  if ((s.water || 0) < 500) {
    s.score -= 260; s.wastePts = (s.wastePts || 0) + 260;
    if (s.log) s.log.push("🎯 Empty drop — doors open on nothing  -260");
    return false;
  }
  s.drops = (s.drops || 0) + 1;
  const acc = WB.dropAccuracy(s), pts = Math.round(acc * 900) + (acc > 0.85 ? 60 : 0); // bullseye bonus
  s.water = 0; s.score += pts; s.dropPts = (s.dropPts || 0) + pts;
  s.wastePts = (s.wastePts || 0) + Math.round((1 - acc) * 300);
  const fire = (WB.FIRES || [])[(s.fireIdx || 0) % Math.max(1, (WB.FIRES || []).length)];
  if (fire) {
    const before = fire.contained;
    fire.contained = WB.clamp(fire.contained + acc * 46, 0, 100);
    if (before < 70 && fire.contained >= 70) s.homesSaved = (s.homesSaved || 0) + (fire.homes || 0);
    if (s.log) s.log.push("🎯 DROP on " + fire.name + ": " + Math.round(acc * 100) +
      "% on the line  +" + pts + " · contained " + Math.round(fire.contained) + "%");
  }
  if (WB.dropTone) WB.dropTone();
  return true;
};
// X: dump-to-live. Always available, always priced — water that would have
// saved homes becomes the margin that saves the aircraft.
WB.dumpWater = s => {
  if ((s.water || 0) < 500) return false;
  const litres = Math.round(s.water);
  s.water = 0; s.score -= 200; s.wastePts = (s.wastePts || 0) + 200;
  if (s.log) s.log.push("💦 Dumped " + WB.fmt(litres) + " L to live — stall back to 82 kt  -200");
  return true;
};
