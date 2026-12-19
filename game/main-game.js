// Boot + loop + shot presets. Every preset is a live mid-sortie state (30–50% through
// the day), never a cold menu: cover = heavy climb decision, plan = valley chart,
// land = final approach with grade preview, debrief = day won with the full ledger.
WB.newState = shot => {
  // reset world containment so presets are deterministic across reloads
  WB.FIRES.forEach((f, i) => { f.contained = i % 3 === 0 ? 82 : i % 3 === 1 ? 44 : 12; f.homes = 2 + (i * 7) % 19; });
  const s = { shot: shot || "cover", t: 412, dayT: 640, x: 0.42, alt: 1480, spd: 141, hdg: 87,
    pitch: 0.28, turn: 0.18, rudder: 0.14, bank: 11, throttle: 0.78, throttlePrev: 0.78,
    fuel: 1240, water: 6000, hull: 93, engineHeat: 61, score: 6840, rivalScore: 6120, rivalGap: 720,
    sortie: 4, fireIdx: 6, drops: 5, scoops: 6, decisionIdx: 0, decision: true, decisionT: 0,
    decisionsMade: 4, dropPts: 3980, decisionPts: 940, wastePts: 620, landingPts: 310,
    homesSaved: 23, homesLost: 4, spreadT: 30, rivalT: 60, gradeCap: 100, won: false, outcome: "",
    phase: "fly", vsi: 640, windKt: 14, storm: 0.38, gust: 0, updraft: 0, shake: 0, skid: 0,
    ball: 0.08, dropError: 0.12, enduranceMin: 96, bingo: false, stalled: false,
    scooping: false, dropping: false, paused: false, heatWarned: false, heatTicks: 0, keys: {},
    damageLog: [{ cause: "smoke-gap scrape", amount: 4, t: 301 }],
    log: ["💧 SCOOPED 6,000 L at Mirror Lake — stall now 118 kt  +240",
      "🎯 DROP on Pinegate: 81% on the line  +729 · contained 58%",
      "▲ Voss dropped on Saltbox  +630 — you lead Capt. Voss by 720 pts",
      "⚖ DECIDE with 1/2/3 — every price is shown before you press"] };
  WB.FIRES[6].contained = 58; WB.FIRES[6].homes = 14;
  const alignFire = () => { const m = WB.missionFor(s.sortie);
    s.fireIdx = WB.FIRES.findIndex(f => f.name === m.fire);
    WB.FIRES[s.fireIdx].contained = 58; WB.FIRES[s.fireIdx].homes = 14; };
  if (shot === "plan") { s.alt = 2860; s.spd = 128; s.water = 0; s.dropping = false; s.decisionIdx = 1;
    s.score = 5210; s.rivalScore = 4980; s.fuel = 460; s.bingo = false; s.sortie = 6; s.storm = 0.52;
    alignFire(); s.log.push("🗺 Chart open: route " + WB.missionText(s)); }
  if (shot === "land") { s.alt = 180; s.spd = 112; s.water = 0; s.dropping = false; s.vsi = -420;
    s.decisionIdx = 6; s.pitch = -0.2; s.ball = 0.34; s.bank = 4; s.sortie = 7; s.score = 8120; s.rivalScore = 7640;
    alignFire(); WB.FIRES[s.fireIdx].contained = 74;
    s.log = ["💧 SCOOPED 6,000 L at Heron Water — stall now 118 kt  +240",
      "🎯 DROP on Lantern Hill: 74% contained  +812 · homes saved 23",
      "▲ Voss dropped on Dry Falls  +540 — you lead Capt. Voss by 480 pts",
      "🛬 Final, Orchard Strip: sink 420 fpm, ball out — Q/E or go around"]; }
  if (shot === "debrief") { s.phase = "debrief"; s.won = true; s.alt = 0; s.spd = 0; s.water = 0;
    s.dropping = false; s.sortie = 12; s.drops = 14; s.scoops = 15; s.decisionsMade = 11;
    s.score = 11728; s.rivalScore = 9980; s.homesSaved = 34; s.homesLost = 9; s.fuel = 386; s.hull = 71;
    s.dropPts = 5980; s.decisionPts = 1680; s.wastePts = 940; s.landingPts = 612; s.vsi = -240; s.ball = 0.05;
    s.outcome = "WON — 12 sorties flown, ahead of Capt. Voss.";
    WB.FIRES.forEach((f, i) => f.contained = i < 11 ? 86 : 38); }
  if (shot !== "plan" && shot !== "land" && shot !== "debrief") alignFire();
  s.rivalGap = s.score - s.rivalScore;
  return s;
};
WB.boot = () => {
  const cv = document.getElementById("game"), c = cv.getContext("2d");
  const q = new URLSearchParams(location.search);
  const shot = q.get("shot") || "cover", freeze = q.get("freeze") === "1";
  const s = WB.newState(shot); WB.bindInput(s); window.__WB_STATE = s;
  let last = performance.now();
  const frame = now => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!freeze && !s.paused && s.phase === "fly") {
      s.t += dt; WB.pollInput(s, dt); WB.stepWeather(s); WB.stepUpdraft(s);
      WB.stepFlight(s, dt); WB.stepThrottle(s, dt); WB.stepTurn(s, dt);
      WB.stepFuel(s, dt); WB.stepRival(s, dt); WB.stepCampaign(s, dt);
      if (s.alt <= 0 && s.vsi < -900) { WB.applyDamage(s, 40, "hard arrival"); s.alt = 60; }
      else if (s.alt <= 0 && s.spd < 140) WB.completeSortie(s);   // touchdown = graded, next sortie
      if (s.fuel <= 0 && s.alt <= 0) WB.endDay(s, false, "LOST — flameout away from a strip.");
    }
    const cam = WB.cameraFor(s); c.save();
    if (!freeze) c.translate(cam.shakeX, cam.shakeY);
    WB.drawTerrain(c, s, 1024, 640);
    if (s.shot === "plan" || s.phase === "debrief") { c.fillStyle = "rgba(5,10,16,.5)"; c.fillRect(0, 58, 1024, 582); }
    if (s.phase === "debrief") WB.drawDebrief(c, s, 1024, 640);
    else {
      const px = s.shot === "plan" ? 252 : s.shot === "land" ? 392 : 352;
      const py = s.shot === "plan" ? 244 : s.shot === "land" ? 296 : 316;
      const sc = s.shot === "plan" ? 0.66 : s.shot === "land" ? 1.24 : 1.29;
      WB.drawAircraft(c, s, px, py, sc);
      WB.drawEffects(c, s, 1024, 640);
      WB.drawHUD(c, s, 1024, 640);
      if (s.shot !== "plan") { // log rail: TWO lines only \u2014 proof, not clutter
        const lx = s.shot === "land" ? 596 : 452;
        c.fillStyle = "rgba(8,16,26,.86)"; c.fillRect(lx, 512, 1024 - lx - 16, 60);
        c.fillStyle = "#dff1fb"; c.font = "bold 13.5px system-ui"; c.textAlign = "left";
        s.log.slice(-2).forEach((l, i) => c.fillText(l, lx + 14, 536 + i * 22, 1024 - lx - 42));
      }
      if (s.paused) { c.fillStyle = "#fff"; c.font = "bold 34px system-ui"; c.textAlign = "center";
        c.fillText("PAUSED — P to resume", 512, 330); }
    }
    c.restore(); requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
};
addEventListener("DOMContentLoaded", WB.boot);
