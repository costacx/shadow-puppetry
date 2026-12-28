// boat.js: second example. A boat of leather sails behind a cloth. Copy it over assets/scene.js to see it.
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
