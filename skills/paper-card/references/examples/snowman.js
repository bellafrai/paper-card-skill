/* Cocoa snowman: a round little snowman in a knit beanie and scarf, warming his mittens on a mug of cocoa.
   Loaded after card-engine.js (shared helpers, LitSurface, Snowfall, Particles...) and before card-scene.js.
   See designs/README.md for the shape of a design entry. */

const SNOWMAN = {
  eyes: [[140, 152], [160, 152]],
  mug: [150, 232],            // centre of the cocoa surface (steam rises from here)
  pom: [158, 104],            // pompom centre; it wobbles around the hat tip
  hatTip: [154, 116],
};

function snowmanArt() {
  const r = rng(131);
  const limb = (d, w, col) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const inCircle = (cx, cy, rr) => () => { const a = r() * 6.283, d = Math.sqrt(r()) * rr; return [cx + Math.cos(a) * d, cy + Math.sin(a) * d]; };
  let s = `<defs>
    <filter id="snowmanShadow" filterUnits="userSpaceOnUse" x="0" y="0" width="300" height="400"><feGaussianBlur stdDeviation="3"/></filter>
    <!-- watercolour wash: soft wobbly edge, slightly blurred, pigment pooling darker at the rim -->
    <filter id="snowmanWash" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="3" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4" result="b"/>
      <feMorphology in="b" operator="erode" radius="2.2" result="e"/>
      <feComposite in="b" in2="e" operator="out" result="rim"/>
      <feColorMatrix in="rim" type="matrix" values=".82 0 0 0 0  0 .8 0 0 0  0 0 .84 0 0  0 0 0 .55 0" result="pool"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="8" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -.7 .55" result="bloom"/>
      <feComposite in="bloom" in2="b" operator="atop" result="washed"/>
      <feMerge><feMergeNode in="washed"/><feMergeNode in="pool"/></feMerge>
    </filter>
  </defs>`;
  // ---- sky with a peachy glow low down, far pines, snow ----
  s += L(1, `<rect x="9" y="9" width="282" height="300" rx="3" fill="#cddff0"/>
    <g filter="url(#snowmanWash)"><path d="M2 150 Q150 128 298 150 L298 260 L2 260Z" fill="#f6d6cc"/>
    <path d="M2 196 Q150 178 298 192 L298 260 L2 260Z" fill="#f9e3d6"/></g>
    ${marks(r, 34, () => [14 + r() * 272, 14 + r() * 130], '#d9e7f4', 20, 5, -8, .6)}
    ${marks(r, 16, () => [14 + r() * 272, 160 + r() * 60], '#fbeae2', 18, 4, -4, .6)}`);
  s += L(2, `<g clip-path="url(#insetClip)">${pine(30, 248, 64, '#2f4d3d')}${pine(66, 250, 40, '#38604a')}${pine(250, 246, 46, '#38604a')}${pine(282, 252, 70, '#2f4d3d')}</g>`);
  s += L(3, `<path d="M9 244 Q80 232 150 240 T291 236 L291 388 Q291 391 288 391 L12 391 Q9 391 9 388Z" fill="#eef3f8"/>
    ${marks(r, 30, () => [14 + r() * 272, 252 + r() * 130], '#e6ebeb', 24, 4, 2, .7)}`);
  s += L(4, `<path d="M9 352 Q100 336 190 348 T291 340 L291 388 Q291 391 288 391 L12 391 Q9 391 9 388Z" fill="#e3ebf4"/>`);
  // soft contact shadows on the snow
  s += `<g filter="url(#snowmanShadow)" opacity=".5"><ellipse cx="152" cy="366" rx="62" ry="7" fill="#b9c8cf"/><ellipse cx="236" cy="366" rx="24" ry="3.5" fill="#b9c8cf"/></g>`;
  // ---- the snowman, back to front ----
  // stick arms: they come out of the sides of the middle ball and bend in to the mug
  s += L(5, `${limb('M108 214 Q100 224 112 238 L128 246', 4.5, '#7a5236')}${limb('M104 220 l-9 -6', 3, '#7a5236')}
    ${limb('M192 214 Q202 226 190 240 L176 246', 4.5, '#7a5236')}${limb('M197 222 l9 -5', 3, '#7a5236')}`);
  // bottom and middle snowballs (each its own sheet, the middle one sits on the bottom)
  s += L(6, `<ellipse cx="150" cy="318" rx="58" ry="50" fill="#fbfaf6"/>
    ${marks(r, 22, inCircle(150, 318, 46), '#e8edf1', 10, 3, 120, .7)}
    <path d="M196 300 Q212 340 176 364 Q150 372 120 362 Q170 356 190 328 Q198 312 196 300Z" fill="#dde7f2"/>
    <circle cx="150" cy="300" r="3.4" fill="#3a3434"/><circle cx="151" cy="320" r="3.2" fill="#3a3434"/><circle cx="150" cy="340" r="3" fill="#3a3434"/>`);
  s += L(7, `<ellipse cx="150" cy="236" rx="45" ry="41" fill="#fdfcf9"/>
    ${marks(r, 16, inCircle(150, 236, 36), '#e8edf1', 9, 3, 120, .7)}
    <path d="M188 222 Q198 252 172 272 Q190 250 188 222Z" fill="#dde7f2"/>`);
  // scarf: back loop behind the neck (on the body sheet's level, under the head)
  s += L(7, `<path d="M118 192 Q150 206 182 192 L184 200 Q150 214 116 200Z" fill="#d0473f"/>`);
  // head sits down into the scarf
  s += L(8, `<circle cx="150" cy="160" r="34" fill="#fefdfb"/>
    ${marks(r, 12, inCircle(150, 160, 26), '#e9eef2', 8, 2.6, 120, .65)}
    <path d="M178 146 Q190 172 166 190 Q182 170 178 146Z" fill="#e1e9f3"/>
    <ellipse cx="131" cy="168" rx="5.5" ry="3.4" fill="#f4a8b0" opacity=".8"/><ellipse cx="170" cy="174" rx="5" ry="3.2" fill="#f4a8b0" opacity=".8"/>
    <path d="M141 176 q9 6 18 0" stroke="#3a3434" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
  // carrot nose, pointing a little to his left (viewer right)
  s += L(10, `<path d="M148 161 Q164 162 178 167 Q164 170 148 168 Q145 164 148 161Z" fill="#ef8a3c"/>
    <path d="M156 163.5 l1 3 M164 165 l.8 2.4" stroke="#d06a26" stroke-width="1" stroke-linecap="round"/>`);
  // scarf front wrap over the neck, knot on his right, one end hanging over his chest (left of the mug)
  s += L(9, `<path d="M116 186 Q150 202 184 186 Q190 192 186 200 Q150 218 114 200 Q110 192 116 186Z" fill="#e2544a"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${122 + i * 11} ${193 + Math.abs(i - 2.5) * -1.2} l0 9" stroke="#f3a19a" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`).join('')}`);
  s += L(10, `<path d="M118 198 Q112 220 114 246 L127 246 Q125 222 130 202Z" fill="#e2544a"/>
    <path d="M115 214 l13 1 M114.5 228 l12.5 0" stroke="#f6c9b8" stroke-width="3"/>
    <path d="M115 246 l-1 6 M119 246 l0 6 M123 246 l1 6" stroke="#e2544a" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="123" cy="199" rx="7" ry="6" fill="#d94b42"/>`);
  // the mug, held in front of the middle ball
  s += L(11, `<path d="M171 230 Q186 228 186 242 Q186 256 170 254" stroke="#c63f37" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M128 228 L172 228 L170 262 Q169 268 162 268 L138 268 Q131 268 130 262Z" fill="#d9473f"/>
    <path d="M150 248 c-3 -5 -10 -2 -6 4 l6 5 l6 -5 c4 -6 -3 -9 -6 -4Z" fill="#fbeee4"/>
    ${marks(r, 6, () => [134 + r() * 30, 236 + r() * 26], '#e7685e', 7, 2, 95, .7)}`);
  s += L(12, `<ellipse cx="150" cy="229" rx="22" ry="4.5" fill="#8a5a44"/>
    <rect x="137" y="224" width="8" height="7" rx="2" transform="rotate(-12 141 227)" fill="#fbf5ee"/>
    <rect x="150" y="222.5" width="8" height="7" rx="2" transform="rotate(9 154 226)" fill="#fde9ef"/>
    <rect x="157" y="226" width="7" height="6" rx="2" transform="rotate(-4 160 229)" fill="#fbf5ee"/>
    ${limb('M162 228 L168 208 Q170 202 175 204 Q179 207 176 211', 3.4, '#fbf5ee')}
    <path d="M162 228 L168 208 Q170 202 175 204 Q179 207 176 211" stroke="#d9473f" stroke-width="3.4" fill="none" stroke-dasharray="2.6 2.8"/>`);
  // mittens: left one wrapped round the front of the mug, right one gripping the handle
  const mitten = (x, y, rot, flip) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip} 1)">
    <path d="M-7 -8 Q0 -12 7 -8 Q10 0 7 7 Q0 10 -7 7 Q-10 0 -7 -8Z" fill="#4472bb"/>
    <path d="M6 -6 Q12 -8 12 -2 Q11 2 7 1Z" fill="#5583c9"/>
    <path d="M-3 -2 Q1 -1 5 -2 M-3 2 Q1 3 5 2" stroke="#2f5592" stroke-width="1" fill="none" stroke-linecap="round"/>
    <path d="M-12 -7 Q-8 -9 -7 -8 L-7 7 Q-9 8 -12 7Z" fill="#f3ece0"/></g>`;
  s += L(13, mitten(132, 248, 0, 1) + mitten(180, 246, 0, -1));
  // knit beanie (the pompom is its own sheet so it can wobble)
  s += L(11, `<path d="M120 140 Q118 108 146 104 Q174 104 180 136 Q150 128 120 140Z" fill="#3f8a4a"/>
    ${[0, 1, 2, 3, 4].map(i => `<path d="M${130 + i * 10} ${108 + Math.abs(i - 2) * 2} l${(i - 2) * -1} 24" stroke="#57a062" stroke-width="2" stroke-linecap="round"/>`).join('')}
    <g filter="url(#crayon)">${marks(r, 40, () => { const x = 124 + r() * 52, y = 110 + r() * 26; return (x - 150) ** 2 / 900 + (y - 132) ** 2 / 700 < 1 ? [x, y] : null; }, '#2f7039', 6, .9, 60, .8)}</g>`);
  s += L(12, `<path d="M117 136 Q150 124 183 134 Q186 142 182 147 Q150 138 118 148 Q114 142 117 136Z" fill="#f6eedf"/>
    <path d="M124 139 l1 5 M132 136.5 l.5 5 M140 135 l0 5 M148 134.5 l0 5 M156 134.5 l0 5 M164 135.5 l0 5 M172 137 l0 5" stroke="#e2d6bf" stroke-width="1" stroke-linecap="round"/>`);
  s += L(13, `<circle cx="${SNOWMAN.pom[0]}" cy="${SNOWMAN.pom[1]}" r="9" fill="#f4a8c0"/>
    ${marks(r, 8, inCircle(SNOWMAN.pom[0], SNOWMAN.pom[1], 6), '#f9cbd9', 4, 2, 40, .9)}`);
  // a gift waiting on the snow, and glued snow dots in the sky
  s += gift(218, 336, 36, 28, '#a9c8ea', '#e8b545', 6, '#e8b545');
  s += L(2, snowDots(r, 20, () => { const x = 14 + r() * 272, y = 14 + r() * 220; return Math.hypot(x - 150, y - 170) > 60 ? [x, y] : null; }, 1.4, 2.6, '#fff', .95));
  return s;
}

/* inside-left: a tiny steaming cocoa mug, a scatter of marshmallows and a carrot "signature" */
function snowmanInside() {
  const r = rng(88); let s = '';
  const big = c => `<g transform="translate(-150 -230) scale(1.6)">${c}</g>`;
  s += L(2, snowDots(r, 12, () => [30 + r() * 240, 30 + r() * 320], .9, 1.8, '#d3dff6', .9));
  // little mug, lower right
  s += L(3, big(`<path d="M222 318 Q234 317 234 327 Q234 337 222 336" stroke="#e9a19a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M190 314 L224 314 L222 340 Q221 345 216 345 L198 345 Q193 345 192 340Z" fill="#f0a49c"/>
    <path d="M207 330 c-2 -4 -8 -2 -5 3 l5 4 l5 -4 c3 -5 -3 -7 -5 -3Z" fill="#fdf3ec"/>
    <ellipse cx="207" cy="315" rx="17" ry="3.4" fill="#c49a84"/>`));
  // steam that curls into a heart
  s += L(2, big(`<path d="M200 306 Q194 296 202 288 Q210 280 204 270 M214 306 Q220 294 212 286 Q206 278 214 268" stroke="#d9e3ee" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M209 262 c-3 -6 -11 -2 -7 4 l7 6 l7 -6 c4 -6 -4 -10 -7 -4Z" fill="#f6c3cf"/>`));
  // marshmallows tumbling down from the top left, uneven spacing and tilt
  [[58, 62, -14], [84, 80, 22], [70, 104, 5], [104, 118, -30], [92, 146, 12], [126, 170, -8]].forEach(([x, y, a], i) => {
    s += L(3, `<rect x="${x - 7.5}" y="${y - 6.5}" width="15" height="13" rx="3.6" transform="rotate(${a} ${x} ${y})" fill="${i % 3 === 1 ? '#fde3ea' : '#fbf5ee'}"/>`);
  });
  // a small carrot and a twig, like a snowman's "signature"
  s += L(3, `<g transform="translate(62 336) rotate(-16) scale(1.6)"><path d="M0 -4 Q18 -2 32 0 Q18 3 0 4 Q-3 0 0 -4Z" fill="#f2a46a"/>
    <path d="M-2 -2 q-6 -5 -8 -2 M-2 0 q-7 0 -8 3" stroke="#6aa36a" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`);
  return s;
}

/* live: blinking coal eyes, curling steam, a wobbly pompom; hovering the mug makes him blush and the cocoa steam harder */
const SNOWMANLIVE = (() => {
  const lid = t => { const P = 4.1, n = Math.floor(t / P), u = t - n * P;
    const one = v => v < 0 || v > .2 ? 0 : Math.sin(Math.PI * v / .2);
    return Math.max(one(u - 2.2), n % 3 === 1 ? one(u - 2.55) : 0); };
  let warm = 0, warmT = 0;
  function eyes(c, t) {
    const k = lid(t);
    for (const [x, y] of SNOWMAN.eyes) {
      if (k > .7) { c.strokeStyle = '#2b2424'; c.lineWidth = 1.7; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 3.4, y); c.quadraticCurveTo(x, y + 2.2, x + 3.4, y); c.stroke(); }
      else { c.fillStyle = '#2b2424'; c.beginPath(); c.ellipse(x, y, 3.2, 3.5 * (1 - k) + .3, 0, 0, 6.283); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 1.1, y - 1.3, .9 * (1 - k), 0, 6.283); c.fill(); }
    }
  }
  function steam(c, t) {
    const [mx, my] = SNOWMAN.mug, n = 4, P = 3.2;
    c.save(); c.filter = 'blur(1.1px)'; c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const u = (t / P + i / n) % 1, x0 = mx - 9 + i * 6, rise = 34 + warm * 14;
      c.globalAlpha = (.42 + .25 * warm) * Math.sin(Math.PI * u);
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        const v = k / 10, y = my - 6 - (u * .6 + v * .4) * rise, x = x0 + Math.sin(v * 5 + t * 1.6 + i * 1.7) * (2 + v * 4);
        pts.push([x, y]);
      }
      for (const [col, w, dx] of [['#9fb3c9', 3.4 + warm, .8], ['#ffffff', 2.6 + warm, 0]]) {
        c.strokeStyle = col; c.lineWidth = w; c.beginPath();
        pts.forEach(([x, y], k) => k ? c.lineTo(x + dx, y + dx) : c.moveTo(x + dx, y + dx)); c.stroke();
      }
    }
    c.restore();
  }
  function blush(c) {
    if (warm < .02) return;
    c.save(); c.globalAlpha = .45 * warm; c.fillStyle = '#f48aa0'; c.filter = 'blur(1.5px)';
    for (const [x, y] of [[131, 168], [170, 174]]) { c.beginPath(); c.ellipse(x, y, 7, 4.4, 0, 0, 6.283); c.fill(); }
    c.restore();
  }
  return {
    warps: t => [
      // the pompom bobs on the hat tip, a little bounce then a rest
      [1, .09 * Math.sin(t * 2.4) * (.6 + .4 * Math.sin(t * .7)), 0, 0, SNOWMAN.pom[0], SNOWMAN.pom[1], 16, 16, SNOWMAN.hatTip[0], SNOWMAN.hatTip[1], 0, 0],
    ],
    fx(fx, sun, t, dt, idle) {
      if (idle) warmT = Math.max(0, Math.sin(t * .5)) ** 2;
      warm += (warmT - warm) * Math.min(1, dt * 3);
      steam(fx, t); blush(fx); eyes(fx, t);
    },
    pointer(x, y) { warmT = Math.hypot(x - 150, y - 236) < 55 ? 1 : 0; },
    leave() { warmT = 0; },
  };
})();

CARD_DESIGNS.snowman = {
  name: 'Cocoa snowman', to: 'Ellie', from: 'Ben',
  msg: 'You melt my heart! Sending cocoa-warm hugs, marshmallow dreams and a snow-merry Christmas to you.',
  art: snowmanArt,
  inside: snowmanInside,
  overlay: cv => new Snowfall(cv, ['#ffffff', '#eef4fb'], 90, 1, 2.6, 7, { flakes: .3, twinkle: .3 }),
  live: {
    warps: t => SNOWMANLIVE.warps(t),
    fx: (fx, sun, t, dt, idle) => SNOWMANLIVE.fx(fx, sun, t, dt, idle),
    pointer: (x, y) => SNOWMANLIVE.pointer(x, y),
    leave: () => SNOWMANLIVE.leave(),
  },
};
