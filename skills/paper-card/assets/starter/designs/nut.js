/* Nutcracker: the art, plus his chomping jaw and konpeito sugar stars.
   Loaded after card-engine.js (shared helpers, LitSurface, Snowfall, Particles...) and before card-scene.js.
   See designs/README.md for the shape of a design entry. */
/* ================= design 4: nutcracker in a ribbon frame ================= */
function wavyFrame(cx, cy, a, b, amp, wl, gap) {
  const N = 700, pts = [];
  for (let i = 0; i <= N; i++) {
    const th = -Math.PI / 2 + gap + (2 * Math.PI - 2 * gap) * i / N, c = Math.cos(th), s = Math.sin(th);
    pts.push([cx + a * Math.sign(c) * Math.abs(c) ** (1 / 3), cy + b * Math.sign(s) * Math.abs(s) ** (1 / 3)]);
  }
  let len = 0, d = '';
  for (let i = 0; i <= N; i++) {
    if (i) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(N, i + 1)];
    let tx = p1[0] - p0[0], ty = p1[1] - p0[1]; const m = Math.hypot(tx, ty) || 1;
    const off = amp * Math.sin(len / wl * 6.283) * (.75 + .25 * Math.sin(len * .011));
    d += (i ? 'L' : 'M') + f(pts[i][0] - ty / m * off) + ' ' + f(pts[i][1] + tx / m * off);
  }
  return d;
}
// parts: scenery (frame, bow, floor shadow), the staff, and the figure — in the original stacking order.
// The staff is split out so the hover twirl can draw it on fxCtx behind the figure (see NUT_STAFF below).
function nutParts() {
  const r = rng(61);
  const limb = (d, w, col) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  let s = '';
  // wavy green ribbon frame + red bow
  s += L(2, limb(wavyFrame(150, 216, 118, 162, 5.5, 44, .2), 4.5, '#2f8a44'));
  s += L(3, `${limb('M150 40 Q122 18 108 30 Q100 42 124 44 Q140 44 150 40', 4.5, '#c0352f')}
    ${limb('M150 40 Q178 18 192 30 Q200 42 176 44 Q160 44 150 40', 4.5, '#c0352f')}
    ${limb('M146 42 Q132 56 104 58', 4, '#c0352f')}${limb('M154 42 Q170 56 198 57', 4, '#c0352f')}
    <ellipse cx="150" cy="41" rx="6" ry="5" fill="#c0352f"/>`);
  // shadow on the floor
  s += L(4, `<ellipse cx="148" cy="362" rx="52" ry="6" fill="#ece5ea"/>`);
  const scenery = s; s = '';
  // staff (held at the side)
  const staff = L(5, `${limb('M104 142 L112 368', 5, '#3a2f2f')}
    <ellipse cx="112" cy="370" rx="6" ry="4" fill="#e3ab44"/>
    <ellipse cx="103" cy="136" rx="7" ry="9" fill="#e6b04a"/><circle cx="103" cy="124" r="4" fill="#f0c55c"/>
    <path d="M98 132 q5 -3 10 0" stroke="#b9832b" stroke-width="1.4" fill="none"/>`);
  // trousers + boots
  s += L(6, `<rect x="128" y="286" width="20" height="46" rx="3" fill="#2f3763"/><rect x="152" y="286" width="20" height="46" rx="3" fill="#2a3159"/>`);
  s += L(7, `<rect x="125" y="318" width="26" height="38" rx="4" fill="#d8443e"/><rect x="149" y="318" width="26" height="38" rx="4" fill="#d03d38"/>
    <path d="M130 324 l16 8 M146 324 l-16 8 M130 336 l16 8 M146 336 l-16 8 M154 324 l16 8 M170 324 l-16 8 M154 336 l16 8 M170 336 l-16 8" stroke="#f0c55c" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="123" y="352" width="30" height="6" rx="2" fill="#2a2424"/><rect x="147" y="352" width="30" height="6" rx="2" fill="#2a2424"/>`);
  // white hair tufts behind the head
  s += L(8, `<ellipse cx="126" cy="128" rx="7" ry="13" fill="#fbf6ec"/><ellipse cx="174" cy="128" rx="7" ry="13" fill="#fbf6ec"/>`);
  // red jacket
  s += L(9, `<path d="M116 168 Q117 214 128 249 L119 290 L181 290 L172 249 Q183 214 184 168 Q150 158 116 168Z" fill="#e0514a"/>
    ${marks(r, 22, () => [126 + r() * 48, 174 + r() * 64], '#ec7a6f', 9, 2.2, 95, .6)}
    <path d="M124 270 L176 270" stroke="#b93a35" stroke-width="2" opacity=".5"/>`);
  // cream bib with green buttons, gold belt
  s += L(10, `<path d="M137 170 L163 170 L160 247 L140 247Z" fill="#f7f0e3"/>
    <circle cx="150" cy="188" r="3.6" fill="#3f8a4a"/><circle cx="150" cy="208" r="3.6" fill="#3f8a4a"/><circle cx="150" cy="228" r="3.6" fill="#3f8a4a"/>`);
  s += L(11, `<rect x="125" y="246" width="50" height="10" rx="2" fill="#e9b54a"/>
    <rect x="144" y="244" width="12" height="14" rx="2" fill="none" stroke="#b9832b" stroke-width="2"/>`);
  // arms + green epaulettes
  s += L(11, `${limb('M122 172 Q106 200 106 238', 14, '#d8463f')}${limb('M178 172 Q194 200 194 240', 14, '#d8463f')}`);
  s += L(12, `<rect x="104" y="160" width="24" height="18" rx="6" fill="#3f8a4a"/><rect x="172" y="160" width="24" height="18" rx="6" fill="#3f8a4a"/>
    <path d="M107 178 l0 7 M112 178 l0 7 M117 178 l0 7 M122 178 l0 7 M178 178 l0 7 M183 178 l0 7 M188 178 l0 7 M193 178 l0 7" stroke="#f0c55c" stroke-width="2" stroke-linecap="round"/>`);
  s += L(13, `<ellipse cx="106" cy="242" rx="8" ry="8" fill="#f7cdb6"/><ellipse cx="194" cy="244" rx="8" ry="8" fill="#f7cdb6"/>`);
  // face
  s += L(14, `<rect x="128" y="108" width="44" height="58" rx="10" fill="#f7cdb6"/>
    <path d="M137 119 q4 -3 8 0 M155 119 q4 -3 8 0" stroke="#7a5446" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="141" cy="125" r="2.3" fill="#2b2424"/><circle cx="159" cy="125" r="2.3" fill="#2b2424"/>
    <circle cx="135" cy="136" r="5" fill="#f29c9c" opacity=".75"/><circle cx="165" cy="136" r="5" fill="#f29c9c" opacity=".75"/>
    <ellipse cx="150" cy="134" rx="3.6" ry="5" fill="#ec9a88"/>
    <rect x="139" y="146" width="22" height="10" rx="1.5" fill="#fffaf0" stroke="#3a2a2a" stroke-width=".8"/>
    <path d="M144.5 146 v10 M150 146 v10 M155.5 146 v10 M139 151 h22" stroke="#3a2a2a" stroke-width=".7"/>`);
  // fluffy white beard + mustache
  s += L(15, `<path d="M129 152 Q126 178 140 190 Q150 198 160 190 Q174 178 171 152 Q166 162 162 158 L162 158 Q150 166 138 158 Q134 162 129 152Z" fill="#fbf6ec"/>
    ${marks(r, 16, () => [134 + r() * 32, 162 + r() * 26], '#e9dfcd', 6, 1.6, 90, .8)}`);
  s += L(16, `<path d="M150 143 Q140 136 131 142 Q129 147 136 147 Q144 145 150 147Z" fill="#fbf6ec"/>
    <path d="M150 143 Q160 136 169 142 Q171 147 164 147 Q156 145 150 147Z" fill="#fbf6ec"/>`);
  // crown: red cap, gold band with jewels
  s += L(17, `<ellipse cx="150" cy="88" rx="24" ry="20" fill="#d8443e"/>
    <circle cx="142" cy="80" r="2.4" fill="#f0c55c"/><circle cx="156" cy="76" r="2.4" fill="#f0c55c"/><circle cx="150" cy="92" r="2.4" fill="#f0c55c"/>`);
  s += L(18, `<path d="M124 114 L124 98 L132 106 L140 94 L150 104 L160 94 L168 106 L176 98 L176 114Z" fill="#e9b54a"/>
    <circle cx="134" cy="109" r="2.6" fill="#d8443e"/><circle cx="150" cy="109" r="2.6" fill="#3f8a4a"/><circle cx="166" cy="109" r="2.6" fill="#d8443e"/>
    <circle cx="150" cy="66" r="5" fill="#f0c55c"/>`);
  return { scenery, staff, figure: s };
}
function nutcracker() { const p = nutParts(); return p.scenery + p.staff + p.figure; }


/* ---- nutcracker: chomp + konpeito pop ---- */
const NUT = (() => {
  const pop = new Particles(); let lastClose = -10, closed = false, d = 0;
  const PERIOD = 3.4;
  // jaw opening (px): fast drop, short hold, snap shut with a small damped rebound
  const jaw = u => u < .12 ? 5 * (u / .12) : u < .24 ? 5 : u < .3 ? 5 * (1 - (u - .24) / .06) : u < .9 ? -1.1 * Math.exp(-(u - .3) * 9) * Math.sin((u - .3) * 40) : 0;
  const cols = ['#ffb7cb', '#ffe58f', '#b9e8cc', '#bcd8ff', '#fff4e6', '#dcc6ff', '#ffc9a3'];
  return {
    warps(t) { const j = jaw(t % PERIOD); d = Math.max(0, j) + Math.min(0, j) * .6; return [[5, 0, d, 0, 150, 176, 40, 46, 0, 151.5, 14, 15]]; },
    fx(c, t, dt) {
      const u = t % PERIOD;
      if (d > .3) { c.fillStyle = '#3a1f22'; c.beginPath(); c.roundRect(139.5, 151.5, 21, d, 1.5); c.fill(); }
      if (u > .3 && u < .4 && !closed) {
        closed = true; lastClose = t;
        for (let i = 0; i < 20; i++) pop.add({ x: rand(142, 158), y: 152, vx: rand(-95, 95), vy: rand(-175, -70), g: 340, drag: .5, floor: rand(354, 360), bounce: .45, life: rand(2.6, 3.4), size: rand(3, 4.3), col: cols[i % cols.length], kind: 'konpeito', rot: rand(0, 6.28), vr: rand(-7, 7) });
      }
      if (u < .3) closed = false;
      // a quick sugar-glint on the teeth as the jaw snaps
      const v = (t - lastClose) / .45;
      if (v >= 0 && v <= 1) { const s2 = Math.sin(Math.PI * v); c.fillStyle = `rgba(255,214,100,${.6 * s2})`; c.beginPath(); c.arc(162, 146, 9 * s2 + .1, 0, 6.283); c.fill(); c.fillStyle = '#fffaf0'; sparkleShape(c, 162, 146, 7 * s2, v); }
      pop.step(dt); pop.draw(c, t);
    },
  };
})();

/* ---- nutcracker: hover the hand that holds the staff and he gives it a little twirl ----
   The staff stays in the static art (so thumbnails, video and rest look unchanged). While twirling, a lit
   "clean plate" of the card without the staff is pasted over the static staff, and the staff is drawn
   rotated on fxCtx, cut out wherever the figure sits in front of it (it stays tucked behind him). */
const NUT_STAFF = (() => {
  const HX = 106, HY = 242, PX = 107.5, PY = 243;          // hand centre; grip pivot on the staff
  const CYC = 3.8, SPIN = 1.35, BIAS = .2, SWAY = .23;     // repeat while hovering, revs/s, outward lean, circle size (rad)
  let hov = false, hovT = 0, amp = 0, ampV = 0, ph = 0, th = 0, thV = 0;
  let loading = false, ready = false, staffImg, figImg, plate, plateKey = '', plateMask, plateLayer, off;
  const canvas = () => { const c = document.createElement('canvas'); c.width = 600; c.height = 800; return c; };
  function load() {
    if (loading) return; loading = true;
    if (typeof svgImage !== 'function' || typeof LitSurface !== 'function' || typeof rasterize !== 'function') return;
    const p = nutParts();
    Promise.all([svgImage(DEFS_COLOR, 'none', p.staff), svgImage(DEFS_COLOR, 'none', p.figure), rasterize('nut-nostaff', p.scenery + p.figure)])
      .then(([st, fig, imgs]) => {
        staffImg = st; figImg = fig;
        plate = new LitSurface(canvas()); plate.setImages(imgs);
        // where the static staff (and its cast shadow) lives: the staff silhouette, dilated a few units
        plateMask = canvas(); const m = plateMask.getContext('2d');
        for (let r = 2; r <= 10; r += 2) for (let a = 0; a < 16; a++) m.drawImage(st, Math.cos(a * .3927) * r, Math.sin(a * .3927) * r);
        plateLayer = canvas(); off = canvas(); ready = true;
      }).catch(() => {});
  }
  function step(dt) {
    dt = Math.min(dt, 1 / 30);
    if (hov) hovT += dt;
    const target = hov && hovT % CYC < 1.45 ? 1 : 0;
    ampV += (55 * (target - amp) - 14 * ampV) * dt; amp = clamp(amp + ampV * dt, 0, 1.08);
    if (amp > .004 || target) ph += dt * 6.283 * SPIN; else ph = 0;
    // the staff tip draws a small circle, leaning outward; the angle follows on a soft spring, so it lags
    // a touch behind the hand and settles with a little wobble when the flourish ends
    const want = amp * (-BIAS + SWAY * Math.sin(ph));
    thV += (240 * (want - th) - 12.5 * thV) * dt; th += thV * dt;
    const busy = hov || amp > .003 || Math.abs(th) > .0015 || Math.abs(thV) > .015;
    if (!busy) { amp = ampV = th = thV = ph = 0; }
    return busy;
  }
  return {
    pointer(x, y) {
      const inside = Math.hypot(x - HX, y - HY) < (hov ? 22 : 15);
      if (inside && !hov) { hov = true; hovT = 0; } else if (!inside) hov = false;
    },
    leave() { hov = false; },
    fx(c, dt) {
      if (!ready) { load(); return; }
      if (!step(Math.max(0, dt || 0))) return;
      const fl = typeof surf !== 'undefined' && surf.front && surf.front.light;
      if (fl && fl[0] + ',' + fl[1] !== plateKey) { plateKey = fl[0] + ',' + fl[1]; plate.light = [fl[0], fl[1], fl[2]]; plate.dirty = true; plate.draw(); }
      // 1) hide the static staff under a patch of the lit, staff-less card
      const pl = plateLayer.getContext('2d');
      pl.globalCompositeOperation = 'copy'; pl.drawImage(plate.c, 0, 0);
      pl.globalCompositeOperation = 'destination-in'; pl.drawImage(plateMask, 0, 0);
      c.drawImage(plateLayer, 0, 0, 300, 400);
      // 2) the staff, turned around the grip (with a hint of foreshortening as the tip swings toward us)
      const o = off.getContext('2d');
      o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, 600, 800);
      o.setTransform(2, 0, 0, 2, 0, 0);
      o.save(); o.translate(PX, PY); o.rotate(th); o.translate(0, -2.2 * amp * Math.sin(ph + .9)); o.scale(1, 1 - .045 * amp * (1 - Math.cos(ph)) / 2); o.translate(-PX, -PY);
      o.shadowColor = 'rgba(70,45,45,.28)'; o.shadowBlur = 5; o.shadowOffsetX = 3; o.shadowOffsetY = 4;
      o.drawImage(staffImg, 0, 0, 300, 400);
      o.shadowColor = 'transparent';
      // a glint sliding round the gold knob, so it reads as spinning in his fingers
      if (amp > .02) {
        o.globalAlpha = Math.min(1, amp) * .7; o.fillStyle = '#fff6d6';
        o.beginPath(); o.ellipse(103 + 4.2 * Math.sin(ph * 2), 135, 1.3 * (.4 + .6 * Math.abs(Math.cos(ph * 2))), 6, 0, 0, 6.283); o.fill();
        o.globalAlpha = 1;
      }
      o.restore();
      // 3) tucked behind the figure, exactly along its cut paper edges
      o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'destination-out'; o.drawImage(figImg, 0, 0);
      o.globalCompositeOperation = 'source-over';
      c.drawImage(off, 0, 0, 300, 400);
    },
  };
})();

/* ---- inside-left: a few Nutcracker-ballet trinkets — a sugar plum, walnuts (one cracked), a tiny drum ---- */
function nutInside() {
  const r = rng(17); let s = '';
  const plum = (x, y, rr, col, hi) => `<path d="M${x} ${y - rr} C${x + rr * 1.05} ${y - rr * 1.05} ${x + rr * 1.15} ${y + rr * .6} ${x + rr * .2} ${y + rr} C${x - rr * .7} ${y + rr * 1.2} ${x - rr * 1.2} ${y + rr * .1} ${x - rr * .8} ${y - rr * .55} C${x - rr * .55} ${y - rr * .95} ${x - rr * .2} ${y - rr} ${x} ${y - rr}Z" fill="${col}"/>
    <path d="M${x - rr * .1} ${y - rr * .9} q${-rr * .25} ${rr * .9} ${rr * .05} ${rr * 1.8}" stroke="#000" stroke-opacity=".09" stroke-width="2" fill="none" stroke-linecap="round"/>
    <ellipse cx="${x + rr * .38}" cy="${y - rr * .35}" rx="${rr * .2}" ry="${rr * .34}" fill="${hi}" opacity=".8" transform="rotate(-25 ${x + rr * .38} ${y - rr * .35})"/>`;
  // sugar plums: sugar-frosted candies, each in a fluted paper sweet cup, top right
  const cup = (x, y, rr, col, rim) => {
    const top = y + rr * .3, bot = y + rr * 1.2, tw = rr * 1.25, bw = rr * .85, n = 7;
    let sc = `M${f(x - tw)} ${f(top)}`;
    for (let i = 0; i < n; i++) { const x0 = x - tw + 2 * tw * i / n, x1 = x - tw + 2 * tw * (i + 1) / n; sc += ` Q${f((x0 + x1) / 2)} ${f(top - rr * .22)} ${f(x1)} ${f(top)}`; }
    let pleats = '';
    for (let i = 1; i < n; i++) { const t = i / n; pleats += `M${f(x - tw + 2 * tw * t)} ${f(top + 1)} L${f(x - bw + 2 * bw * t)} ${f(bot - 1)} `; }
    return `<path d="${sc} L${f(x + bw)} ${f(bot)} L${f(x - bw)} ${f(bot)}Z" fill="${col}"/>
      <path d="${pleats}" stroke="${rim}" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".8"/>`;
  };
  const sugar = (x, y, rr, n) => `${snowDots(r, n, () => { const a = r() * 6.28, d = Math.sqrt(r()) * rr * .92; return [x + Math.cos(a) * d, y + Math.sin(a) * d * .95]; }, .5, 1.25, '#fffaff', .95)}
    ${[0, 1, 2].map(i => { const a = r() * 6.28, d = r() * rr * .7; return `<path d="${star(x + Math.cos(a) * d, y + Math.sin(a) * d, 2.6, 1, 4, 0)}" fill="#fff"/>`; }).join('')}`;
  const sprig = (x, y, rr) => `<path d="M${x} ${y - rr * .9} q1 -6 4 -9" stroke="#6b4a32" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M${x + 3} ${y - rr * .9 - 8} q12 -10 22 -3 q-10 10 -22 3Z" fill="#7cb87a"/>`;
  s += L(4, `${sprig(200, 84, 26)}${plum(200, 84, 26, '#8e55b0', '#d9c0ee')}${marks(r, 9, () => [184 + r() * 32, 70 + r() * 28], '#7a4498', 6, 1.4, 60, .7)}
    ${sugar(200, 84, 26, 44)}`);
  s += L(5, cup(200, 84, 26, '#f4b6c8', '#e08ea6'));
  s += L(5, `${sprig(246, 106, 19)}${plum(246, 106, 19, '#a5599f', '#f0d2ea')}${marks(r, 7, () => [234 + r() * 24, 96 + r() * 22], '#8c4888', 5, 1.3, 60, .7)}
    ${sugar(246, 106, 19, 28)}`);
  s += L(6, cup(246, 106, 19, '#f3d27a', '#d9ad48'));
  // a tiny toy drum with crossed sticks, bottom left
  s += L(3, `<rect x="52" y="292" width="78" height="44" rx="5" fill="#d8443e"/>
    <rect x="104" y="292" width="26" height="44" fill="#3a1f22" opacity=".07"/>
    ${marks(r, 10, () => [58 + r() * 66, 300 + r() * 30], '#ec7a6f', 7, 1.8, 95, .6)}
    <path d="M56 299 L69 329 L82 299 L95 329 L108 299 L121 329 L127 312" stroke="#f0c55c" stroke-width="2.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`);
  s += L(4, `<rect x="49" y="331" width="84" height="8" rx="3" fill="#3f8a4a"/>
    <circle cx="69" cy="329.5" r="2.2" fill="#f0c55c"/><circle cx="95" cy="329.5" r="2.2" fill="#f0c55c"/><circle cx="121" cy="329.5" r="2.2" fill="#f0c55c"/>`);
  s += L(5, `<ellipse cx="91" cy="292" rx="40" ry="10" fill="#fbf3e3"/><path d="M51 292 a40 10 0 0 0 80 0" stroke="#3f8a4a" stroke-width="6" fill="none"/>
    <circle cx="56" cy="299" r="2.2" fill="#f0c55c"/><circle cx="82" cy="300" r="2.2" fill="#f0c55c"/><circle cx="108" cy="300" r="2.2" fill="#f0c55c"/>`);
  s += L(6, `<path d="M72 282 L112 254 M110 282 L70 254" stroke="#e8c38a" stroke-width="4" stroke-linecap="round"/>
    <circle cx="113.5" cy="253" r="5" fill="#f2a3b4"/><circle cx="68.5" cy="253" r="5" fill="#f2a3b4"/>`);
  // walnuts beside it: one whole, one cracked open
  s += '<g transform="translate(12 4)">';
  s += L(3, `<path d="M168 318 C168 300 196 296 202 314 C207 330 192 344 180 342 C170 340 168 330 168 318Z" fill="#c99662"/>
    ${marks(r, 14, () => [170 + r() * 30, 304 + r() * 34], '#a77447', 5, 1.5, 80, .85)}
    <path d="M186 300 q-6 10 1 18 q6 9 -2 23" stroke="#8d5f38" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  s += L(4, `<path d="M206 340 C206 362 246 362 246 340 Z" fill="#b98652"/>
    ${marks(r, 6, () => [212 + r() * 28, 344 + r() * 10], '#966338', 4, 1.3, 20, .8)}`);
  s += L(5, `<path d="M209 341 C206 330 218 326 224 333 C227 326 238 326 241 332 C246 338 243 344 236 344 L214 344 C210 344 209 343 209 341Z" fill="#f2d9b0"/>
    <path d="M226 333 v10 M215 336 q4 2 2 6 M235 335 q-4 3 -1 7" stroke="#d4ae7c" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M204 340 h44" stroke="#8d5f38" stroke-width="2.4" stroke-linecap="round"/>`);
  s += '</g>';
  // a few konpeito stars, very sparse
  [[64, 72, '#ffb7cb'], [118, 128, '#bcd8ff'], [150, 56, '#ffe58f'], [176, 226, '#b9e8cc'], [56, 196, '#dcc6ff'], [252, 172, '#ffc9a3'], [146, 370, '#ffb7cb'], [262, 290, '#ffe58f']]
    .forEach(([x, y, c], i) => { s += L(2, `<path d="${star(x, y, 4.6 + (i % 3) * .7, 3 + (i % 3) * .4, 8, r() * 40)}" fill="${c}" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`); });
  return s;
}

CARD_DESIGNS.nut = {
  name: 'Nutcracker', to: 'The Parks', from: 'The Lees',
  msg: "Crack a smile, it's Christmas cheer! We're totally nuts about you all — sugar plums and hugs this year!",
  art: nutcracker,
  inside: nutInside,
  overlay: cv => new Snowfall(cv, '#fff', 0, 1, 1, 13),
  live: {
    warps: t => NUT.warps(t),
    fx: (fx, sun, t, dt) => { NUT_STAFF.fx(fx, dt); NUT.fx(fx, t, dt); },
    pointer: (x, y) => NUT_STAFF.pointer(x, y),
    leave: () => NUT_STAFF.leave(),
  },
};
