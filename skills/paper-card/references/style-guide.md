# Paper card - style guide

The look in one line: **a very cute hand-painted card - gouache, watercolour and coloured pencil on scissor-cut
pastel paper pieces glued in a little stack - with real paper texture, a soft satin-gloss sheen, and soft window
light so every piece casts a tiny shadow; one or two things on it gently alive.** Think picture-book cut-paper,
not vector clip-art, not 3D render, not a photo filter.

## 0. Media and paper finish (the "hand-made" feel)
| Medium | Where | How |
|---|---|---|
| Gouache (default) | figures, clothes, props, trees | flat opaque fill per paper piece + a lighter/darker shade piece + crayon `marks()` in the stroke direction |
| Watercolour wash | skies, sunset/glow bands, hills, puddles, soft dresses | the wash filter (engine-cheatsheet): wobbly blurred edge, mottled blooms, darker pigment pooled at the rim. Wide soft shapes, 2 overlapping tints max. Let it bleed past the inset edge (draw from x 2 to 298) |
| Coloured pencil / crayon | knit hatching, hair strands, fur direction, wood grain, whiskers, inside doodles | thin `marks()` (width .8-1.5) inside `<g filter="url(#crayon)">`, one colour a step darker/lighter than the piece |
| Paper texture | everywhere, automatic | cotton cardstock tooth from the shader grain + `#pcN` scissor wobble |
| Glossy / satin sheen | everywhere, automatic | the lighting shader's sheen skims the paper fibres and glints on cut edges as the light moves (`TUNE.sheen`). Don't paint highlights to fake it, except on genuinely shiny things (baubles, glass, a mug glaze) |
| Layers / cut-out depth | everywhere | `L(n)` stack heights -> cast shadows and lit cut edges (section 1) |

## 1. Paper construction (what makes it look hand-made)

The engine does most of this for you as long as you build the art the right way:

| Real-world thing | How we get it |
|---|---|
| Each piece is a separate sheet of paper | Wrap it in `L(n, ...)`. Every `L` gets a scissor-wobble filter (`#pcN`, displacement 2.6) and its own height in the depth map |
| Sheets stacked on top of each other | `n` = stack height 1..24. The WebGL shader turns height steps into cut-edge highlights and soft cast shadows that follow the cursor light |
| Paper tooth / cardstock grain | Added by the shader (`TUNE.grain`) on every pixel; the card itself is cream `#fffdf9` cotton paper |
| Crayon / dry-brush texture | `marks(r, n, sampler, colour, len, width, angle, opacity)` - short strokes a shade lighter or darker than the piece, all roughly the same angle (follow the form: along a sleeve, across a scarf, radial on a tree) |
| Hole-punched snow, confetti | `snowDots(...)` on a low layer (they're glued, not falling) |
| Falling snow / sparkle | The `overlay` canvas (`Snowfall`), never in the static art |

Rules:
- **Flat fills.** One solid colour per piece. Shading = a second, smaller paper piece in a darker/lighter tint, or
  crayon marks, or a very low-opacity rect (`#3a2020` at .06) - not gradients. Exceptions that read as paper
  still: shiny baubles (`radialGradient` sphere, see cozy.js), glass (`#globeFill`), wine.
- **Strokes are paper strips.** Limbs, scarves, poles, ribbons are thick round-capped strokes (`limb(d, w, col)`),
  which read as cut strips. Thin lines (< 1.5) only for ink details: eyelids, mouths, whiskers, stitching.
- **No black outlines.** Edges come from the paper lighting. Darkest ink is warm `#2b2424` / `#4a2e26`, used tiny.
- **Wobble, don't trace.** Shapes are simple curves (2-6 Q/C segments); the filter adds the jagged scissor edge.
  Don't hand-draw jaggedness.

### Depth (layer numbers)
Higher = closer to the viewer = bigger shadow. Typical stack:

| n | What |
|---|---|
| 1 | background sheet (sky, wall, coloured backing) |
| 2-3 | far scenery: hills, far trees, window, rug, snow ground drifts |
| 3-5 | things behind the hero: far limbs, far ski/pole, sled runners, tail, floor shadow shapes |
| 5-12 | the hero's body, back to front (far leg, far arm, torso, near leg, head, scarf, near arm, near hand) |
| 12-21 | held props and small frontmost bits (gifts in a hand, a bow, a star on top) |
| 22-24 | rare; only tiny top details |

Each step of 1 makes a visible but small shadow. Jump 2-3 levels where a piece really sits on top (a hand over a
pole, a bow on a gift). Don't put the whole picture on 1-3 levels (looks flat) or spread a single figure over
20 levels (looks like a pop-up book). `gift(x, y, w, h, box, ribbon, base)` uses 4 levels from `base`.

## 2. Palette

Soft, warm, slightly chalky pastels with a few saturated Christmas accents. Nothing neon, no pure `#000`/`#fff`
fills on big areas (white snow is `#f8f6f1` / `#f8f7f3`, page `#fffdf9`).

| Family | Colours used |
|---|---|
| Paper / snow / cream | `#fffdf9` `#f8f6f1` `#f4eee8` `#f6eee6` `#fbf6ec` `#f7f0e3` `#eaf0fc` `#dde7fa` |
| Pinks | `#f0b6bf` `#f7d4d7` `#eba3b2` `#f2a4ba` `#f4adc1` `#f387b8` `#f6bccd` `#ec4c9f` (accent) |
| Blues | `#b9d2d8` `#cddff0` `#a9c8ea` `#97b0c6` `#a6bfd2` `#7ea6e0` `#4472bb` (mittens) `#2f3763` (navy) |
| Greens | trees `#1f5c3d` `#23663f` `#276d44` `#2b7548` `#2f4d3d`; fresh `#3f8a4a` `#4f9a5a` `#30806a`; olive coat `#7d8a4c`; mint `#9fcfb8` `#d4e8d8` |
| Reds | `#d9473f` `#e0514a` `#d8443e` `#cc3d48` `#dc4a54` `#c0352f` (ribbon) |
| Golds / yellows | `#f2c34c` (star) `#e9b54a` `#f0c55c` `#edb54d` (rug) `#cf9f42` `#f2c230` `#fbe08f` |
| Browns | wood `#6e4a2b` `#b5804f`; boots `#5c3728` `#6b3b2b`; hair `#a0573a` |
| Skin / fur | skin: full range in people-and-pets.md (light `#f7dccc` to deep `#7a4a34`); tan pup `#ebbd93`; grey cat `#b7c1c6` (stripes `#858f95`); siamese `#eadcc8` + `#6a554e` |
| Dark fur | tuxedo/black cat `#3a3436` `#4a4346` (never pure black) with white `#f6f2ec` bib/paws; dark tabby stripes `#5a5052` |
| Cheeks / ink | blush `#f4a8b0` `#f29c9c` `#f2b0bc` (opacity .7-.85); ink `#2b2b2b` `#2b2424` `#4a2e26` `#5a4a4a` |

A card picks a **base mood** (pink, icy blue, sage-and-snow, cream room) and 2-3 accents. Contrast between a piece
and what's behind it comes from value (light figure on mid background or vice versa), not from outlines.

## 3. Characters

- **Simple shapes.** Head = ellipse; body = one soft blob path; limbs = thick round strokes; mitten/paw = circle or
  small rounded path; boots = a little shoe path. Proportions are chibi-ish: head 1/4-1/3 of body height for
  animals, ~1/6-1/7 for the girl (taller, elegant).
- **Faces**: closed-eye smiles (`q` arcs curving down = happy closed eyes), or small dark dot/oval eyes with a tiny
  white glint. Rosy cheek ellipses always. Small triangle nose. Cat mouth `q2 2.6 4 0 q2 2.6 4 0` ("w"). Tiny pink
  tongue for silly/tipsy. No eyebrows unless needed for character; no teeth (except the nutcracker).
- **Cats**: triangular ears with pink inner triangles, muzzle patch, whiskers drawn live (thin lines, so they can
  twitch), striped tail. **Dogs**: floppy darker ear piece, big nose oval, collar with a tag.
- **People** (full guide in people-and-pets.md): soft skin ellipse face, hair as one big shape plus 2-3 lighter strand strokes, a holly sprig or hat.
- **Clothing is the colour**: knitted scarves (pink), mittens (blue with a cream knitted cuff), snowsuits, coats
  with 3 buttons, santa hats with a cream brim. Patterns are simple stripes/gingham/zig-zags, never busy prints.
- **One connected figure** (see checklist B): head sits *into* the scarf/collar, scarf wraps the neck, arms come out
  of the shoulders, legs out of the hips. Hide every join under another piece.
- **Pose** has a clear silhouette and a little personality (leaning into the slope, carrying a wobbly stack,
  sprawled tipsy on a rug). Three-quarter view works well; pure profile is fine for walking.

## 4. Composition (300 x 400 card)

- The art fills the inset: everything inside x 9..291, y 9..391 (`#insetClip`, `inset(ctx)`); the cream paper border
  shows round the edge. Background sheets go edge to edge of the inset.
- A group of small characters (cats peeking from a tree, a family) is fine, but 3-4 max and each face at least
  ~30 units wide so it reads at thumbnail size; drop extras rather than shrinking everyone.
- One hero, placed a bit off-centre or centred and framed (nutcracker in a wavy ribbon frame, tree in a globe).
  Roughly 60-80% of the card height and big enough to read at thumbnail size - compare with the other cards' heroes; when in doubt go bigger (a test card at 62% read too small next to them). Leave calm space (sky, snow, wall) around it - the falling snow lives there.
- A ground plane: snow line, slope, floor horizon with a rug foreshortened into an oval. Contact shadows under feet,
  sled, objects (`#soft` blurred ellipse, ~.3-.55 opacity, cool grey on snow, warm brown on rugs).
- Depth cues: far things smaller, paler and on lower layers (pines on the horizon), near props bigger at the bottom
  corners (baubles on the floor).
- 2-5 props that tell the story: gifts, pines, sled, skis, baubles, candy cane, cocoa, cake, a bottle, mittens.

## 5. Typical props (reuse helpers)
`gift()` stacked boxes with bows; `pine()` little layered trees; tiered tree with ornaments (cozy.js `cozyTree`);
`star()` and `sparkle()` for tree tops; candy cane (`stroke-dasharray` red over cream); baubles (sphere gradients);
mittens on a string (ski inside page); holly sprig (two leaf paths + red berry); wavy ribbon frame (`wavyFrame`
in nut.js); snowy window with panes; sled; skis (`skiShape`); paw prints.

## 6. Avoid
- Clip-art perfection: perfectly symmetric shapes, ruler-straight lines, evenly spaced rows of anything.
- Realistic shading, gradients on clothes/skin, photo textures, drop shadows done by hand (the lighting makes them).
- Black outlines, thin hairline borders around shapes, text in the art.
- Busy backgrounds, too many props, tiny details that disappear at phone size.
- Detached parts, stray artifacts, odd patterns (see checklist).
- Cold/neon colours, pure black or pure white big areas, harsh contrast.
- White on white: a white figure (snowman, white cat, cream sweater) on snow or cream paper needs a cool shade
  piece on its shadow side (`#dde7f2`) and the ground a step bluer/darker (`#eef3f8`), or it disappears.
- Anything scary, sad, or ad-like. It's cosy, cute and a little funny.

## 7. Living touches (the card front is "alive" while it's out of the envelope)

Two kinds, both small and loop forever, plus one interaction:
- **Idle loops** (subtle, slow, organic, with rests): blinking eyes (every ~3.8 s, sometimes a double blink),
  twitching whiskers, a scarf rippling in the wind, a gift stack wobbling on a hand, a pup pawing at the sled,
  a snore bubble growing/popping, a sneaky tail wag, steam curling from cocoa, a star shimmering, powder spraying
  off skis, fairy lights twinkling, dust in a sunbeam.
- **One interaction** that fits the subject: shake the snow globe with the cursor; sunbeams follow the cursor; the
  nutcracker chomps and pops sugar stars; a cane twirls on hover; tap the cat to make it purr/stretch.
  Must still look good with no pointer (`idle` = no pointer for 2.5 s -> run a gentle demo of it).
- Light is **real soft sunlight**: additive, warm, fading with distance and blurred (`globalCompositeOperation =
  'lighter'` or low-alpha warm gradients + `filter = blur`), never paint strokes; no need for window-pane stripes.
- Motion is small: rotations of 0.02-0.06 rad, shifts of 1-5 units, periods 2-4 s, eased (sin, damped spring).
  Nothing should look like a GIF jumping. Keep hooks deterministic in `t` so the video export matches.

## 8. Inside-left page and the message
Carry one cover detail into the inside and use it in a short greeting. Reuse the cover's drawing at a smaller
scale when possible. Use the user's wording and names when supplied. The engine's shared inside-left page
and the greeting in `design-template.js` are the standard option for cover-only drafts.

- A custom inside-left page (`inside`) can have a small doodle about the card's story, sparse and on 2-5 layers:
  ski tracks + mittens + tiny pine for the skier; paw prints leading to a bone with a bow for the pup. Pale colours
  (it sits behind the text page). Not generic sprinkles; leave generous empty paper.
- A **custom message** (`msg`) can be cute, Christmas-y and tied to the picture, with a pun or rhyme,
  **~120 characters max**. Examples: "Wishing you a purr-fect Christmas, fresh snow and fun! May all your slopes be
  downhill and full of sun!" / "Give this globe a shake and watch it snow — you're the sweetest little sprinkle I
  know! Stay sparkly!" / "Crack a smile, it's Christmas cheer! We're totally nuts about you all — sugar plums and
  hugs this year!" / "Meowy Christmas! One more sip, one more nap by the tree. Stay purr-fectly cozy (and a bit
  tipsy) with me!" / "You melt my heart! Sending cocoa-warm hugs, marshmallow dreams and a snow-merry Christmas." Sample `to`/`from` are short friendly names.
