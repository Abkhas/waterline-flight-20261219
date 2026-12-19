// Optional WebAudio engine/warning tones; silent until first keypress, never
// required to play. Each event has its own pitch so ears learn the valley:
// scoop = low gulp, drop = falling wash, stall = repeated warning chirp.
WB.audioCtx = () => {
  try {
    WB._ac = WB._ac || new (window.AudioContext || window.webkitAudioContext)();
    return WB._ac;
  } catch (e) { return null; }
};
WB.beep = (freq = 440, ms = 120) => {
  const ac = WB.audioCtx();
  if (!ac) return;
  try {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = freq; g.gain.value = 0.04;
    o.connect(g); g.connect(ac.destination);
    o.start(); o.stop(ac.currentTime + ms / 1000);
  } catch (e) {}
};
WB.scoopTone = () => WB.beep(196, 180);
WB.dropTone = () => WB.beep(392, 220);
WB.stallTone = () => { WB.beep(880, 90); setTimeout(() => WB.beep(880, 90), 130); };
WB.gradeTone = grade => WB.beep(grade && grade.startsWith("A") ? 660 : 330, 160);
