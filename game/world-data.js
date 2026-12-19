// The valley: 9 scoop lakes, 18 named fires, 7 strips. Names are shown on the map strip and in briefings.
WB.LAKES=["Mirror Lake","Kettle Tarn","Long Silt","Heron Water","Blue Quarry","Fenwick Pool","Glassmere","Oxbow Nine","Cinder Pond"]
  .map((name,i)=>({name,x:0.06+i*0.105,width:0.055+((i*37)%4)*0.012,depthM:4+(i%5)}));
WB.FIRES=["Pinegate","Sawmill Row","Hollow Creek","North Ridge","Ember Ford","Tallow Barns","Dry Falls","Mothwood","Copper Shed",
 "Lantern Hill","Ash Orchard","Gravel Pit","Wren Hollow","Saltbox","Iron Bridge","Foxglove","Old Quarry","Last Light"]
 .map((name,i)=>({name,x:0.14+i*0.046,intensity:38+((i*53)%58),homes:2+(i*7)%19,contained:0}));
WB.STRIPS=["Home Strip 27","Ridge Field","Lakeside 09","Orchard Strip","Quarry Flat","Fenwick 18","Last Light 31"]
 .map((name,i)=>({name,x:0.03+i*0.15,lengthM:620+i*55,slope:(i%3-1)*1.4}));
WB.SORTIES=Array.from({length:12},(_,i)=>({n:i+1,fire:WB.FIRES[(i*3+6)%18].name,lake:WB.LAKES[(i+5)%9].name,
 strip:WB.STRIPS[(i+3)%7].name,windKt:6+(i*5)%22,goal:i%3===2?"land graded":"douse + return"}));

WB.lakeByName = name => WB.LAKES.find(l => l.name === name) || WB.LAKES[0];
WB.fireByName = name => WB.FIRES.find(f => f.name === name) || WB.FIRES[0];
WB.stripByName = name => WB.STRIPS.find(t => t.name === name) || WB.STRIPS[0];
WB.valleyTotals = () => ({
  fires: WB.FIRES.length, lakes: WB.LAKES.length, strips: WB.STRIPS.length,
  homesAtRisk: WB.FIRES.reduce((a, f) => a + f.homes, 0),
  sorties: WB.SORTIES.length,
});
WB.hottestFire = () => WB.FIRES.reduce((a, f) =>
  f.intensity * (1 - f.contained / 100) > a.intensity * (1 - a.contained / 100) ? f : a);
