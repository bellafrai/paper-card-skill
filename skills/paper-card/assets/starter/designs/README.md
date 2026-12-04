# Card designs

One file per card. Load order on every page: `card-engine.js` → `designs/*.js` → `card-scene.js`.
A design file may use anything from `card-engine.js` (helpers `rng`, `L`, `star`, `marks`, `snowDots`, `gift`, `pine`,
`sparkle`, `f`, `rand`, `clamp`, `sparkleShape`, `konpeito`, `starShine`, `inset`, classes `Snowfall`, `Particles`,
`LitSurface`, the SVG filters `#gouache #crayon #crayonText #soft`, gradient `#globeFill`, clips `#globeClip #insetClip`,
pattern `#gingham`).

```js
CARD_DESIGNS.<id> = {
  name, to, from, msg,        // sample card shown in the gallery (msg: short, fits the inside page, ~120 chars)
  art: () => svg,             // the front, in 300x400 card units. Wrap paper layers in L(n, ...) — n (1..24) is the
                              // paper stack height used by the lighting (higher = closer to the viewer, casts shadow)
  inside: () => svg,          // optional: art for the inside-left page (300x400), same L(n, ...) convention
  overlay: cv => obj,         // the live particle layer (600x800 canvas, draw at 2x). obj may have:
                              //   start() stop() draw() step(dt) shake(power) tilt(x|null, y) stir(vx, vy, down) settle()
  live: {                     // all optional; only called while the card front is showing ("out")
    warps(t, dt),             // -> up to 6 warps that move parts of the lit art, see below
    fx(fxCtx, sunCtx, t, dt, idle), // draw extra live bits; both 2D contexts are already scaled to card units and cleared.
                              //   sunCtx sits under the overlay, fxCtx on top of everything. idle = no pointer for 2.5 s
    pointer(x, y, vx, vy, down), // pointer over the front (card units, velocity in units/s, down = button held)
    leave(),                  // pointer left the front
    press(x, y), release(),   // button down on the front / up anywhere. A drag (>12px) never counts as a tap.
  },
};
```

## Warps (moving parts of the already-lit paper art)
Each warp is 12 numbers: `[type, amount, e1, e2,  cx, cy, rx, ry,  px, py, p1, p2]`.
`cx cy rx ry` is a soft elliptical region (full effect inside half the radius, fading to 0 at the edge).
- `1` rotate: `amount` radians around pivot `px py`
- `2` scale: `amount`/`e1` = x/y scale delta around the pivot
- `3` shift: move by (`amount`, `e1`); if `p1 > 0` only below `py`
- `4` wave: amplitude `amount`, frequency `e1`, speed `e2`, along direction (`p1`, `p2`) from the pivot
- `5` layer shift: move by (`amount`, `e1`) only paper layers `p1..p2` and only below `py` — a cut-out piece slides
  cleanly over what's underneath

Warps sample the image *backwards* (they pull pixels from where the part used to be), so a part can only move into
space its own region covers. For bigger motion, draw the part on `fxCtx` instead (e.g. rasterize a small SVG of it once
and draw it rotated each frame), and leave a hole-free background under it in the art.

## Trying a design
Server: `python3 -m http.server 8765 --bind 127.0.0.1` in the project folder (any free port works; stop it when you're done).
- Browser: `http://127.0.0.1:8765/dev.html?d=<id>&state=out` (`state` = sealed | out | open, add `&zoom=1` for a big front)
- Screenshots: `node <skill>/scripts/preview.mjs <id> 8765 [card|quick|touch] [output-dir]` (see the skill's SKILL.md)
