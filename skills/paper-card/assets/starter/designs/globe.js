/* Snow globe: the art, plus the live sprinkle physics inside the glass.
   Loaded after card-engine.js (shared helpers, LitSurface, Snowfall, Particles...) and before card-scene.js.
   See designs/README.md for the shape of a design entry. */
/* ================= design 1: snow globe ================= */
function snowGlobe() {
  const r = rng(11);
  let s = '';
  s += L(1, `<rect x="9" y="9" width="282" height="382" rx="3" fill="#f0b6bf"/>
    ${marks(r, 50, () => [14 + r() * 272, 14 + r() * 372], '#f7cdd2', 14, 3, -20, .45)}`);
  s += L(2, `<g clip-path="url(#insetClip)">
    <path d="M9 9 L130 9 C100 34 56 52 9 118Z" fill="#f7d4d7"/>
    <path d="M196 9 C238 30 282 70 291 150 L291 9Z" fill="#d4e8d8"/>
    <path d="M258 9 C282 34 291 60 291 96 L291 9Z" fill="#f5e4cc"/>
    <path d="M9 318 C80 296 200 338 291 304 L291 391 L9 391Z" fill="#eba3b2"/>
  </g>`);
  s += L(3, `<ellipse cx="150" cy="366" rx="120" ry="15" fill="#dc94a2"/>`);
  // glass bulb
  const inGlobe = () => { for (let k = 0; k < 20; k++) { const x = 30 + r() * 240, y = 62 + r() * 240; if ((x - 150) ** 2 + (y - 182) ** 2 < 112 ** 2) return [x, y]; } };
  s += L(4, `<circle cx="150" cy="182" r="122" fill="url(#globeFill)"/>
    <g clip-path="url(#globeClip)">
      <path d="M40 170 Q50 110 100 80" stroke="#eef8f1" stroke-width="30" fill="none" opacity=".5" stroke-linecap="round"/>
      ${marks(r, 30, inGlobe, '#e6f4ef', 12, 3, -40, .45)}
    </g>`);
  s += L(5, `<g clip-path="url(#globeClip)">
      <path d="M28 246 Q90 224 150 230 Q215 224 272 246 L272 320 L28 320Z" fill="#f8f7f3"/>
      ${marks(r, 24, () => [50 + r() * 200, 252 + r() * 36], '#dbe6eb', 12, 3, 4, .8)}
    </g>`);
  // tree: bottom tier first, each tier its own sheet
  const tiers = [[162, 240, 58], [132, 198, 46], [108, 162, 34], [90, 130, 24]];
  const tierCols = ['#1f5c3d', '#23663f', '#276d44', '#2b7548'];
  tiers.forEach(([a, b, hw], k) => {
    const tr = rng(50 + k);
    const inTier = () => { const y = a + 6 + tr() * (b - a - 10); const m = (y - a) / (b - a) * hw * .8; return [150 + (tr() * 2 - 1) * m, y]; };
    s += L(6 + k, `${k === 0 ? '<rect x="144" y="226" width="12" height="16" fill="#6e4a2b"/>' : ''}
      <path d="M150 ${a} Q${150 - hw * .4} ${a + (b - a) * .55} ${150 - hw} ${b} Q${150 - hw * .5} ${b - 7} 150 ${b - 3} Q${150 + hw * .5} ${b - 7} ${150 + hw} ${b} Q${150 + hw * .4} ${a + (b - a) * .55} 150 ${a}Z" fill="${tierCols[k]}"/>
      ${marks(tr, 16, inTier, '#3f8f5a', 6, 2.2, 30, .7)}`);
  });
  const ornCols = ['#e0504c', '#f2c650', '#f5a3bb', '#ee7c55', '#fbefd8', '#d6443f'];
  let orn = '';
  tiers.forEach(([a, b, hw]) => { for (let i = 0; i < 6; i++) { const y = a + 8 + r() * (b - a - 12); const m = (y - a) / (b - a) * hw * .75; orn += `<circle cx="${f(150 + (r() * 2 - 1) * m)}" cy="${f(y)}" r="${f(2.8 + r() * 1.8)}" fill="${ornCols[(orn.length / 7 | 0) % 6]}"/>`; } });
  s += L(10, orn);
  s += L(11, `<path d="${star(150, 86, 13, 5.6)}" fill="#f2c34c"/>`);
  // presents (back to front)
  s += gift(116, 210, 46, 44, '#f7c2d2', '#e8b545', 12);
  s += gift(166, 216, 44, 42, '#a9c8ea', '#d9474a', 12);
  s += gift(72, 244, 40, 32, '#f2a8b8', '#e2566c', 13);
  s += gift(186, 256, 36, 30, '#f8c9b9', '#e8a146', 13);
  s += gift(96, 264, 32, 24, '#f39fb0', '#f2c94c', 15);
  s += gift(128, 252, 48, 40, '#2e8b62', '#f0c24a', 16);
  // base: gold body, red band, red rim
  s += L(18, `<path d="M72 286 Q66 318 58 344 Q150 366 242 344 Q234 318 228 286 Q150 300 72 286Z" fill="#cf9f42"/>
    <path d="M80 304 Q150 320 220 304" stroke="#f0d27a" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M70 328 Q150 346 230 328" stroke="#9a7027" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>
    ${marks(r, 26, () => [80 + r() * 140, 296 + r() * 40], '#e6bb5c', 8, 2.6, 6, .6)}`);
  s += L(19, `<path d="M56 340 Q150 362 244 340 L248 356 Q150 382 52 356Z" fill="#cc4844"/>`);
  s += L(20, `<ellipse cx="150" cy="287" rx="80" ry="12" fill="#d6504b"/>
    <path d="M86 284 Q150 295 214 284" stroke="#ef8577" stroke-width="2.5" fill="none" opacity=".8" stroke-linecap="round"/>`);
  // vellum glass highlights + blue rim strips
  s += L(5, `<path d="M62 136 Q72 88 120 66" stroke="#fff" stroke-width="9" fill="none" opacity=".72" stroke-linecap="round"/>
    <path d="M78 156 Q80 140 88 128" stroke="#fff" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/>
    <ellipse cx="226" cy="128" rx="10" ry="18" transform="rotate(-18 226 128)" fill="#fff" opacity=".5"/>
    <path d="M262 112 A122 122 0 0 1 268 222" stroke="#7ea6e0" stroke-width="5" fill="none" opacity=".55" stroke-linecap="round"/>
    <path d="M34 140 A122 122 0 0 0 38 232" stroke="#93b6e4" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/>`);
  // hole-punched snow on the pink backing
  s += L(2, snowDots(r, 22, () => { const x = 14 + r() * 272, y = 14 + r() * 262; return (x - 150) ** 2 + (y - 182) ** 2 > 132 ** 2 ? [x, y] : null; }, 1.6, 3, '#fff', .95));
  s += L(12, sparkle(150, 86, 5.5, '#fff7d6'));   // on the star itself, so it moves with the globe
  return s;
}


/* ================= inside-left: a snowman admiring his own little snow globe ================= */
function globeInside() {
  const r = rng(23);
  let s = '';
  const SM = c => `<g transform="translate(104 342) scale(1.3) translate(-110 -340)">${c}</g>`;   // snowman, a bit bigger
  const MG = c => `<g transform="translate(194 322) scale(1.3) translate(-178 -320)">${c}</g>`;   // his mini globe
  // a few soft flakes drifting down the page
  s += L(2, snowDots(r, 15, () => [30 + r() * 240, 30 + r() * 180], 1.8, 3.2, '#c4d9ec', .9)
    + snowDots(r, 7, () => [40 + r() * 220, 40 + r() * 170], 1.6, 2.6, '#f2c3cf', .9)
    + sparkle(78, 70, 5, '#f3cc62') + sparkle(226, 120, 4, '#b3cdee'));
  // snowy hill + its paper shadow
  s += L(3, `<ellipse cx="150" cy="356" rx="118" ry="9" fill="#e9eef2"/>`);
  s += L(4, `<path d="M38 352 Q70 306 132 312 Q176 300 214 312 Q250 322 264 352 Q150 364 38 352Z" fill="#f4f8fa"/>
    <g filter="url(#crayon)">${marks(r, 16, () => [70 + r() * 170, 322 + r() * 24], '#dce8f0', 10, 2.4, 2, .8)}</g>`);
  // snowman: twig arms behind, then body, head, scarf, hat
  s += L(5, SM(`<path d="M92 300 L70 286 M78 291 L72 281" stroke="#7a5a3e" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M128 300 L150 292 M144 294 L150 286" stroke="#7a5a3e" stroke-width="2.6" fill="none" stroke-linecap="round"/>`));
  s += L(6, SM(`<circle cx="110" cy="318" r="24" fill="#fdfcf8"/>
    <path d="M128 304 A24 24 0 0 1 112 342 A26 26 0 0 0 128 304Z" fill="#dbe6ef"/>
    <circle cx="110" cy="311" r="2.2" fill="#4a3a3e"/><circle cx="110" cy="322" r="2.2" fill="#4a3a3e"/>`));
  s += L(7, SM(`<circle cx="110" cy="282" r="16" fill="#fdfcf8"/>
    <path d="M122 272 A16 16 0 0 1 112 298 A18 18 0 0 0 122 272Z" fill="#dbe6ef"/>
    <circle cx="104" cy="279" r="1.9" fill="#3b3033"/><circle cx="116" cy="279" r="1.9" fill="#3b3033"/>
    <ellipse cx="100" cy="286" rx="3.2" ry="2" fill="#f5a3bb" opacity=".8"/><ellipse cx="120" cy="286" rx="3.2" ry="2" fill="#f5a3bb" opacity=".8"/>
    <path d="M105 289 Q110 293 115 289" stroke="#3b3033" stroke-width="1.4" fill="none" stroke-linecap="round"/>`));
  s += L(8, SM(`<path d="M109 283 L124 286 L109 287Z" fill="#ee8a3c"/>`));
  s += L(9, SM(`<path d="M94 296 Q110 303 126 296 L127 301 Q110 309 93 301Z" fill="#d9534f"/>
    <path d="M118 300 L124 318 L130 316 L123 299Z" fill="#cc4844"/>
    <path d="M120 306 l5 -1 M121 311 l5 -1" stroke="#f3b3ad" stroke-width="1.2" stroke-linecap="round"/>`));
  s += L(10, SM(`<path d="M95 274 Q96 256 110 254 Q124 256 125 274 Q110 270 95 274Z" fill="#f5a3bb"/>
    <path d="M94 274 Q110 268 126 274 L126 279 Q110 274 94 279Z" fill="#fbe3ea"/>
    <circle cx="110" cy="253" r="5" fill="#fffaf4"/>`));
  // the little snow globe he's holding up to admire
  s += L(5, MG(`<circle cx="178" cy="282" r="24" fill="url(#globeFill)"/>`));
  s += L(6, MG(`<path d="M156 290 Q178 284 200 290 L200 300 L156 300Z" fill="#f8f7f3"/>
    <path d="M178 266 Q174 278 168 290 Q178 287 188 290 Q182 278 178 266Z" fill="#2b7548"/>
    <circle cx="176" cy="280" r="1.5" fill="#e0504c"/><circle cx="181" cy="285" r="1.5" fill="#f2c650"/><circle cx="174" cy="287" r="1.4" fill="#f5a3bb"/>`));
  s += L(7, MG(`<path d="${star(178, 265, 3.6, 1.6)}" fill="#f2c34c"/>
    <path d="M163 276 Q166 266 174 262" stroke="#fff" stroke-width="2.6" fill="none" opacity=".75" stroke-linecap="round"/>`));
  s += L(8, MG(`<path d="M162 299 Q160 308 157 316 Q178 322 199 316 Q196 308 194 299 Q178 303 162 299Z" fill="#cf9f42"/>
    <path d="M156 314 Q178 320 200 314 L201 319 Q178 326 155 319Z" fill="#cc4844"/>
    <ellipse cx="178" cy="299.5" rx="16.5" ry="3.2" fill="#d6504b"/>`));
  // a few sprinkles that escaped, lying in the snow
  const cols = ['#f7a8c4', '#a8d8f0', '#ffe08a', '#c8b4f0', '#a8e6c8', '#ffc4a6'];
  let sp = '';
  for (let i = 0; i < 9; i++) {
    const x = 166 + r() * 80, y = 330 + r() * 16, a = r() * 180;
    sp += `<rect x="${f(x - 2.6)}" y="${f(y - 1)}" width="5.2" height="2" rx="1" fill="${cols[i % cols.length]}" transform="rotate(${f(a)} ${f(x)} ${f(y)})"/>`;
  }
  s += L(5, sp + `<path d="${star(150, 338, 3.4, 1.5)}" fill="#f6cf5b"/>`);
  return s;
}

/* ================= the hand over the globe =================
   (the glass itself never moves now: hovering only stirs the liquid inside)
   GLOBE is the hand on the glass. It is driven by the pointer hooks and integrated in live.warps (the card's
   living loop, also run by the video renderer, where nobody touches it so it simply stays at rest).
   - `x, y` is a "virtual" position that follows the cursor on a spring; the art only shows a soft-clamped
     version of it (a few units), but the sprinkle physics feels the full virtual motion, so a big shake
     sloshes hard even though the paper globe only jiggles.
   - `a` is a small lean/tilt (radians) around the glass centre. */
const GC = [150, 182];                    // centre of the glass
const GLOBE = {
  x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, a: 0, va: 0, aT: 0,
  grab: null, over: false, px: 150, py: 182, k: 90, z: .7,
  hit(x, y) { return (x - GC[0]) ** 2 + (y - GC[1]) ** 2 < 132 ** 2 || (y > 270 && y < 382 && Math.abs(x - 150) < 100); },
  disp(v) { const M = 5; return M * Math.tanh(v / M); },
  get ox() { return this.disp(this.x); },
  get oy() { return this.disp(this.y) * .8; },
  target() {
    if (this.grab) {
      this.tx = this.px - this.grab[0]; this.ty = this.py - this.grab[1];
      this.k = 340; this.z = .55;
    } else if (this.over) {
      // hover: an invisible hand follows the cursor; the glass never moves, only the liquid feels it
      this.tx = (this.px - 150) * .3; this.ty = (this.py - 200) * .2;
      this.k = 110; this.z = .6;
    } else { this.tx = this.ty = 0; this.k = 90; this.z = .45; }
  },
  update(dt) {
    if (dt <= 0) return;
    this.target();
    const h = Math.min(dt, 1 / 30), n = Math.ceil(dt / h), sdt = dt / n;   // sub-step for a stable stiff spring
    const c = 2 * Math.sqrt(this.k) * this.z;
    for (let i = 0; i < n; i++) {
      this.vx += ((this.tx - this.x) * this.k - this.vx * c) * sdt;
      this.vy += ((this.ty - this.y) * this.k - this.vy * c) * sdt;
      this.x += this.vx * sdt; this.y += this.vy * sdt;
      // lean: into the drag, plus a little toward the way it's moving; a hover tilts it toward the cursor
      this.aT = this.grab ? clamp(this.ox * .0045 + this.vx * .00005, -.04, .04)
        : this.over ? clamp((this.px - 150) / 150, -1, 1) * .018 : 0;
      this.va += ((this.aT - this.a) * 140 - this.va * 2 * Math.sqrt(140) * .4) * sdt;
      this.a += this.va * sdt;
    }
  },
  kick(p) { this.vx += p * .6; this.va += p * .0004; },
  rest() { return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.vx) * .05 + Math.abs(this.vy) * .05 < .03 && Math.abs(this.a) + Math.abs(this.va) * .05 < 1e-4; },
};

/* ================= snow-globe sprinkles (live physics) =================
   Pastel sprinkles, stars, flakes and glitter float in "liquid" inside the globe. Physics runs in the
   globe's own frame (so the glass and floor never move under them) and feels the globe as a container:
   - when the globe is jerked, everything gets the opposite kick (inertia), and so does the liquid's
     slosh mode, a damped oscillator that swings back and forth for a second or two;
   - curved / circular shakes spin up a swirl that decays slowly; a gentle curl-noise turbulence rides
     on top while the liquid is lively;
   - pieces drift with the liquid and sink at their own terminal speed (flakes slowest), heaping up on
     the snowy floor (spatial hash, no n² loop). */
const SPR_COLS = ['#f7a8c4', '#a8d8f0', '#ffe08a', '#c8b4f0', '#a8e6c8', '#ffffff', '#ffc4a6'];
const STAR_PTS = (() => { const a = new Float32Array(20); for (let i = 0; i < 10; i++) { const t = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 1.4 : 3.3; a[i * 2] = Math.cos(t) * rr; a[i * 2 + 1] = Math.sin(t) * rr; } return a; })();
const RIM = [150, 287, 80, 12];           // top ellipse of the red base rim (the globe's floor edge)
const floorY = x => { const u = (x - RIM[0]) / RIM[2]; return u * u >= 1 ? 999 : RIM[1] - RIM[3] * Math.sqrt(1 - u * u); };
class Sprinkles {
  constructor(canvas) {
    this.c = canvas; canvas.width = 600; canvas.height = 800;
    this.ctx = canvas.getContext('2d');
    this.G = 30; this.R = 113;
    this.running = false; this.last = 0; this.t = 0;
    const r = rng(77);
    this.ps = [];
    for (let i = 0; i < 130; i++) {
      const u = r();
      const type = u < .5 ? 'rod' : u < .7 ? 'dot' : u < .84 ? 'star' : 'flake';
      this.ps.push({
        type, x: 150, y: 270, vx: 0, vy: 0, a: r() * 6.28, va: 0,
        col: type === 'star' ? (r() < .5 ? '#f6cf5b' : '#fff6d6') : type === 'flake' ? '#ffffff' : SPR_COLS[i % SPR_COLS.length],
        len: 4.6 + r() * 2.6, size: type === 'dot' ? 1.3 + r() * 1.1 : 1, rest: r() * 1.5,
        drag: type === 'flake' ? 2.6 : type === 'rod' ? 1.8 : type === 'star' ? 1.7 : 1.5, ph: r() * 6.28, glint: type === 'dot' && r() < .6,
      });
    }
    // draw batches: one path per (kind, colour) instead of a save/rotate/restore per piece
    const groups = new Map();
    for (const p of this.ps) { const key = p.type + p.col + (p.glint ? 'g' : ''); if (!groups.has(key)) groups.set(key, { type: p.type, col: p.col, glint: p.glint, ps: [] }); groups.get(key).ps.push(p); }
    this.groups = [...groups.values()];
    // spatial hash over the glass (local frame)
    this.cell = 4; this.gx0 = 30; this.gy0 = 62; this.gw = 61; this.gh = 61;
    this.head = new Int32Array(this.gw * this.gh); this.next = new Int32Array(this.ps.length);
    this.settle();   // also resets the liquid: slosh (sx, sy + velocity) and swirl w
  }
  resetLiquid() { this.sx = this.sy = this.svx = this.svy = 0; this.w = 0; this.E = 0; this.pgvx = GLOBE.vx; this.pgvy = GLOBE.vy; this.pgva = GLOBE.va; }
  settle() {
    this.rand = rng(9); this.resetLiquid();
    const r = rng(9);
    for (const p of this.ps) { p.x = 82 + r() * 136; p.y = 180 + r() * 90; p.vx = p.vy = 0; p.va = 0; }
    for (let i = 0; i < 240; i++) this.physics(1 / 30, true);   // let them fall into a natural heap
    for (const p of this.ps) { p.vx = p.vy = p.va = 0; }
    this.resetLiquid();
    this.draw();
  }
  shake(power) {
    const R = this.rand;
    for (const p of this.ps) { p.vx += (R() - .5) * power; p.vy += (R() - .5) * power - power * .35; p.va += (R() - .5) * 8; }
    this.svy -= power * .25; this.w += (R() - .5) * .02 * power;
  }
  tilt() {}      // hover / drag is handled by the live hooks below (GLOBE), which also move the paper globe
  stir() {}
  start() { if (this.running) return; this.running = true; this.last = performance.now(); requestAnimationFrame(t => this.frame(t)); }
  stop() { this.running = false; }
  frame(now) {
    if (!this.running) return;
    this.step(Math.min((now - this.last) / 1000, 1 / 30)); this.last = now;
    requestAnimationFrame(t => this.frame(t));
  }
  step(dt) {   // one physics tick + redraw; the video renderer calls this directly, frame by frame
    if (dt > 0) this.physics(dt, false);
    this.draw();
  }
  physics(dt, quiet) {
    this.t += dt;
    const R = this.rand, ps = this.ps, n = ps.length, cx = GC[0], cy = GC[1];
    // ---- what the container did since last tick (world frame -> globe frame) ----
    const ga = quiet ? 0 : GLOBE.a, ca = Math.cos(ga), sa = Math.sin(ga);
    let dvx = 0, dvy = 0, dw = 0;
    if (!quiet) {
      let ax = GLOBE.vx - this.pgvx, ay = GLOBE.vy - this.pgvy;
      const m = Math.hypot(ax, ay); if (m > 500) { ax *= 500 / m; ay *= 500 / m; }
      dvx = ax * ca + ay * sa; dvy = -ax * sa + ay * ca;               // rotate into the globe's frame
      // a curving shake (velocity turning) spins the liquid up; the glass turning leaves the liquid behind
      const cross = this.pgvx * ay - this.pgvy * ax, sp = Math.hypot(GLOBE.vx, GLOBE.vy) + 40;
      dw = -cross / (sp * 90) - (GLOBE.va - this.pgva) * .7 - dvx * .0035 + dvy * .001;
      this.pgvx = GLOBE.vx; this.pgvy = GLOBE.vy; this.pgva = GLOBE.va;
    }
    // the liquid: a sloshing mean flow that swings back and forth, and a slowly decaying swirl
    this.svx += -dvx * .75 + (-this.sx * 40 - this.svx * .9) * dt;
    this.svy += -dvy * .75 + (-this.sy * 40 - this.svy * .9) * dt;
    this.sx += this.svx * dt; this.sy += this.svy * dt;
    this.w = clamp(this.w + dw, -5, 5) * Math.exp(-.45 * dt);
    // agitation: every jolt stirs the liquid up, and it calms down over a couple of seconds
    this.E = Math.min(2, this.E * Math.exp(-.7 * dt) + Math.hypot(dvx, dvy) * .0045);
    const energy = Math.min(2, Math.max(this.E, (Math.hypot(this.svx, this.svy) + Math.abs(this.w) * 70) / 160));
    const gx = this.G * sa, gy = this.G * ca;                           // gravity, seen from inside the tilted globe
    const gm = this.G, ngx = gx / gm, ngy = gy / gm;
    const t = this.t, tk = energy * 110, iR2 = 1 / (this.R * this.R);
    const kick = .6;                                                    // pieces are a touch heavier than the liquid
    for (let i = 0; i < n; i++) {
      const p = ps[i];
      const dx = p.x - cx, dy = p.y - cy, r2 = (dx * dx + dy * dy) * iR2;
      // liquid velocity here: slosh (strongest mid-glass) + swirl + curl-noise turbulence
      let ux = this.svx * (1 - .55 * r2) - this.w * dy * (1 - .45 * r2);
      let uy = this.svy * (1 - .55 * r2) + this.w * dx * (1 - .45 * r2);
      // the slosh climbs the glass on the side it's heading to and drops on the other (and vice versa)
      ux += this.svy * dx * .01; uy -= this.svx * dx * .016;
      if (tk > .5) {
        const a1 = p.x * .055 + t * 1.3, b1 = p.y * .06 - t * 1.1, a2 = (p.x + p.y) * .035 + t * .7;
        const s1 = Math.sin(a1), c1 = Math.cos(a1), s2 = Math.sin(b1), c2 = Math.cos(b1), c3 = Math.cos(a2);
        // psi = sin(a1) cos(b1) + .7 sin(a2);  u = (dpsi/dy, -dpsi/dx)
        ux += tk * (-s1 * s2 * .06 + .7 * c3 * .035) * 16;
        uy -= tk * (c1 * c2 * .055 + .7 * c3 * .035) * 16;
      }
      // churned liquid wells up from the floor (and its column sways with the slosh), so a shake fills the glass
      if (energy > .05) { const up = Math.max(0, dy / this.R + .35); uy -= energy * (60 + p.rest * 25) * up * up; ux += energy * 30 * Math.sin(t * (1.6 + p.rest) + p.ph); }
      // each piece has its own heft (rest 0..1.5), and lively liquid jostles them apart (Brownian-ish)
      const k = 1 - Math.exp(-p.drag * dt), kk = kick * (.55 + p.rest * .45), jit = 3 + energy * 520;
      p.vx += (ux - p.vx) * k - dvx * kk + (gx + (R() - .5) * jit) * dt;
      p.vy += (uy - p.vy) * k - dvy * kk + (gy + (R() - .5) * jit) * dt;
      const v2 = p.vx * p.vx + p.vy * p.vy; if (v2 > 160000) { const s = 400 / Math.sqrt(v2); p.vx *= s; p.vy *= s; }
      if (p.type !== 'dot') p.va += ((p.vx - ux) * .03 + this.w * .5 - p.va) * Math.min(1, dt * 4) + (R() - .5) * energy * 10 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
    }
    // sprinkles bump into each other, so they heap up instead of collapsing into one point
    const head = this.head, next = this.next, cs = this.cell, W = this.gw, H = this.gh, x0 = this.gx0, y0 = this.gy0;
    head.fill(-1);
    for (let i = 0; i < n; i++) {
      const p = ps[i], ix = clamp((p.x - x0) / cs | 0, 0, W - 1), iy = clamp((p.y - y0) / cs | 0, 0, H - 1), c = iy * W + ix;
      next[i] = head[c]; head[c] = i; p.cx = ix; p.cy = iy;
    }
    const rad = 3.6, rad2 = rad * rad;
    for (let i = 0; i < n; i++) {
      const a = ps[i];
      for (let oy = -1; oy <= 1; oy++) {
        const yy = a.cy + oy; if (yy < 0 || yy >= H) continue;
        for (let ox = -1; ox <= 1; ox++) {
          const xx = a.cx + ox; if (xx < 0 || xx >= W) continue;
          for (let j = head[yy * W + xx]; j !== -1; j = next[j]) {
            if (j <= i) continue;
            const b = ps[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
            if (d2 < rad2 && d2 > 1e-6) { const d = Math.sqrt(d2), push = (rad - d) * .5 / d; a.x -= dx * push; a.y -= dy * push; b.x += dx * push; b.y += dy * push; }
          }
        }
      }
    }
    for (let i = 0; i < n; i++) {
      const p = ps[i];
      // glass wall
      const dx = p.x - cx, dy = p.y - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;
      const Rr = this.R - p.rest * Math.max(0, dx / d * ngx + dy / d * ngy);
      if (d > Rr) {
        const nx = dx / d, ny = dy / d; p.x = cx + nx * Rr; p.y = cy + ny * Rr;
        const vn = p.vx * nx + p.vy * ny; if (vn > 0) { p.vx -= 1.3 * vn * nx; p.vy -= 1.3 * vn * ny; }
        p.vx *= .9; p.vy *= .9; p.va *= .9;
      }
      // the snowy floor, just behind the red rim of the base
      const fl = floorY(p.x) - 1.2 - p.rest * Math.max(0, ngy);
      if (p.y > fl) {
        p.y = fl; if (p.vy > 0) p.vy *= -.2; p.vx *= .88; p.va *= .85;
        if (energy > .15) p.vy -= energy * R() * 140 * dt * 8;   // churned liquid scoops the heap back up
      }
    }
  }
  draw() {
    const c = this.ctx;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 300, 400);
    c.save();
    // follow the paper globe (same transform the warps apply to the art: shift, then lean around the glass centre)
    c.beginPath(); c.arc(GC[0], GC[1], 117, 0, Math.PI * 2); c.clip();
    c.beginPath(); c.moveTo(20, 40); c.lineTo(280, 40); c.lineTo(280, RIM[1]); c.lineTo(RIM[0] + RIM[2], RIM[1]);
    c.ellipse(RIM[0], RIM[1], RIM[2], RIM[3], 0, 0, Math.PI, true); c.lineTo(20, RIM[1]); c.closePath(); c.clip();
    c.lineCap = 'round';
    // pass 0: one tiny paper shadow for everything, pass 1: the pieces, batched by colour
    this.paint(c, this.ps, .5, .8, 'rgba(80,60,90,.2)', true);
    for (const g of this.groups) {
      if (g.glint) { for (const p of g.ps) { c.globalAlpha = .55 + .45 * Math.sin(this.t * 3 + p.ph); this.paint(c, [p], 0, 0, g.col, false); } c.globalAlpha = 1; }
      else this.paint(c, g.ps, 0, 0, g.col, false);
    }
    c.restore();
  }
  // all the given pieces in one colour: rods + flakes in one stroke, dots + stars in one fill
  paint(c, ps, sx, sy, col, all) {
    let strokes = false, fills = false;
    c.beginPath();
    for (const p of ps) {
      if (p.type !== 'rod') continue;
      const h = p.len / 2, ca = Math.cos(p.a) * h, sa = Math.sin(p.a) * h, x = p.x + sx, y = p.y + sy;
      c.moveTo(x - ca, y - sa); c.lineTo(x + ca, y + sa); strokes = true;
    }
    if (strokes) { c.strokeStyle = col; c.lineWidth = 2.2; c.stroke(); }
    strokes = false; c.beginPath();
    for (const p of ps) {
      if (p.type !== 'flake') continue;
      const x = p.x + sx, y = p.y + sy;
      for (let i = 0; i < 3; i++) { const a = p.a + i * 1.0472, ca = Math.cos(a) * 3.4, sa = Math.sin(a) * 3.4; c.moveTo(x - ca, y - sa); c.lineTo(x + ca, y + sa); }
      strokes = true;
    }
    if (strokes) { c.strokeStyle = col; c.lineWidth = 1; c.stroke(); }
    c.beginPath();
    for (const p of ps) {
      const x = p.x + sx, y = p.y + sy;
      if (p.type === 'dot') { c.moveTo(x + p.size, y); c.arc(x, y, p.size, 0, 6.283); fills = true; }
      else if (p.type === 'star') {
        const ca = Math.cos(p.a), sa = Math.sin(p.a);
        for (let i = 0; i < 10; i++) { const u = STAR_PTS[i * 2], v = STAR_PTS[i * 2 + 1], X = x + u * ca - v * sa, Y = y + u * sa + v * ca; i ? c.lineTo(X, Y) : c.moveTo(X, Y); }
        c.closePath(); fills = true;
      }
    }
    if (fills) { c.fillStyle = col; c.fill(); }
  }
}

/* the live hooks: the hand on the glass */
const GLOBE_LIVE = {
  // move the whole paper globe (glass, contents and base: layers 4..21) and lean it around the glass centre
  warps(t, dt) {
    // the paper globe stays put (the user preferred it still); GLOBE only drives the liquid inside
    GLOBE.update(dt);
    return [];
  },
  pointer(x, y, vx, vy, down) {
    GLOBE.px = x; GLOBE.py = y;
    GLOBE.over = GLOBE.hit(x, y);
  },
  leave() { GLOBE.over = false; GLOBE.grab = null; },
};

CARD_DESIGNS.globe = {
  name: 'Snow globe', to: 'Mia', from: 'Bella',
  msg: "Wave over the globe and watch it snow — you're the sweetest little sprinkle I know! Stay sparkly!",
  art: snowGlobe,                       // () => SVG markup of the front, in 300x400 card units
  inside: globeInside,                  // the inside-left page
  overlay: cv => new Sprinkles(cv),     // the live layer drawn over the art (600x800 canvas, 2x scale)
  live: GLOBE_LIVE,
};
