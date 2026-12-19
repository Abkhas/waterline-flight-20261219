// Score is containment + decisions + landing, minus waste: the same ledger the debrief prints.
WB.scoreBreakdown=s=>({drops:s.drops,contained:WB.FIRES.filter(f=>f.contained>60).length,
  score:Math.round(s.score),rival:Math.round(s.rivalScore),gap:Math.round(s.rivalGap)});
