// shadow.js: a cloth, a flame, and puppets of cut leather between them. Units: a 720 x 1280 screen.
const { sin, cos, PI, max, min, floor, hypot, abs } = Math; let g = null, S = 1, lay, L, soft, web, sd = 7, fire = { x: 118, y: 1000, power: 1, shake: 0 };
const R = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }, svg = document.createElementNS('http://www.w3.org/2000/svg', 'path'), canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export const DARK = '#1c0c05', RED = '#c8321e', TEAL = '#1f8a7a', GOLD = '#f0a020', BLUE = '#2a5f9a';
/** Hangs the cloth. stage.js calls it */
export function prepare(c, s) { g = c; S = s; const w = c.canvas.width, h = c.canvas.height; lay = canvas(w, h); L = lay.getContext('2d'); soft = canvas(Math.ceil(w / 4), Math.ceil(h / 4)); web = weave(w, h); }
export const use = (c) => { g = c; };

// ---- the light ----
/** Where the flame is, and how strong: power 0 is dark. t moves its tremble. Call it first in every picture */
export const light = (t, { x = 118, y = 1000, power = 1, wind = 0 } = {}) => { fire = { x, y, power, wind, t, shake: 0.5 * sin(t * 11) + 0.3 * sin(t * 23 + 1) + 0.2 * sin(t * 37 + 2) }; };
/** The cloth, lit from behind */
export function cloth() { const { x, y, power: p, shake: k } = fire, z = g.createRadialGradient(x + 60, y - 40, 20, x + 60, y - 40, 1150 + 40 * k); z.addColorStop(0, '#fff0bd'); z.addColorStop(0.12, '#fbd98c'); z.addColorStop(0.4, '#e2a34a'); z.addColorStop(0.75, '#9c5a1e'); z.addColorStop(1, '#4a220b'); g.fillStyle = z; g.fillRect(-10, -10, 740, 1300); const q = g.createRadialGradient(400, 560, 60, 400, 560, 700); q.addColorStop(0, `rgba(255,232,170,${0.52 + 0.05 * k})`); q.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = q; g.fillRect(-10, -10, 740, 1300); if (p < 1) { g.fillStyle = `rgba(10,3,0,${0.97 * (1 - p) ** 0.7})`; g.fillRect(-10, -10, 740, 1300); } }
function weave(w, h) { const c = canvas(w, h), x = c.getContext('2d'), d = x.createImageData(w, h); sd = 5; const A = Array.from({ length: w }, () => R()), B = Array.from({ length: h }, () => R()); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = (A[i] - 0.5) * 0.6 + (B[j] - 0.5) * 0.6 + ((i + j) & 1 ? 0.12 : -0.12) + (R() - 0.5) * 0.35, o = (j * w + i) * 4; d.data[o] = v > 0 ? 255 : 60; d.data[o + 1] = v > 0 ? 226 : 26; d.data[o + 2] = v > 0 ? 170 : 6; d.data[o + 3] = abs(v) * 70; } x.putImageData(d, 0, 0); return c; }
/** The threads of the cloth. After the puppets, before what is in front of the cloth */
export const threads = () => { g.save(); g.globalAlpha = 0.25 + 0.75 * fire.power; g.drawImage(web, 0, 0, 720, 1280); g.restore(); };

// ---- shapes: SVG paths ----
export const oval = (x, y, a, b = a) => `M${x - a} ${y}A${a} ${b} 0 1 1 ${x + a} ${y}A${a} ${b} 0 1 1 ${x - a} ${y}Z`;
export const rect = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
/** n points along a path: [x, y, direction] */
export const pts = (d, n) => { svg.setAttribute('d', d); const l = svg.getTotalLength(); return Array.from({ length: n }, (_, i) => { const p = svg.getPointAtLength(l * (n > 1 ? i / (n - 1) : 0)), q = svg.getPointAtLength(min(l, l * (n > 1 ? i / (n - 1) : 0) + 1)), r = svg.getPointAtLength(max(0, l * (n > 1 ? i / (n - 1) : 0) - 1)); return [p.x, p.y, Math.atan2(q.y - r.y, q.x - r.x)]; }); };

// ---- cutting leather. All these go inside puppet() ----
/** A piece of leather */
export const solid = (d) => { L.globalCompositeOperation = 'source-over'; L.fillStyle = DARK; L.fill(new Path2D(d)); };
/** A stick, or an arm */
export const bar = (d, w) => { L.globalCompositeOperation = 'source-over'; L.strokeStyle = DARK; L.lineWidth = w; L.lineCap = L.lineJoin = 'round'; L.stroke(new Path2D(d)); };
/** A hole. The light goes through it */
export const cut = (d, a = 1) => { L.globalCompositeOperation = 'destination-out'; L.globalAlpha = a; L.fillStyle = '#000'; L.fill(new Path2D(d)); L.globalAlpha = 1; };
/** A thin cut along a line */
export const slit = (d, w = 3) => { L.globalCompositeOperation = 'destination-out'; L.strokeStyle = '#000'; L.lineWidth = w; L.lineCap = L.lineJoin = 'round'; L.stroke(new Path2D(d)); };
/** A hole with coloured skin */
export const pane = (d, c) => { cut(d); L.globalCompositeOperation = 'source-over'; L.globalAlpha = 0.62; L.fillStyle = c; L.fill(new Path2D(d)); L.globalAlpha = 1; };
/** n round holes along a path */
export const holes = (d, n, r = 3) => { for (const [x, y] of pts(d, n)) cut(oval(x, y, r)); };
/** A flower of n holes. c: colour of its skin */
export const petals = (x, y, r, n, w = 0.32, c = null) => { for (let i = 0; i < n; i++) { const a = i / n * PI * 2, q = r * 0.34, X = (k, o) => `${(x + cos(a + o) * k).toFixed(1)} ${(y + sin(a + o) * k).toFixed(1)}`, d = `M${X(q, 0)}Q${X(r * 0.75, w)} ${X(r, 0)}Q${X(r * 0.75, -w)} ${X(q, 0)}Z`; c ? pane(d, c) : cut(d); } cut(oval(x, y, r * 0.16)); };
/** A spiral cut */
export const curl = (x, y, r, a = 0, dir = 1, w = 3) => { let p = ''; for (let i = 0; i <= 26; i++) { const k = i / 26, q = r * (1 - k * 0.86), b = a + dir * k * PI * 3.1; p += `${i ? 'L' : 'M'}${(x + cos(b) * q).toFixed(1)} ${(y + sin(b) * q).toFixed(1)}`; } slit(p, w); };
/** A joint: two pieces and a pin */
export const pin = (x, y, r = 13) => { solid(oval(x, y, r)); cut(oval(x, y, r * 0.3)); };
/** Words. As leather, or as a hole */
export const word = (s, x, y, size, { hole = false, space = 0 } = {}) => { L.globalCompositeOperation = hole ? 'destination-out' : 'source-over'; L.fillStyle = DARK; L.font = `${size}px Swash`; L.textAlign = 'center'; L.letterSpacing = space + 'px'; L.fillText(s, x + space / 2, y); };
/** Everything drawn inside fn goes around (x, y), turned (r) and sized. sx: -1 turns the puppet round */
export const at = (x, y, fn, { r = 0, s = 1, sx = 1 } = {}) => { if (!s || !sx) return; L.save(); L.translate(x, y); L.rotate(r); L.scale(s * sx, s); fn(); L.restore(); };
/** A puppet between the flame and the cloth. far: its distance to the cloth. 0.8 touches it, 5 is soft and pale, 20 is a giant stain. a: how dark */
export function puppet(fn, { far = 1, a = 0.95 } = {}) {
  const w = lay.width, h = lay.height, p = fire.power; if (p <= 0.02 || a <= 0) return; L.setTransform(1, 0, 0, 1, 0, 0); L.globalCompositeOperation = 'source-over'; L.globalAlpha = 1; L.clearRect(0, 0, w, h); const k = 1 + 0.022 * max(0, far - 1), ox = (fire.x + 9 * fire.shake * (far > 2 ? 1 : 0.2)) * (1 - k), oy = fire.y * (1 - k); L.setTransform(S * k, 0, 0, S * k, ox * S, oy * S); fn();
  const q = soft.getContext('2d'); q.clearRect(0, 0, soft.width, soft.height); q.filter = `blur(${(3.5 + far * 4) * S / 4}px)`; q.drawImage(lay, 0, 0, soft.width, soft.height); q.filter = 'none'; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.34 * a; const j = fire.shake * 2.4 * S; g.drawImage(soft, j, -abs(j) * 0.5, w, h); g.globalAlpha = a; if (far < 6) { g.filter = `blur(${0.55 * far * S}px)`; g.drawImage(lay, 0, 0); } else { q.clearRect(0, 0, soft.width, soft.height); q.filter = `blur(${(3.3 + (far - 6) * 2.4) * S / 4}px)`; q.drawImage(lay, 0, 0, soft.width, soft.height); q.filter = 'none'; g.drawImage(soft, 0, 0, w, h); } g.restore();
}

// ---- in front of the cloth ----
/** The wood under the cloth */
export function sill(y = 1130) { const z = g.createLinearGradient(0, y - 10, 0, 1280); z.addColorStop(0, '#3a1a0a'); z.addColorStop(0.12, '#1b0b04'); z.addColorStop(1, '#080302'); g.fillStyle = z; g.fillRect(-10, y, 740, 1300 - y); g.fillStyle = `rgba(255,170,70,${0.35 * fire.power})`; g.fillRect(-10, y, 740, 2.5); }
/** The hand of the puppeteer. (x, y): where it holds the rod. flip: -1 for the other one */
export function hand(x, y, flip = 1, r = 0) { g.save(); g.translate(x, y); g.rotate(r); g.scale(flip, 1); g.fillStyle = '#0d0502'; g.fill(new Path2D('M-46 40Q-60 -10 -30 -34Q-10 -52 18 -44Q44 -40 46 -16Q60 -8 54 10Q58 26 44 34Q70 90 90 220H-70Q-60 110 -46 40Z')); g.strokeStyle = `rgba(255,150,60,${0.5 * fire.power})`; g.lineWidth = 2.4; g.stroke(new Path2D('M-52 10Q-54 -16 -30 -34Q-10 -52 18 -44Q44 -40 46 -16')); g.strokeStyle = `rgba(255,150,60,${0.2 * fire.power})`; g.stroke(new Path2D('M46 -16Q24 -22 4 -12M54 10Q30 2 8 12M44 34Q26 28 10 34')); g.restore(); }
/** The oil lamp, with its flame */
export function lamp() {
  const { x: X, power: p, shake: k, wind = 0, t } = fire, Y = fire.y + 54; if (p > 0) { const z = g.createRadialGradient(X, Y - 44, 4, X, Y - 44, 190); z.addColorStop(0, `rgba(255,240,190,${0.95 * p})`); z.addColorStop(0.2, `rgba(255,190,80,${0.5 * p})`); z.addColorStop(1, 'rgba(255,150,40,0)'); g.fillStyle = z; g.fillRect(X - 220, Y - 260, 440, 440);
    const h = (106 + 9 * k) * min(1, 0.25 + p), b = 7 * k + wind * 70; g.save(); g.filter = `blur(${1.5 * S}px)`; g.fillStyle = '#fff6d8'; g.fill(new Path2D(`M${X + b} ${Y - 10 - h}Q${X + 26 + b * 0.5} ${Y - h * 0.5} ${X + 14} ${Y - 18}Q${X} ${Y} ${X - 14} ${Y - 18}Q${X - 24 + b * 0.5} ${Y - h * 0.5} ${X + b} ${Y - 10 - h}Z`)); g.fillStyle = 'rgba(255,150,40,.55)'; g.fill(new Path2D(`M${X} ${Y}Q${X - 16} ${Y - 14} ${X - 8} ${Y - 34}Q${X} ${Y - 24} ${X + 8} ${Y - 34}Q${X + 16} ${Y - 14} ${X} ${Y}Z`)); g.restore(); }
  const l = 0.12 + 0.88 * p, c = (a) => `rgb(${a.map((v) => (v * l) | 0)})`, br = g.createLinearGradient(X - 70, 0, X + 70, 0); [[0, [26, 10, 3]], [0.35, [138, 77, 26]], [0.5, [208, 138, 58]], [0.65, [109, 58, 18]], [1, [20, 7, 2]]].forEach(([q, a]) => br.addColorStop(q, c(a))); g.fillStyle = br; g.fill(new Path2D(`M${X - 12} ${Y - 2}H${X + 12}V${Y + 12}H${X + 24}V${Y + 28}H${X + 16}Q${X + 66} ${Y + 42} ${X + 62} ${Y + 76}Q${X + 58} ${Y + 114} ${X + 18} ${Y + 122}V${Y + 142}H${X + 54}Q${X + 66} ${Y + 160} ${X + 62} ${Y + 172}H${X - 62}Q${X - 66} ${Y + 160} ${X - 54} ${Y + 142}H${X - 18}V${Y + 122}Q${X - 58} ${Y + 114} ${X - 62} ${Y + 76}Q${X - 66} ${Y + 42} ${X - 16} ${Y + 28}H${X - 24}V${Y + 12}H${X - 12}Z`)); g.strokeStyle = 'rgba(20,6,0,.6)'; g.lineWidth = 3; g.stroke(new Path2D(`M${X - 60} ${Y + 64}Q${X} ${Y + 78} ${X + 60} ${Y + 64}M${X - 58} ${Y + 94}Q${X} ${Y + 108} ${X + 58} ${Y + 94}M${X - 18} ${Y + 132}H${X + 18}`));
}
/** A thread of smoke. k: 0 to 1, its life */
export function smoke(x, y, k) { if (k <= 0 || k >= 1) return; g.save(); g.filter = `blur(${(3 + 9 * k) * S}px)`; g.globalAlpha = 0.5 * (1 - k); g.strokeStyle = '#c9b39a'; g.lineWidth = 8 + 16 * k; g.lineCap = 'round'; const h = 240 * k + 30; g.stroke(new Path2D(`M${x} ${y}C${x + 40 * sin(k * 5)} ${y - h * 0.3} ${x - 50 * k} ${y - h * 0.6} ${x + 30 * sin(k * 7 + 1)} ${y - h}`)); g.restore(); }
/** Dark corners */
export const corners = (a = 0.72) => { const v = g.createRadialGradient(330, 720, 420, 360, 700, 900); v.addColorStop(0, 'rgba(20,6,0,0)'); v.addColorStop(1, `rgba(20,6,0,${a})`); g.fillStyle = v; g.fillRect(-10, -10, 740, 1300); };
