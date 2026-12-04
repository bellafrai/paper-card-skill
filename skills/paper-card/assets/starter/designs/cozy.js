/* Tipsy kitty: the art, plus sunbeams through the window and floating dust.
   Loaded after card-engine.js (shared helpers, LitSurface, Snowfall, Particles...) and before card-scene.js.
   See designs/README.md for the shape of a design entry. */

/* ---- the tree's decorations: one deterministic layout, shared by the art and the live twinkle ---- */
let COZY_TREE = null;
function cozyTree() {
  if (COZY_TREE) return COZY_TREE;
  const tiers = [[140, 228, 66], [108, 182, 52], [78, 140, 38], [52, 102, 26]];
  const cols = ['#25624a', '#2a6d52', '#2f7558', '#347d5e'];
  const r = rng(417);
  const halfW = (k, y) => { const [a, b, hw] = tiers[k]; return hw * Math.max(0, (y - a) / (b - a)); };
  const orns = [], kinds = ['ball', 'ball', 'ball', 'ball', 'drop', 'bell', 'star', 'ball', 'cane'];
  const grads = ['sphRed', 'sphGold', 'sphPink', 'sphTeal', 'sphCream', 'sphRed', 'sphGold'];
  const free = (x, y, rr) => orns.every(o => Math.hypot(o.x - x, o.y - y) > o.r + rr + 4.5);
  // hung ornaments: scattered over the visible band of each tier, a bit heavier toward the branch tips
  [[8, 1], [6, 1], [4, .85], [2, .7]].forEach(([n, sc], k) => {
    const [a, b] = tiers[k], top = k < 3 ? tiers[k + 1][1] + 3 : a + 14, bot = b - 6;
    let placed = 0, tries = 0;
    // a hanger right at one or both branch tips
    if (k < 3) [-1, 1].forEach(side => {
      if (k === 1 && side < 0) return;
      const rr = (3.6 + r() * 1.3) * sc, x = 228 + side * (tiers[k][2] - 6 - r() * 3), y = b - 1 + rr * .4;
      orns.push({ tier: k, x, y, r: rr, kind: 'ball', g: grads[(k * 3 + (side > 0)) % grads.length], hang: 3 + r() * 2 }); placed++;
    });
    while (placed < n && tries++ < 400) {
      const y = top + Math.pow(r(), .75) * (bot - top), m = halfW(k, y) * .78, x = 228 + (r() * 2 - 1) * m;
      const kind = kinds[Math.floor(r() * kinds.length)], rr = (kind === 'ball' ? 2.4 + r() * 2.8 : 3 + r() * 1.2) * sc;
      if (!free(x, y, rr)) continue;
      orns.push({ tier: k, x, y, r: rr, kind, g: grads[Math.floor(r() * grads.length)], hang: 1.5 + r() * 2.5, rot: (r() - .5) * 30 });
      placed++;
    }
  });
  // a few tucked half-under the skirt of the tier above (drawn on the lower sheet, so the upper one covers them)
  [[0, 200, 4.4, 'sphTeal'], [0, 250, 3.6, 'sphGold'], [1, 216, 3.4, 'sphPink'], [2, 236, 3, 'sphRed']].forEach(([k, x, rr, g]) => {
    const yb = tiers[k + 1][1]; orns.push({ tier: k, x, y: yb - .5, r: rr, kind: 'ball', g, tucked: true, hang: 0 });
  });
  // fairy lights: one strand per tier, swagging down to the right like the front of a spiral
  const wires = [], bulbs = [], bc = ['#ffd36a', '#ff8a7a', '#fff1c2', '#9fd8e0', '#ffb3c7'];
  [[0, 174, 196, 11], [1, 136, 152, 8], [2, 106, 120, 6], [3, 80, 88, 4]].forEach(([k, y0, y1, sag]) => {
    const x0 = 228 - halfW(k, y0) * .92, x1 = 228 + halfW(k, y1) * .92, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + sag;
    wires.push(`M${f(x0)} ${f(y0)} Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`);
    const n = Math.round((x1 - x0) / 8.5);
    for (let i = 1; i < n; i++) {
      const t = (i + (r() - .5) * .3) / n, x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1, y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1;
      bulbs.push([x, y + 1.6, bc[(i * 3 + k) % bc.length]]);
    }
  });
  return (COZY_TREE = { tiers, cols, orns, wires, bulbs });
}
function cozyOrnament(o) {
  const { x, y, r: rr, kind, g } = o;
  const string = o.hang ? `<path d="M${f(x)} ${f(y - rr - o.hang)} L${f(x)} ${f(y - rr)}" stroke="#e0cfa2" stroke-width=".7"/>` : '';
  if (kind === 'ball') return `${string}<rect x="${f(x - rr * .32)}" y="${f(y - rr - 1.6)}" width="${f(rr * .64)}" height="2" rx=".5" fill="#e6c467"/>
    <circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="url(#${g})"/>
    <ellipse cx="${f(x - rr * .36)}" cy="${f(y - rr * .38)}" rx="${f(rr * .24)}" ry="${f(rr * .17)}" transform="rotate(-35 ${f(x - rr * .36)} ${f(y - rr * .38)})" fill="#fff" opacity=".85"/>`;
  if (kind === 'drop') return `${string}<rect x="${f(x - 1)}" y="${f(y - rr - 1.4)}" width="2" height="1.8" rx=".4" fill="#e6c467"/>
    <path d="M${f(x)} ${f(y - rr)} Q${f(x + rr * .95)} ${f(y + rr * .1)} ${f(x)} ${f(y + rr * 1.7)} Q${f(x - rr * .95)} ${f(y + rr * .1)} ${f(x)} ${f(y - rr)}Z" fill="url(#${g})"/>
    <path d="M${f(x - rr * .55)} ${f(y + rr * .1)} L${f(x + rr * .55)} ${f(y + rr * .1)}" stroke="#fff" stroke-width=".7" opacity=".7"/>`;
  if (kind === 'bell') return `${string}<g transform="rotate(${f(o.rot || 0)} ${f(x)} ${f(y - rr)})">
    <path d="M${f(x - rr * .55)} ${f(y - rr * .4)} Q${f(x - rr * .6)} ${f(y - rr)} ${f(x)} ${f(y - rr)} Q${f(x + rr * .6)} ${f(y - rr)} ${f(x + rr * .55)} ${f(y - rr * .4)} L${f(x + rr)} ${f(y + rr * .6)} L${f(x - rr)} ${f(y + rr * .6)}Z" fill="#f2b33d"/>
    <circle cx="${f(x)}" cy="${f(y + rr * .75)}" r="${f(rr * .28)}" fill="#c78a24"/>
    <path d="M${f(x - rr * .3)} ${f(y - rr * .5)} L${f(x - rr * .55)} ${f(y + rr * .4)}" stroke="#fbe08f" stroke-width=".8"/></g>`;
  if (kind === 'star') return `<path d="${star(x, y, rr * 1.15, rr * .5, 5, -90 + (o.rot || 0))}" fill="#f6d06a"/><path d="${star(x, y, rr * .5, rr * .22, 5, -90 + (o.rot || 0))}" fill="#fff3c4" opacity=".7"/>`;
  // a tiny candy cane hooked over a branch
  return `<g transform="rotate(${f(o.rot || 0)} ${f(x)} ${f(y)})"><path d="M${f(x + 1.2)} ${f(y + rr * 1.3)} L${f(x + 1.2)} ${f(y - rr * .4)} Q${f(x + 1.2)} ${f(y - rr * 1.1)} ${f(x - .4)} ${f(y - rr * 1.1)} Q${f(x - 1.8)} ${f(y - rr * 1.1)} ${f(x - 1.8)} ${f(y - rr * .5)}" stroke="#fbf5ee" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M${f(x + 1.2)} ${f(y + rr * 1.3)} L${f(x + 1.2)} ${f(y - rr * .4)} Q${f(x + 1.2)} ${f(y - rr * 1.1)} ${f(x - .4)} ${f(y - rr * 1.1)} Q${f(x - 1.8)} ${f(y - rr * 1.1)} ${f(x - 1.8)} ${f(y - rr * .5)}" stroke="#d9473f" stroke-width="1.6" fill="none" stroke-dasharray="1.2 1.3"/></g>`;
}
/* ================= design 5: tipsy kitty on the rug (three-quarter view, with depth) ================= */
function cozyCat() {
  const r = rng(73);
  const limb = (d, w, col) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const CAT = '#eadcc8', DARK = '#6a554e', SHIRT = '#f8f2e8', RED = '#d9473f';
  let s = `<defs>
    <radialGradient id="sphRed" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#f39283"/><stop offset=".55" stop-color="#d7473b"/><stop offset="1" stop-color="#a5302a"/></radialGradient>
    <radialGradient id="sphTeal" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#d6f0f2"/><stop offset=".55" stop-color="#9fd1d7"/><stop offset="1" stop-color="#6fa9b2"/></radialGradient>
    <radialGradient id="sphGold" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fbe08f"/><stop offset=".55" stop-color="#f2b33d"/><stop offset="1" stop-color="#c78a24"/></radialGradient>
    <radialGradient id="sphCream" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f1e3c8"/><stop offset="1" stop-color="#cdb895"/></radialGradient>
    <radialGradient id="sphPink" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd9e3"/><stop offset=".55" stop-color="#f4a3b8"/><stop offset="1" stop-color="#d47790"/></radialGradient>
    <radialGradient id="wine" cx=".4" cy=".35" r=".75"><stop offset="0" stop-color="#b3323f"/><stop offset=".7" stop-color="#8e1f2b"/><stop offset="1" stop-color="#6e1520"/></radialGradient>
    <clipPath id="rugClip"><ellipse cx="150" cy="296" rx="133" ry="63"/></clipPath>
    <clipPath id="catTorso"><ellipse cx="146" cy="293" rx="45" ry="19" transform="rotate(-4 146 293)"/></clipPath>
    <clipPath id="winClip"><rect x="38" y="42" width="88" height="98"/></clipPath>
    <filter id="floorShadow" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="3.5"/></filter>
    <filter id="soak" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter>
  </defs>`;
  // floor (the far edge sits on the horizon, giving the room depth)
  s += L(1, `<path d="M9 186 Q150 179 291 186 L291 388 Q291 391 288 391 L12 391 Q9 391 9 388Z" fill="#f4eee8"/>
    ${marks(r, 30, () => [14 + r() * 272, 194 + r() * 192], '#ebe3da', 22, 2.5, 0, .6)}`);
  // a snowy window on the wall: the far-away layer
  s += L(1, `<rect x="30" y="34" width="104" height="114" rx="3" fill="#f6eee6"/>`);
  s += L(2, `<rect x="38" y="42" width="88" height="98" rx="1.5" fill="#cddff0"/>
    <g clip-path="url(#winClip)"><path d="M38 124 Q70 112 96 120 T126 116 L126 140 L38 140Z" fill="#eef4fb"/>
    ${pine(58, 128, 26, '#5f8f7b')}${pine(108, 126, 20, '#6e9c88')}
    <circle cx="106" cy="62" r="7" fill="#fbf3dc"/>
    ${snowDots(r, 26, () => [40 + r() * 84, 44 + r() * 80], .8, 1.8, '#ffffff', .95)}</g>`);
  s += L(3, `<path d="M82 42 L82 140 M38 91 L126 91" stroke="#f6eee6" stroke-width="5"/>
    <rect x="24" y="146" width="116" height="8" rx="2" fill="#ece0d2"/>`);
  const floorAndWall = s; s = '';
  // round rug, seen at an angle so it foreshortens into an oval
  const fuzz = () => { const a = r() * 6.283, k = 1 + r() * .035; return [150 + Math.cos(a) * 136 * k, 296 + Math.sin(a) * 66 * k]; };
  s += L(2, `<ellipse cx="150" cy="296" rx="136" ry="66" fill="#edb54d"/>
    <g clip-path="url(#rugClip)">
      ${marks(r, 220, () => [16 + r() * 268, 232 + r() * 128], '#f4c96e', 6, 2, 0, .55)}
      ${marks(r, 140, () => [16 + r() * 268, 232 + r() * 128], '#dea040', 5, 1.8, 10, .45)}
      <ellipse cx="150" cy="296" rx="136" ry="66" fill="none" stroke="#d99a38" stroke-width="8" opacity=".35"/>
      <!-- wine soaking into the rug fibres around the spill -->
      <path d="M100 326 Q120 316 150 330 Q190 332 196 346 Q188 360 150 358 Q112 356 98 344 Q90 334 100 326Z" fill="#a4532f" opacity=".45" filter="url(#soak)"/>
    </g>
    ${marks(r, 220, fuzz, '#efbb57', 4.5, 2, 90, 1)}`);
  // flat contact shadows on the floor
  s += L(3, `<g filter="url(#floorShadow)" fill="#6e420e" opacity=".3">
      <path d="M200 240 L258 240 L150 266 Q132 268 140 260Z"/>
      <ellipse cx="146" cy="306" rx="60" ry="8"/>
      <ellipse cx="80" cy="334" rx="40" ry="5"/>
      <ellipse cx="70" cy="267" rx="11" ry="3"/>
      <ellipse cx="244" cy="314" rx="34" ry="6"/>
      <ellipse cx="152" cy="384" rx="24" ry="3.5"/>
      <ellipse cx="56" cy="392" rx="17" ry="4"/>
      <ellipse cx="232" cy="386" rx="14" ry="3.5"/>
    </g>`);
  // the spill: a glossy pool running from the bottle's mouth across the rug
  s += L(3, `<path d="M116 326 Q128 322 140 330 Q166 332 182 338 Q192 346 178 352 Q154 356 130 350 Q108 346 112 336 Q112 330 116 326Z" fill="url(#wine)"/>
    <path d="M110 328 Q114 324 120 326 L124 332 Q116 334 110 332Z" fill="#8e1f2b"/>
    <path d="M128 334 Q150 332 172 340" stroke="#d9606c" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M140 344 Q154 347 166 346" stroke="#ffffff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".55"/>
    <ellipse cx="196" cy="352" rx="4.5" ry="1.8" fill="#8e1f2b"/><ellipse cx="204" cy="346" rx="2.6" ry="1.2" fill="#8e1f2b"/>
    <ellipse cx="102" cy="348" rx="3" ry="1.3" fill="#8e1f2b"/>`);
  // tipped wine bottle, mouth pouring onto the rug
  s += L(4, `<g transform="rotate(-5 84 322)">
    <rect x="46" y="312" width="56" height="20" rx="10" fill="#2f5a3d"/>
    <rect x="46" y="322" width="56" height="10" rx="5" fill="#22432d" opacity=".6"/>
    <rect x="99" y="317" width="17" height="10" rx="2.5" fill="#2f5a3d"/>
    <rect x="58" y="314" width="18" height="16" rx="1.5" fill="#f2e7c9"/>
    <path d="M62 319 q4 -3 8 0 t5 2 M62 325 l10 0" stroke="#6d5a3c" stroke-width="1.1" fill="none" stroke-linecap="round"/>
    <path d="M52 316 L98 316" stroke="#5e9070" stroke-width="2" stroke-linecap="round" opacity=".9"/></g>
    <ellipse cx="117" cy="321" rx="2.4" ry="5" fill="#8e1f2b"/>`);
  // wine glass standing at the back of the rug
  s += L(4, `<ellipse cx="70" cy="266" rx="10" ry="3" fill="#dfe9eb"/><rect x="69" y="252" width="2.2" height="14" fill="#dfe9eb"/>`);
  s += L(5, `<path d="M58 233 Q58 253 70 254 Q82 253 82 233Z" fill="#e8f1f3" opacity=".9"/>
    <path d="M59.5 243 Q60 253 70 253.5 Q80 253 80.5 243Z" fill="#b12e37"/>
    <ellipse cx="70" cy="243" rx="10.5" ry="2.4" fill="#c64852"/>
    <ellipse cx="70" cy="233" rx="12" ry="3.4" fill="none" stroke="#b6cbd0" stroke-width="1.4"/>
    <path d="M62 237 Q62 247 66 251" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/>`);
  // a stray bauble at the back
  s += L(4, `<circle cx="160" cy="244" r="6" fill="url(#sphGold)"/>`);
  // cake on a plate, mid-right
  s += L(4, `<ellipse cx="244" cy="306" rx="31" ry="10.5" fill="#cfe5de"/><ellipse cx="244" cy="305" rx="23" ry="7" fill="#e3f1ec"/>`);
  s += L(5, `<path d="M226 303 L256 297 L256 285 L226 291Z" fill="#f2c48f"/>
    <path d="M226 297 L256 291" stroke="#fbeee0" stroke-width="1.6"/>
    <path d="M226 303 L256 297" stroke="#9a5a3c" stroke-width="2" stroke-linecap="round"/>
    <path d="M256 285 L264 289 L264 301 L256 297Z" fill="#e2ad78"/>
    <path d="M226 291 L256 285 L264 289 Z" fill="#f3a6a6"/>
    <circle cx="253" cy="284" r="4" fill="#d2373c"/><circle cx="252" cy="282.8" r="1.2" fill="#f58a8a"/>
    <path d="M253 280 q2 -5 5 -6" stroke="#4f7a3e" stroke-width="1.2" fill="none"/>
    <circle cx="233" cy="309" r="1.4" fill="#9a5a3c"/><circle cx="262" cy="310" r="1.2" fill="#c25560"/>`);
  // near: candy cane, fork, big baubles (closer = bigger)
  // the cane's red stripes wind round it: slanted bands laid along the path, through the hook
  const caneStripes = () => {
    const pts = [], q = (a, b, c, u) => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * b[0] + u * u * c[0], (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * b[1] + u * u * c[1]];
    for (let i = 0; i <= 20; i++) pts.push([128 + 38 * i / 20, 384 - 10 * i / 20]);
    for (let i = 1; i <= 16; i++) pts.push(q([166, 374], [177, 371], [176, 362], i / 16));
    for (let i = 1; i <= 16; i++) pts.push(q([176, 362], [173, 354], [164, 358], i / 16));
    const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const at = d => { let i = 1; while (i < pts.length - 1 && cum[i] < d) i++; const [a, b] = [pts[i - 1], pts[i]], u = (d - cum[i - 1]) / (cum[i] - cum[i - 1] || 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
    let out = '';
    for (let d = 4; d < cum[cum.length - 1] - 1; d += 8) {
      const [x, y, tx, ty] = at(d), nx = -ty, ny = tx, h = 3.4, w = 2.2, sk = 2.4;
      const P = (a, b) => `${f(x + tx * a + nx * b)},${f(y + ty * a + ny * b)}`;
      out += `<polygon points="${P(-sk - w, -h)} ${P(-sk + w, -h)} ${P(sk + w, h)} ${P(sk - w, h)}" fill="${RED}"/>`;
    }
    return out;
  };
  s += L(4, `${limb('M128 384 L166 374 Q177 371 176 362 Q173 354 164 358', 7, '#fbf5ee')}
    ${caneStripes()}
    ${limb('M246 362 L272 352', 3.4, '#c3cacd')}
    <path d="M272 352 l11 -3 M272 354 l12 -1 M273 356 l11 1" stroke="#c3cacd" stroke-width="1.8" stroke-linecap="round"/>`);
  s += L(5, `<circle cx="56" cy="376" r="17" fill="url(#sphRed)"/><rect x="50" y="356" width="11" height="7" rx="1.8" fill="#e6b546"/>
    <path d="M55.5 356 q0 -5 4 -6" stroke="#b9832b" stroke-width="1.4" fill="none"/>
    <circle cx="232" cy="374" r="13" fill="url(#sphTeal)"/><rect x="227" y="358" width="9" height="6" rx="1.5" transform="rotate(14 231 361)" fill="#c7cdcf"/>`);
  // the cat, sprawled flat out on its back — one connected cut-out
  s += L(6, `${limb('M176 288 L210 276', 14, CAT)}${limb('M203 278 L213 275', 13, DARK)}
    ${limb('M180 300 L214 312', 14, CAT)}${limb('M207 310 L217 313', 13, DARK)}
    ${limb('M114 284 Q92 272 70 270', 12, CAT)}${limb('M114 284 Q104 278 96 275', 12, SHIRT)}
    <path d="M114 284 Q104 278 96 275" stroke="${RED}" stroke-width="12" fill="none" stroke-dasharray="3.5 3.5"/>
    ${limb('M74 270 L67 270', 12, DARK)}
    ${limb('M116 300 Q94 308 72 310', 12, CAT)}${limb('M116 300 Q106 304 98 306', 12, SHIRT)}
    <path d="M116 300 Q106 304 98 306" stroke="${RED}" stroke-width="12" fill="none" stroke-dasharray="3.5 3.5"/>
    ${limb('M76 310 L69 311', 12, DARK)}
    <ellipse cx="146" cy="293" rx="45" ry="19" transform="rotate(-4 146 293)" fill="${CAT}"/>
    <ellipse cx="162" cy="292" rx="24" ry="10" transform="rotate(-4 162 292)" fill="#f6eee2"/>
    <g clip-path="url(#catTorso)">
      <rect x="98" y="268" width="44" height="52" fill="${SHIRT}"/>
      ${[0, 1, 2, 3, 4].map(i => `<rect x="${102 + i * 9}" y="268" width="4.5" height="52" fill="${RED}"/>`).join('')}
    </g>
    <path d="M150 309 Q168 310 184 303" stroke="#d9c6b1" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`);
  // head resting on the rug, tilted toward us
  const headT = 'translate(92 288) rotate(-12) scale(.82) translate(-150 -212)';
  s += L(7, `<g transform="${headT}">
    <path d="M132 202 L124 180 L147 193Z" fill="${DARK}"/><path d="M134 198 L129 186 L142 194Z" fill="#d8a5a4"/>
    <path d="M156 192 L174 179 L170 204Z" fill="${DARK}"/><path d="M160 193 L170 186 L168 199Z" fill="#d8a5a4"/>
    <ellipse cx="150" cy="212" rx="25" ry="22.5" fill="${CAT}"/>
    <ellipse cx="150" cy="219" rx="16" ry="13" fill="#957a6c" filter="url(#soft)"/>
    <ellipse cx="150" cy="222" rx="8" ry="6.5" fill="#7d6458" filter="url(#soft)"/>
    <path d="M139 214 q4 -4.5 8 0 M153 214 q4 -4.5 8 0" stroke="#2a1f1c" stroke-width="1.9" fill="none" stroke-linecap="round"/>
    <ellipse cx="136" cy="222" rx="3.6" ry="2.4" fill="#e79aa0" opacity=".8"/><ellipse cx="164" cy="222" rx="3.6" ry="2.4" fill="#e79aa0" opacity=".8"/>
    <path d="M147.5 219 l5 0 l-2.5 2.8Z" fill="#3a2c28"/>
    <path d="M145 224 q2.5 2.5 5 0 q2.5 2.5 5 0" stroke="#3a2c28" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M150 225.5 q-1.3 5.8 1.5 5.8 q2.8 0 1.5 -5.8Z" fill="#ef8c98"/>
    <path d="M135 223 L117 219 M135 226 L118 228 M165 223 L183 218 M165 226 L182 228" stroke="#f6efe4" stroke-width=".9" stroke-linecap="round"/>
  </g>`);
  // santa hat sliding off onto the rug
  s += L(8, `<g transform="${headT}">
    <path d="M134 198 Q150 186 168 193 Q146 172 112 176 Q122 190 134 198Z" fill="#d6453f"/>
    ${limb('M132 199 Q150 188 170 196', 8, '#f7f1e8')}</g>`);
  s += L(9, `<circle cx="55" cy="266" r="6.5" fill="#f9f4ec"/>`);
  // the tree, standing upright at the back of the rug
  s += L(5, `<ellipse cx="228" cy="240" rx="30" ry="8" fill="#c8453f"/><ellipse cx="228" cy="238" rx="22" ry="5" fill="#d9574f"/>
    <rect x="222" y="222" width="12" height="17" fill="#6e4a2b"/>`);
  const T = cozyTree();
  T.tiers.forEach(([a, b, hw], k) => {
    const tr = rng(80 + k);
    const inTier = () => { const y = a + 6 + tr() * (b - a - 10); const m = (y - a) / (b - a) * hw * .8; return [228 + (tr() * 2 - 1) * m, y]; };
    // ornaments "tucked" under the skirt of the tier above live on this tier's own sheet
    const tucked = T.orns.filter(o => o.tier === k && o.tucked).map(cozyOrnament).join('');
    s += L(8 + k, `<g clip-path="url(#insetClip)"><path d="M228 ${a} Q${228 - hw * .4} ${a + (b - a) * .55} ${228 - hw} ${b} Q${228 - hw * .5} ${b - 8} 228 ${b - 3} Q${228 + hw * .5} ${b - 8} ${228 + hw} ${b} Q${228 + hw * .4} ${a + (b - a) * .55} 228 ${a}Z" fill="${T.cols[k]}"/>
      ${marks(tr, 22, inTier, '#46946f', 7, 2.2, 30, .7)}${marks(tr, 12, inTier, '#1d4f3b', 6, 2, -30, .6)}${tucked}</g>`);
  });
  // a string of fairy lights draping across each tier, then the hung ornaments on top
  let orn = '';
  T.wires.forEach(d => { orn += `<path d="${d}" stroke="#3d5a3f" stroke-width=".8" fill="none" opacity=".9"/>`; });
  T.bulbs.forEach(([x, y, c], i) => {
    orn += `<rect x="${f(x - .7)}" y="${f(y - 1.6)}" width="1.4" height="1.2" fill="#5b6b52"/><ellipse cx="${f(x)}" cy="${f(y + .8)}" rx="1.5" ry="2" transform="rotate(${(i % 3 - 1) * 14} ${f(x)} ${f(y)})" fill="${c}"/>`;
  });
  T.orns.filter(o => !o.tucked).forEach(o => { orn += cozyOrnament(o); });
  s += L(12, `<g clip-path="url(#insetClip)">${orn}</g><path d="${star(228, 48, 11, 4.8)}" fill="#f2c34c"/>`);
  return floorAndWall + `<g transform="translate(0 -16)">${s}</g>`;
}


/* inside-left: a ball of yarn that has rolled away, its strand wandering up to a toy mouse; a fish cookie */
function cozyInside() {
  const r = rng(29);
  let s = `<defs><clipPath id="yarnClip"><circle cx="92" cy="300" r="33"/></clipPath>
    <radialGradient id="yarnG" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#f8c6d2"/><stop offset=".6" stop-color="#ee9fb4"/><stop offset="1" stop-color="#d97c95"/></radialGradient></defs>`;
  // the loose strand: loops across the page and ends at the mouse's nose
  s += L(2, `<path d="M118 284 Q160 262 150 236 Q140 212 112 224 Q92 236 116 252 Q150 270 186 238 Q214 210 196 184 Q184 168 204 158"
    stroke="#ee9fb4" stroke-width="2.2" fill="none" stroke-linecap="round"/>`);
  // the yarn ball, wound in crossing bands
  let wraps = '';
  for (let i = 0; i < 9; i++) { const a = -60 + i * 14 + r() * 4; wraps += `<ellipse cx="92" cy="300" rx="${f(34 - i % 3 * 2)}" ry="${f(11 + r() * 5)}" transform="rotate(${f(a)} 92 300)" fill="none" stroke="#fbe1e8" stroke-width="1.3" opacity=".8"/>`; }
  for (let i = 0; i < 6; i++) { const a = 35 + i * 12; wraps += `<ellipse cx="92" cy="300" rx="34" ry="${f(9 + i * 2.5)}" transform="rotate(${a} 92 300)" fill="none" stroke="#d97c95" stroke-width="1.1" opacity=".55"/>`; }
  s += L(4, `<circle cx="92" cy="300" r="33" fill="url(#yarnG)"/><g clip-path="url(#yarnClip)">${wraps}</g>`);
  // knitting needles poking out
  s += L(3, `<path d="M58 262 L104 322" stroke="#c9a46b" stroke-width="3" stroke-linecap="round"/><circle cx="57" cy="261" r="3.4" fill="#7fb7c4"/>
    <path d="M128 268 L76 314" stroke="#c9a46b" stroke-width="3" stroke-linecap="round"/><circle cx="129" cy="267" r="3.4" fill="#7fb7c4"/>`);
  // the toy mouse, sitting up a little, tail curled into the yarn
  s += L(3, `<path d="M226 150 Q246 150 252 138 Q256 128 246 126" stroke="#a9a3a6" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
  s += L(5, `<path d="M204 158 Q206 140 222 136 Q240 134 236 154 Q232 162 214 162 Q206 162 204 158Z" fill="#c9c3c6"/>
    <path d="M208 152 Q214 144 224 143" stroke="#e3dee0" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>
    <ellipse cx="214" cy="137" rx="6" ry="6.5" fill="#c9c3c6"/><ellipse cx="214" cy="137.5" rx="3.6" ry="4" fill="#f4b6c2"/>
    <circle cx="207" cy="150" r="1.2" fill="#3a2c28"/><circle cx="204" cy="157" r="1.8" fill="#ef8c98"/>
    <path d="M205 156 l-6 -2 M205 158 l-6 1" stroke="#8d8689" stroke-width=".6" stroke-linecap="round"/>`);
  // a fish-shaped gingerbread cookie with icing
  s += L(4, `<g transform="rotate(-14 214 300)">
    <path d="M186 300 Q200 282 222 286 Q234 290 240 300 Q234 310 222 314 Q200 318 186 300Z" fill="#d79a5c"/>
    <path d="M238 300 L254 288 Q250 300 254 312Z" fill="#d79a5c"/>
    <path d="M200 291 Q212 286 222 289 M200 309 Q212 314 222 311 M216 294 q4 6 0 12 M224 295 q4 5 0 10" stroke="#fff6ea" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="196" cy="297" r="2" fill="#fff6ea"/><circle cx="196" cy="297" r=".9" fill="#4a3026"/>
    <path d="M243 296 l6 -3 M243 304 l6 3" stroke="#fff6ea" stroke-width="1.3" stroke-linecap="round"/></g>`);
  // a pair of tiny paw prints, padding off the page
  const paw = (x, y, a) => `<g transform="rotate(${a} ${x} ${y})" fill="#e8c9b8"><ellipse cx="${x}" cy="${y}" rx="4.2" ry="3.6"/><circle cx="${x - 4}" cy="${y - 4.6}" r="1.6"/><circle cx="${x - 1.3}" cy="${y - 6.4}" r="1.6"/><circle cx="${x + 1.6}" cy="${y - 6.4}" r="1.6"/><circle cx="${x + 4.2}" cy="${y - 4.6}" r="1.6"/></g>`;
  s += L(2, `${paw(70, 112, -20)}${paw(92, 92, -12)}${paw(78, 66, -24)}`);
  s += L(3, `<path d="${star(150, 76, 5, 2.2)}" fill="#f3cc62"/><path d="${star(262, 236, 4, 1.8)}" fill="#f3cc62"/><circle cx="46" cy="190" r="2" fill="#b3cdee"/>`);
  return s;
}

/* ---- tipsy kitty, alive: god rays through the window (leaning toward the cursor), dust in the light,
   a snore bubble, a sneaky tail, breathing, and the tree's fairy lights ---- */
// the tail, on its own (rasterized once, drawn live and rotated about the hip so nothing under it moves).
// Card coordinates (already lifted 16 units like the rest of the cat); it leaves the body between the back legs.
const COZY_HIP = [186, 277.5];
function cozyTailSvg() {
  return L(6, `<path d="M182 278 Q204 277 220 275 Q234 273 238 263 Q242 251 232 247 Q224 245 226 254" stroke="#6a554e" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
}
let cozyTailImg = null;
function cozyTail() {
  if (!cozyTailImg) { cozyTailImg = { img: null }; svgImage(DEFS_COLOR, 'none', cozyTailSvg()).then(img => { cozyTailImg.img = img; }); }
  return cozyTailImg.img;
}
const COZY = (() => {
  // everything below the window is drawn 16 units higher than its art coordinates (see cozyCat)
  const DY = -16;
  const WIN = [38, 42, 126, 140];               // the window glass
  const SRC = [82, 92];                          // where the light enters
  const NOSE = [93.4, 294.4 + DY];               // the cat's nose
  let tx = 160, ty = 300, gx = 160, gy = 300;   // where the light lands (smoothed) and where it wants to go
  const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const smooth = e => e * e * (3 - 2 * e);
  // dust: each mote rides the beam on a fixed, looping path (deterministic in t)
  const motes = Array.from({ length: 34 }, (_, i) => ({ u0: hash(i), v: hash(i + 50) * 2 - 1, sp: .018 + hash(i + 90) * .03, ph: hash(i + 130) * 6.28, r: .35 + hash(i + 170) * .55, wob: .05 + hash(i + 210) * .12 }));
  // rays: a fan of slightly uneven strands across the shaft
  const rays = Array.from({ length: 7 }, (_, i) => ({ s: (i + .5) / 7 + (hash(i + 7) - .5) * .07, w: .05 + hash(i + 19) * .08, k: .55 + hash(i + 31) * .45, ph: hash(i + 43) * 6.28, f: .25 + hash(i + 55) * .35 }));
  // the cat's breath: inhale/exhale every BR seconds; the bubble swells as it breathes out
  const BR = 3.4;
  const breath = t => .5 - .5 * Math.cos(t / BR * 6.2832);      // 0 = exhaled, 1 = full chest
  function bubble(c, t) {
    const cyc = Math.floor(t / BR), ph = (t / BR) % 1;
    const big = cyc % 4 === 3;                    // every 4th snore the bubble gets greedy and pops
    // grows on the exhale (first ~70% of the cycle), shrinks back on the inhale
    let g = ph < .7 ? smooth(ph / .7) : 1 - smooth((ph - .7) / .3);
    const R = big ? 12 : 8;
    if (big && ph > .7) {                         // pop!
      const e = (ph - .7) / .3;
      if (e < .45) {
        const k = e / .45, cx = NOSE[0] - .5 - R * .62, cy = NOSE[1] + 1 + R * .72;
        c.save(); c.strokeStyle = `rgba(170,205,235,${.9 * (1 - k)})`; c.lineWidth = .7; c.lineCap = 'round';
        for (let i = 0; i < 8; i++) {
          const a = i * .785 + .3, r0 = R * (.9 + k * .6), r1 = r0 + 2.2;
          c.beginPath(); c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); c.stroke();
        }
        c.fillStyle = `rgba(200,225,245,${.8 * (1 - k)})`;
        for (let i = 0; i < 5; i++) { const a = i * 1.26 + 1, d = R * (.8 + k * 1.1); c.beginPath(); c.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d + k * k * 4, .55, 0, 6.283); c.fill(); }
        c.restore();
      }
      g = 0;
    }
    const r = .8 + g * R;
    if (r < .9) return;
    // the bubble hangs off the nostril, ballooning out to the left
    const cx = NOSE[0] - .5 - r * .62, cy = NOSE[1] + 1 + r * .72 + Math.sin(t * 5) * .15 * g;
    c.save();
    const fill = c.createRadialGradient(cx - r * .3, cy - r * .35, r * .1, cx, cy, r);
    fill.addColorStop(0, 'rgba(255,255,255,.35)'); fill.addColorStop(.6, 'rgba(214,234,250,.22)'); fill.addColorStop(1, 'rgba(170,206,240,.62)');
    c.fillStyle = fill; c.beginPath(); c.arc(cx, cy, r, 0, 6.283); c.fill();
    c.strokeStyle = 'rgba(130,176,220,.9)'; c.lineWidth = .65; c.stroke();
    // a little rainbow sheen and two highlights
    c.strokeStyle = 'rgba(255,190,220,.35)'; c.lineWidth = .7; c.beginPath(); c.arc(cx, cy, r * .82, 2.2, 3.4); c.stroke();
    c.fillStyle = 'rgba(255,255,255,.95)';
    c.beginPath(); c.ellipse(cx - r * .38, cy - r * .42, r * .22, r * .13, -.7, 0, 6.283); c.fill();
    c.beginPath(); c.arc(cx + r * .4, cy + r * .35, r * .07 + .2, 0, 6.283); c.fill();
    c.restore();
  }
  // a little "z" drifts up from the sleepy head now and then
  function zees(c, t) {
    for (let j = 0; j < 2; j++) {
      const P = 6.8, tt = t - j * 2.1 - 1.2, n = Math.floor(tt / P), e = (tt / P) % 1 / .55;
      if (tt < 0 || e > 1 || hash(n * 3 + j) < .3) continue;
      const s = 3.6 + j * 1.6 + e * 2, x = 112 + j * 9 + e * 18 + Math.sin(e * 6 + j) * 2.5, y = 262 - j * 7 - e * 30;
      c.save(); c.translate(x, y); c.rotate(-.2 + Math.sin(e * 5) * .12);
      c.globalAlpha = Math.min(1, e * 4) * (1 - smooth(Math.max(0, (e - .55) / .45))) * .85;
      c.strokeStyle = '#7f95bd'; c.lineWidth = .9 + s * .12; c.lineJoin = 'round'; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-s / 2, -s / 2); c.lineTo(s / 2, -s / 2); c.lineTo(-s / 2, s / 2); c.lineTo(s / 2, s / 2); c.stroke();
      c.restore();
    }
  }
  // the sunlight: soft, warm, brightest at the window, fading as it travels; glowing where it lands
  // the sunlight is painted at low resolution into a scratch canvas: the upscale makes every edge soft for free
  let lc = null;
  const LS = 1 / 3;
  function light(c, t) {
    if (!lc) { const cv = document.createElement('canvas'); cv.width = 300 * LS; cv.height = 400 * LS; lc = cv.getContext('2d'); }
    const D = [tx - SRC[0], ty - SRC[1]], len = Math.hypot(...D), dx = D[0] / len, dy = D[1] / len, nx = -dy, ny = dx;
    const Ws = 24, Wl = 32;                    // half-width of the shaft at the window and where it lands
    const S = s => [SRC[0] + nx * Ws * (s * 2 - 1), SRC[1] + ny * Ws * (s * 2 - 1)];
    const P = s => [tx + nx * Wl * (s * 2 - 1), ty + ny * Wl * (s * 2 - 1) * .55];
    c.save(); inset(c);
    let g;
    // ---- the light itself, on the scratch canvas ----
    const L2 = lc; L2.setTransform(1, 0, 0, 1, 0, 0); L2.clearRect(0, 0, 100, 134); L2.setTransform(LS, 0, 0, LS, 0, 0);
    L2.globalCompositeOperation = 'source-over';
    // the window glows; a soft halo spills onto the wall around it
    g = L2.createRadialGradient(SRC[0], SRC[1], 10, SRC[0], SRC[1], 85);
    g.addColorStop(0, 'rgba(255,224,160,.4)'); g.addColorStop(.5, 'rgba(255,212,140,.12)'); g.addColorStop(1, 'rgba(255,212,140,0)');
    L2.fillStyle = g; L2.fillRect(0, 0, 300, 400);
    // the shaft: a wide faint body plus uneven brighter strands, brightest just past the window, fading with distance
    // warm gold where it pours in, paling to bright cream where it lands (so it reads on the wall and on the rug)
    const along = (a0, a1) => { const gr = L2.createLinearGradient(SRC[0], SRC[1], tx, ty); gr.addColorStop(0, `rgba(255,220,150,${a0 * .3})`); gr.addColorStop(.2, `rgba(255,218,146,${a0})`); gr.addColorStop(.55, `rgba(255,232,178,${(a0 + a1) / 2})`); gr.addColorStop(.85, `rgba(255,246,218,${a1})`); gr.addColorStop(1, `rgba(255,250,232,${a1 * .7})`); return gr; };
    const quad = (s0, s1) => { const a = S(s0), b = S(s1), cc = P(s1), d = P(s0); L2.beginPath(); L2.moveTo(...a); L2.lineTo(...b); L2.lineTo(...cc); L2.lineTo(...d); L2.closePath(); };
    L2.fillStyle = along(.2, .26); quad(-.04, 1.04); L2.fill();
    for (const ry of rays) {
      const flick = .6 + .4 * Math.sin(t * ry.f + ry.ph) * Math.sin(t * ry.f * .61 + ry.ph * 2);
      const a = .55 * ry.k * flick, s = ry.s + .02 * Math.sin(t * .3 + ry.ph);
      L2.fillStyle = along(a, a * .8); quad(s - ry.w / 2, s + ry.w / 2); L2.fill();
    }
    // where it lands: a warm pool of light blooming over the rug (and the snoozing cat)
    L2.save(); L2.translate(tx, ty); L2.scale(1, .5);
    g = L2.createRadialGradient(0, 0, 0, 0, 0, Wl * 1.5);
    g.addColorStop(0, 'rgba(255,251,236,.8)'); g.addColorStop(.45, 'rgba(255,240,200,.45)'); g.addColorStop(1, 'rgba(255,210,140,0)');
    L2.fillStyle = g; L2.beginPath(); L2.arc(0, 0, Wl * 1.5, 0, 6.283); L2.fill();
    L2.restore();
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.drawImage(lc.canvas, 0, 0, 300, 400);
    // dust: tiny specks that only catch the light inside the shaft
    for (const m of motes) {
      const u = (m.u0 + t * m.sp) % 1, v = m.v + Math.sin(t * .5 + m.ph) * m.wob;
      if (Math.abs(v) > 1) continue;
      const w = Ws + (Wl - Ws) * u, x = SRC[0] + D[0] * u + nx * w * v + Math.sin(t * .9 + m.ph) * 1.5, y = SRC[1] + D[1] * u + ny * w * v * (1 - u * .45) + Math.cos(t * .7 + m.ph) * 1.2;
      const edge = 1 - Math.abs(v) ** 3, fade = Math.min(1, u * 6) * (1 - u * .5);
      const tw = .45 + .55 * Math.max(0, Math.sin(t * 1.7 + m.ph * 3));
      c.fillStyle = `rgba(255,248,226,${(.85 * edge * fade * tw).toFixed(3)})`;
      c.beginPath(); c.arc(x, y, m.r, 0, 6.283); c.fill();
    }
    c.restore();
  }
  // fairy lights on the tree breathe and twinkle, each at its own pace
  function twinkle(c, t) {
    const T = cozyTree();
    c.save(); c.globalCompositeOperation = 'source-over';
    T.bulbs.forEach(([x, y, col], i) => {
      const k = .35 + .65 * Math.max(0, Math.sin(t * (1.1 + hash(i) * 1.4) + i * 2.3)) ** 2;
      const yy = y + DY + .8, g = c.createRadialGradient(x, yy, 0, x, yy, 5.5);
      g.addColorStop(0, `rgba(255,236,180,${(.55 * k).toFixed(3)})`); g.addColorStop(.35, `rgba(255,210,140,${(.18 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,200,120,0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, yy, 5.5, 0, 6.283); c.fill();
    });
    c.restore();
  }
  // the tail flicks every so often: a lazy sway, then still again. It is drawn live (not warped), so the rug
  // and cake under it stay put; the body's end is cut out of it so the root stays tucked under the cat.
  let tailCv = null;
  function drawTail(c, t) {
    const img = cozyTail(); if (!img) return;
    const P = 7.5, e = (t % P) / 2.6, n = Math.floor(t / P);
    const env = e < 1 ? Math.sin(e * Math.PI) : 0, amp = .1 + hash(n + 300) * .08;
    const a = -env * amp * Math.sin(e * 6.2832 * 1.5), [px, py] = COZY_HIP;
    if (!tailCv) { tailCv = document.createElement('canvas'); tailCv.width = 600; tailCv.height = 800; }
    const o = tailCv.getContext('2d');
    o.setTransform(1, 0, 0, 1, 0, 0); o.clearRect(0, 0, 600, 800); o.setTransform(2, 0, 0, 2, 0, 0);
    o.globalCompositeOperation = 'source-over';
    o.save(); o.translate(px, py); o.rotate(a); o.translate(-px, -py); o.drawImage(img, 0, 0, 300, 400); o.restore();
    o.globalCompositeOperation = 'destination-out';
    o.beginPath(); o.ellipse(146, 293 + DY, 44.5, 18.5, -4 * Math.PI / 180, 0, 6.2832); o.fill();
    c.save();
    c.shadowColor = 'rgba(90,55,20,.3)'; c.shadowBlur = 2.5; c.shadowOffsetX = 1.2; c.shadowOffsetY = 1.6;
    c.drawImage(tailCv, 0, 0, 300, 400);
    c.restore();
  }
  return {
    target(x, y) { gx = clamp(x, 70, 230); gy = clamp(y, 250, 345); },
    draw(sc, fc, t, dt, idle) {
      if (idle) { gx = 158 + 46 * Math.sin(t * .11); gy = 300 + 18 * Math.sin(t * .17); }
      const k = Math.min(1, dt * 1.4); tx += (gx - tx) * k; ty += (gy - ty) * k;
      drawTail(sc, t);
      light(sc, t);
      twinkle(fc, t);
      starShine(fc, 228, 32, t, .75);
      bubble(fc, t); zees(fc, t);
    },
    warps(t) {
      const b = breath(t);
      return [
        [2, b * .018, b * .045, 0, 146, 276, 50, 24, 146, 292, 0, 0],      // the chest rises and falls
      ];
    },
  };
})();

CARD_DESIGNS.cozy = {
  name: 'Tipsy kitty', to: 'Alex', from: 'Kit',
  msg: 'Meowy Christmas! One more sip, one more nap by the tree. Stay purr-fectly cozy (and a bit tipsy) with me!',
  art: cozyCat,
  inside: cozyInside,
  overlay: cv => new Snowfall(cv, ['#fff3c4', '#ffffff', '#ffe08a'], 0, .5, 1.1, 21, { twinkle: 1, speed: .25, shadow: false }),
  live: {
    fx: (fx, sun, t, dt, idle) => COZY.draw(sun, fx, t, dt, idle),
    warps: t => COZY.warps(t),
    pointer: (x, y) => COZY.target(x, y),
  },
};
