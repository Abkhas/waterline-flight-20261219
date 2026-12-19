// Central tuning: every number the cover quotes lives here, so HUD, physics and pricing never disagree.
window.WB=window.WB||{};
WB.CONFIG={title:"WATERLINE",craft:"MULE-9 water bomber",sorties:12,fires:18,lakes:9,strips:7,
 tankLitres:6000,startFuel:1840,bingoFuel:420,rival:"Capt. Voss",rivalScore:6120,
 stallCleanKt:82,stallFullKt:118,maxKt:196,ceilingFt:4200,decisionEvery:0.34};
WB.clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
WB.lerp=(a,b,t)=>a+(b-a)*t;
WB.fmt=(n,d=0)=>Number(n).toLocaleString("en-US",{minimumFractionDigits:d,maximumFractionDigits:d});

WB.PHASES = ["fly", "debrief", "crashed"];
WB.DROP_ALT_FT = 620;        // priced drop height quoted on the cover
WB.SCOOP_MAX_FT = 260;       // scoop window ceiling
WB.SCOOP_MIN_KT = 92; WB.SCOOP_MAX_KT = 150;
WB.HOMES_LOSE_AT = 40;       // valley lost even if the aircraft survives
WB.sign = n => (n >= 0 ? "+" : "") + WB.fmt(n);
WB.pct = (v, max) => Math.round(WB.clamp(v / max, 0, 1) * 100) + "%";
