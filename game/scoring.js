// Score is containment + decisions + landing, minus waste: the same ledger
// the debrief prints. Nothing scores off-ledger, so the headline always sums.
// containedCount lives in campaign.js (fires at >=70% count as held).
WB.scoreBreakdown = s => ({
  drops: s.drops,
  scoops: s.scoops,
  contained: WB.containedCount(),
  homesSaved: s.homesSaved,
  homesLost: s.homesLost,
  decisions: s.decisionsMade,
  score: Math.round(s.score),
  rival: Math.round(s.rivalScore),
  gap: Math.round(s.rivalGap),
});
WB.scoreVerdict = s => s.rivalGap > 900 ? "clear of Voss"
  : s.rivalGap > 0 ? "ahead of Voss, not safe"
  : s.rivalGap > -900 ? "behind Voss, recoverable" : "Voss is running away";
