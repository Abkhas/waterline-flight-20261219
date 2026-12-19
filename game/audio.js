// Cockpit tones. Deliberately tiny: one oscillator blip per event, created
// lazily on first use so browsers that demand a user gesture stay quiet
// instead of throwing. Headless runs simply get silence.
window.WB = window.WB || {};
WB._audioCtx = null;
WB.audioCtx = () => {
  if (WB._audioCtx) return WB._audioCtx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    WB._audioCtx = new AC();
  } catch (e) { WB._audioCtx = null; }
  return WB._audioCtx;
};
WB.beep = (freq = 440, ms = 120) => {
  const ctx = WB.audioCtx();
  if (!ctx) return false;
  try {
    if (ctx.state === "suspended") ctx.resume();
    const osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = WB.clamp(freq, 60, 2400);
    gain.gain.setValueAtTime(WB.muted ? 0 : 0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + ms / 1000);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + ms / 1000);
    return true;
  } catch (e) { return false; }
};
// Low thunk for the scoop doors, brighter chirp for a drop away.
WB.scoopTone = () => WB.beep(196, 180);
WB.dropTone = () => WB.beep(392, 220);
// Stall horn: two short high blasts, impossible to mistake for anything else.
WB.stallTone = () => { WB.beep(880, 90); setTimeout(() => WB.beep(880, 90), 130); };
// A-grade landings ring; anything else gets the flat debrief buzz.
WB.gradeTone = grade => WB.beep(grade && grade.startsWith("A") ? 660 : 330, 160);
WB.bingoTone = () => { WB.beep(523, 140); setTimeout(() => WB.beep(392, 200), 160); };
// Mute toggle for streamers and quiet rooms; tones check it at the gain.
WB.muted = false;
WB.toggleMute = () => { WB.muted = !WB.muted; return WB.muted; };
