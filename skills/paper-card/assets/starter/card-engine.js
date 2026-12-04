/* Christmas card engine: card art, paper lighting and the envelope scene.
   Art + lighting code is copied from index.html (read-only source of truth there).
   Shared by every page that shows a card. */
const $ = id => document.getElementById(id);
/* every card design registers itself here (designs/*.js, loaded after this file); card-scene.js wires them up */
const CARD_DESIGNS = {};
const DESIGN_ORDER = ['globe', 'sled', 'ski', 'nut', 'cozy'];
/* shared SVG filters & paints (the art reads these at load time) */
document.body.insertAdjacentHTML("afterbegin", `<svg class="defs" aria-hidden="true"><defs>
    <!-- gouache: wobbly edges + paper tooth + dry-brush streaks -->
    <filter id="gouache" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="2" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="5" xChannelSelector="R" yChannelSelector="G" result="wobbly"/>
      <feTurbulence type="fractalNoise" baseFrequency="1.05" numOctaves="2" seed="7" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1.5 0 0 0 1.72" result="tooth"/>
      <feComposite in="wobbly" in2="tooth" operator="in" result="toothed"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.02 0.16" numOctaves="2" seed="4" result="streak"/>
      <feColorMatrix in="streak" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0.75 0 0 0 -0.36" result="streakLight"/>
      <feComposite in="streakLight" in2="toothed" operator="atop"/>
    </filter>
    <!-- wax crayon: rougher, more broken by paper tooth -->
    <filter id="crayon" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="9" result="warp"/>
      <feDisplacementMap in="SourceGraphic" in2="warp" scale="3.5" xChannelSelector="R" yChannelSelector="G" result="wobbly"/>
      <feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="3" seed="11" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 2.05" result="tooth"/>
      <feComposite in="wobbly" in2="tooth" operator="in"/>
    </filter>
    <filter id="crayonText" x="-5%" y="-10%" width="110%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="5" result="grain"/>
      <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2 0 0 0 1.85" result="tooth"/>
      <feComposite in="SourceGraphic" in2="tooth" operator="in"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>

    <radialGradient id="globeFill" cx=".42" cy=".38" r=".66">
      <stop offset="0" stop-color="#e2f2ea"/>
      <stop offset=".5" stop-color="#c3e2da"/>
      <stop offset=".82" stop-color="#a3cfd5"/>
      <stop offset="1" stop-color="#8eb9dc"/>
    </radialGradient>
    <clipPath id="globeClip"><circle cx="150" cy="182" r="119"/></clipPath>
    <clipPath id="insetClip"><rect x="9" y="9" width="282" height="382" rx="3"/></clipPath>

    <pattern id="gingham" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">
      <rect width="10" height="10" fill="#f7efe4"/>
      <rect width="5" height="10" fill="#c8504a" opacity=".55"/>
      <rect width="10" height="5" fill="#c8504a" opacity=".55"/>
    </pattern>
</defs></svg>`);
/* the envelope + card scene; pages move #stage wherever they need it */
const STAGE_HTML = `<main class="stage" id="stage">
    <div class="scene" id="scene">
      <div class="envelope" id="envelope">
        <div class="env-part env-back"></div>
        <div class="flap" id="flap">
          <div class="flap-shape"><div class="tex paper"></div></div>
          <div class="seal"></div>
        </div>
        <div class="env-part env-front">
          <svg class="folds" viewBox="0 0 380 270" preserveAspectRatio="none">
            <path d="M0 270 L180 128 Q190 121 200 128 L380 270Z" fill="rgba(0,0,0,.045)" stroke="rgba(110,60,50,.14)" stroke-width="1.5"/>
            <path d="M0 0 L172 140" stroke="rgba(110,60,50,.10)" stroke-width="1.5"/>
            <path d="M380 0 L208 140" stroke="rgba(110,60,50,.10)" stroke-width="1.5"/>
          </svg>
          <div class="tex paper"></div>
          <div class="env-to" id="envTo"></div>
          <div class="stamp" id="stamp"></div>
        </div>
      </div>

      <div class="card-wrap" id="cardWrap">
        <div class="card-shift">
          <div class="card" id="card">
            <div class="inside">
              <div class="face page inside-right shadowy">
                <canvas class="litpaper" id="insideRightPaper"></canvas>
                <div class="spine"></div>
                <svg class="doodle" viewBox="0 0 70 44"><g filter="url(#crayon)">
                  <path d="M35 24 C28 14 18 12 10 16 C16 18 18 24 16 30 C24 28 30 30 35 24Z" fill="#3f8a5c"/>
                  <path d="M35 24 C42 14 52 12 60 16 C54 18 52 24 54 30 C46 28 40 30 35 24Z" fill="#2f7a4f"/>
                  <circle cx="31" cy="25" r="5" fill="#d8423f"/><circle cx="39" cy="25" r="5" fill="#e0504a"/><circle cx="35" cy="31" r="5" fill="#c93a3a"/>
                </g></svg>
                <h2>Merry<br/>Christmas!</h2>
                <div class="msg" id="msgOut"></div>
                <div class="sign">love, <b id="fromOut"></b></div>
              </div>
            </div>
            <div class="cover">
              <div class="face front shadowy" id="front">
                <canvas class="litpaper" id="frontArt"></canvas>
                <canvas class="litpaper" id="sun"></canvas>
                <canvas class="litpaper" id="sprinkles"></canvas>
                <canvas class="litpaper" id="fx"></canvas>
                <div class="glitter" id="glitter"></div>
                <div class="edge"></div>
              </div>
              <div class="face back page inside-left">
                <canvas class="litpaper" id="insideLeftArt"></canvas>
                <div class="spine"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="hint" id="hint"></div>
    </div>
</main>`;
document.body.insertAdjacentHTML("beforeend", STAGE_HTML);

/* ================= textures for envelope / page ================= */
const dataSvg = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
const paperSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='260' height='260'>
  <filter id='p'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/>
  <feDiffuseLighting lighting-color='#fff' surfaceScale='1.7'><feDistantLight azimuth='45' elevation='57'/></feDiffuseLighting></filter>
  <rect width='100%' height='100%' filter='url(#p)'/></svg>`;
const fiberSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'>
  <filter id='f'><feTurbulence type='fractalNoise' baseFrequency='.012 .35' numOctaves='3' seed='3' stitchTiles='stitch'/>
  <feColorMatrix type='saturate' values='0'/></filter>
  <rect width='100%' height='100%' filter='url(#f)'/></svg>`;
document.documentElement.style.setProperty('--paper', dataSvg(paperSvg));
document.documentElement.style.setProperty('--fiber', dataSvg(fiberSvg));

/* ================= helpers ================= */
function rng(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const f = n => +n.toFixed(1);
function star(cx, cy, R, r, pts = 5, rot = -90) {
  let d = '';
  for (let i = 0; i < pts * 2; i++) {
    const a = (rot + i * 180 / pts) * Math.PI / 180, rr = i % 2 ? r : R;
    d += (i ? 'L' : 'M') + f(cx + rr * Math.cos(a)) + ' ' + f(cy + rr * Math.sin(a));
  }
  return d + 'Z';
}
function sparkle(x, y, s, color = '#fff') {
  return `<path d="M${x} ${y - s} Q${x + s * .18} ${y - s * .18} ${x + s} ${y} Q${x + s * .18} ${y + s * .18} ${x} ${y + s} Q${x - s * .18} ${y + s * .18} ${x - s} ${y} Q${x - s * .18} ${y - s * .18} ${x} ${y - s}Z" fill="${color}"/>`;
}
// short crayon marks scattered by a sampler (drawn onto a paper piece)
function marks(r, n, sampler, color, len, w, angle, op = 1) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const p = sampler(); if (!p) continue;
    const a = (angle + (r() - .5) * 24) * Math.PI / 180, L = len * (.6 + r() * .7);
    s += `<path d="M${f(p[0])} ${f(p[1])} l${f(Math.cos(a) * L)} ${f(Math.sin(a) * L)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" opacity="${op}"/>`;
  }
  return s;
}
function snowDots(r, n, sampler, rmin, rmax, color = '#fff', op = .95) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const p = sampler(); if (!p) continue;
    const rad = rmin + r() * (rmax - rmin);
    s += `<ellipse cx="${f(p[0])}" cy="${f(p[1])}" rx="${f(rad)}" ry="${f(rad * (.8 + r() * .35))}" fill="${color}" opacity="${f(op * (.85 + r() * .15))}"/>`;
  }
  return s;
}

/* ---- paper-cut layers ----
   L(n, …) = one sheet of paper, cut out with slightly jagged scissor edges and glued at stack level n.
   The same artwork is rasterized twice: once in colour, once as a depth map (each sheet flooded with
   grey n/MAXL). The shader uses the depth map for the raised layers, cut-edge light and cast shadows. */
const MAXL = 24;
const L = (n, content) => `<g filter="url(#pc${n})">${content}</g>`;
function gift(x, y, w, h, box, ribbon, base, bowCol) {
  const lidH = Math.max(6, h * .2), cx = x + w / 2, bow = bowCol || ribbon;
  return L(base, `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="${box}"/>
      <rect x="${x + w * .64}" y="${y}" width="${w * .36}" height="${h}" fill="#3a2020" opacity=".06"/>`)
    + L(base + 1, `<rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${lidH}" rx="1.5" fill="${box}"/>
      <rect x="${x - 2}" y="${y - 2}" width="${w + 4}" height="${lidH}" rx="1.5" fill="#fff" opacity=".14"/>`)
    + L(base + 2, `<rect x="${cx - 3}" y="${y - 2}" width="6" height="${h + 2}" fill="${ribbon}"/>`)
    + L(base + 3, `
      <ellipse cx="${cx - 7}" cy="${y - 6}" rx="8" ry="5" transform="rotate(-28 ${cx - 7} ${y - 6})" fill="${bow}"/>
      <ellipse cx="${cx + 7}" cy="${y - 6}" rx="8" ry="5" transform="rotate(28 ${cx + 7} ${y - 6})" fill="${bow}"/>
      <ellipse cx="${cx - 6}" cy="${y - 6}" rx="3.5" ry="2" transform="rotate(-28 ${cx - 6} ${y - 6})" fill="#3a2020" opacity=".16"/>
      <ellipse cx="${cx + 6}" cy="${y - 6}" rx="3.5" ry="2" transform="rotate(28 ${cx + 6} ${y - 6})" fill="#3a2020" opacity=".16"/>
      <path d="M${cx - 1} ${y - 3} q-5 6 -9 9 M${cx + 1} ${y - 3} q5 6 9 9" stroke="${bow}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${y - 3.5}" r="3.4" fill="${bow}"/>`);
}
function pine(x, base, h, col) {
  let s = `<rect x="${x - 2}" y="${base - h * .12}" width="4" height="${h * .12}" fill="#4a3426"/>`;
  for (let i = 0; i < 4; i++) {
    const top = base - h + i * h * .2, bot = base - h * .62 + i * h * .19, hw = h * .16 + i * h * .07;
    s += `<path d="M${x} ${top} Q${x - hw * .5} ${(top + bot) / 2} ${x - hw} ${bot} Q${x} ${bot - 3} ${x + hw} ${bot} Q${x + hw * .5} ${(top + bot) / 2} ${x} ${top}Z" fill="${col}"/>`;
  }
  return s;
}

/* inside-left: little punched stars & snowflakes */
function insideLeft() {
  const r = rng(5); let s = '';
  const cols = ['#eeb0bb', '#b3cdee', '#a9d2ad', '#f3cc62'];
  for (let i = 0; i < 26; i++) {
    const x = 24 + r() * 252, y = 24 + r() * 320, c = cols[i % 4];
    if (i % 3 === 0) s += `<path d="${star(x, y, 6, 2.6)}" fill="${c}"/>`;
    else s += `<path d="M${x - 5} ${y} l10 0 M${x} ${y - 5} l0 10 M${x - 3.5} ${y - 3.5} l7 7 M${x + 3.5} ${y - 3.5} l-7 7" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/>`;
  }
  return L(3, s);
}

/* ================= rasterize: colour + depth passes ================= */
const BASE_DEFS = document.querySelector('svg.defs defs').innerHTML;
function pcDefs(depth) {
  let d = '';
  for (let n = 1; n <= MAXL; n++) {
    const g = Math.round(n / MAXL * 255);
    d += `<filter id="pc${n}" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="0.075" numOctaves="3" seed="${n}" result="w"/>
      <feDisplacementMap in="SourceGraphic" in2="w" scale="2.6" xChannelSelector="R" yChannelSelector="G" result="d"/>
      ${depth ? `<feFlood flood-color="rgb(${g},${g},${g})"/><feComposite in2="d" operator="in"/>` : ''}
    </filter>`;
  }
  return d;
}
const DEFS_COLOR = `<defs>${BASE_DEFS}${pcDefs(false)}</defs>`;
const DEFS_DEPTH = `<defs>${BASE_DEFS}${pcDefs(true)}</defs>`;
function svgImage(defs, bg, content) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 300 400">${defs}<rect x="-10" y="-10" width="320" height="420" fill="${bg}"/>${content}</svg>`;
  const img = new Image();
  img.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  return img.decode().then(() => img);
}
const rasterCache = new Map();
function rasterize(key, content) {
  if (!rasterCache.has(key)) rasterCache.set(key, Promise.all([svgImage(DEFS_COLOR, '#fffdf9', content), svgImage(DEFS_DEPTH, '#000', content)]));
  return rasterCache.get(key);
}

/* ================= paper-craft lighting (WebGL) =================
   height = paper stack (depth map) + per-sheet paper grain. Light follows the cursor:
   cut edges facing it catch light, sheets cast soft shadows onto the ones below,
   contact shadows sit where sheets overlap, and a faint satin sheen skims the fibres. */
const VERT = `attribute vec2 a; varying vec2 vUv; void main(){ vUv = a*.5+.5; gl_Position = vec4(a,0.,1.); }`;
const FRAG = `precision highp float;
varying vec2 vUv;
uniform sampler2D uArt;
uniform sampler2D uDepth;
uniform vec3 uLight;
uniform vec4 uTune; // sheen, depth, grain, warmth
float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x), u.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.07+vec2(17.3,9.1); a*=.5; } return v; }
vec2 tuv(vec2 p){ return vec2(p.x/300., 1.-p.y/400.); }
vec3 art(vec2 p){ return texture2D(uArt, tuv(p)).rgb; }
float dep(vec2 p){ return texture2D(uDepth, tuv(p)).r; }
float grain(vec2 p, float d){
  float k = floor(d*24.+.5);                 // which sheet: each sheet gets its own paper
  return (fbm(p*.26 + k*13.7)*.75 + noise(p*1.2 + k*7.1)*.22) * uTune.z;
}
float H(vec2 p, float D){ float d = dep(p); return d*D + grain(p, d)*.8; }
void main(){
  vec2 p = vec2(vUv.x*300., (1.-vUv.y)*400.);
  float D = 24. * uTune.y;
  float d0 = dep(p);
  float hC = H(p, D);
  float e = .6;
  float hx = H(p+vec2(e,0.), D) - H(p-vec2(e,0.), D);
  float hy = H(p+vec2(0.,e), D) - H(p-vec2(0.,e), D);
  vec3 N = normalize(vec3(-hx/(2.*e), -hy/(2.*e), 1.));
  vec3 toL = uLight - vec3(p, hC);
  float dist = length(toL);
  vec3 L = toL/dist;
  float k = floor(d0*24.+.5);
  vec3 base = art(p) * (1. + (fbm(p*.05 + k*3.1)-.5)*.07);   // each sheet slightly mottled
  float glow = exp(-dist*dist/(2.*170.*170.));
  vec3 col = base * (.985 + (max(dot(N,L),0.) - L.z)*.5 + glow*.03);
  // contact shadow where a sheet sits on top of another
  float occ = 0.;
  for (int i=0;i<8;i++){ float a = float(i)*.7854; occ += max(dep(p + vec2(cos(a),sin(a))*2.8) - d0, 0.); }
  col *= 1. - clamp(occ*D/(8.*1.6), 0., 1.)*.26;
  // soft cast shadow toward the light
  vec2 toLxy = uLight.xy - p;
  float dxy = max(length(toLxy), 1.);
  vec2 dir = toLxy/dxy;
  float slope = max(uLight.z - hC, 1.)/dxy;
  float sh = 0.;
  for (int i=1;i<=12;i++){
    float s = float(i)*1.15;
    float rise = dep(p + dir*s)*D - (d0*D + s*slope);
    sh = max(sh, clamp(rise/1.4, 0., 1.)*(1. - float(i)/14.));
  }
  col *= 1. - sh*.24;
  float spec = pow(max(dot(N, normalize(L + vec3(0.,0.,1.))), 0.), 22.) * .16 * uTune.x * (.3 + glow);
  col += mix(vec3(.95,.97,1.), vec3(1.,.95,.86), uTune.w) * spec;
  gl_FragColor = vec4(col, 1.);
}`;

const WARP_FRAG = `precision highp float;
varying vec2 vUv;
uniform sampler2D uLit;
uniform sampler2D uDepth;
#define NW 6
uniform vec4 uWa[NW];   // type (0 off, 1 rotate, 2 scale, 3 shift, 4 wave, 5 layer shift), amount, extra1, extra2
uniform vec4 uWr[NW];   // soft region: cx, cy, rx, ry
uniform vec4 uWp[NW];   // pivot x, y, p1, p2
uniform float uTime;
// "living" warp: moves a soft region of the paper stack (colour, depth and grain together)
vec2 W(vec2 p){
  vec2 q = p;
  for (int i = 0; i < NW; i++) {
    vec4 a = uWa[i];
    if (a.x < .5) continue;
    vec4 rg = uWr[i];
    float w = 1. - smoothstep(.5, 1., length((p - rg.xy)/rg.zw));
    if (w <= 0.) continue;
    vec4 pv = uWp[i];
    if (a.x < 1.5) {
      float ang = -a.y*w, c = cos(ang), sn = sin(ang); vec2 v = q - pv.xy;
      q = pv.xy + vec2(c*v.x - sn*v.y, sn*v.x + c*v.y);
    } else if (a.x < 2.5) {
      q = pv.xy + (q - pv.xy) / (1. + vec2(a.y, a.z)*w);
    } else if (a.x < 3.5) {
      float g = pv.z > 0. ? smoothstep(pv.y - 1., pv.y + 1.5, p.y) : 1.;
      q -= vec2(a.y, a.z)*w*g;
    } else if (a.x < 4.5) {
      vec2 dir = normalize(pv.zw), nrm = vec2(-dir.y, dir.x);
      float along = dot(p - pv.xy, dir);
      q -= nrm * a.y * sin(along*a.z - uTime*a.w) * clamp(along/40., 0., 1.) * w;
    } else {
      // layer-aware shift: only paper sheets between layers p1..p2 (and below y = pivot.y) move,
      // so a cut-out piece slides cleanly over whatever is underneath it
      vec2 cand = q - vec2(a.y, a.z);
      float lay = floor(texture2D(uDepth, vec2(cand.x/300., 1.-cand.y/400.)).r*24. + .5);
      if (lay > pv.z - .1 && lay < pv.w + .1 && cand.y > pv.y) q = cand;
    }
  }
  return q;
}
float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x), u.y); }
float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p=p*2.07+vec2(17.3,9.1); a*=.5; } return v; }
void main(){
  vec2 p = vec2(vUv.x*300., (1.-vUv.y)*400.);
  vec2 q = W(p);
  gl_FragColor = texture2D(uLit, vec2(q.x/300., 1.-q.y/400.));
}`;

// Art direction for the paper/light look (owner-only, not exposed in the UI):
// sheen = how much the paper glints, depth = paper stack height + shadow length,
// grain = paper roughness, height = how high the light hovers (lower = more raking), warmth = highlight tint 0 cool .. 1 warm
const TUNE = { sheen: 1, depth: .6, grain: 1, height: 150, warmth: .4 };
class LitSurface {
  constructor(canvas) {
    this.c = canvas; canvas.width = 600; canvas.height = 800;
    this.light = [90, 70, 150]; this.dirty = true; this.time = 0;
    this.warps = [new Float32Array(24), new Float32Array(24), new Float32Array(24)];
    const gl = this.gl = canvas.getContext('webgl', { antialias: false, preserveDrawingBuffer: true });
    if (!gl) { this.ctx2d = canvas.getContext('2d'); return; }
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
    const mk = frag => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, frag)); gl.linkProgram(p); return p; };
    this.pLit = mk(FRAG); this.pWarp = mk(WARP_FRAG);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    for (const p of [this.pLit, this.pWarp]) { const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0); }
    gl.useProgram(this.pLit);
    this.uLight = gl.getUniformLocation(this.pLit, 'uLight');
    this.uTune = gl.getUniformLocation(this.pLit, 'uTune');
    gl.uniform1i(gl.getUniformLocation(this.pLit, 'uArt'), 0);
    gl.uniform1i(gl.getUniformLocation(this.pLit, 'uDepth'), 1);
    gl.useProgram(this.pWarp);
    this.uW = ['uWa', 'uWr', 'uWp'].map(n => gl.getUniformLocation(this.pWarp, n));
    this.uTime = gl.getUniformLocation(this.pWarp, 'uTime');
    gl.uniform1i(gl.getUniformLocation(this.pWarp, 'uLit'), 2);
    gl.uniform1i(gl.getUniformLocation(this.pWarp, 'uDepth'), 1);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    const mkTex = unit => {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
        gl.texParameteri(gl.TEXTURE_2D, k, v);
      return t;
    };
    this.tex = [mkTex(0), mkTex(1)];
    this.litTex = mkTex(2);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 600, 800, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    this.fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.litTex, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, 600, 800);
  }
  setImages([color, depth]) {
    this.ready = true; this.dirty = true;
    if (this.ctx2d) { this.ctx2d.drawImage(color, 0, 0, 600, 800); return; }
    const gl = this.gl;
    [color, depth].forEach((img, unit) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, this.tex[unit]);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); });
    this.draw();
  }
  setWarps(list) {
    this.warps.forEach(a => a.fill(0));
    list.slice(0, 6).forEach((w, i) => { for (let k = 0; k < 3; k++) for (let j = 0; j < 4; j++) this.warps[k][i * 4 + j] = w[k * 4 + j] || 0; });
  }
  setLight(x, y) { this.light[0] = x; this.light[1] = y; this.dirty = true; if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.draw(); }); }
  draw() {
    if (!this.ready || !this.gl) return; const gl = this.gl;
    if (this.dirty) {        // expensive: paper relief, grain, shadows, sheen -> offscreen
      this.dirty = false;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo); gl.useProgram(this.pLit);
      this.light[2] = TUNE.height;
      gl.uniform3fv(this.uLight, this.light);
      gl.uniform4f(this.uTune, TUNE.sheen, TUNE.depth, TUNE.grain, TUNE.warmth);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    gl.useProgram(this.pWarp);   // cheap: move the living parts of the lit image
    this.uW.forEach((loc, k) => gl.uniform4fv(loc, this.warps[k])); gl.uniform1f(this.uTime, this.time);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
}

/* gentle falling paper snow for the sled + ski cards; the cursor steers the wind */
class Snowfall {
  // opts: flakes = share drawn as tiny 6-point snowflakes, twinkle = share that glints, speed = fall-speed multiplier
  constructor(canvas, color, n, rmin, rmax, seed, opts = {}) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.running = false; this.t = 0; this.wind = 0; this.windT = 0; this.fall = 1; this.fallT = 1; this.gust = 0;
    this.speed = opts.speed ?? 1; this.shadow = opts.shadow ?? true;
    const r = rng(seed); this.ps = [];
    for (let i = 0; i < n; i++) this.ps.push({
      x: 9 + r() * 282, y: 9 + r() * 382, r: rmin + r() * (rmax - rmin), v: 10 + r() * 16, ph: r() * 6.28, fr: .6 + r() * .9, dx: 0, dy: 0,
      col: Array.isArray(color) ? color[i % color.length] : color,
      flake: r() < (opts.flakes || 0), tw: r() < (opts.twinkle || 0), spin: r() * 6.28,
    });
  }
  shake(power) { for (const p of this.ps) { p.dx += (Math.random() - .5) * power * .7; p.dy += (Math.random() - .5) * power * .7 - power * .25; } }
  tilt(x, y) { if (x == null) { this.windT = 0; this.fallT = 1; return; } this.windT = (x - 150) * .32; this.fallT = .25 + (y / 400) * 1.5; }
  stir(vx) { this.gust += Math.max(-600, Math.min(600, vx)) * .05; }
  start() { if (this.running) return; this.running = true; this.last = performance.now(); requestAnimationFrame(t => this.frame(t)); }
  stop() { this.running = false; }
  frame(now) {
    if (!this.running) return;
    this.step(Math.min((now - this.last) / 1000, 1 / 30)); this.last = now;
    requestAnimationFrame(t => this.frame(t));
  }
  step(dt) {
    this.t += dt;
    this.wind += (this.windT - this.wind) * Math.min(1, dt * 2); this.fall += (this.fallT - this.fall) * Math.min(1, dt * 2);
    this.gust *= Math.exp(-dt * 1.5);
    for (const p of this.ps) {
      p.x += (this.wind + this.gust * (p.r / 3) + Math.sin(this.t * p.fr + p.ph) * 7) * dt;
      p.x += p.dx * dt; p.y += p.v * this.fall * this.speed * dt + p.dy * dt;
      p.spin += dt * (p.fr - 1);
      const kd = Math.exp(-dt * 1.6); p.dx *= kd; p.dy *= kd;
      if (p.y > 395) { p.y = 5; p.x = 9 + Math.random() * 282; } if (p.y < 5) p.y = 395;
      if (p.x > 295) p.x = 5; if (p.x < 5) p.x = 295;
    }
    this.draw();
  }
  draw() {
    const c = this.ctx; c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 300, 400);
    c.save(); c.beginPath(); c.rect(9, 9, 282, 382); c.clip(); c.lineCap = 'round';
    for (const pass of this.shadow ? [0, 1] : [1]) {
      for (const p of this.ps) {
        const x = p.x + (pass ? 0 : .5), y = p.y + (pass ? 0 : .8);
        c.globalAlpha = pass && p.tw ? .35 + .65 * Math.max(0, Math.sin(this.t * 2.6 + p.ph)) : 1;
        if (p.flake) {
          c.strokeStyle = pass ? p.col : 'rgba(70,80,110,.12)'; c.lineWidth = .55; c.beginPath();
          for (let i = 0; i < 3; i++) { const a = p.spin + i * Math.PI / 3, l = p.r * 2.1; c.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); }
          c.stroke();
        } else {
          c.fillStyle = pass ? p.col : 'rgba(70,80,110,.14)'; c.beginPath(); c.arc(x, y, p.r, 0, 6.283); c.fill();
          if (pass && p.tw && c.globalAlpha > .85) { c.globalAlpha = (c.globalAlpha - .85) * 5; c.strokeStyle = '#ffffff'; c.lineWidth = .4;
            c.beginPath(); c.moveTo(x - p.r * 3, y); c.lineTo(x + p.r * 3, y); c.moveTo(x, y - p.r * 3); c.lineTo(x, y + p.r * 3); c.stroke(); }
        }
      }
    }
    c.restore();
  }
}

/* ================= living touches =================
   nutcracker  — his lever jaw chomps; little konpeito sugar stars pop out, fall and bounce on the floor.
   tipsy kitty — sunbeams pour through the window and swing toward the cursor; dust floats in the light;
                 the tree star shimmers. */
const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function sparkleShape(c, x, y, s, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.beginPath();
  c.moveTo(0, -s); c.quadraticCurveTo(s * .16, -s * .16, s, 0); c.quadraticCurveTo(s * .16, s * .16, 0, s);
  c.quadraticCurveTo(-s * .16, s * .16, -s, 0); c.quadraticCurveTo(-s * .16, -s * .16, 0, -s); c.fill(); c.restore();
}
// konpeito: a little bumpy sugar star — round body, soft knobs, a glossy highlight
function konpeito(c, x, y, r, col, rot) {
  c.save(); c.translate(x, y); c.rotate(rot);
  c.beginPath();
  for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.283, rr = r * (.8 + .28 * Math.pow(.5 + .5 * Math.cos(9 * a), 2)); c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  c.closePath(); c.fillStyle = col; c.fill();
  const g = c.createRadialGradient(-r * .35, -r * .4, 0, 0, 0, r * 1.1);
  g.addColorStop(0, 'rgba(255,255,255,.6)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(90,40,60,.16)');
  c.fillStyle = g; c.fill();
  c.fillStyle = '#ffffff'; c.beginPath(); c.arc(-r * .3, -r * .32, r * .2, 0, 6.283); c.fill();
  c.restore();
}
class Particles {
  constructor() { this.ps = []; }
  add(p) { this.ps.push(Object.assign({ age: 0, life: 2, g: 0, drag: 0, floor: null, bounce: .4, size: 1.2, col: '#fff', kind: 'dot', rot: 0, vr: 0, tw: false, ph: rand(0, 6.28), grounded: false }, p)); }
  step(dt) {
    for (const p of this.ps) {
      p.age += dt; p.vy += p.g * dt;
      const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy *= k;
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      if (p.floor != null && p.y > p.floor) {
        p.y = p.floor; p.vy *= -p.bounce; p.vx *= .72;
        if (Math.abs(p.vy) < 25) { p.vy = 0; p.grounded = true; }
      }
      if (p.grounded) { p.vx *= Math.exp(-3 * dt); p.vr = p.vx / p.size; }   // rolling along the floor
    }
    this.ps = this.ps.filter(p => p.age < p.life);
  }
  draw(c, t) {
    for (const p of this.ps) {
      const fade = Math.min(1, p.age / .1) * Math.min(1, (p.life - p.age) / (p.life * .3));
      c.globalAlpha = fade * (p.tw ? .45 + .55 * Math.max(0, Math.sin(t * 7 + p.ph)) : 1);
      if (p.kind === 'konpeito') {
        c.save(); c.globalAlpha *= .22; c.fillStyle = '#5a3a46'; c.beginPath(); c.ellipse(p.x + .8, p.y + p.size * .9, p.size * .9, p.size * .35, 0, 0, 6.283); c.fill(); c.restore();
        konpeito(c, p.x, p.y, p.size, p.col, p.rot);
      } else if (p.kind === 'spark') { c.fillStyle = p.col; sparkleShape(c, p.x, p.y, p.size * 2.2, p.rot); }
      else { c.fillStyle = p.col; c.beginPath(); c.arc(p.x, p.y, p.size, 0, 6.283); c.fill(); }
    }
    c.globalAlpha = 1;
  }
}
// soft golden rays + glow from a star, slowly turning and breathing
function starShine(c, x, y, t, k = 1) {
  c.save();
  const pulse = .8 + .2 * Math.sin(t * 2.3);
  const g = c.createRadialGradient(x, y, 0, x, y, 30 * k);
  g.addColorStop(0, `rgba(255,210,100,${.55 * pulse})`); g.addColorStop(.45, `rgba(255,214,110,${.22 * pulse})`); g.addColorStop(1, 'rgba(255,214,110,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, 30 * k, 0, 6.283); c.fill();
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5 + t * .18, L = (i % 2 ? 26 : 46) * k * (.7 + .3 * Math.sin(t * 1.6 + i * 1.7)), wdt = (i % 2 ? 1.5 : 2.4) * k;
    const gr = c.createLinearGradient(x, y, x + Math.cos(a) * L, y + Math.sin(a) * L);
    gr.addColorStop(0, 'rgba(255,196,70,.7)'); gr.addColorStop(1, 'rgba(255,196,70,0)');
    c.fillStyle = gr; c.beginPath();
    c.moveTo(x + Math.cos(a + 1.57) * wdt, y + Math.sin(a + 1.57) * wdt); c.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); c.lineTo(x + Math.cos(a - 1.57) * wdt, y + Math.sin(a - 1.57) * wdt);
    c.fill();
  }
  c.restore();
  c.fillStyle = '#fff8dc'; c.globalAlpha = .75 + .25 * Math.sin(t * 3.1);
  sparkleShape(c, x, y, 5 * k * (.85 + .25 * Math.sin(t * 3.1)), t * .3); c.globalAlpha = 1;
}

function inset(c) { c.beginPath(); c.rect(9, 9, 282, 382); c.clip(); }
