# Engine cheatsheet (card-engine.js) and live recipes

Load order on every page: `card-engine.js` -> `designs/*.js` -> `card-scene.js`. All art is SVG in 300x400 card
units; canvases are 600x800 drawn at 2x but every hook's context is already scaled to card units.

## Helpers you can call in `art()` / `inside()`
| Helper | What it does |
|---|---|
| `rng(seed)` | deterministic random `() => 0..1`. Use one per drawing: `const r = rng(91)` |
| `f(n)` | round to 1 decimal for SVG strings |
| `L(n, svg)` | one paper sheet at stack height n (1..24) |
| `marks(r, n, sampler, col, len, w, angleDeg, op)` | n crayon strokes; `sampler()` returns `[x,y]` or `null` (skip) - restrict it to the piece's shape |
| `snowDots(r, n, sampler, rmin, rmax, col, op)` | hole-punch dots |
| `gift(x, y, w, h, boxCol, ribbonCol, baseLayer, bowCol?)` | a present with lid, ribbon and bow, 4 layers from base |
| `pine(x, baseY, h, col)` | small layered pine (raw SVG, wrap in `L`) |
| `star(cx, cy, R, r, pts=5, rotDeg=-90)` | star path `d` |
| `sparkle(x, y, s, col)` | 4-point sparkle path element |
| SVG ids | filters `#gouache #crayon #crayonText #soft` (blur 3); gradient `#globeFill`; clips `#globeClip #insetClip`; pattern `#gingham` |
| `limb` (define locally) | `const limb = (d, w, col) => \`<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>\`` |

Own gradients/clipPaths: put a `<defs>` at the start of your art string, ids prefixed with the design id
(`snowmanCocoa`, not `cocoa`). Sphere bauble gradient: `<radialGradient id="xRed" cx=".35" cy=".3" r=".8">` with
light / mid / dark stops (see cozy.js).

## Gotchas (each one cost a test round)
- **Thin pieces get clipped.** The `L(n)` scissor filter's region is the piece's bounding box +-6%, and SVG
  bounding boxes ignore stroke width. A sheet that is only a thin, near-straight `limb()` stroke (a forearm, a
  pole, a tail tip at the sheet's edge) is cut to a sliver or gets a flat end. Fix: pad the sheet with an invisible
  box, e.g. `<rect x="${x-12}" y="${y-12}" width="${w+24}" height="${h+24}" fill="none"/>` inside the same `L()`.
- **Crayon marks spill past their piece.** `marks()` strokes start inside the sampler area but extend by `len`.
  Keep the sampler one stroke-length inside the piece's edge (shrink the ellipse/box by `len`).
- **`gift()` always puts a bow on top.** For stacked gifts or something standing on a box, draw a local box with
  a ribbon cross and no bow (or a bow only on the top box).
- **Same colour vanishes.** A sleeve over a coat of the same colour, pink arm on pink coat: give the sleeve a
  darker/lighter tone or a thin darker edge stroke (sled.js does this), or the arm disappears.
- **Watercolour wash on a round shape** reads as a hard halo/sun because of the pooled rim. Use irregular shapes
  and lower the rim alpha (`.55` -> `.3`).
- **Transforms:** if you wrap a figure in `translate/scale`, derive the live-hook coordinates (eyes, pivots)
  through the same transform from one shared const, don't recompute by hand.
- **Layer-shift warp (type 5)** moves only layers p1..p2 inside its region; keep pieces that must stay put
  (a sleeve next to a moving paw) outside that range.

- **`#soft` blur clips on thin shapes** (its region is relative to the bounding box): a lone flat ellipse shadow
  comes out hard-edged and boxy. For contact shadows define your own blur with `filterUnits="userSpaceOnUse"`:
  `<filter id="xidShadow" filterUnits="userSpaceOnUse" x="0" y="0" width="300" height="400"><feGaussianBlur stdDeviation="3"/></filter>`.
- **Marks spill past the card edge** when a sampler reaches x 286 with long strokes: wrap background marks in
  `<g clip-path="url(#insetClip)">`.
- **fx sprites always sit on top of all paper.** A sprite (paw, leg) can't tuck behind a paper piece, so start
  its motion where it overlaps something in front, or keep that part in the art and use a warp.
- **A part coming out from behind something** (a tail hanging under a tree, a scarf end): use warp type 5 on just
  that part's layer so the wall/floor behind don't bend: `[5, dx, dy, 0, cx, cy, rx, ry, 0, cutY, n, n]`.
- **Sprites with their own gradients** (`svgImage`) need those `<defs>` inline in the sprite's SVG.
- **Screenshots can't show fx animation reliably**: headless Chrome barely advances the card's clock, so
  `front2` mostly shows warp changes, not fx sprites/eyes. To check an fx pose, temporarily call your draw function
  with a fixed `t` (e.g. a test-only `const T0 = 2.3` added to `t`) and re-shoot, then remove it.
- **Don't run many Chrome shots in parallel** (8 at once timed out); use `shots.sh` (3 max) and `run_in_background`
  for full runs. Re-check the server is alive if shots look stale (`shots.sh` now refuses without one).

## Helpers for live hooks (canvas)
`rand(a,b)` (random, fine in fx), `clamp`, `inset(ctx)` (clip to the art area), `sparkleShape(ctx,x,y,s,rot)`,
`konpeito(...)`, `starShine(ctx, x, y, t, k)` (golden rays from a tree star), `Particles` (add/step/draw with
gravity, floor bounce, rolling), `svgImage(DEFS_COLOR, 'none', L(n, svg))` -> Promise<Image> (rasterize a
separate paper piece once to draw it moving on fx), `Snowfall(canvas, colours, n, rmin, rmax, seed, {flakes,
twinkle, speed, shadow})`.

## Overlay (`overlay: cv => ...`)
The 3rd Snowfall arg is the particle count: `0` = no falling bits (indoor cards like cozy use 0 or ~16 warm sparkles). Usually `new Snowfall(cv, ['#fff', '#eef4fb'], 90, 1, 2.6, <seed>, { flakes: .3, twinkle: .3 })`. Tinted to the
card's mood (blue-white on icy cards, warm gold sparkles indoors, `n = 0` for none). Snowfall already reacts to
the pointer (wind, gusts).

## live hooks
`warps(t, dt)` -> array (max 6) of 12-number warps, applied by the shader to the lit art:
`[type, amount, e1, e2, cx, cy, rx, ry, px, py, p1, p2]`; region = soft ellipse (`cx cy rx ry`), full effect inside
half radius. Types: 1 rotate around pivot (amount rad), 2 scale, 3 shift (amount, e1), 4 wave (amp, freq, speed,
dir p1 p2 from pivot), 5 layer shift (move only layers p1..p2 below py - a cut piece slides over what's under it).
Warps pull pixels backwards: a part can only move into space its own region covers. Bigger motion -> fx sprite.

`fx(fxCtx, sunCtx, t, dt, idle)`: sunCtx is under the falling-snow overlay (light, glows, spray); fxCtx is on top
of everything (eyes, whiskers, steam, sprites). Both cleared every frame.

`pointer(x, y, vx, vy, down)`, `leave()`, `press(x, y)` (tap/click down on the front), `release()` - card units.

## Recipes (copy and adapt)

### Blinking eyes (draw eyes live, NOT in the art)
```js
const lid = t => { const P = 3.8, n = Math.floor(t / P), u = t - n * P;
  const one = v => v < 0 || v > .2 ? 0 : Math.sin(Math.PI * v / .2);
  return Math.max(one(u - 2.6), n % 3 === 2 ? one(u - 2.95) : 0); };      // every 3rd blink is a double
function eyes(c, t, pts) { const k = lid(t);
  for (const [x, y] of pts) {
    if (k > .7) { c.strokeStyle = '#2b2b2b'; c.lineWidth = 1.5; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x - 3, y); c.quadraticCurveTo(x, y + 2, x + 3, y); c.stroke(); }
    else { c.fillStyle = '#2b2b2b'; c.beginPath(); c.ellipse(x, y, 2.6, 2.9 * (1 - k) + .3, 0, 0, 6.283); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(x + .9, y - 1.1, .8 * (1 - k), 0, 6.283); c.fill(); } } }
```
Use different periods per character so two blinking things never sync.

### Twitching whiskers
`const twitch = t => { const u = t % 2.9; return u < .5 ? Math.sin(u * 38) * Math.exp(-u * 7) : 0; };` then draw 3
thin curves per side whose angle adds `twitch(t) * .12` (see ski.js `whiskers`).

### Wobble / sway (a stack on a hand, a hat, an ornament)
Chain of rotate warps, each higher piece a bit more and a bit later:
`[1, .022*Math.sin(w*t), 0,0, cx,cy,rx,ry, pivotX,pivotY, 0,0]`, then `.03*Math.sin(w*t-.7)`, `.045*Math.sin(w*t-1.4)`.

### Fluttering cloth (scarf ends, flag, ribbon)
`[4, 1.4, .16, 7, cx, cy, rx, ry, knotX, knotY, dirX, dirY]` - wave travelling away from the knot.

### A limb that really moves (pawing, waving, wagging) - fx sprite
1. Leave the limb **out of the art** (and make sure what's behind it is complete).
2. `const img = svgImage(DEFS_COLOR, 'none', L(9, legSvg))` once (cache it), then in `fx`:
   `c.save(); c.shadowColor='rgba(70,45,30,.28)'; c.shadowBlur=2.5; c.shadowOffsetX=1.2; c.shadowOffsetY=1.6;
   c.translate(px,py); c.rotate(angle(t)); c.translate(-px,-py); c.drawImage(img,0,0,300,400); c.restore();`
   The canvas shadow stands in for the paper-lighting shadow. See sled.js `sledFx`.
3. Motion curve with rests: a few quick strokes then a pause (sled.js `sledPaw`).

### Jaw / lid / door that opens (layer shift)
`[5, 0, d, 0, cx, cy, rx, ry, 0, cutY, layerFrom, layerTo]` moves only those layers below cutY by d; draw the dark
mouth gap on fx (nut.js).

### Steam / breath / snore bubble (fx)
Steam: 3-4 soft wisps, each a short S-curve stroked with `rgba(255,255,255,.5)`, width 2.5-4, `filter='blur(1px)'`,
rising and fading on staggered phases (`u = (t/period + i/n) % 1`, y = base - u*30, x sways `sin(u*6+i)*3`, alpha
`sin(pi*u)`). Snore bubble: a circle growing over 2.5 s from the nose, white with .35 alpha and a highlight, pops
(quick scale up + fade) then rests 1 s.

### Soft sunlight (sunCtx)
Additive and blurred: `sc.globalCompositeOperation = 'lighter'`, warm `rgba(255,236,190,a)` with a, 0.06-0.3,
gradient that fades with distance from the source, `sc.filter = 'blur(3px)'`. A bloom radial gradient at the
source. Dust motes drifting along the beam. Aim at the pointer, drift slowly when idle (cozy.js `COZY`).

### Star glow / twinkle
`starShine(fx, x, y, t, .75)` on a tree top; twinkle fairy lights by redrawing a few bulbs with an alpha
`.4+.6*max(0, sin(t*2.6+ph))` glow on sunCtx.

### Hover / tap interaction pattern
Keep a target value set by `pointer`/`press`, ease toward it in `fx` (`v += (target - v) * min(1, dt*4)`), and when
`idle` animate the target yourself so recordings still show it.

### Watercolour wash (SVG filter, put in the art's `<defs>`, prefix the id)
```html
<filter id="xidWash" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB">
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
```
Use: `L(1, `<g filter="url(#xidWash)"><path d="..." fill="#f6d6cc"/></g>`)`. Rim darkness = the `.82 .8 .84`
values (lower = darker pooling); blooms = the `-.7 .55` alpha pair. Tested on the snowman example (sunset band).

### Coloured-pencil hatching
`<g filter="url(#crayon)">${marks(r, 40, samplerInsideThePiece, darkerTint, 6, .9, 60, .8)}</g>` - thin, many,
one angle (+-12 deg jitter built in), sampler restricted to the piece (ellipse test or the piece's own maths).

### White steam / breath over a light background
Stroke each wisp twice: first a cool grey-blue (`#9fb3c9`, +0.8 px offset, slightly wider), then white on top -
otherwise white steam vanishes over a white figure (see examples/snowman.js `steam`).

### Raised arm (reaching up, waving)
Put the near sleeve on a layer just above the jumper but below the collar and head, starting near the neck, so it
rises out of the shoulder with the join hidden. A sleeve laid on top of the body, or an extra shoulder blob, gives
a visible step or lump.

### Two people touching (arm in arm, hug, holding hands)
Split each arm into upper arm and forearm on different layers. Arm in arm: A's forearm goes over B's upper arm,
B's forearm under A's mitten. Hug: the back person's arms on a layer below the front person's body, mittens
peeking round on a high layer. Holding hands: both mittens overlap on one high layer, the front one slightly
bigger. Give each sleeve a tone different from the coat behind it.

### Sampler inside a curved shape (tree tier, blob)
Compute the half-width at height y from the shape's own maths and shrink by the mark length:
`const inTier = () => { const y = a + len + r() * (b - a - 2*len); const m = (y - a) / (b - a) * hw * .8 - len; return m > 0 ? [cx + (r()*2-1)*m, y] : null; };`
For an ellipse: `(x-cx)**2/(rx-len)**2 + (y-cy)**2/(ry-len)**2 < 1`.

### Eyes that follow the pointer (great cheap interaction)
Keep a look target set by `pointer(x, y)`; when idle, look at something moving in the scene. Draw each pupil
offset toward the target: `const a = Math.atan2(ty-y, tx-x), d = Math.min(1.2, Math.hypot(tx-x, ty-y)/40);`
`c.arc(x + Math.cos(a)*d, y + Math.sin(a)*d, 2.4, 0, 6.283)`, eased each frame. Combine with the blink recipe.
