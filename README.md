# WATERLINE — scoop heavy, drop on the line, land graded

A complete browser flight game: pilot the Mule-9 water bomber through 12 sorties over one
inked valley — 18 named fires, 9 scoop lakes, 7 strips. Scoop 6,000 L low and fast, climb
heavy (stall rises 82→118 kt), price every ridge/bingo/storm decision with 1/2/3, drop into
wind over the ring, race Capt. Voss on the same clock, and land for a grade.

**Play:** open `index.html` in a desktop browser (no network, no build step).
W/S throttle · ↑/↓ pitch · A/D turn · Q/E rudder · SPACE scoop/drop · 1/2/3 decide · P pause · R restart.
Blind pressing is negative-EV: bad scoops and empty drops cost hull and points, throttle
slamming overheats the engines, and a full tank flown slow stalls.

Systems (one job per file in `game/`): flight model, throttle discipline, turn coordination,
fuel planner/bingo, water weight, wind/weather + storm front, damage ledger, heat updrafts,
12-sortie missions, rival race, priced decisions, landing grader, crash investigator, debrief,
lit analogue instruments, chase camera, terrain/aircraft render, HUD, input, audio, save.

Screenshots in `screenshots/` are live states (cover / planning / landing / debrief), 1024×640.
Shot presets: `index.html?shot=cover|plan|land|debrief`.

<!-- At submit time (repo created after open): add the three live make.fun badges
     (competition + owner/repo rank + reward), About homepage + makefun topic,
     .makefun/owner.json, and the fresh-kit main.ts/vendor dossier wiring. -->
