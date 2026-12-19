// Headless logic smoke: load modules in index order under a window shim, step the model, assert invariants.
import {readFileSync} from "node:fs";
globalThis.window=globalThis; globalThis.addEventListener=()=>{}; globalThis.localStorage={getItem:()=>null,setItem:()=>{}};
const order=readFileSync(new URL("../index.html",import.meta.url),"utf8").match(/game\/[a-z-]+\.js/g);
for(const f of order) eval(readFileSync(new URL("../"+f,import.meta.url),"utf8"));
const s=WB.newState("cover");
for(let i=0;i<600;i++){s.t+=1/60;WB.stepWeather(s);WB.stepUpdraft(s);WB.stepFlight(s,1/60);WB.stepThrottle(s,1/60);WB.stepTurn(s,1/60);WB.stepFuel(s,1/60);WB.stepRival(s);}
console.assert(WB.stallSpeed({...s,water:6000})===118,"full-tank stall");
console.assert(WB.chooseDecision(s,0)===true,"decision applies");
const before=s.score; s.water=0; WB.doDrop(s); console.assert(s.score<before,"empty drop negative-EV");
console.assert(WB.gradeLanding(s).pts>=0&&WB.debriefLines(s).length===6,"grader+debrief");
console.log("SMOKE OK",JSON.stringify(WB.scoreBreakdown(s)),"alt",Math.round(s.alt),"spd",Math.round(s.spd),"fuel",Math.round(s.fuel));
