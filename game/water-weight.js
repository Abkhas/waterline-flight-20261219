// Six tonnes of water is a different aeroplane: scoop window, climb penalty, drop accuracy
// priced by altitude/wind/skid, dump-to-live. Every wrong press costs — blind SPACE is -EV.
WB.scoopCheck = s => {
  const lake = WB.LAKES.reduce((a, l) => Math.abs(l.x - (s.x % 1)) < Math.abs(a.x - (s.x % 1)) ? l : a);
  const overLake = Math.abs(lake.x - (s.x % 1)) < lake.width + 0.06;
  return { lake, ok: s.alt < 260 && s.spd > 92 && s.spd < 150 && overLake,
    why: s.alt >= 260 ? "too high to scoop (" + Math.round(s.alt) + " ft, need <260)"
      : s.spd <= 92 ? "too slow — will settle on the water"
      : s.spd >= 150 ? "too fast — scoop doors tear at " + Math.round(s.spd) + " kt"
      : !overLake ? "not over a lake — nearest " + lake.name : "in the scoop window" };
};
WB.doScoop = s => {
  if (s.water > 4500) { s.score -= 120; s.wastePts += 120; s.log.push("SCOOP WITH FULL TANK — doors slammed, -120"); return false; }
  const c = WB.scoopCheck(s);
  if (!c.ok) { s.hull -= 7; s.score -= 180; s.wastePts += 180; s.damageLog.push({ cause: "bad scoop: " + c.why, amount: 7, t: Math.round(s.t) });
    s.log.push("✗ BAD SCOOP: " + c.why + "  -180, hull -7"); return false; }
  const litres = WB.CONFIG.tankLitres - Math.round(s.water);
  s.water = WB.CONFIG.tankLitres; s.scoops++; s.score += 240; s.dropPts += 0;
  s.log.push("💧 SCOOPED " + WB.fmt(litres) + " L at " + c.lake.name + " — stall now 118 kt  +240");
  return true;
};
WB.dropAccuracy = s => WB.clamp(1 - Math.abs(s.alt - 620) / 900 - s.dropError * 0.5
  - Math.abs(s.windKt) / 110 - Math.abs(s.ball) * 0.18, 0.05, 1);
WB.doDrop = s => {
  if (s.water < 500) { s.score -= 150; s.wastePts += 150; s.log.push("✗ EMPTY DROP — nothing in the tank  -150"); return false; }
  const fire = WB.FIRES[s.fireIdx % 18], hit = Math.round(WB.dropAccuracy(s) * 100);
  const before = fire.contained;
  fire.contained = Math.min(100, fire.contained + hit * 0.72);
  fire.intensity = Math.max(0, fire.intensity - hit * 0.55);
  const pts = Math.round(hit * 9), saved = fire.contained >= 70 && before < 70 ? fire.homes : 0;
  s.homesSaved += saved; s.score += pts + saved * 60; s.dropPts += pts; s.water = 0; s.drops++;
  s.log.push("🎯 DROP on " + fire.name + ": " + hit + "% on the line  +" + pts
    + " · contained " + Math.round(fire.contained) + "%" + (saved ? " · " + saved + " homes saved" : ""));
  if (hit < 35) { s.wastePts += 200; s.score -= 200; s.log.push("   mostly steam — wild drop penalty -200 (alt/wind/skid priced it)"); }
  return true;
};
WB.dumpWater = s => { // X: dump-to-live, always available, always priced
  if (s.water < 500) return false;
  const lost = Math.round(s.water); s.water = 0; s.score -= 260; s.wastePts += 260;
  s.log.push("Dumped " + WB.fmt(lost) + " L to live — stall back to 82 kt  -260"); return true;
};
