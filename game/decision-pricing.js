// Priced decisions: nine forks, every option shows its cost in fuel, hull, water or points
// BEFORE you press 1/2/3. No option is free and no option is always right — the price is
// the game. Blind pressing picks the average price and loses to Voss on schedule.
const D = (q, a, b, c) => ({ q, opts: [a, b, c].map((o, i) => ({ k: String(i + 1), ...o })) });
WB.DECISIONS = [
  D("Tank full, ridge ahead, Voss already turning for the line.",
    { label: "Climb heavy over the ridge", price: "-140 kg fuel · stall 118 kt", apply: s => { s.fuel -= 140; s.pitch = 0.7; s.decisionPts += 120; } },
    { label: "Dump half, climb light, re-scoop", price: "-3,000 L · -260 pts", apply: s => { s.water /= 2; s.score -= 260; s.wastePts += 260; } },
    { label: "Thread the smoke gap low", price: "hull -12 risk · +400 if clean", apply: s => { const clean = s.spd > 125; s.score += clean ? 400 : -200; s.hull -= clean ? 4 : 12; s.decisionPts += clean ? 400 : 0; s.log.push(clean ? "Smoke gap clean at " + Math.round(s.spd) + " kt" : "Smoke gap scraped — too slow, hull -12"); } }),
  D("Bingo fuel. One fire still walks toward 14 homes.",
    { label: "One last drop, glide home", price: "-310 kg · flameout risk", apply: s => { s.fuel -= 310; s.score += 350; s.decisionPts += 350; } },
    { label: "Land now, keep the aircraft", price: "-500 pts · hull safe", apply: s => { s.score -= 500; s.wastePts += 500; s.alt = Math.min(s.alt, 700); s.pitch = -0.3; } },
    { label: "Call Voss to cover the homes", price: "Voss +700 · you keep flying", apply: s => { s.rivalScore += 700; s.homesSaved += 6; } }),
  D("Storm front cuts the valley. Strip 27 is downwind.",
    { label: "Land downwind, long and fast", price: "grade cap B · +200", apply: s => { s.score += 200; s.decisionPts += 200; s.gradeCap = 84; } },
    { label: "Hold 6 min for the veer", price: "-420 kg fuel", apply: s => { s.fuel -= 420; } },
    { label: "Divert to Quarry Flat", price: "-300 pts · safe grade", apply: s => { s.score -= 300; s.wastePts += 300; s.gradeCap = 100; } }),
  D("Scoop lake is glassy. No wind cues, depth unknown.",
    { label: "Scoop fast, 148 kt, trust the doors", price: "hull -9 risk · full 6,000 L", apply: s => { s.hull -= 9; s.water = 6000; s.score += 240; } },
    { label: "Scoop slow, 98 kt, long run", price: "-180 kg · stall margin thin", apply: s => { s.fuel -= 180; s.water = 6000; } },
    { label: "Skip it, fly to Blue Quarry", price: "-6 min · fire grows +8%", apply: s => { s.dayT += 360; WB.FIRES[s.fireIdx % 18].intensity += 8; } }),
  D("Engine heat 86%. Voss is 400 pts back and closing.",
    { label: "Push through, full throttle", price: "heat → 100% · hull burn", apply: s => { s.throttle = 1; s.engineHeat = 97; s.score += 300; s.decisionPts += 300; } },
    { label: "Throttle back, cool the radials", price: "-90 s · Voss +260", apply: s => { s.throttle = 0.55; s.engineHeat = 58; s.rivalScore += 260; } },
    { label: "Dump water, climb cool and light", price: "-6,000 L · heat -30%", apply: s => { s.water = 0; s.engineHeat -= 30; s.wastePts += 300; s.score -= 300; } }),
  D("Two fires, one tank. Pinegate 14 homes, Saltbox 19.",
    { label: "Split the drop, half on each", price: "both ~45% · neither contained", apply: s => { WB.FIRES[s.fireIdx % 18].contained += 32; WB.FIRES[(s.fireIdx + 5) % 18].contained += 32; s.water = 0; s.score += 520; s.dropPts += 520; } },
    { label: "All on Saltbox, 19 homes first", price: "Pinegate grows · +780", apply: s => { WB.FIRES[(s.fireIdx + 5) % 18].contained += 68; s.water = 0; s.score += 780; s.dropPts += 780; s.homesSaved += 9; } },
    { label: "All on Pinegate, finish the line", price: "contained ✓ · +640", apply: s => { WB.FIRES[s.fireIdx % 18].contained = 100; s.water = 0; s.score += 640; s.dropPts += 640; s.homesSaved += 7; } }),
  D("Crosswind 18 kt on final. Ball is out, sink building.",
    { label: "Go around, fly the circuit again", price: "-260 kg · grade uncapped", apply: s => { s.fuel -= 260; s.alt = 1100; s.vsi = 500; } },
    { label: "Kick rudder, land it crossed-up", price: "grade cap C · hull -6 risk", apply: s => { s.gradeCap = 68; s.hull -= 6; s.ball = 0; } },
    { label: "Divert to Lakeside 09, into wind", price: "-380 pts · A-grade possible", apply: s => { s.score -= 380; s.wastePts += 380; s.gradeCap = 100; s.ball = 0; } }),
  D("Night coming. Last Light fire is the only one lit.",
    { label: "Fly the dusk drop by firelight", price: "accuracy -30% · +900", apply: s => { s.dropError += 0.3; s.score += 900; s.decisionPts += 900; } },
    { label: "Land, let Voss take the dusk", price: "Voss +800 · hull safe", apply: s => { s.rivalScore += 800; s.alt = Math.min(s.alt, 600); } },
    { label: "Flare the strip, drop at dawn price", price: "-450 pts · accuracy kept", apply: s => { s.score -= 450; s.wastePts += 450; } }),
  D("Hull 41%. One more heavy climb or the day ends early.",
    { label: "Fly it bent, finish the sortie", price: "hull risk · +600", apply: s => { s.score += 600; s.decisionPts += 600; s.hull -= 5; } },
    { label: "Patch at Ridge Field now", price: "-520 pts · hull +25%", apply: s => { s.score -= 520; s.wastePts += 520; s.hull = Math.min(100, s.hull + 25); } },
    { label: "Dump and glide home light", price: "-6,000 L · day may end", apply: s => { s.water = 0; s.alt = Math.min(s.alt, 800); } })];
WB.chooseDecision = (s, i) => {
  if (!s.decision) { s.log.push("No decision open — 1/2/3 does nothing until the fork"); return false; }
  const d = WB.DECISIONS[s.decisionIdx % WB.DECISIONS.length], o = d.opts[i];
  if (!o) return false;
  o.apply(s);
  s.log.push("⚖ DECISION " + o.k + ": " + o.label + " (" + o.price + ")");
  s.decision = false; s.decisionIdx++; s.decisionT = 0; s.decisionsMade++;
  return true;
};
