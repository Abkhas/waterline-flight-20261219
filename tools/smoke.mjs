// Headless logic smoke: load modules in index order under a window shim, step the model,
// assert the invariants the cover quotes. Run: node tools/smoke.mjs
import { readFileSync } from "node:fs";
globalThis.window = globalThis; globalThis.addEventListener = () => {};
globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const order = readFileSync(new URL("../game/index.html", import.meta.url), "utf8").match(/[a-z-]+\.js/g);
for (const f of order) eval(readFileSync(new URL("../game/" + f, import.meta.url), "utf8"));
let fails = 0;
const ok = (cond, name) => { if (!cond) { fails++; console.error("FAIL", name); } else console.log("ok  ", name); };

const s = WB.newState("cover");
for (let i = 0; i < 600; i++) { s.t += 1 / 60; WB.stepWeather(s); WB.stepUpdraft(s); WB.stepFlight(s, 1 / 60);
  WB.stepThrottle(s, 1 / 60); WB.stepTurn(s, 1 / 60); WB.stepFuel(s, 1 / 60); WB.stepRival(s, 1 / 60); WB.stepCampaign(s, 1 / 60); }
ok(WB.stallSpeed({ ...s, water: 6000 }) === 118 && WB.stallSpeed({ ...s, water: 0 }) === 82, "stall 82 clean -> 118 full");
ok(WB.DECISIONS.length === 9 && WB.DECISIONS.every(d => d.opts.length === 3 && d.opts.every(o => o.price)), "9 priced decisions x3");
ok(WB.chooseDecision(s, 0) === true && WB.chooseDecision(s, 0) === false, "decision applies once, then gated");
const before = s.score; s.water = 0; WB.doDrop(s); ok(s.score < before, "empty drop negative-EV");
const b2 = s.score; s.alt = 2000; WB.doScoop(s); ok(s.score < b2 && s.hull < 93, "bad scoop negative-EV + hull");
s.alt = 620; s.water = 6000; s.ball = 0; s.dropError = 0; const b3 = s.score; WB.doDrop(s);
ok(s.score > b3 && s.drops === 6, "good drop scores + counts");
ok(WB.gradeLanding({ ...s, vsi: -240, spd: 108, ball: 0, water: 0 }).grade.startsWith("A"), "greased landing grades A");
ok(WB.gradeLanding({ ...s, vsi: -900, spd: 150, ball: 0.8, water: 6000 }).pts < 35, "heavy arrival grades low");
ok(WB.objectiveFor(s).length > 10 && WB.containedCount() >= 0, "objective + containment live");
// sortie completion advances the day and prices turnaround
const s2 = WB.newState("land"); const sc0 = s2.score; WB.completeSortie(s2);
ok(s2.sortie === 8 && s2.fuel === WB.CONFIG.startFuel, "sortie completes, refuelled, next briefed");
// win + loss endings both reachable and named
const w = WB.newState("debrief"); ok(w.won && WB.debriefLines(w)[0].startsWith("WON"), "debrief preset = day won");
const l = WB.newState("cover"); l.hull = 0; WB.stepCampaign(l, 0.01);
ok(l.phase === "debrief" && l.outcome.startsWith("LOST"), "hull 0 = day lost, named");
const l2 = WB.newState("cover"); l2.homesLost = 40; WB.stepCampaign(l2, 0.01);
ok(l2.outcome.includes("40 homes"), "40 homes lost = day lost");
// blind pressing: 20 random SPACE/1-2-3 presses from cover must not beat doing nothing by much
const blind = WB.newState("cover"); const start = blind.score;
for (let i = 0; i < 20; i++) { if (i % 2) WB.contextAction(blind); else WB.chooseDecision(blind, i % 3); }
ok(blind.score < start + 400, "blind pressing is negative-EV (" + Math.round(blind.score - start) + ")");
console.log(fails ? "SMOKE FAILED " + fails : "SMOKE OK", JSON.stringify(WB.scoreBreakdown(s)),
  "alt", Math.round(s.alt), "spd", Math.round(s.spd), "fuel", Math.round(s.fuel), "modules", order.length);
process.exit(fails ? 1 : 0);
