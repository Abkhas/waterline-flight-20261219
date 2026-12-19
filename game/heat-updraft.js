// Thermal columns over the fires. A big fire makes its own weather: the
// column lifts the bomber, shakes the airframe, and — low over the flames —
// cooks the hull. Riding the edge is free altitude; crossing the core is not.
window.WB = window.WB || {};
// Below this height over a hot fire the paint blisters and the hull pays.
WB.cookZoneFt = 420;
// Lift in feet per minute from one fire, fading with altitude above the
// flames and growing with the fire's intensity. Contained fires go quiet.
WB.columnStrength = (s, fire) => {
  if (!fire || fire.contained >= 70) return 0;
  const heat = WB.clamp((fire.intensity || 40) / 100, 0, 1);
  const fade = WB.clamp(1 - Math.max(0, (s.alt || 0) - 500) / 2600, 0.15, 1);
  return Math.round(heat * fade * 640 * (1 - WB.tankFrac(s) * 0.18)); // heavy tank rides lower
};
// Step the column under the aircraft: the active fire drives the updraft,
// the shake follows it, and the cook zone nibbles the hull.
WB.stepUpdraft = s => {
  const fire = (WB.FIRES || [])[(s.fireIdx || 0) % Math.max(1, (WB.FIRES || []).length)];
  const target = fire ? WB.columnStrength(s, fire) : 0;
  s.updraft = Math.round(WB.lerp(s.updraft || 0, target, 0.08));
  if (s.updraft > 300) s.shake = Math.min(6, (s.shake || 0) + 0.04);
  else s.shake = Math.max(0, (s.shake || 0) - 0.03);
  if (s.phase === "fly" && (s.alt || 0) < WB.cookZoneFt && fire && fire.contained < 70) {
    s._cookT = (s._cookT || 0) + 1;
    if (s._cookT > 240) { s._cookT = 0; WB.applyDamage(s, 2, "cooked over " + fire.name); }
  } else s._cookT = 0;
  return s.updraft;
};
WB.updraftVerdict = s => s.updraft > 420 ? "column throwing the Mule around"
  : s.updraft > 260 ? "column lifting hard"
  : s.updraft > 90 ? "thermal lift, ride the edge"
  : "air calm over the line";
// Free climb on offer, in feet, if the pilot stays in the column a minute.
WB.freeClimbFt = s => Math.max(0, Math.round((s.updraft || 0) * 0.8));
