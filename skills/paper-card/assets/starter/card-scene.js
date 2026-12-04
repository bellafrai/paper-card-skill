/* ================= scene wiring (shared by every page that shows a card) =================
   Load order: card-engine.js -> designs/*.js -> card-scene.js.
   Each design in CARD_DESIGNS supplies its art and, optionally, live hooks (see designs/README.md). */
const fxCanvas = $('fx'), sunCanvas = $('sun');
[fxCanvas, sunCanvas].forEach(c => { c.width = 600; c.height = 800; });
const fxc = fxCanvas.getContext('2d'), sunc = sunCanvas.getContext('2d');

const DESIGNS = DESIGN_ORDER.filter(id => CARD_DESIGNS[id]).map(id => {
  const d = CARD_DESIGNS[id];
  return { id, name: d.name, to: d.to || '', from: d.from || '', msg: d.msg || '', art: d.art(), inside: d.inside ? d.inside() : insideLeft(), live: d.live || {}, def: d };
});
const ENV_COLORS = [['#f4cdd3', '#e8b8bf'], ['#d3e0f0', '#bccde4'], ['#cddcc4', '#b7c9ac'], ['#f6f2ec', '#e7e0d6'], ['#cf4a45', '#b23c38']];
const LIMITS = { to: 24, from: 24, msg: 260 };

const scene = $('scene'), stage = $('stage'), card = $('card');
/* ---------- wax seal ----------
   A real-looking embossed seal: a lumpy puddle of wax, a raised rim, a sunken face and a raised motif
   (a bow, or the sender's initials in script). It's drawn as a grey height map that an SVG light turns into
   wax, so the bumps catch the light like the real thing. Wax colour follows the envelope. */
const WAX = ['#e397a6', '#8faedb', '#9bb98d', '#d7b06a', '#f0e2cf'];
const SEAL_BOW = `<g transform="translate(40 41) scale(1.2) translate(-40 -41)" stroke="#e8e8e8" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" fill="#b4b4b4">
  <path d="M40 40 C34 31 25.5 29 24 34.5 C22.6 40 31 43.5 40 40Z"/><path d="M40 40 C46 31 54.5 29 56 34.5 C57.4 40 49 43.5 40 40Z"/>
  <path d="M38.6 42 C36 46.5 33 50.5 29.5 54.5 L33.6 53.6 L34.6 57.4 C37.2 52.6 39.2 47.6 40 43Z"/>
  <path d="M41.4 42 C44 46.5 47 50.5 50.5 54.5 L46.4 53.6 L45.4 57.4 C42.8 52.6 40.8 47.6 40 43Z"/>
  <path d="M38.5 39.5 C34 36 30 34.6 27.6 35.6 M41.5 39.5 C46 36 50 34.6 52.4 35.6" fill="none" stroke-width="1"/>
  <rect x="37.4" y="36.6" width="5.2" height="6.6" rx="2.2" fill="#d6d6d6"/></g>`;
function sealInitials(name) {
  const w = name.trim().split(/\s+/).filter(Boolean).map(x => [...x][0].toUpperCase());
  return w.length > 1 ? w[0] + w[w.length - 1] : (w[0] || '');
}
function sealSvg(d) {
  const ini = d.seal === 'initials' ? sealInitials(d.from || '') : '';
  const ink = (ini.length > 1 ? 30 : 40);
  const motif = ini
    ? `<text x="40" y="${ini.length > 1 ? 49.5 : 53}" text-anchor="middle" font-family="'Pinyon Script','Snell Roundhand','Apple Chancery',cursive" font-size="${ink}" fill="#d2d2d2" stroke="#f0f0f0" stroke-width=".9">${ini.replace(/[<&]/g, '')}</text>`
    : SEAL_BOW;
  const blob = 'M40 4.5 C50 3 58.5 7.5 65 12.5 C73 19 77.5 27 76 37.5 C77.5 47.5 73.5 56.5 67 63.5 C60 71.5 51 76.5 40 75.5 C29.5 77 20 73 13.5 66 C6.5 59 3 49 4.5 39 C3.5 28 8.5 19 15 12.5 C21.5 6.5 30.5 3.5 40 4.5Z';
  const wax = WAX[d.env] || WAX[0];
  return `<svg viewBox="0 0 80 80"><defs>
    <clipPath id="sealClip"><path d="${blob}"/></clipPath>
    <filter id="sealWax" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feColorMatrix type="luminanceToAlpha" result="h0"/><feGaussianBlur in="h0" stdDeviation="1.25" result="h"/>
      <feDiffuseLighting in="h" surfaceScale="3" diffuseConstant="1" lighting-color="#fff" result="dif"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting>
      <feSpecularLighting in="h" surfaceScale="3" specularConstant=".9" specularExponent="22" lighting-color="#fff" result="spec"><feDistantLight azimuth="235" elevation="58"/></feSpecularLighting>
      <feFlood flood-color="${wax}"/><feComposite in2="dif" operator="arithmetic" k1=".62" k2=".52" result="lit"/>
      <feComposite in="spec" in2="lit" operator="arithmetic" k2=".42" k3="1"/></filter></defs>
    <g clip-path="url(#sealClip)"><g filter="url(#sealWax)">
      <rect width="80" height="80" fill="#000"/>
      <path d="${blob}" fill="#8a8a8a"/>
      <circle cx="40" cy="40" r="28.5" fill="#cfcfcf"/><circle cx="40" cy="40" r="23.5" fill="#6c6c6c"/>
      <path d="M22 30 Q28 21 40 19.5" fill="none" stroke="#7e7e7e" stroke-width="2" stroke-linecap="round" opacity=".7"/>
      ${motif}
    </g></g></svg>`;
}
let sealKey = '';
function drawSeal(d) {
  const key = [d.env, d.seal === 'initials' ? sealInitials(d.from || '') : 'bow'].join('|');
  if (key === sealKey) return; sealKey = key;
  // drawn three times: whole, and as two halves that fly apart when it cracks
  const svg = sealSvg(d), s = document.querySelector('.seal');
  s.innerHTML = `<div class="seal-whole">${svg}</div><div class="seal-half l">${svg}</div><div class="seal-half r">${svg}</div>`;
}
let current = 0, state = 'sealed', busy = false, playTimers = [];
const surf = { front: new LitSurface($('frontArt')), right: new LitSurface($('insideRightPaper')), left: new LitSurface($('insideLeftArt')) };
function makeOverlays(cv) {
  cv.width = 600; cv.height = 800;
  const out = {};
  for (const d of DESIGNS) out[d.id] = d.def.overlay ? d.def.overlay(cv) : new Snowfall(cv, '#fff', 0, 1, 1, 1);
  return out;
}
const overlays = makeOverlays($('sprinkles'));
const overlay = () => overlays[DESIGNS[current].id];
const live = () => DESIGNS[current].live;
const paperReady = rasterize('paper', '').then(imgs => surf.right.setImages(imgs));
// Safari (every iPhone browser, and Safari on Mac) layers the inside page's WebGL paper canvas and the
// writing at the wrong depths: the message vanishes, or shows through the closed cover. There, bake the lit
// paper once into a plain background picture and drop the canvas; card-engine.css keys off .baked-paper.
const bakePaper = matchMedia('(pointer: coarse)').matches ||
  /^((?!chrome|chromium|crios|fxios|edg|android).)*safari/i.test(navigator.userAgent);
if (bakePaper) document.documentElement.classList.add('baked-paper');
if (bakePaper) paperReady.then(() => {
  const c = surf.right.c, face = c.parentElement;
  surf.right.draw();
  face.style.background = `#fffefb url(${c.toDataURL('image/jpeg', .9)}) center / 100% 100% no-repeat`;
  c.remove();
  surf.right.frozen = true;
});

// lit thumbnails of every design (gallery tiles, video) — built lazily so card.html only rasterizes its own card
let _thumbsPromise = null;
Object.defineProperty(window, 'THUMBS', {
  configurable: true,
  get() {
    if (!_thumbsPromise) {
      _thumbsPromise = (async () => {
        const baker = new LitSurface(document.createElement('canvas')), out = [];
        for (const d of DESIGNS) {
          baker.setImages(await rasterize(d.id, d.art));
          baker.light = [70, 40, 150]; baker.draw();
          out.push(baker.c.toDataURL('image/jpeg', .88));
        }
        return out;
      })();
    }
    return _thumbsPromise;
  }
});
const stampCache = {};
let designReady = Promise.resolve();

const Card = {
  onState: () => {},
  autoOpen: false,
  hoverOpen: true,          // mouse resting on the closed card opens it after ~2s
  fitBox: [700, 660, 1],    // the box fit() keeps on screen [w, h, max scale]          // recipient page: once the card is out, open it by itself after a moment
  get state() { return state; },
  get design() { return DESIGNS[current].id; },
  get ready() { return designReady; },
  data: { design: 'globe', to: '', msg: '', from: '', env: 0, seal: 'bow' },
  set(d) {
    Object.assign(this.data, d);
    const i = Math.max(0, DESIGNS.findIndex(x => x.id === this.data.design));
    if (i !== current || !surf.front.ready) setDesign(i);
    const [c, dk] = ENV_COLORS[this.data.env] || ENV_COLORS[0];
    document.documentElement.style.setProperty('--env', c);
    document.documentElement.style.setProperty('--env-dark', dk);
    $('envTo').textContent = 'For ' + (this.data.to.trim() || 'you');
    $('msgOut').textContent = this.data.msg;
    $('fromOut').textContent = this.data.from.trim() || 'me';
    drawSeal(this.data);
  },
  open: () => openEnvelope(),
  toggle: () => toggleCard(),
  reseal: () => reseal(),
  seal: () => sealCard(),
  // jump straight to a state without animating (editor preview)
  show(target) {
    playTimers.forEach(clearTimeout); playTimers = [];
    scene.classList.add('instant');
    scene.classList.remove('rising', 'out', 'open', 'cracking', 'sealing', 'sealed-fresh');
    if (target === 'out' || target === 'open') scene.classList.add('out');
    if (target === 'open') scene.classList.add('open');
    state = target; busy = false; setHint(); syncSprinkles();
    void scene.offsetWidth; scene.classList.remove('instant');
  },
  // the recipient's experience, start to finish
  play() { reseal(); playTimers = [setTimeout(openEnvelope, 500)]; },
  fit,
};

function syncSprinkles() {
  Object.values(overlays).forEach(o => o.stop());
  if (state === 'out') overlay().start(); else overlay().draw();
}
function setDesign(i) {
  current = i;
  const d = DESIGNS[i];
  const frontP = rasterize(d.id, d.art).then(imgs => {
    if (current !== i) return;
    surf.front.setImages(imgs);
    if (!stampCache[d.id]) stampCache[d.id] = surf.front.c.toDataURL('image/jpeg', .88);
    $('stamp').innerHTML = `<img src="${stampCache[d.id]}" alt="">`;
  });
  const leftP = rasterize('inside-' + d.id, d.inside).then(imgs => { if (current === i) surf.left.setImages(imgs); });
  if (stampCache[d.id]) $('stamp').innerHTML = `<img src="${stampCache[d.id]}" alt="">`;
  designReady = Promise.all([frontP, leftP, paperReady]);
  if (overlay().settle) overlay().settle();
  surf.front.setWarps([]);
  syncSprinkles();
}

// a few faint glitter specks on the front
(() => {
  const g = $('glitter'), r = rng(99);
  for (let i = 0; i < 14; i++) {
    const el = document.createElement('i');
    el.style.left = (r() * 100) + '%'; el.style.top = (r() * 100) + '%';
    el.style.animationDelay = (r() * 4) + 's'; el.style.animationDuration = (2.4 + r() * 2.4) + 's';
    g.appendChild(el);
  }
})();

/* state machine: sealed -> (seal cracks) -> rising -> out -> open, and out -> sealing -> sealed */
// a small hint only appears if the viewer seems stuck: nothing has happened for a few seconds
let hintTimer = 0;
function setHint() {
  const hints = { sealed: 'tap the seal to open', out: 'tap to open' };
  const h = $('hint'); h.classList.remove('show'); clearTimeout(hintTimer);
  if (hints[state]) { h.textContent = hints[state]; hintTimer = setTimeout(() => { if (hints[state] === h.textContent) h.classList.add('show'); }, 4500); }
  Card.onState(state);
}
// resting the pointer on a closed card for a moment opens it by itself
let hoverTimer = 0;
stage.addEventListener('pointerenter', e => {
  if (e.pointerType !== 'mouse' || !Card.hoverOpen) return;
  clearTimeout(hoverTimer);
  hoverTimer = setTimeout(() => { if (state === 'out' && !busy) toggleCard(); }, 2200);
});
stage.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
function later(fn, ms) { playTimers.push(setTimeout(fn, ms)); }
function openEnvelope() {
  if (state !== 'sealed' || busy) return;
  busy = true; state = 'cracking'; scene.classList.remove('sealed-fresh'); scene.classList.add('cracking'); setHint();
  later(() => { state = 'rising'; scene.classList.add('rising'); setHint(); }, 520);
  later(() => {
    scene.classList.add('out'); scene.classList.remove('rising'); state = 'out'; setHint();
    if (overlay().shake) overlay().shake(240); syncSprinkles();
  }, 520 + 950);
  later(() => {
    busy = false;
    if (Card.autoOpen && state === 'out') later(() => { if (state === 'out' && !busy) toggleCard(); }, 1400);
  }, 520 + 1900);
}
function toggleCard() {
  if (busy) return;
  if (state === 'out') { state = 'open'; scene.classList.add('open'); }
  else if (state === 'open') { state = 'out'; scene.classList.remove('open'); }
  else return;
  busy = true; later(() => { busy = false; }, 650);   // ignore a second tap mid-fold, but not for long
  setHint(); syncSprinkles();
}
// the sender's moment: card closes, slides into the envelope, flap folds down, wax seal is pressed on
function sealCard() {
  return new Promise(done => {
    playTimers.forEach(clearTimeout); playTimers = [];
    busy = true;
    const steps = [];
    if (state === 'open') { scene.classList.remove('open'); steps.push(900); } else steps.push(0);
    const t0 = steps[0];
    later(() => { state = 'sealing'; setHint(); scene.classList.remove('cracking'); scene.classList.add('rising'); scene.classList.remove('out'); }, t0);
    later(() => { scene.classList.add('sealing'); scene.classList.remove('rising'); }, t0 + 1000);
    later(() => { scene.classList.add('sealed-fresh'); }, t0 + 1700);
    later(() => { scene.classList.remove('sealing'); state = 'sealed'; busy = false; setHint(); syncSprinkles(); done(); }, t0 + 2700);
  });
}
function reseal() { Card.show('sealed'); if (overlay().settle) overlay().settle(); }

/* ---------- taps vs drags ----------
   A tap anywhere on the scene moves the card along (open the envelope, open the card, close it).
   A drag on the card front goes to the design (e.g. shaking the snow globe) and never counts as a tap. */
let downAt = null, dragged = false, swallowClick = false;
function cardPoint(e) {
  const fb = $('frontArt').getBoundingClientRect();
  if (fb.width < 2) return null;
  const x = (e.clientX - fb.left) / fb.width * 300, y = (e.clientY - fb.top) / fb.height * 400;
  return { x, y, over: x >= 0 && x <= 300 && y >= 0 && y <= 400 };
}
stage.addEventListener('pointerdown', e => {
  downAt = [e.clientX, e.clientY]; dragged = false; swallowClick = false;
  const p = cardPoint(e);
  if (state === 'out' && p && p.over && live().press) live().press(p.x, p.y);
});
addEventListener('pointerup', e => {
  if (!downAt) return;
  if (dragged || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 12) swallowClick = true;
  downAt = null;
  if (live().release) live().release();
});
addEventListener('pointercancel', () => { downAt = null; swallowClick = true; if (live().release) live().release(); });
// one listener for the whole stage, so a tap anywhere (card, envelope, seal, the space around) always counts
stage.addEventListener('click', () => {
  clearTimeout(hoverTimer);
  if (swallowClick) { swallowClick = false; return; }
  if (state === 'sealed') openEnvelope();
  else if (state === 'out' || state === 'open') toggleCard();
});

/* pointer: card tilt, light that skims the paper, overlay tilt + stir, design hooks */
let lastPointer = null, lastMove = 0, lightRaf = 0, prevCardPt = null;
function visibleLit() { return state === 'open' ? [surf.right, surf.left].filter(x => !x.frozen) : [surf.front]; }
function applyLight(cx, cy) {
  for (const s of visibleLit()) {
    const b = s.c.getBoundingClientRect(); if (b.width < 2) continue;
    s.setLight((cx - b.left) / b.width * 300, (cy - b.top) / b.height * 400);
  }
}
stage.addEventListener('pointermove', e => {
  const b = stage.getBoundingClientRect();
  const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
  const p = cardPoint(e), over = state === 'out' && p && p.over;
  if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 12) dragged = true;
  const k = state === 'open' ? .35 : over ? 1.6 : 1;
  card.style.transform = `rotateX(${(-y * 8 * k).toFixed(2)}deg) rotateY(${(x * 12 * k).toFixed(2)}deg)`;
  lastPointer = [e.clientX, e.clientY]; lastMove = performance.now();
  if (!lightRaf) lightRaf = requestAnimationFrame(() => { lightRaf = 0; applyLight(...lastPointer); });
  if (state !== 'out' || !p) return;
  const now = performance.now();
  if (over) {
    overlay().tilt && overlay().tilt(p.x, p.y);
    let vx = 0, vy = 0;
    if (prevCardPt) { const dt = Math.max((now - prevCardPt[2]) / 1000, .008); vx = (p.x - prevCardPt[0]) / dt; vy = (p.y - prevCardPt[1]) / dt; }
    if (prevCardPt) overlay().stir && overlay().stir(vx, vy, !!downAt);
    prevCardPt = [p.x, p.y, now];
    if (live().pointer) live().pointer(p.x, p.y, vx, vy, !!downAt);
  } else {
    overlay().tilt && overlay().tilt(null); prevCardPt = null;
    if (live().leave) live().leave();
  }
});
stage.addEventListener('pointerleave', () => {
  card.style.transform = ''; overlay().tilt && overlay().tilt(null); prevCardPt = null;
  if (live().leave) live().leave();
});
// when nobody is moving the pointer, the light drifts slowly so the paper still catches it
setInterval(() => {
  if (performance.now() - lastMove < 2500 || state !== 'out' && state !== 'open') return;
  const b = $('cardWrap').getBoundingClientRect(), t = performance.now() / 1000;
  const cx = b.left + b.width * (state === 'open' ? .5 + .9 * Math.sin(t * .45) : .5 + .55 * Math.sin(t * .45));
  const cy = b.top + b.height * (.42 + .38 * Math.sin(t * .31));
  applyLight(cx, cy);
}, 33);

/* the living loop: only runs the hooks of the card that's out */
let lifeT = 0, lifeLast = performance.now(), warping = false;
function lifeFrame(now) {
  // the first rAF timestamp can be a hair earlier than performance.now(), so never let time run backwards
  const dt = Math.max(0, Math.min((now - lifeLast) / 1000, 1 / 20)); lifeLast = Math.max(lifeLast, now); lifeT += dt;
  const L = live(), out = state === 'out';
  fxc.setTransform(2, 0, 0, 2, 0, 0); fxc.clearRect(0, 0, 300, 400);
  sunc.setTransform(2, 0, 0, 2, 0, 0); sunc.clearRect(0, 0, 300, 400);
  if (out && L.warps) {
    surf.front.setWarps(L.warps(lifeT, dt)); surf.front.time = lifeT; surf.front.draw(); warping = true;
  } else if (warping) { surf.front.setWarps([]); surf.front.draw(); warping = false; }
  if (out && L.fx) L.fx(fxc, sunc, lifeT, dt, performance.now() - lastMove > 2500);
  requestAnimationFrame(lifeFrame);
}
requestAnimationFrame(lifeFrame);

/* fit the scene to whatever box the stage sits in */
function fit() {
  const w = stage.clientWidth, h = stage.clientHeight || 640, [bw, bh, max] = Card.fitBox;
  stage.style.setProperty('--s', Math.min(max, w / bw, h / bh).toFixed(3));
}
new ResizeObserver(fit).observe(stage);

/* ================= card <-> link =================
   Everything the card needs fits in the link itself, after the "#", so no server stores anything. */
function cardToHash(d) {
  const p = new URLSearchParams();
  p.set('d', d.design); if (d.env) p.set('e', d.env);
  p.set('to', d.to); p.set('m', d.msg); p.set('from', d.from);
  if (d.seal === 'initials') p.set('s', 'i');
  return p.toString();
}
function cardFromHash(hash) {
  const p = new URLSearchParams(hash.replace(/^#/, ''));
  const design = DESIGNS.some(x => x.id === p.get('d')) ? p.get('d') : null;
  if (!design) return null;
  const env = Math.min(ENV_COLORS.length - 1, Math.max(0, parseInt(p.get('e') || '0', 10) || 0));
  const clip = (k, n) => (p.get(k) || '').slice(0, n);
  return { design, env, to: clip('to', LIMITS.to), msg: clip('m', LIMITS.msg), from: clip('from', LIMITS.from), seal: p.get('s') === 'i' ? 'initials' : 'bow' };
}
