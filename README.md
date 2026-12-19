# WATERLINE — scoop heavy, drop on the line, land graded

[![make.fun](https://make.fun/badge/best-flight-game-20261219-1200.svg)](https://make.fun/c/best-flight-game-20261219-1200)
[![rank](https://make.fun/badge/best-flight-game-20261219-1200/Abkhas/waterline-flight-20261219/rank.svg)](https://make.fun/c/best-flight-game-20261219-1200)
[![reward](https://make.fun/badge/best-flight-game-20261219-1200/Abkhas/waterline-flight-20261219/reward.svg)](https://make.fun/c/best-flight-game-20261219-1200)

A complete browser flight game: pilot the Mule-9 water bomber through **12 sorties** over one
inked valley — **18 named fires, 9 scoop lakes, 7 strips** — against **Capt. Voss** in the
grey Mule-7, who flies the same valley on the same clock and drops on her own schedule.

**The loop:** scoop 6,000 L low and fast (under 260 ft, 92–150 kt) → climb heavy (stall
rises 82→118 kt with a full tank) → price every ridge / bingo / storm fork with **1/2/3**
(nine decisions, every option shows its cost in fuel, hull, water or points before you
press) → drop into wind over the ring at ~620 ft (accuracy priced by altitude, wind and
skid) → land graded on sink, speed and the ball. Fires spread and take homes while you
dither; turnaround refuel/repair between sorties is priced, never free.

**Win / lose, in the open:** WIN = 12 sorties flown ahead of Voss with hull > 0.
LOSE = hull 0, 40 homes burned, flameout away from a strip, or the storm front closing
the valley with Voss ahead. The debrief prints the full score ledger (drops, homes,
landing grades, decisions, waste) — it sums to the headline score.

**Play:** open `game/index.html` in a desktop browser (no network, no build step).
W/S throttle · ↑/↓ pitch · A/D turn · Q/E rudder · SPACE scoop/drop · X dump-to-live ·
1/2/3 decide · P pause · R restart day. Mouse: move to aim pitch/turn, wheel = throttle, click = scoop/drop.
Blind pressing is negative-EV (smoke-tested: 20 blind presses ≈ −1,775 pts): bad scoops
and empty/wild drops cost hull and points, throttle slamming overheats the twin radials,
and a full tank flown slow stalls.

Systems (one job per file in `game/`, 30 modules): flight model, throttle discipline,
turn coordination, fuel planner/bingo, water weight, wind/weather + storm front, damage
ledger, heat updrafts, 12-sortie missions, campaign (fire spread, homes, objectives,
win/loss), rival race, nine priced decisions, landing grader, crash investigator,
debrief ledger, valley chart, lit analogue instruments, chase camera, terrain/aircraft
render, HUD, input, audio, save. Headless invariants: `node tools/smoke.mjs`.

Screenshots in `screenshots/` are live mid-sortie states at 1024×640 (cover heavy-climb
decision / valley-chart planning / final approach with grade preview / day-won debrief).
Shot presets: `game/index.html?shot=cover|plan|land|debrief` (add `&freeze=1` to hold the frame).

<!-- Packaging: badges above assume repo Abkhas/waterline-flight-20261219 — if the
     executor creates a different repo name, update badges + commit before push.
     Still needed at submit: About homepage + makefun topic, fresh-kit (level 211
     verified 19 Dec 2026) main.ts/vendor dossier wiring + .makefun/owner.json from
     kit init, transcript bundle, manifest=head. Root screenshots/ is the only copy. -->
