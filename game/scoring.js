// Score anatomy. The headline number is a sum of priced parts — drops on
// the line, decisions taken, landings graded, water wasted — and the
// debrief shows the split so a loss to Voss can be audited line by line.
window.WB = window.WB || {};
WB.scoreBreakdown = s => ({
  drops: Math.round(s.dropPts || 0),
  decisions: Math.round(s.decisionPts || 0),
  landings: Math.round(s.landingPts || 0) * 4,
  waste: -Math.round(s.wastePts || 0),
  homes: (s.homesSaved || 0) * 60 - (s.homesLost || 0) * 220,
  total: Math.round(s.score || 0),
  rival: Math.round(s.rivalScore || 0),
  gap: Math.round((s.score || 0) - (s.rivalScore || 0))
});
// How the day stands against Capt. Voss, in one breath.
WB.scoreVerdict = s => {
  const gap = (s.score || 0) - (s.rivalScore || 0);
  return gap > 900 ? "clear of Voss — protect the hull, not the margin"
    : gap > 250 ? "ahead of Voss, one bad drop from trouble"
    : gap > 0 ? "ahead of Voss by a thread"
    : gap > -250 ? "behind Voss by a thread — one clean drop flips it"
    : gap > -900 ? "Voss is walking away; price a bold fork"
    : "Voss has the day unless the storm helps you";
};
// Efficiency: points earned per scoop. Blind pressing tanks this number,
// which is exactly why the debrief prints it.
WB.pointsPerScoop = s => (s.scoops || 0) > 0
  ? Math.round((s.score || 0) / s.scoops) : 0;
WB.dropShare = s => WB.pct(s.dropPts || 0, Math.max(1, s.score || 0));
// Sorties still needed at the current pace to stay ahead of Voss.
WB.paceVerdict = s => WB.pointsPerScoop(s) > 900 ? "pace beats Voss if the hull holds"
  : WB.pointsPerScoop(s) > 600 ? "pace is Voss-parity — decisions decide it"
  : "pace trails Voss — drops must land on the line";
