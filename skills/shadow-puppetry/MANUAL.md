# Mini manual

## 1. Put on your first show

Copy the `assets` folder, and replace `scene.js` with this:

```js
import { run, ease, ramp, sway } from './stage.js';
import { light, cloth, threads, puppet, solid, bar, cut, slit, pane, holes, petals, curl, word, at, sill, lamp, corners, oval, RED, TEAL, GOLD } from './shadow.js';

// 1. a boat, cut from one piece. (0, 0) is the middle of its deck
const boat = (t) => {
  bar('M0 30V-330', 12); bar('M-120 -8Q-150 -30 -186 -34', 10);
  solid('M-176 0Q-150 10 0 12Q130 10 196 -40Q180 70 96 104H-96Q-164 76 -176 0Z');            // hull
  holes('M-150 26Q0 44 160 6', 17, 4); for (let i = -2; i <= 2; i++) petals(i * 46, 66, 17, 6, 0.4, i % 2 ? RED : GOLD);
  solid('M12 -318Q170 -220 156 -30H12Z'); solid('M-12 -290Q-120 -190 -116 -30H-12Z');           // sails
  for (let i = 0; i < 4; i++) { slit(`M26 ${-240 + i * 52}Q${80 + i * 14} ${-250 + i * 52} ${96 + i * 14} ${-232 + i * 54}`, 4); pane(`M${40 + i * 6} ${-222 + i * 52}L${70 + i * 14} ${-226 + i * 52}L${64 + i * 14} ${-198 + i * 52}L${38 + i * 5} ${-196 + i * 52}Z`, [TEAL, GOLD, RED, TEAL][i]); }
  curl(-62, -92, 34, 0, 1, 4); holes('M-26 -250Q-98 -170 -100 -46', 11, 4);
  at(0, -330, () => { solid(`M0 -22Q34 ${-34 + 8 * sway(t, 0.6)} 70 -18Q36 ${-12 + 8 * sway(t, 0.6)} 0 4Z`); });           // flag
};
// 2. a row of waves
const waves = (n) => { let d = 'M-80 0'; for (let i = 0; i < 9; i++) d += `Q${-80 + i * 110 + 40} -62 ${-80 + i * 110 + 84} -26Q${-80 + i * 110 + 70} -6 ${-80 + i * 110 + 110} 0`; solid(d + 'V400H-80Z'); for (let i = 0; i < 9; i++) curl(-80 + i * 110 + 58, -14, 15, 0, 1, 3.4); holes('M-70 26H900', 44, n); holes('M-60 52H900', 30, n * 0.8); };
const gull = (t, late) => { const w = 16 * sway(t, 0.8, late); solid(`M-52 ${-w}Q-24 ${-16 - w} 0 0Q24 ${-16 - w} 52 ${-w}Q24 ${2 - w * 0.4} 0 14Q-24 ${2 - w * 0.4} -52 ${-w}Z`); cut(oval(0, 5, 2.6)); };

// 3. the show: the lamp is lit, everything comes near the cloth, and the boat sails
function draw(t) {
  light(t, { power: 0.08 + 0.92 * ease(ramp(t, 0.1, 0.7)) }); cloth();
  const near = (s) => 0.8 + 16 * (1 - ease(ramp(t, s, 1)));                                  // from far away to touching the cloth
  puppet(() => at(560, 370, () => { solid(oval(0, 0, 104)); petals(0, 0, 96, 14, 0.14); petals(0, 0, 40, 7, 0.34); }, { r: t * 0.12 }), { far: 4, a: 0.5 });
  puppet(() => at(-60 + 24 * sway(t, 3), 890, () => waves(5)), { far: 3, a: 0.6 });
  const x = 330 + 60 * ease(ramp(t, 1.2, 3.5)), y = 870 + 14 * sway(t, 2.4), r = 0.06 * sway(t, 2.4, 0.2);
  puppet(() => { bar(`M${x} ${y}L${x + 40} 1240`, 6); at(x, y, () => boat(t), { r }); }, { far: near(0.5) });
  puppet(() => at(-40 - 28 * sway(t, 2.6, 0.4), 996, () => waves(6)), { far: 1 });
  for (const [X, Y, s, l] of [[150, 390, 0.9, 0], [250, 320, 0.6, 0.3], [90, 290, 0.5, 0.6]]) puppet(() => at(X + 30 * t, Y + 12 * sway(t, 2, l), () => gull(t, l), { s }), { far: 1.4, a: 0.9 * ramp(t, 1 + l, 0.4) });
  puppet(() => word('Bon voyage!', 360, 170, 108), { far: 0.8 + 14 * (1 - ease(ramp(t, 2.6, 0.7))), a: 0.95 * ramp(t, 2.6, 0.5) });
  threads(); sill(); lamp(); corners();
}
run({ draw, dur: 5, sounds: [[0.05, 'match'], [0.6, 'wave', 0.5], ...[62, 66, 69, 74, 69, 78, 74, 81].map((n, i) => [0.8 + i * 0.35, 'pluck', 0.8, n]), [2.6, 'drum', 0.8], [3.6, 'pluck', 0.9, 62], [3.6, 'pluck', 0.8, 74]] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.4 0.9 1.6 4.5`. Render it: `python3 scripts/capture.py FOLDER video`.

The screen is always 720 wide and 1280 tall, with (0, 0) at the top left. Shapes are SVG paths, such as `'M10 10H200V90Z'`. Angles are in radians.

## 2. The tools

**The theatre**

| Tool | What it does |
|---|---|
| `light(t, {x, y, power, wind})` | the flame. `power`: 0 dark to 1. `wind`: bends it. Call it first in every picture |
| `cloth()` and `threads()` | the cloth before the puppets, and its threads after them |
| `puppet(() => { … }, {far, a})` | puts what is inside between the flame and the cloth |
| `sill()`, `lamp()`, `hand(x, y, flip)` | wood, oil lamp and hands, in front of the cloth |
| `smoke(x, y, k)` | thread of smoke. `k`: 0 to 1, its life |
| `corners(amount)` | dark corners |

**Cutting leather.** All these go inside `puppet`

| Tool | What it does |
|---|---|
| `solid(d)` | a piece |
| `bar(d, width)` | a stick, a rod, a simple arm |
| `cut(d)` | a hole |
| `slit(d, width)` | a thin cut along a line |
| `holes(d, n, r)` | `n` round holes along a path |
| `petals(x, y, r, n, w, color)` | a flower of holes |
| `curl(x, y, r, angle, dir, width)` | a spiral |
| `pane(d, color)` | a hole with coloured skin |
| `pin(x, y)` | a joint |
| `word(text, x, y, size, {hole})` | words, in leather or as a hole |
| `at(x, y, () => { … }, {r, s, sx})` | everything inside goes around (x, y), turned and sized. `sx: -1` turns the puppet round |

**Shapes** (they give you a path): `oval(x, y, a, b)` · `rect(x, y, w, h)`. And `pts(d, n)` gives points along a path: `[x, y, direction]`

**Colours of the skins:** `RED`, `GOLD`, `TEAL`, `BLUE`

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. An arm with two joints

```js
const arm = (shoulder, elbow) => at(62, -70, () => {
  bar('M0 0V88', 21); holes('M0 20V72', 5, 3);                       // upper arm, hanging down
  at(0, 88, () => { bar('M0 0V80', 18); solid(oval(0, 84, 14)); }, { r: elbow });
  pin(0, 88); pin(0, 0);
}, { r: shoulder });
```

`handAt` in `scene.js` tells you where the hand is, so that the rod can reach it.

## 4. A body that swims

Make a road with `pts('M…', 700)`. Plate number `i` is at `road[front - i * 5]`, turned to its direction. Make `front` grow, and the animal goes along the road. It works for dragons, snakes, trains and garlands. `dragon` in `scene.js` does it.

## 5. Distances

| `far` | What you see | For |
|---|---|---|
| 0.8 | sharp | who acts now |
| 1.5 to 2.5 | a little soft | rods, trees, furniture |
| 3 to 5 | soft and pale, with `a: 0.5` | moon, hills, city |
| 8 to 20 | a big stain | entrances, exits, threats |

## 6. The sounds

Each sound is `[second, type, volume, note]`: `match`, `blow`, `roar`, `drum`, `wave`, `whoosh`, `bell`, and `pluck`, a string with its note: 50 is a low D, 62 the next D, 74 the next. For a tale from far away: 62, 63, 66, 67, 69, 70, 74. For a happy one: 62, 64, 66, 69, 71, 74.

## 7. Prompts to copy

**A travel agency**
> Use the shadow-puppetry skill. Vertical 5-second video for a travel agency: a lamp is lit, a sailing boat comes into focus between two rows of waves, gulls pass, and "Bon voyage!" appears.

**A theatre or a library**
> Use the shadow-puppetry skill. A story for my theatre: a fox steals the moon, the forest goes dark, and an owl brings it back. End with our name cut in light. 12 seconds, 1080x1920.

**A restaurant**
> Use the shadow-puppetry skill. A cook of lace stirs a giant pot. Fish, peppers and lemons jump out of the steam and turn. Title: "DINNER BY CANDLELIGHT".

**A birthday**
> Use the shadow-puppetry skill. A circus comes in, one by one: an elephant, a juggler and a tiny bicycle. The last one carries a flag with the name "LEO".

**A still**
> Use the shadow-puppetry skill. One vertical poster for a night of stories: a big tree cut like lace, small animals listening on its branches, and a lamp.

To correct a result, name the puppet and the change: "more holes in the hull", "the fox nearer to the cloth", "less red", "the flame calmer".

## 8. If it does not look right

| You see | Do this |
|---|---|
| A flat black icon | More holes, and a pin in each joint |
| A black mess | Puppets are on top of each other. Move them apart, or put one farther |
| It is not mysterious | Darker corners, smaller light, entrances from far away |
| The words cannot be read | Bigger, `far: 0.8`, and nothing behind them |
| A hole shows black | Something else is behind it, in another `puppet` |
| The arm goes to the wrong side | Change the sign of the angle |
| It moves like a video game | Hold each pose longer, and move one thing at a time |
