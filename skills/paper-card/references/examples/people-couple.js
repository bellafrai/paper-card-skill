/* Teddy date: a couple leaning in for a hug - she waves, he holds a gift - while a giant
   teddy bear in a santa hat peeks over the balcony behind them (from a selfie in a bright mall). */

const PHOTO2 = {
  himEyes: [[175, 168], [197, 168]].map(([x, y]) => { const a = -6 * Math.PI / 180, dx = x - 186, dy = y - 208; return [186 + dx * Math.cos(a) - dy * Math.sin(a), 208 + dx * Math.sin(a) + dy * Math.cos(a)]; }),
  gift: [152, 268],          // centre of the shared gift (hover target, hearts rise from here)
  pom: [262, 46],            // teddy's santa-hat pompom
  hatTip: [252, 58],
};

function photo2Art() {
  const r = rng(202);
  const limb = (d, w, col) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const inEll = (cx, cy, rx, ry) => () => { const a = r() * 6.283, d = Math.sqrt(r()); return [cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry]; };
  let s = `<defs>
    <filter id="photo2Shadow" filterUnits="userSpaceOnUse" x="0" y="0" width="300" height="400"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="photo2Wash" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="5" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feGaussianBlur in="d" stdDeviation="1.4"/>
    </filter>
  </defs>`;

  // ---- background: warm cream wall with a glowing wash, a pale-blue snowy glass window on the left ----
  s += L(1, `<rect x="9" y="9" width="282" height="382" rx="3" fill="#f7e9da"/>
    <g filter="url(#photo2Wash)"><ellipse cx="200" cy="150" rx="120" ry="90" fill="#fbdccb" opacity=".8"/>
      <ellipse cx="150" cy="250" rx="150" ry="60" fill="#f9e4cf" opacity=".9"/></g>
    <g clip-path="url(#insetClip)">${marks(r, 30, () => [14 + r() * 272, 14 + r() * 260], '#f1dcc6', 18, 4, -8, .55)}</g>`);
  s += L(2, `<path d="M9 9 L92 9 Q80 120 70 240 L9 240Z" fill="#cfe0f0"/>
    <path d="M30 9 L24 240 M56 9 L46 240 M9 70 L84 64 M9 140 L77 134 M9 200 L72 196" stroke="#b7cde3" stroke-width="1.6" fill="none"/>
    ${marks(r, 14, () => [14 + r() * 60, 16 + r() * 210], '#dde9f5', 14, 4, -10, .7)}`);
  // fairy-light garland swooping across the top
  s += L(3, `<path d="M9 30 Q80 62 150 36 T291 40" stroke="#6f8a62" stroke-width="1.6" fill="none"/>
    ${[18, 44, 70, 96, 122, 150, 178, 206, 234, 262, 284].map((x, i) => {
      const y = x < 150 ? 30 + Math.sin((x - 9) / 141 * Math.PI) * 24 - (x - 9) / 141 * 4 : 36 + Math.sin((x - 150) / 141 * Math.PI) * -10 + (x - 150) / 141 * 4;
      return `<ellipse cx="${x}" cy="${y + 5}" rx="3" ry="4" fill="${['#e8b545', '#e2544a', '#7fb3d8', '#f4a8c0'][i % 4]}"/>`; }).join('')}`);

  // ---- the giant teddy on the balcony, upper right, in a santa hat ----
  s += L(3, `<rect x="168" y="118" width="123" height="16" fill="#fbf7f0"/>
    <path d="M168 118 L291 118" stroke="#d9cdbd" stroke-width="2"/>`);
  s += L(2, `<ellipse cx="236" cy="112" rx="34" ry="26" fill="#e2b98a"/>
    <circle cx="211" cy="58" r="10" fill="#e2b98a"/><circle cx="211" cy="58" r="5" fill="#f2d3ad"/>
    <circle cx="261" cy="58" r="10" fill="#e2b98a"/><circle cx="261" cy="58" r="5" fill="#f2d3ad"/>
    <circle cx="236" cy="78" r="26" fill="#e7c094"/>
    ${marks(r, 16, inEll(236, 80, 20, 18), '#d6a874', 6, 2, 80, .7)}
    <ellipse cx="236" cy="88" rx="10" ry="7.5" fill="#f5dcbd"/>
    <ellipse cx="236" cy="84" rx="3.6" ry="2.6" fill="#6b4632"/>
    <path d="M232 91 q4 3 8 0" stroke="#6b4632" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <circle cx="226" cy="76" r="2.4" fill="#4a3426"/><circle cx="246" cy="76" r="2.4" fill="#4a3426"/>
    <ellipse cx="220" cy="86" rx="4" ry="2.6" fill="#f4a8b0" opacity=".75"/><ellipse cx="252" cy="86" rx="4" ry="2.6" fill="#f4a8b0" opacity=".75"/>
    <path d="M206 116 Q196 100 204 92" stroke="#e2b98a" stroke-width="11" fill="none" stroke-linecap="round"/>`);
  s += L(3, `<path d="M212 62 Q222 34 252 36 Q262 44 258 60 Q236 52 212 62Z" fill="#d94b42"/>
    <path d="M209 64 Q236 52 262 62 Q264 68 260 71 Q236 62 211 72 Q206 68 209 64Z" fill="#fbf5ee"/>`);
  s += L(4, `<circle cx="${PHOTO2.pom[0]}" cy="${PHOTO2.pom[1]}" r="6" fill="#fbf5ee"/>`);
  s += L(4, `<rect x="168" y="124" width="123" height="10" fill="#f3ece2"/>
    <path d="M168 124 L291 124" stroke="#cfc3b2" stroke-width="1.4"/>
    ${[180, 204, 228, 252, 276].map(x => `<path d="M${x} 124 l0 10" stroke="#d9cdbd" stroke-width="1.4"/>`).join('')}`);

  // ---- floor ----
  s += L(3, `<path d="M9 300 Q100 288 170 296 T291 292 L291 388 Q291 391 288 391 L12 391 Q9 391 9 388Z" fill="#efe3d4"/>
    <g clip-path="url(#insetClip)">${marks(r, 26, () => [14 + r() * 272, 304 + r() * 80], '#e4d4c1', 22, 4, 2, .7)}</g>`);

  // ======== the couple: cute little bodies, leaning in, one shared scarf, a gift held together ========
  const HER = { cx: 116, cy: 178, piv: [116, 214], rot: 6 }, HIM = { cx: 186, cy: 170, piv: [186, 208], rot: -6 };
  const tilt = (o, inner) => `<g transform="rotate(${o.rot} ${o.piv[0]} ${o.piv[1]})">${inner}</g>`;
  const face = (cx, cy, rx, ry, col) => `<path d="M${cx - rx} ${cy - 2} Q${cx - rx} ${cy - ry} ${cx} ${cy - ry} Q${cx + rx} ${cy - ry} ${cx + rx} ${cy - 2} Q${cx + rx - 1} ${cy + ry * .75} ${cx} ${cy + ry} Q${cx - rx + 1} ${cy + ry * .75} ${cx - rx} ${cy - 2}Z" fill="${col}"/>`;
  const boot = (x, y, dir, col) => `<path d="M${x - 10} ${y - 18} L${x + 10} ${y - 18} L${x + 11} ${y - 6} Q${x + 11 + dir * 8} ${y - 6} ${x + 11 + dir * 9} ${y - 1} Q${x + 10 + dir * 9} ${y + 1} ${x} ${y + 1} L${x - 11} ${y + 1} Q${x - 13} ${y - 2} ${x - 11} ${y - 7}Z" transform="${dir < 0 ? `translate(${2 * x} 0) scale(-1 1)` : ''}" fill="${col}"/>
    <path d="M${x - 10} ${y - 15} L${x + 10} ${y - 15}" stroke="#fff" stroke-width="1.4" opacity=".25"/>`;
  const mitt = (x, y, col, ang = 0) => `<g transform="rotate(${ang} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="6.4" ry="7.2" fill="${col}"/><ellipse cx="${x - 5.2}" cy="${y - 1}" rx="2.5" ry="3.4" fill="${col}"/></g>`;
  s += `<g filter="url(#photo2Shadow)" opacity=".5"><ellipse cx="152" cy="373" rx="88" ry="7" fill="#c4ae98"/></g>`;

  // ---- HER (left) ----
  s += L(5, tilt(HER, `<path d="M84 172 Q80 138 116 138 Q152 138 148 172 L154 262 Q116 270 78 262Z" fill="#553627"/>`));
  s += L(5, `${limb('M88 220 Q80 246 80 272', 14, '#efe6bf')}${limb('M88 220 Q81 246 81 270', 11, '#f7efcb')}${mitt(81, 279, '#f7dccc', 8)}`);
  s += L(5, `<path d="M94 296 L114 296 L113 354 L95 354Z" fill="#8ea6c8"/><path d="M118 296 L138 296 L137 354 L119 354Z" fill="#8ea6c8"/>`);
  s += L(6, `${boot(104, 371, -1, '#8a5a44')}${boot(128, 371, 1, '#8a5a44')}`);
  s += L(6, `<rect x="109" y="204" width="14" height="12" fill="#f2cfbb"/>
    <path d="M90 214 Q116 206 142 214 Q152 219 152 236 L155 298 Q116 305 79 298 L82 236 Q82 219 90 214Z" fill="#f7efcb"/>
    ${marks(r, 14, () => [88 + r() * 58, 226 + r() * 66], '#fcf7e2', 10, 2.4, 95, .7)}
    <path d="M80 292 Q116 299 154 292 L155 299 Q116 306 79 299Z" fill="#ebe1b6"/>
    <path d="M116 222 L116 300" stroke="#e0d4a6" stroke-width="1.6"/>`);
  // her head: round cute face, laughing ^ ^ eyes, open smile
  s += L(7, tilt(HER, `${face(HER.cx, HER.cy, 31, 32, '#f8ddcd')}
    <ellipse cx="100" cy="190" rx="5.6" ry="3.6" fill="#f4a0aa" opacity=".85"/><ellipse cx="132" cy="190" rx="5.6" ry="3.6" fill="#f4a0aa" opacity=".85"/>
    <path d="M100 180 q5.5 -6.5 11 0 M121 180 q5.5 -6.5 11 0" stroke="#3a2622" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M116 184 q1.2 1.8 -.4 2.6" stroke="#dba28d" stroke-width="1.1" fill="none" stroke-linecap="round"/>
    <path d="M107 191 Q116 189.6 125 191 Q123 201 116 201 Q109 201 107 191Z" fill="#d86f74"/>
    <path d="M108.4 191.4 Q116 190.4 123.6 191.4 L123 193.4 Q116 192.8 109 193.4Z" fill="#fbf3ec"/>
    <path d="M111 198.6 Q116 195.6 121 198.6 Q116 201 111 198.6Z" fill="#f29aa0"/>`));
  s += L(8, tilt(HER, `<g transform="translate(2 30)"><path d="M82 160 Q76 110 114 110 Q152 112 146 160 Q143 144 134 134 Q118 132 104 124 Q94 134 88 146 Q85 152 82 160Z" fill="#553627"/>
    <path d="M83 150 Q78 196 84 236 L96 236 Q91 196 92 156Z" fill="#553627"/>
    <path d="M145 150 Q150 196 146 232 L134 232 Q137 196 136 158Z" fill="#553627"/>
    <path d="M100 118 Q116 116 132 124 M92 128 Q100 120 112 120 M86 162 Q82 200 89 230 M141 162 Q145 200 140 228" stroke="#7a5442" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>`));

  // ---- HIM (right) ----
  s += L(9, `${limb('M214 214 Q224 244 224 270', 14, '#868c8e')}${limb('M214 214 Q223 244 223 268', 11, '#949a9c')}${mitt(223, 277, '#f3d0bc', -8)}`);
  s += L(9, `<path d="M164 296 L184 296 L183 354 L165 354Z" fill="#4b5674"/><path d="M188 296 L208 296 L207 354 L189 354Z" fill="#4b5674"/>`);
  s += L(10, `${boot(174, 371, -1, '#4a3a34')}${boot(198, 371, 1, '#4a3a34')}`);
  s += L(10, `<rect x="179" y="198" width="14" height="14" fill="#f0cdb8"/>
    <path d="M160 208 Q186 200 212 208 Q222 213 222 230 L222 298 Q186 305 151 298 L152 230 Q152 213 160 208Z" fill="#949a9c"/>
    ${marks(r, 14, () => [158 + r() * 58, 222 + r() * 70], '#a6abad', 10, 2.4, 95, .65)}
    <path d="M151 292 Q186 299 222 292" stroke="#868c8e" stroke-width="2" fill="none"/>`);
  // his head: round face, big shiny eyes (drawn live so they blink), soft brows, small smile, rosy cheeks
  s += L(11, tilt(HIM, `<ellipse cx="156" cy="176" rx="4" ry="5.5" fill="#f0c9b4"/><ellipse cx="216" cy="176" rx="4" ry="5.5" fill="#f0c9b4"/>
    ${face(HIM.cx, HIM.cy, 30, 31, '#f6d7c4')}
    <ellipse cx="170" cy="182" rx="5.6" ry="3.6" fill="#f4a0aa" opacity=".85"/><ellipse cx="202" cy="182" rx="5.6" ry="3.6" fill="#f4a0aa" opacity=".85"/>
    <path d="M169 157 q6 -3 11 -.6 M192 156.4 q5 -2.4 11 .6" stroke="#33251f" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M186 175 q1.4 2 -.4 3" stroke="#dba28d" stroke-width="1.2" fill="none" stroke-linecap="round"/>
    <path d="M180 184 Q186 190 192 184" stroke="#c6585e" stroke-width="1.8" fill="none" stroke-linecap="round"/>`));
  s += L(12, tilt(HIM, `<g transform="translate(0 30)"><path d="M152 150 Q144 124 156 108 Q170 90 190 94 Q214 90 226 110 Q236 130 222 154 Q222 140 216 130 Q204 124 191 118 L187 125 L183 118 Q168 124 158 132 Q154 140 152 150Z" fill="#33251f"/>
    <circle cx="153" cy="128" r="7" fill="#33251f"/><circle cx="221" cy="126" r="8" fill="#33251f"/><circle cx="151" cy="140" r="5" fill="#33251f"/><circle cx="223" cy="140" r="5.4" fill="#33251f"/>
    <path d="M166 102 Q156 112 158 128 M184 98 Q176 108 170 120 M192 98 Q200 108 206 120 M210 100 Q222 110 220 128" stroke="#56423a" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`));

  // near arms reaching in to hold the gift together
  s += L(14, `${limb('M142 220 Q148 246 140 266', 14, '#efe6bf')}${limb('M142 220 Q147 246 140 265', 11, '#f7efcb')}
    ${limb('M160 216 Q154 244 164 266', 14, '#868c8e')}${limb('M160 216 Q155 244 164 265', 11, '#949a9c')}`);
  // the shared red scarf wrapped round both necks, knotted between them, tails hanging
  s += L(15, `<path d="M94 212 Q118 222 150 214 Q180 206 210 206 L212 216 Q182 216 152 224 Q118 232 92 222Z" fill="#d94b42"/>
    ${[100, 110, 120, 130, 160, 172, 184, 196, 206].map(x => `<path d="M${x} ${x < 150 ? 216 + (x - 94) * .05 : 211} l1 7" stroke="#ec7a6e" stroke-width="1.3" stroke-linecap="round"/>`).join('')}
    <path d="M146 220 L141 252 L150 252 L152 222Z" fill="#cf4139"/><path d="M152 220 L158 248 L166 246 L157 218Z" fill="#d94b42"/>
    <path d="M141 252 l0 4 M144 252 l0 4 M147 252 l0 4 M158 248 l.6 4 M161.6 247 l.6 4 M164.6 246.4 l.6 4" stroke="#d94b42" stroke-width="1.4" stroke-linecap="round"/>
    <ellipse cx="151" cy="218" rx="7" ry="6" fill="#e15449"/>`);
  s += gift(133, 252, 38, 32, '#f4a8c0', '#e8b545', 14, '#e8b545');
  s += L(18, `${mitt(136, 272, '#f7dccc', -10)}${mitt(168, 272, '#f3d0bc', 190)}`);

  s += L(2, snowDots(r, 14, () => [14 + r() * 62, 16 + r() * 214], 1.2, 2.4, '#fff', .95));
  return s;
}

/* inside-left: a tiny teddy face in a santa hat, a loose ribbon heart and a few sparkles */
function photo2Inside() {
  const r = rng(91); let s = '';
  s += L(2, snowDots(r, 12, () => [30 + r() * 240, 30 + r() * 320], .9, 1.8, '#ecd9c6', .9));
  s += L(3, `<g transform="translate(200 300)">
    <circle cx="-16" cy="-18" r="8" fill="#ecc9a2"/><circle cx="16" cy="-18" r="8" fill="#ecc9a2"/>
    <circle cx="0" cy="0" r="22" fill="#f0d0aa"/><ellipse cx="0" cy="8" rx="8" ry="6" fill="#f8e4cc"/>
    <ellipse cx="0" cy="5" rx="3" ry="2.2" fill="#8a6650"/>
    <circle cx="-8" cy="-3" r="2" fill="#6b5040"/><circle cx="8" cy="-3" r="2" fill="#6b5040"/>
    <path d="M-20 -16 Q-6 -40 16 -34 Q22 -26 20 -16 Q0 -22 -20 -16Z" fill="#f0a49c"/>
    <path d="M-22 -14 Q0 -24 22 -14 L21 -9 Q0 -18 -21 -9Z" fill="#fbf5ee"/>
    <circle cx="20" cy="-36" r="5" fill="#fbf5ee"/></g>`);
  s += L(2, `<path d="M70 120 C60 100 90 92 92 112 C94 92 124 100 114 120 L92 142Z" fill="none" stroke="#f3b3ab" stroke-width="3" stroke-linejoin="round"/>
    <path d="M92 142 Q100 170 84 196" stroke="#f3b3ab" stroke-width="2.4" fill="none" stroke-linecap="round"/>`);
  return s;
}

/* live: he blinks, the teddy's pompom bobs, the fairy lights twinkle; hover the gift and little hearts rise */
const PHOTO2LIVE = (() => {
  const lid = t => { const P = 3.9, n = Math.floor(t / P), u = t - n * P;
    const one = v => v < 0 || v > .2 ? 0 : Math.sin(Math.PI * v / .2);
    return Math.max(one(u - 2.4), n % 3 === 2 ? one(u - 2.75) : 0); };
  function eyes(c, t) {
    const k = lid(t);
    for (const [x, y] of PHOTO2.himEyes) {
      if (k > .7) { c.strokeStyle = '#2b2424'; c.lineWidth = 1.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 4.5, y); c.quadraticCurveTo(x, y + 2.6, x + 4.5, y); c.stroke(); }
      else { c.fillStyle = '#2b2424'; c.beginPath(); c.ellipse(x, y, 4.8, 5.6 * (1 - k) + .3, -.12, 0, 6.283); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(x + 1.5, y - 1.8, 1.4 * (1 - k), 0, 6.283); c.fill(); c.beginPath(); c.arc(x - 1.4, y + 2, .6 * (1 - k), 0, 6.283); c.fill(); }
    }
  }
  let love = 0, loveT = 0;
  function hearts(c, t) {
    const [gx, gy] = PHOTO2.gift, n = 5, P = 2.8;
    c.save();
    for (let i = 0; i < n; i++) {
      const u = (t / P + i / n) % 1, x = gx - 16 + i * 8 + Math.sin(u * 6 + i) * 5, y = gy - 22 - u * 60, s = 3 + 2 * Math.sin(Math.PI * u);
      c.globalAlpha = love * Math.sin(Math.PI * u) * .9; c.fillStyle = i % 2 ? '#f48aa0' : '#e2544a';
      c.beginPath(); c.moveTo(x, y + s); c.bezierCurveTo(x - s * 1.6, y - s * .2, x - s * .6, y - s * 1.4, x, y - s * .4);
      c.bezierCurveTo(x + s * .6, y - s * 1.4, x + s * 1.6, y - s * .2, x, y + s); c.fill();
    }
    c.restore();
  }
  function twinkle(c, t) {
    c.save(); c.filter = 'blur(2px)';
    [18, 70, 122, 178, 234, 284].forEach((x, i) => {
      const y = x < 150 ? 35 + Math.sin((x - 9) / 141 * Math.PI) * 24 - (x - 9) / 141 * 4 : 41 + Math.sin((x - 150) / 141 * Math.PI) * -10 + (x - 150) / 141 * 4;
      c.globalAlpha = .35 * Math.max(0, Math.sin(t * 2 + i * 1.9)); c.fillStyle = '#fff4c8';
      c.beginPath(); c.arc(x, y, 6, 0, 6.283); c.fill();
    });
    c.restore();
  }
  return {
    warps: t => [
      [1, .1 * Math.sin(t * 2.2) * (.6 + .4 * Math.sin(t * .6)), 0, 0, PHOTO2.pom[0], PHOTO2.pom[1], 12, 12, PHOTO2.hatTip[0], PHOTO2.hatTip[1], 0, 0],
    ],
    fx(fx, sun, t, dt, idle) {
      if (idle) loveT = Math.max(0, Math.sin(t * .55)) ** 2;
      love += (loveT - love) * Math.min(1, dt * 3);
      twinkle(fx, t); hearts(fx, t); eyes(fx, t);
    },
    pointer(x, y) { loveT = Math.hypot(x - PHOTO2.gift[0], y - PHOTO2.gift[1]) < 50 ? 1 : 0; },
    leave() { loveT = 0; },
  };
})();

CARD_DESIGNS.photo2 = {
  name: 'Teddy date', to: 'You', from: 'Me',
  msg: 'Life is beary sweet with you! One scarf, two smiles and a giant teddy cheering us on. Merry Christmas!',
  art: photo2Art,
  inside: photo2Inside,
  overlay: cv => new Snowfall(cv, ['#ffffff', '#fff6ea'], 60, 1, 2.4, 7, { flakes: .25, twinkle: .4 }),
  live: {
    warps: t => PHOTO2LIVE.warps(t),
    fx: (fx, sun, t, dt, idle) => PHOTO2LIVE.fx(fx, sun, t, dt, idle),
    pointer: (x, y) => PHOTO2LIVE.pointer(x, y),
    leave: () => PHOTO2LIVE.leave(),
  },
};
