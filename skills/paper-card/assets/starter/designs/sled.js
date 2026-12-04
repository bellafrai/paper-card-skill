/* Sled walk: girl with gifts, her pup and the sled.
   Loaded after card-engine.js (shared helpers, LitSurface, Snowfall, Particles...) and before card-scene.js.
   See designs/README.md for the shape of a design entry. */
/* ================= design 2: girl, sled & pup ================= */
const SLED = {
  shoulder: [230, 322],      // the pup's near front leg pivots here, inside the chest (drawn live, it paws at the sled)
};
const sledLimb = (d, w, col) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// the pup's near front leg, on its own (rasterized once, drawn rotated on the fx canvas)
function sledPupLeg() {
  // rounded top centred on the shoulder pivot, so the leg stays tucked into the chest at every angle
  return L(9, `<path d="M224.6 322 A5.4 5.4 0 0 1 235.4 322 L235.8 334 Q231 336.2 226.2 334Z" fill="#ebbd93"/>
    <path d="M233.6 324 Q234 329 233.4 333" stroke="#dcaa80" stroke-width="1.1" fill="none" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="231" cy="337.5" rx="6.2" ry="3.2" fill="#f5d6b8"/>
    <path d="M228.5 338.6 l0 -1.6 M231 339 l0 -1.8 M233.5 338.6 l0 -1.6" stroke="#d9a982" stroke-width=".9" stroke-linecap="round"/>`);
}
// the shoulder itself: a chest-coloured disc over the leg's top, drawn without a shadow so no seam shows
function sledPupShoulder() {
  return L(9, `<circle cx="230" cy="322" r="5.6" fill="#ebbd93"/>`);
}
function girlSled() {
  const r = rng(23);
  let s = '';
  s += L(1, `<rect x="9" y="9" width="282" height="230" rx="3" fill="#b9d2d8"/>
    ${marks(r, 40, () => [14 + r() * 272, 14 + r() * 180], '#c9dee2', 20, 5, -8, .6)}`);
  s += L(2, `<g clip-path="url(#insetClip)">${pine(26, 190, 70, '#2f4d3d')}${pine(70, 184, 42, '#38604a')}${pine(240, 184, 50, '#2f4d3d')}${pine(282, 192, 74, '#284535')}</g>`);
  s += L(3, `<path d="M9 178 Q60 166 120 174 T240 170 T291 176 L291 388 Q291 391 288 391 L12 391 Q9 391 9 388Z" fill="#f8f6f1"/>
    ${marks(r, 30, () => [14 + r() * 272, 186 + r() * 200], '#e6ebeb', 24, 4, 2, .7)}`);
  // soft shadows on the snow: under both boots and under the sled
  s += `<g filter="url(#soft)" opacity=".55">
      <ellipse cx="112" cy="343" rx="24" ry="4" fill="#b9c8cf"/>
      <ellipse cx="166" cy="340" rx="24" ry="4" fill="#b9c8cf"/>
      <ellipse cx="246" cy="358" rx="50" ry="4.5" fill="#b9c8cf"/></g>`;
  // ---- the girl, back to front ----
  // trousers: both legs the same soft blue (far leg a touch darker), plain
  s += L(5, `<path d="M128 220 L156 218 L176 324 L151 327 Z" fill="#97b0c6"/>
    <path d="M141 230 L163 322" stroke="#86a0b6" stroke-width="1.4" opacity=".7"/>`);
  s += L(6, `<path d="M150 320 L176 318 Q187 324 189 334 Q189 339 184 339 L148 340 Q145 330 150 320Z" fill="#5c3728"/>
    <path d="M148 336.5 L188 335.5" stroke="#3f2419" stroke-width="2.2" stroke-linecap="round"/>`);
  // far arm (her left), reaching forward to the leash, behind the coat
  s += L(6, `${sledLimb('M148 122 Q166 150 178 190', 13, '#6b7840')}`);
  s += L(7, `<path d="M110 220 L142 222 L122 330 L95 328 Z" fill="#a6bfd2"/>
    <path d="M124 232 L110 322" stroke="#93adc2" stroke-width="1.4" opacity=".7"/>`);
  s += L(8, `<path d="M94 324 L121 326 Q133 330 136 338 Q136 343 131 343 L92 344 Q89 334 94 324Z" fill="#6e4434"/>
    <path d="M92 340.5 L135 339.5" stroke="#4a2b20" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M108 112 Q94 170 92 238 Q128 246 164 238 Q160 170 156 112 Q132 102 108 112Z" fill="#7d8a4c"/>
    ${marks(r, 34, () => [98 + r() * 60, 118 + r() * 116], '#97a561', 10, 2.4, 95, .7)}
    <path d="M140 124 Q138 180 142 240" stroke="#5f6c37" stroke-width="1.8" fill="none"/>
    <circle cx="145" cy="150" r="2.4" fill="#454d26"/><circle cx="145" cy="174" r="2.4" fill="#454d26"/><circle cx="145" cy="198" r="2.4" fill="#454d26"/>
    <path d="M94 226 Q128 234 163 226" stroke="#6b7840" stroke-width="1.6" fill="none" opacity=".8"/>`);
  // satchel on the near hip, strap over the near shoulder
  s += L(9, `<path d="M118 114 Q136 148 150 175" stroke="#7a4b3a" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M132 176 Q149 172 167 176 L164 214 Q148 218 131 214Z" fill="url(#gingham)"/>
    <path d="M132 176 Q149 172 167 176 L166 189 Q149 186 132 189Z" fill="#c8504a"/>
    <circle cx="149" cy="189" r="2.2" fill="#f2c230"/>
    <rect x="133" y="90" width="12" height="16" fill="#f1cfbb"/>`);
  // leash: a loop round the mitten, then down to the pup's collar
  s += L(9, `<path d="M187 198 Q206 262 229 309" stroke="#9b5a3a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M181 190 Q186 181 192 188 Q195 196 188 200" stroke="#9b5a3a" stroke-width="1.8" fill="none" stroke-linecap="round"/>`);
  // the leash hand: knitted cuff + mitten fist closed round the leash, thumb over the top
  s += L(10, `<path d="M172 186 Q180 181 186 188 L182 194 Q176 190 170 192Z" fill="#f3ece0"/>
    <path d="M174 187 l-1 4 M177 186 l-.5 4.4 M180 186.5 l0 4.4 M183 188 l-.6 4" stroke="#d9cdb8" stroke-width=".9" stroke-linecap="round"/>
    <path d="M181 193 Q182 186 189 188 Q197 191 195 200 Q193 207 185 205 Q179 203 181 193Z" fill="#4472bb"/>
    <path d="M186 198 Q190 199 193 197 M185 201.5 Q189 203 192.5 201" stroke="#2f5592" stroke-width="1" fill="none" stroke-linecap="round"/>
    <path d="M184 190 Q189 184 193 189 Q190 192 186 193Z" fill="#5583c9"/>`);
  // face
  s += L(10, `<ellipse cx="143" cy="76" rx="16" ry="18" fill="#f7dccc"/>
    <ellipse cx="154" cy="82" rx="4" ry="2.8" fill="#f4a8b0" opacity=".85"/>
    <ellipse cx="141" cy="83" rx="3.4" ry="2.4" fill="#f4a8b0" opacity=".7"/>
    <path d="M141 74 q2.2 1.8 4.4 0 M150 73 q2.4 2 4.8 0" stroke="#4a2e26" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M157 76 q1.6 2.4 -0.6 3.6" stroke="#dba28d" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <path d="M147 87 q2.5 2 5 0" stroke="#d07276" stroke-width="1.4" fill="none" stroke-linecap="round"/>`);
  s += L(11, `<path d="M128 70 Q126 52 146 52 Q164 54 161 68 Q152 60 142 64 Q136 76 138 96 Q136 116 124 132 Q112 128 114 112 Q118 98 112 86 Q114 72 128 70Z" fill="#a0573a"/>
    <path d="M131 60 Q124 84 126 104 M136 66 Q130 92 120 120 M142 58 Q152 56 158 64" stroke="#c87448" stroke-width="1.8" fill="none" stroke-linecap="round"/>`);
  // holly sprig in her hair
  s += L(12, `<path d="M134 57 q-8 -6 -12 2 q6 1 12 -2Z" fill="#3c8a52"/><path d="M134 57 q4 -9 12 -6 q-4 5 -12 6Z" fill="#2f7a46"/>
    <circle cx="134" cy="58" r="2.6" fill="#d8423f"/>`);
  // scarf: a soft band draped round her neck, resting on the shoulders, two flat ends hanging loose down her chest
  s += L(12, `<path d="M147 112 Q155 134 154 156 L164 155 Q165 132 157 110Z" fill="#e97caf"/>
    <path d="M154.5 155 l-.5 6 M158.5 155 l0 6 M162.5 155 l.5 6" stroke="#e97caf" stroke-width="2" stroke-linecap="round"/>`);
  s += L(13, `<path d="M118 106 Q128 97 140 101 Q150 104 160 99 Q165 104 162 111 Q150 120 138 116 Q127 113 120 116 Q115 111 118 106Z" fill="#f387b8"/>
    ${marks(r, 9, () => [122 + r() * 36, 104 + r() * 8], '#fbbdd9', 6, 1.8, 12, .8)}
    <path d="M138 110 Q135 140 137 168 L149 168 Q147 140 150 110Z" fill="#f594c2"/>
    ${marks(r, 6, () => [139 + r() * 8, 120 + r() * 44], '#fbbdd9', 7, 1.8, 92, .8)}
    <path d="M138.5 168 l-.5 6 M142 168 l0 6 M145.5 168 l0 6 M148.5 168 l.5 6" stroke="#f594c2" stroke-width="2" stroke-linecap="round"/>`);
  // near arm (her right): upper arm down to the elbow, forearm bent up to hold the stack like a tray
  s += L(14, `${sledLimb('M116 116 Q109 138 106 160', 15, '#7d8a4c')}
    ${marks(r, 5, () => [106 + r() * 8, 124 + r() * 30], '#97a561', 7, 1.8, 100, .7)}`);
  s += L(15, `${sledLimb('M106 160 Q99 144 97 125', 13.5, '#5f6c37')}${sledLimb('M106 159 Q99 144 97 125', 11, '#88964f')}
    <path d="M101 160 Q106 167 111 158" stroke="#5f6c37" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M90.5 127 Q97 123 103.5 127 L103 132 Q97 129 91 132Z" fill="#6b7840"/>`);
  s += gift(84, 88, 34, 26, '#ec5636', '#f2c230', 15, '#f2c230');
  s += gift(89, 65, 28, 22, '#f6bccd', '#e04a5c', 18, '#e04a5c');
  s += gift(94, 46, 20, 17, '#fbe3ea', '#4f9a5a', 21, '#4f9a5a');
  // the tray hand: cuff, mitten palm-up under the bottom box, thumb wrapped up its near side
  s += L(19, `<path d="M92 121 Q97 118 102 121 L102 126 Q97 124 92 126Z" fill="#f3ece0"/>
    <path d="M94 121 l0 4 M97 120 l0 4.4 M100 121 l0 4" stroke="#d9cdb8" stroke-width=".9" stroke-linecap="round"/>
    <path d="M89 114 L113 114 Q115 119 109 121 Q101 124 93 122 Q87 120 89 114Z" fill="#4472bb"/>
    <path d="M95 118.5 Q103 120 110 117.5" stroke="#2f5592" stroke-width="1" fill="none" stroke-linecap="round"/>
    <path d="M87 118 Q83 111 84.5 104 Q87.5 101 90.5 104 Q90 111 92 117Z" fill="#5583c9"/>
    <path d="M86.5 106 Q88 104.5 89.5 106" stroke="#2f5592" stroke-width=".9" fill="none" stroke-linecap="round"/>`);
  // sled + pup
  s += L(5, `<path d="M206 356 Q192 356 194 344 Q196 336 204 339" stroke="#5a3a28" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M204 356 L288 356" stroke="#5a3a28" stroke-width="3" stroke-linecap="round"/>
    <path d="M216 346 l0 10 M240 346 l0 10 M264 346 l0 10" stroke="#5a3a28" stroke-width="2.5"/>`);
  s += L(6, `<rect x="204" y="336" width="84" height="10" rx="3" fill="#b5804f"/>
    <path d="M208 340 L284 340" stroke="#d6a06a" stroke-width="2" opacity=".8"/>`);
  s += L(7, `<path d="M266 314 Q291 300 284 276" stroke="#e8b98e" stroke-width="7" fill="none" stroke-linecap="round"/>`);
  // body, haunch and the far front leg (the near one is drawn live, see sledPupLeg)
  s += L(8, `<ellipse cx="252" cy="318" rx="27" ry="18" fill="#ebbd93"/>
    <ellipse cx="268" cy="330" rx="12" ry="9" fill="#e5b489"/>
    <rect x="238" y="320" width="8" height="18" rx="4" fill="#e3b287"/>
    <ellipse cx="243" cy="338" rx="6" ry="3" fill="#f5d6b8"/>`);
  s += L(9, `<path d="M234 300 Q252 294 272 302 L276 326 Q254 336 234 326Z" fill="#ec4c9f"/>
    <path d="M236 300 Q236 314 236 326" stroke="#33a070" stroke-width="4"/>
    ${marks(r, 10, () => [240 + r() * 32, 304 + r() * 18], '#f68dc3', 8, 2, 85, .8)}`);
  s += L(10, `<circle cx="224" cy="296" r="14" fill="#ebbd93"/>
    <ellipse cx="212" cy="302" rx="9" ry="6.5" fill="#f5d6b8"/>
    <ellipse cx="205" cy="299" rx="3" ry="2.4" fill="#2a1d18"/>
    <circle cx="220" cy="291" r="2" fill="#2a1d18"/>
    <ellipse cx="218" cy="298" rx="3" ry="2" fill="#f09aa2" opacity=".7"/>
    <path d="M214 306 q4 3 8 0" stroke="#7a4a32" stroke-width="1.4" fill="none"/>
    <path d="M216 307 Q224 312 233 309" stroke="#33a070" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="229" cy="310" r="1.8" fill="#f2c230"/>`);
  s += L(11, `<path d="M229 284 Q240 286 238 304 Q232 306 229 296Z" fill="#8f5838"/>`);
  s += gift(244, 282, 22, 20, '#f29044', '#90c7ea', 12, '#90c7ea');
  return s;
}

/* inside-left: a little trail of paw prints in the snow, leading to a bone tied with a bow */
function sledInside() {
  const paw = (x, y, a, c) => `<g transform="translate(${x} ${y}) rotate(${a})">
      <ellipse cx="0" cy="2" rx="4.6" ry="4" fill="${c}"/>
      <ellipse cx="-4.6" cy="-3.2" rx="1.8" ry="2.3" fill="${c}"/><ellipse cx="-1.6" cy="-5.6" rx="1.8" ry="2.4" fill="${c}"/>
      <ellipse cx="1.8" cy="-5.6" rx="1.8" ry="2.4" fill="${c}"/><ellipse cx="4.8" cy="-3.2" rx="1.8" ry="2.3" fill="${c}"/></g>`;
  let prints = '';
  // a meandering walk from the bottom left up toward the bone
  const path = [[52, 356], [74, 338], [70, 314], [94, 300], [92, 276], [118, 266], [118, 242], [144, 236], [146, 212], [172, 208]];
  path.forEach(([x, y], i) => { prints += paw(x, y, 40 + (i % 2 ? 12 : -8), i % 2 ? '#d8b49a' : '#cfa88c'); });
  const r = rng(77);
  const dots = snowDots(r, 14, () => [24 + r() * 250, 24 + r() * 340], .9, 1.8, '#c9dbe6', .9);
  const bone = `<g transform="translate(210 172) rotate(-18) scale(1.4)">
      <path d="M-18 -3 L18 -3 Q20 -11 26 -9 Q31 -6 27 -1 Q31 4 26 7 Q20 9 18 3 L-18 3 Q-20 9 -26 7 Q-31 4 -27 -1 Q-31 -6 -26 -9 Q-20 -11 -18 -3Z" fill="#f6eedd"/>
      <path d="M-16 1.5 L16 1.5" stroke="#e2d4ba" stroke-width="1.4" stroke-linecap="round"/></g>`;
  const bow = `<g transform="translate(208.6 172) rotate(-18) scale(1.4)">
      <path d="M-1.5 2 Q-5 10 -8 13 M1.5 2 Q5 10 9 12" stroke="#d8423f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="-7" cy="-3" rx="7" ry="4.4" transform="rotate(-24 -7 -3)" fill="#d8423f"/>
      <ellipse cx="7" cy="-3" rx="7" ry="4.4" transform="rotate(24 7 -3)" fill="#d8423f"/>
      <ellipse cx="-6" cy="-3" rx="3" ry="1.8" transform="rotate(-24 -6 -3)" fill="#3a2020" opacity=".16"/>
      <ellipse cx="6" cy="-3" rx="3" ry="1.8" transform="rotate(24 6 -3)" fill="#3a2020" opacity=".16"/>
      <circle cx="0" cy="-1" r="3" fill="#e85a52"/></g>`;
  // a small heart and a couple of holly leaves, sparse
  const holly = `<g transform="translate(236 98)"><path d="M0 0 q-9 -6 -14 2 q7 1 14 -2Z" fill="#3c8a52"/><path d="M0 0 q5 -10 14 -7 q-4 6 -14 7Z" fill="#2f7a46"/>
      <circle cx="-1" cy="1" r="2.6" fill="#d8423f"/><circle cx="2.4" cy="2.4" r="2.2" fill="#c93a38"/></g>`;
  return L(2, dots) + L(3, prints) + L(4, bone) + L(5, bow) + L(4, holly) + L(4, `<path d="M64 112 c-4 -6 -12 -2 -8 5 l8 8 l8 -8 c4 -7 -4 -11 -8 -5Z" fill="#f2a4ba"/>`);
}

/* ---- live: gift stack sways on her hand, the pup paws at the sled ---- */
let sledLegImg = null;
function sledLeg() {
  if (!sledLegImg) {
    sledLegImg = { img: null, sh: null };
    svgImage(DEFS_COLOR, 'none', sledPupLeg()).then(img => { sledLegImg.img = img; });
    svgImage(DEFS_COLOR, 'none', sledPupShoulder()).then(img => { sledLegImg.sh = img; });
  }
  return sledLegImg;
}
// pup's digging angle: three quick scratches, then a little rest (period 2.6 s); + = paw forward/up
function sledPaw(t) {
  const T = 2.6, u = ((t % T) + T) % T;
  if (u > 1.5) return 0;
  const k = u / .5, ph = k % 1;
  // lift quickly, then pull down and back (the scratch)
  const lift = ph < .4 ? Math.sin(ph / .4 * Math.PI / 2) : Math.cos((ph - .4) / .6 * Math.PI / 2);
  return .62 * lift * lift;
}
// the gift stack sways on her hand. Layer-aware slides (type 5) move only each box's own paper sheets,
// so her hair and scarf right behind the stack stay perfectly still (a rotate warp would drag them along).
function sledWarps(t) {
  const w = 2 * Math.PI / 3.2;
  const s1 = Math.sin(w * t) + .25 * Math.sin(2.3 * t + 1), s2 = Math.sin(w * t - .7), s3 = Math.sin(w * t - 1.4);
  const d1 = .35 * s1, d2 = d1 + .8 * s2, d3 = d2 + .9 * s3;   // each box rides on the one below
  return [
    [5, d3, 0, 0, 104, 49, 22, 19, 0, 0, 21, 23],   // top box (layers 21-23)
    [5, d2, 0, 0, 103, 72, 24, 17, 0, 0, 18, 20],   // middle box (18-20)
    [5, d1, 0, 0, 101, 99, 25, 15, 0, 0, 16, 17],                     // bottom box (16-17; 15 is shared with her forearm)
  ];
}
function sledFx(c, sun, t) {
  const { img, sh } = sledLeg(); if (!img || !sh) return;
  const a = sledPaw(t), [sx, sy] = SLED.shoulder;
  c.save();
  c.shadowColor = 'rgba(70,45,30,.28)'; c.shadowBlur = 2.5; c.shadowOffsetX = 1.2; c.shadowOffsetY = 1.6;
  c.translate(sx, sy); c.rotate(a); c.translate(-sx, -sy);
  c.drawImage(img, 0, 0, 300, 400);
  c.shadowColor = 'transparent';
  c.drawImage(sh, 0, 0, 300, 400);
  c.restore();
  // a few flecks of snow kicked up at the end of each scratch
  const T = 2.6, u = ((t % T) + T) % T;
  if (u < 1.6) {
    const ph = (u / .5) % 1, n = Math.floor(u / .5);
    if (ph > .45 && n < 3) {
      const e = (ph - .45) / .55, r = rng(31 + n);
      c.fillStyle = `rgba(255,255,255,${.95 * (1 - e)})`;
      for (let i = 0; i < 4; i++) {
        const vx = -4 - r() * 8, vy = -7 - r() * 6;
        c.beginPath(); c.arc(sx - 3 + vx * e, sy + 18 + vy * e + 14 * e * e, .9 + r() * .7, 0, 7); c.fill();
      }
    }
  }
}

CARD_DESIGNS.sled = {
  name: 'Sled walk', to: 'Grandma', from: 'Lily',
  msg: 'Gifts stacked high and a pup on a sled, we\'re snow-walking your way! Have a pawsitively merry Christmas!',
  art: girlSled,
  inside: sledInside,
  overlay: cv => new Snowfall(cv, '#ffffff', 80, 1.4, 3.2, 5),
  live: { warps: sledWarps, fx: sledFx },
};
