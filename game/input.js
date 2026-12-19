// Keyboard + mouse: 1/2/3 decide (only when a fork is open), SPACE scoop/drop priced by context,
// X dump-to-live, W/S throttle, arrows pitch, A/D turn, Q/E rudder, P pause, R restart day.
WB.bindInput = s => {
  const keys = {};
  addEventListener("keydown", e => {
    keys[e.key.toLowerCase()] = true;
    if (["1", "2", "3"].includes(e.key)) WB.chooseDecision(s, Number(e.key) - 1);
    if (e.code === "Space") { e.preventDefault(); WB.contextAction(s); }
    if (e.key.toLowerCase() === "x") WB.dumpWater(s);
    if (e.key.toLowerCase() === "r") Object.assign(s, WB.newState(s.shot));
    if (e.key.toLowerCase() === "p") s.paused = !s.paused;
  });
  addEventListener("keyup", e => keys[e.key.toLowerCase()] = false);
  addEventListener("mousemove", e => { s.mousePitch = WB.clamp((0.5 - e.clientY / innerHeight) * 1.7, -0.85, 0.85);
    s.mouseTurn = WB.clamp((e.clientX / innerWidth - 0.5) * 2, -1, 1); });
  addEventListener("wheel", e => { s.throttle = WB.clamp(s.throttle - Math.sign(e.deltaY) * 0.06, 0, 1); }, { passive: true });
  addEventListener("mousedown", () => WB.contextAction(s));
  s.keys = keys; return keys;
};
WB.pollInput = (s, dt) => {
  const k = s.keys || {};
  if (k["w"]) s.throttle = WB.clamp(s.throttle + dt * 0.55, 0, 1);
  if (k["s"]) s.throttle = WB.clamp(s.throttle - dt * 0.55, 0, 1);
  s.pitch = WB.lerp(s.pitch, k["arrowup"] ? 0.85 : k["arrowdown"] ? -0.85 : (s.mousePitch ?? 0.12), dt * 5);
  s.turn = WB.lerp(s.turn, k["a"] ? -1 : k["d"] ? 1 : (s.mouseTurn ?? 0) * 0.7, dt * 5);
  s.rudder = k["q"] ? -0.8 : k["e"] ? 0.8 : s.turn * 0.75;
};
WB.contextAction = s => { // one button, priced by context: wrong place = damage/points, never free
  if (s.phase !== "fly") return false;
  if (s.water > 500) { s.dropping = true; setTimeout(() => s.dropping = false, 700); return WB.doDrop(s); }
  s.scooping = true; setTimeout(() => s.scooping = false, 700); return WB.doScoop(s);
};
