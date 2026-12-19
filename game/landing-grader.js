// Landings are graded on sink, speed, alignment and touchdown point — shown, never asserted.
WB.gradeLanding=s=>{const sink=Math.abs(Math.min(0,s.vsi)),over=Math.max(0,s.spd-118);
  const pts=Math.min(s.gradeCap||100,Math.max(0,100-sink/24-over*1.6-Math.abs(s.ball)*22-(s.water>500?18:0)));
  const grade=pts>88?"A — greased":pts>72?"B — firm, honest":pts>52?"C — heavy arrival":pts>30?"D — bent something":"F — write-off";
  return {pts:Math.round(pts),grade,sink:Math.round(sink),speed:Math.round(s.spd)};};
