/* Ski kitty.
   Loaded after card-engine.js (shared helpers, LitSurface, Snowfall, Particles...) and before card-scene.js.
   See designs/README.md for the shape of a design entry. */
/* ================= design 3: skiing kitty ================= */
// a ski in perspective: curled tip (downhill, f) to a slightly narrower tail (t)
function skiShape(fx, fy, tx, ty, w1, w2, col) {
  const L0 = Math.hypot(tx - fx, ty - fy), ux = (tx - fx) / L0, uy = (ty - fy) / L0, nx = -uy, ny = ux;
  const P = (x, y) => `${f(x)} ${f(y)}`;
  const A = P(fx - nx * w1 / 2, fy - ny * w1 / 2), D = P(fx + nx * w1 / 2, fy + ny * w1 / 2);
  const B = P(tx - nx * w2 / 2, ty - ny * w2 / 2), C = P(tx + nx * w2 / 2, ty + ny * w2 / 2);
  const tip = P(fx - ux * 9 - nx * 7, fy - uy * 9 - ny * 7), c1 = P(fx - ux * 4 - nx * 1, fy - uy * 4 - ny * 1), c2 = P(fx - ux * 9 + nx * 1, fy - uy * 9 + ny * 1);
  return `<path d="M${D} L${C} Q${P(tx + ux * 3, ty + uy * 3)} ${B} L${A} Q${c1} ${tip} Q${c2} ${D}Z" fill="${col}"/>`;
}

/* geometry shared by the art and the live hooks */
const SKI = {
  // near ski: tip (downhill, lower left) -> tail; the far ski is the same ski one stance-width further away (up the screen)
  tip: [64, 372], tail: [262, 298], far: [3, -15],
  at(t, far) { const o = far ? SKI.far : [0, 0]; return [SKI.tip[0] + (SKI.tail[0] - SKI.tip[0]) * t + o[0], SKI.tip[1] + (SKI.tail[1] - SKI.tip[1]) * t + o[1]]; },
  ang: Math.atan2(298 - 372, 262 - 64) * 180 / Math.PI,
  boot: .55,
  head: [2, -16],   // the head + scarf group is drawn at this offset (inside the lean)
  lean: [-9, 205, 272],   // the whole upper body leans forward (deg, pivot at the hips)
  rot([x, y]) { const [a, px, py] = SKI.lean, c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [px + (x - px) * c - (y - py) * s, py + (x - px) * s + (y - py) * c]; },
  // eyes and muzzle in the upright body frame (the live layer applies the lean itself)
  get eyes() { return [[140, 186], [156, 186]].map(([x, y]) => [x + SKI.head[0], y + SKI.head[1]]); },  // level, symmetric about the nose
  get muzzle() { return [148 + SKI.head[0], 196 + SKI.head[1]]; },
};

// the resting face: two level eyes with a glint, and three whiskers a side (same geometry the live layer animates)
function skiFace() {
  let s = '';
  for (const [x, y] of [[140, 186], [156, 186]]) s += `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="3.2" fill="#2b2b2b"/><circle cx="${x + .9}" cy="${y - 1.1}" r=".8" fill="#fff"/>`;
  const mx = 148, my = 196;
  for (const side of [-1, 1]) {
    const x0 = mx + side * 8, y0 = my + 1, len = side < 0 ? 24 : 21;
    for (let i = 0; i < 3; i++) {
      const a = (side < 0 ? Math.PI : 0) + side * ((i - 1) * .2 + .04), yy = y0 + (i - 1) * 2;
      s += `<path d="M${f(x0)} ${f(yy)} Q${f(x0 + Math.cos(a) * len * .5)} ${f(yy + Math.sin(a) * len * .5 - 1.2)} ${f(x0 + Math.cos(a) * len)} ${f(yy + Math.sin(a) * len)}" stroke="#3b3b3b" stroke-width=".9" fill="none" stroke-linecap="round"/>`;
    }
  }
  return s;
}

function skiCat() {
  const r = rng(41);
  const limb = (d, w, col) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // a boot standing on a ski, toe pointing downhill, at ski position t
  const boot = (far, col, cuff) => {
    const [x, y] = SKI.at(SKI.boot, far);
    return `<g transform="translate(${f(x)} ${f(y - 3)}) rotate(${f(SKI.ang)})">
      <path d="M-14 0 L13 0 L13 -16 Q8 -19 1 -16 L-2 -10 Q-11 -10 -14 -5Z" fill="${col}"/>
      <path d="M0 -15.5 L13 -15.5" stroke="${cuff}" stroke-width="3" stroke-linecap="round"/>
      <path d="M-13 -1 L12 -1" stroke="#3b2018" stroke-width="2" opacity=".45"/></g>`;
  };
  const pole = (x1, y1, x2, y2, basket) => {
    const L0 = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L0, uy = (y2 - y1) / L0;
    const bx = x2 - ux * 6, by = y2 - uy * 6;
    return `${limb(`M${f(x1 - ux * 10)} ${f(y1 - uy * 10)} L${f(x2)} ${f(y2)}`, 3, '#2c3d6e')}
      <ellipse cx="${f(bx)}" cy="${f(by)}" rx="${basket}" ry="${f(basket * .45)}" fill="none" stroke="#d8434d" stroke-width="2.2"/>
      ${limb(`M${f(x1 - ux * 12)} ${f(y1 - uy * 12)} L${f(x1 - ux * 4)} ${f(y1 - uy * 4)}`, 5, '#1f2c52')}`;
  };
  const UG = c => `<g transform="rotate(${SKI.lean.join(' ')})">${c}</g>`;
  let s = '';
  // icy snow slope with soft drifts
  s += L(1, `<path d="M9 290 Q120 318 291 220 L291 388 Q291 391 288 391 L12 391 Q9 391 9 388Z" fill="#eaf0fc"/>`);
  s += L(2, `<path d="M9 346 Q110 340 230 300 T291 280 L291 388 Q291 391 288 391 L12 391 Q9 391 9 388Z" fill="#dde7fa"/>
    ${marks(r, 30, () => { const x = 14 + r() * 272; return [x, 396 - x * .32 - r() * 40]; }, '#cfdcf7', 16, 3.5, -18, .5)}`);
  // far pole: in the far (right) paw, planted steeply down behind the far/near knees (a pole plant), basket beyond the far ski
  s += L(3, pole(...SKI.rot([140, 222]), 150, 314, 6));
  // far ski, far leg, far boot
  s += L(4, skiShape(...SKI.at(0, 1), ...SKI.at(1, 1), 6.5, 4.5, '#cc3d48'));
  s += L(5, limb('M210 252 L151 267 L182 301', 19, '#256a56'));
  s += L(6, boot(1, '#5e3426', '#f2a4ba'));
  // striped tail curling up behind
  const tail = 'M212 264 Q244 270 256 248 Q264 232 280 230';
  s += L(7, `${limb(tail, 13, '#aab4b9')}<path d="${tail}" stroke="#818c92" stroke-width="13.5" fill="none" stroke-dasharray="4 12" stroke-dashoffset="-5"/>`);
  // far arm (mostly hidden behind the body), paw reaching forward
  s += L(8, UG(limb('M174 208 Q154 210 141 221', 12, '#256a56')));
  s += L(9, UG(`<circle cx="140" cy="222" r="7" fill="#e996ae"/>`));
  // near ski
  s += L(10, skiShape(...SKI.at(0, 0), ...SKI.at(1, 0), 8, 5, '#dc4a54') + `<path d="M${SKI.at(.06, 0).map(f).join(' ')} L${SKI.at(.94, 0).map(f).join(' ')}" stroke="#f08a8f" stroke-width="1.3" opacity=".8"/>`);
  // the body: a round, forward-leaning snowsuit
  s += L(11, `${UG(`<path d="M158 202 Q184 190 204 210 Q224 236 220 266 Q208 282 190 278 Q172 270 164 248 Q152 222 158 202Z" fill="#30806a"/>
    <path d="M200 212 Q216 238 212 266" stroke="#93c9b0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
    ${marks(r, 20, () => [168 + r() * 40, 208 + r() * 60], '#4f9b83', 8, 2.2, 100, .6)}`)}
    ${limb('M204 264 L152 289 L175 316', 21, '#30806a')}
    ${limb('M196 276 L160 293', 3, '#9fcfb8')}
    ${marks(r, 7, () => { const u = r(); return [196 - u * 38 + r() * 4, 270 + u * 16 + r() * 4]; }, '#4d9881', 7, 2, 155, .6)}`);
  s += L(13, boot(0, '#6b3b2b', '#f4adc1'));
  // scarf tails streaming back in the wind (from the knot behind the neck)
  const HG = c => UG(`<g transform="translate(${SKI.head[0]} ${SKI.head[1]})">${c}</g>`);
  s += L(14, HG(`<path d="M180 208 Q204 202 222 186 Q238 172 258 168 L262 179 Q244 182 228 196 Q208 214 184 218Z" fill="#f4adc1"/>
    <path d="M182 214 Q206 220 230 212 Q248 206 266 210 L264 221 Q248 218 232 224 Q206 232 184 222Z" fill="#f7bccc"/>
    <path d="M258 168 l3 -5 M261 173 l6 -3 M262 179 l6 1 M266 210 l6 -2 M266 215 l6 1 M264 221 l5 3" stroke="#f4adc1" stroke-width="2.4" stroke-linecap="round"/>`));
  // head, turned slightly downhill. Eyes and whiskers are part of the still art (gallery, stamp, envelope);
  // the live layer only blinks the eyes and wiggles the whiskers on top
  s += L(15, HG(`<path d="M128 179 L125 151 L147 167Z" fill="#b0babf"/><path d="M131 172 L129 159 L140 167Z" fill="#f3b8c3"/>
    <path d="M153 165 L173 151 L171 179Z" fill="#b0babf"/><path d="M158 166 L169 158 L168 172Z" fill="#f3b8c3"/>
    <ellipse cx="151" cy="189" rx="25" ry="23" fill="#b7c1c6"/>
    <path d="M146 169 l-1 8 M152 168 l0 8 M158 169 l-1 7 M172 185 l-7 1 M173 191 l-7 0" stroke="#858f95" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="148" cy="197" rx="11" ry="7.5" fill="#f3f4f2"/>
    <ellipse cx="134" cy="194" rx="3.8" ry="2.4" fill="#f2b0bc" opacity=".75"/><ellipse cx="162" cy="194" rx="3.8" ry="2.4" fill="#f2b0bc" opacity=".75"/>
    <path d="M144.5 192.5 l7 0 l-3.5 3.8Z" fill="#e8909e"/>
    <path d="M144 199 q2 2.6 4 0 q2 2.6 4 0" stroke="#5a4a4a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    ${skiFace()}`));
  // the scarf wrapped snug round the neck, tying head and body together, with the knot behind
  s += L(16, HG(`<path d="M132 205 Q152 215 176 207 Q184 205 188 209 L189 218 Q182 218 176 220 Q152 228 130 217 Q127 210 132 205Z" fill="#f2a4ba"/>
    <ellipse cx="185" cy="213" rx="7" ry="6.5" fill="#f19db5"/>`));
  // near arm from the shoulder, paw forward
  s += L(17, UG(limb('M188 214 Q192 248 168 256', 13, '#378a73')));
  // near pole: in the near (left) paw, trailing back in front of the near leg, basket in the snow on our side of the near ski
  s += L(18, pole(...SKI.rot([168, 256]), 252, 318, 7));
  s += L(19, UG(`<circle cx="168" cy="256" r="7.5" fill="#f4aabf"/>`));
  return s;
}

/* inside-left: two little ski tracks swooping down to a tiny pine, a pair of mittens and a few paw prints */
function skiInside() {
  const r = rng(77); let s = '';
  // the tracks: two parallel crayon swoops
  const track = 'M226 46 Q150 92 182 150 Q214 210 120 252 Q66 276 70 330';
  s += L(2, `<path d="${track}" stroke="#c9d8f3" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="11 5"/>
    <path d="${track}" transform="translate(9 3)" stroke="#c9d8f3" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="11 5"/>`);
  // a tiny pine with a red flag at the bottom of the run
  s += L(3, pine(232, 352, 58, '#4f8a6a') + `<ellipse cx="232" cy="353" rx="24" ry="4" fill="#e4ecfb"/>`);
  s += L(4, `<path d="M98 356 L98 318" stroke="#7a5a40" stroke-width="2.4" stroke-linecap="round"/><path d="M98 318 L118 324 L98 331Z" fill="#e0525c"/>
    <ellipse cx="98" cy="357" rx="10" ry="2.6" fill="#e4ecfb"/>`);
  // mittens on a string
  const mitt = (x, y, rot, col) => `<g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M-9 -8 Q-10 -20 0 -21 Q9 -21 9 -9 L9 6 L-9 6Z" fill="${col}"/>
    <path d="M-9 -6 Q-17 -10 -15 -16 Q-12 -19 -8 -14" fill="${col}"/>
    <rect x="-10.5" y="4" width="21" height="7" rx="2" fill="#f7f3ee"/>
    <path d="M-5 -12 l3 3 l3 -3 l3 3" stroke="#fff" stroke-width="1.4" fill="none" opacity=".75"/></g>`;
  s += L(4, `<path d="M58 88 Q86 112 112 92" stroke="#e0a0b4" stroke-width="1.6" fill="none"/>`);
  s += L(5, mitt(56, 80, 12, '#f4aabf') + mitt(114, 84, -14, '#9fcfb8'));
  // a few paw prints wandering off the edge
  const paw = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse cx="0" cy="2" rx="3.4" ry="3" fill="#b7c1c6"/>
    <circle cx="-3.4" cy="-2.6" r="1.4" fill="#b7c1c6"/><circle cx="0" cy="-4" r="1.4" fill="#b7c1c6"/><circle cx="3.4" cy="-2.6" r="1.4" fill="#b7c1c6"/></g>`;
  s += L(3, [[168, 300, 70], [184, 292, 80], [196, 306, 60], [212, 297, 75], [222, 312, 65]].map(p => paw(...p)).join(''));
  // a sprinkle of snow
  s += L(2, snowDots(r, 10, () => [30 + r() * 240, 30 + r() * 300], .9, 1.8, '#d3dff6', .9));
  return s;
}

/* live: blinking eyes, twitching whiskers, the scarf flapping and powder kicked up by the skis */
const SKILIVE = (() => {
  const h = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  // eyelids: closed fraction for time t (blink every ~3.8 s, every third one is a double blink)
  const lid = t => {
    t = Math.max(0, t); const P = 3.8, n = Math.floor(t / P), u = t - n * P;
    const one = v => v < 0 || v > .2 ? 0 : Math.sin(Math.PI * v / .2);
    return Math.max(one(u - 2.6), n % 3 === 2 ? one(u - 2.95) : 0);
  };
  const twitch = t => { const P = 2.9, u = Math.max(0, t) % P; return u < .5 ? Math.sin(u * 38) * Math.exp(-u * 7) : 0; };
  function eyes(c, t) {
    const k = lid(t);
    if (k < .05) return;   // eyes open: the still art already shows them
    for (const [x, y] of SKI.eyes) {
      c.fillStyle = '#b7c1c6'; c.beginPath(); c.ellipse(x, y, 3.7, 4.3, 0, 0, 6.283); c.fill();   // fur over the open eye
      if (k > .7) {
        c.strokeStyle = '#2b2b2b'; c.lineWidth = 1.5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(x - 3, y); c.quadraticCurveTo(x, y + 2, x + 3, y); c.stroke();
      } else {
        c.fillStyle = '#2b2b2b'; c.beginPath(); c.ellipse(x, y, 2.6, 2.9 * (1 - k) + .3, 0, 0, 6.283); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(x + .9, y - 1.1, .8 * (1 - k), 0, 6.283); c.fill();
      }
    }
  }
  function whiskers(c, t) {
    const [mx, my] = SKI.muzzle, w = twitch(t);
    c.strokeStyle = '#3b3b3b'; c.lineWidth = .9; c.lineCap = 'round';
    for (const side of [-1, 1]) {
      const x0 = mx + side * 8, y0 = my + 1;
      for (let i = 0; i < 3; i++) {
        const a = (side < 0 ? Math.PI : 0) + side * ((i - 1) * .2 + .04 + w * .12 * (side < 0 ? 1 : .6)), len = side < 0 ? 24 : 21;
        c.beginPath(); c.moveTo(x0, y0 + (i - 1) * 2);
        c.quadraticCurveTo(x0 + Math.cos(a) * len * .5, y0 + (i - 1) * 2 + Math.sin(a) * len * .5 - 1.2, x0 + Math.cos(a) * len, y0 + (i - 1) * 2 + Math.sin(a) * len);
        c.stroke();
      }
    }
  }
  // powder spray off the ski tails and edges: deterministic puffs, a fresh gust every ~2.4 s
  function spray(c, t) {
    const N = 34, LIFE = 1.3, P = 2.4;
    for (let i = 0; i < N; i++) {
      const age = (((t - h(i, 1) * .6) % P) + P) % P; if (age > LIFE) continue;
      const far = i % 3 === 0, s0 = .62 + h(i, 2) * .3;
      const [ox, oy] = SKI.at(s0, far);
      const vx = 18 + h(i, 3) * 40, vy = -(22 + h(i, 4) * 34), g = 46;
      const x = ox + vx * age, y = oy - 2 + vy * age + .5 * g * age * age;
      const a = Math.min(1, age / .12) * (1 - age / LIFE), rad = (1.2 + h(i, 5) * 1.8) * (1 + age * .5);
      c.globalAlpha = .9 * a; c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(x, y, rad, 0, 6.283); c.fill();
      c.globalAlpha = .6 * a; c.strokeStyle = '#9fb4e6'; c.lineWidth = .7; c.stroke();
    }
    c.globalAlpha = 1;
  }
  return {
    warps: t => {
      const w = twitch(t), [mx, my] = SKI.muzzle, [lx, ly] = SKI.rot([mx - 8, my + 1]), [rx, ry] = SKI.rot([mx + 8, my + 1]);
      return [
      // whiskers twitch: each whisker pad swivels a touch around where it meets the muzzle
      [1, w * .1, 0, 0, lx - 12, ly, 15, 7, lx, ly, 0, 0],
      [1, -w * .07, 0, 0, rx + 11, ry, 14, 7, rx, ry, 0, 0],
      // the scarf tails ripple in the wind
      [4, 1.1, .16, 7, 230, 180, 52, 40, 186, 194, 1, -.35],
      [4, 1, .15, 6.2, 232, 202, 46, 22, 186, 200, 1, 0],
    ]; },
    fx(fx, sun, t) {
      spray(sun, t);
      const [a, px, py] = SKI.lean;
      fx.save(); fx.translate(px, py); fx.rotate(a * Math.PI / 180); fx.translate(-px, -py);
      eyes(fx, t); fx.restore();
    },
  };
})();

CARD_DESIGNS.ski = {
  name: 'Ski kitty', to: 'Sam', from: 'Jo',
  msg: 'Wishing you a purr-fect Christmas, fresh snow and fun! May all your slopes be downhill and full of sun!',
  art: skiCat,
  inside: skiInside,
  overlay: cv => new Snowfall(cv, ['#b9cbf3', '#cddbf8', '#aec2ef', '#e6eefc'], 150, .8, 2, 8, { flakes: .45, twinkle: .55 }),
  live: {
    warps: t => SKILIVE.warps(t),
    fx: (fx, sun, t) => SKILIVE.fx(fx, sun, t),
  },
};
