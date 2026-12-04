/* <Card name>: <one-line story of the picture>.
   Loaded after card-engine.js (shared helpers, LitSurface, Snowfall, Particles...) and before card-scene.js.
   See designs/README.md for the shape of a design entry.
   Copy to designs/<id>.js, replace XID / xid with the design id everywhere (all globals and SVG ids must be unique). */

/* Choose a motif and edit its position, colours and greeting. Set motif to null for the shared inside. */
const XID = {
  name: 'Card name',
  greeting: 'Sending you a little bundle of Christmas cheer.',
  motif: { kind: 'gift', x: 208, y: 318, size: 45, paper: '#f7c2d2', accent: '#e8b545' },
  eyes: [], // Add [x, y] for each open eye that should blink.
};

function xidMotif(x, y, size, layer) {
  const { kind, paper, accent } = XID.motif;
  if (kind === 'gift') return gift(x - size / 2, y - size * .4, size, size * .8, paper, accent, layer);
  const art = kind === 'mug'
    ? L(layer, `<path d="M22 -20C60 -26 60 25 22 24" fill="none" stroke="${paper}" stroke-width="11"/>`)
      + L(layer + 1, `<path d="M-37 -36H31V19Q31 40 10 41H-16Q-37 40 -37 19Z" fill="${paper}"/>`)
      + L(layer + 2, `<ellipse cx="-3" cy="-35" rx="34" ry="10" fill="#8f5c45"/>
        <path d="M-26 4Q-4 14 20 4V15Q-4 26 -26 15Z" fill="${accent}"/>`)
    : L(layer, '<ellipse cy="36" rx="50" ry="9" fill="#eadccd"/>')
      + L(layer + 1, `<path d="M-35 -20H34V32Q0 44 -35 32Z" fill="${paper}"/>`)
      + L(layer + 2, `<ellipse cy="-20" rx="35" ry="13" fill="#fff4e7"/>
        <ellipse cy="-32" rx="9" ry="10" fill="${accent}"/>`);
  return `<g transform="translate(${x} ${y}) scale(${size / 80})">${art}</g>`;
}

/* ================= front ================= */
// Shared helpers live at top level with the design prefix.
const xidLimb = (d, w, col) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

function xidArt() {
  const r = rng(101);                       // deterministic: never Math.random() in the art
  const limb = xidLimb;
  let s = `<defs>
    <!-- own gradients / clipPaths here, ids prefixed: xidSomething -->
    <filter id="xidShadow" filterUnits="userSpaceOnUse" x="0" y="0" width="300" height="400"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>`;

  // ---- background, back to front (layers 1-3) ----
  s += L(1, `<rect x="9" y="9" width="282" height="382" rx="3" fill="#cddff0"/>
    <g clip-path="url(#insetClip)">${marks(r, 40, () => [14 + r() * 272, 14 + r() * 230], '#d9e7f4', 20, 5, -8, .6)}</g>`);
  s += L(2, `<path d="M9 268 Q90 252 160 262 T291 256 L291 388 Q291 391 288 391 L12 391 Q9 391 9 388Z" fill="#f8f6f1"/>
    <g clip-path="url(#insetClip)">${marks(r, 30, () => [14 + r() * 272, 272 + r() * 110], '#e6ebeb', 24, 4, 2, .7)}</g>`);
  // soft contact shadow under the hero
  // contact shadow under the subject: move or resize it to sit under your figure (don't add a second one)
  s += `<g filter="url(#xidShadow)" opacity=".45"><ellipse cx="150" cy="352" rx="60" ry="6" fill="#b9c8cf"/></g>`;

  // ---- the hero, back to front: far limbs, body, near limbs, head, scarf, near hand (layers ~4-14) ----
  // s += L(4, limb('M...', 12, '#...'));               // far arm
  // s += L(6, `<path d="..." fill="..."/>${marks(...)}`); // body + crayon texture restricted to the body
  // s += L(9, `...face: ellipse, closed-eye arcs or dot eyes drawn live, cheeks, nose, mouth...`);
  // s += L(10, `...scarf: back loop under the head layer, front wrap + knot + ends here...`);
  // s += L(12, `...near arm + mitten gripping the prop...`);

  const motif = XID.motif;
  if (motif) s += xidMotif(motif.x, motif.y, motif.size, 12);

  // ---- glued snow dots ----
  s += L(2, snowDots(r, 18, () => [14 + r() * 272, 14 + r() * 230], 1.4, 2.6, '#fff', .95));
  return s;
}

/* ================= live: idle loops + one interaction ================= */
const XIDLIVE = (() => {
  const lid = t => { const P = 3.8, n = Math.floor(t / P), u = t - n * P;
    const one = v => v < 0 || v > .2 ? 0 : Math.sin(Math.PI * v / .2);
    return Math.max(one(u - 2.6), n % 3 === 2 ? one(u - 2.95) : 0); };
  // eye colour: '#2b2b2b' reads as near-black; match the photo (e.g. warm brown for most dogs) in both places below
  function eyes(c, t) {
    const k = lid(t);
    for (const [x, y] of XID.eyes) {
      if (k > .7) { c.strokeStyle = '#2b2b2b'; c.lineWidth = 1.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 3, y); c.quadraticCurveTo(x, y + 2, x + 3, y); c.stroke(); }
      else { c.fillStyle = '#2b2b2b'; c.beginPath(); c.ellipse(x, y, 2.6, 2.9 * (1 - k) + .3, 0, 0, 6.283); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(x + .9, y - 1.1, .8 * (1 - k), 0, 6.283); c.fill(); }
    }
  }
  const motif = XID.motif;
  let hover = 0, hoverTarget = 0;
  function hearts(c, t) {
    if (hover < .01) return;
    c.save();
    for (let i = 0; i < 5; i++) {
      const progress = (t / 2.8 + i / 5) % 1;
      const x = motif.x - 16 + i * 8 + Math.sin(progress * 6 + i) * 5;
      const y = motif.y - 16 - progress * 60;
      const size = 3 + 2 * Math.sin(Math.PI * progress);
      c.globalAlpha = hover * Math.sin(Math.PI * progress) * .9;
      c.fillStyle = i % 2 ? '#f48aa0' : '#e2544a';
      c.beginPath();
      c.moveTo(x, y + size);
      c.bezierCurveTo(x - size * 1.6, y - size * 1.4, x - size * .4, y - size, x, y - size * .4);
      c.bezierCurveTo(x + size * .4, y - size, x + size * 1.6, y - size * 1.4, x, y + size);
      c.fill();
    }
    c.restore();
  }
  return {
    fx(fx, sun, t, dt, idle) {
      eyes(fx, t);
      if (!motif) return;
      if (idle) hoverTarget = Math.max(0, Math.sin(t * .55)) ** 2;
      hover += (hoverTarget - hover) * Math.min(1, dt * 4);
      hearts(fx, t);
    },
    pointer(x, y) {
      hoverTarget = motif && Math.hypot(x - motif.x, y - motif.y) < Math.max(32, motif.size * .75) ? 1 : 0;
    },
    leave() { hoverTarget = 0; },
  };
})();

CARD_DESIGNS.xid = {
  // to/from fill the inside's "love, <from>" line: use the names the user gave, or leave from: '' to drop it
  name: XID.name, to: 'You', from: 'Me',
  msg: XID.greeting,
  art: xidArt,
  inside: XID.motif ? () => xidMotif(150, 195, 86, 3) : undefined,
  overlay: cv => new Snowfall(cv, ['#ffffff', '#eef4fb'], 90, 1, 2.6, 7, { flakes: .3, twinkle: .3 }),
  live: XIDLIVE,
};
