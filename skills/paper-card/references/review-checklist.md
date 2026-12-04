# Review checklist

Use the six quick checks for a draft. For a polish request, use the applicable sections below and zoom-crop
the hero as needed to judge joins, hands and layering.
Lessons marked (fb) came straight from the user's feedback; keep adding to this list.

## A. Near / far layering
- [ ] Every limb and held object has a clear near/far side, and the far one is on a lower layer (fb: the ski pole in the far paw goes *behind* the far leg; the near pole in front of everything).
- [ ] Paired things sit side by side in perspective, not one behind the other (fb: two skis are parallel, the far one offset up-screen by a stance width, not hidden behind the near one).
- [ ] A hand holding something is clearly in front of it (fist round a leash, thumb over the top) or under it (palm-up under a gift stack, thumb wrapped up the side) - decide which and layer it so (fb).
- [ ] Things resting on the ground touch it and have a contact shadow; nothing floats.
- [ ] Far scenery is smaller, paler, lower layer; near props bigger and lower on the card.

## B. One connected figure
- [ ] Head, scarf/collar, body, arms, legs read as **one figure**, not stuck-on pieces (fb). Every join is hidden under another piece (head sits into the scarf, sleeve covers the shoulder, boot cuff covers the ankle).
- [ ] Scarves wrap the neck smoothly: a back loop behind the neck, a front wrap over it, a knot, hanging or flying ends (fb).
- [ ] Limbs start inside the torso shape and bend at believable joints (thigh forward to a knee, shin back to the boot).
- [ ] Proportions are consistent (both arms the same thickness, both legs the same length in perspective).

- [ ] The pose sells the action (leaning, mid-stride, reaching, kicking a leg back); people in a group overlap and interact, not standing in a line (test: skaters looked like they were posing, not skating).
- [ ] Raised arms rise out of the shoulder with no step or lump; touching people follow the two-people recipe.

## C. Hands, feet, details
- [ ] Hands read as mittened hands gripping (mitten shape + thumb + knitted cuff, fingers implied by 1-2 ink curves), not blue balls (fb). Paws: a pink/cream pad shape, not a plain circle, when big enough to see.
- [ ] No stray artifacts: no water-drop shape under a foot, no odd pattern on trousers, no stray line through a scarf, no unexplained blobs (fb). Check every `marks()` call lands inside its piece: sampler kept one stroke-length inside the edge (test: stray dots on a leg and under a gift).
- [ ] Patterns are simple and intentional (stripes, gingham); plain fabric is plain.
- [ ] Features don't cover each other: a nose/carrot over a cheek, a hand over the mouth, a hat brim over the eyes (test: snowman's carrot hid his right cheek).
- [ ] White/light figures read against light backgrounds: cool shade piece on the shadow side, ground a step darker (test: snowman vanished into the snow).
- [ ] Faces: eyes level and correctly spaced for the head turn, cheeks present, nose centred on the muzzle, smile small.

- [ ] No clipped pieces: thin limbs, poles and tail tips keep their full width and round ends (pad the sheet, see cheatsheet gotchas).

## D. Decorations and light
- [ ] Decorations look organic, never evenly spaced: clusters and gaps, mixed sizes and kinds, a few tucked half under a branch, heavier toward branch tips (fb). No grids, no straight rows.
- [ ] Light looks like real soft sunbeams: additive, warm, blurred, fading with distance (fb). Not paint strokes; no hard edges; no window-pane stripes needed (fb).
- [ ] Shadows are soft and light (contact shadows .3-.55 opacity), not black blobs.

## E0. Likeness and medium (photos / illustrations of people and pets)
- [ ] Every person has a normal cute body - garment shape with details, two arms ending in hands that do something, legs, boots on the ground - never a blob or tall slab, even from a selfie (fb, real-photo test).
- [ ] Likeness goes beyond hair: eye size relative to the face (fb: big-eyed boy got tiny dots), eye shape/spacing, face shape, brows where they matter (fb: couple was not recognisable from hair alone).
- [ ] Each person/pet keeps its 2-4 likeness traits from the input (hair shape and colour, glasses, beard, skin tone, fur markings, ear shape) - put the input and the screenshot side by side.
- [ ] Cute, not uncanny: simple face (dots or closed-eye arcs, tiny nose, rosy cheeks), no realistic shading.
- [ ] Skin and hair tones respect the real person (softened, never lightened/changed).
- [ ] It reads as painted: gouache pieces with crayon marks, a watercolour wash where there are soft big areas, pencil hatching on at least one textile/fur/hair area. Paper tooth, sheen and layer shadows visible in the screenshot.

## E. Style fit
- [ ] Pastel palette from the style guide; 1 base mood + 2-3 accents; no neon, no pure black/white areas.
- [ ] Everything coloured is inside an `L(n, ...)` and has crayon `marks()` where the piece is big.
- [ ] No outlines, no gradients on cloth/skin, no text in the art.
- [ ] Composition: one hero, calm space around it, art fills the inset, border visible.
- [ ] It looks like it belongs next to the starter cards globe / sled / ski / nut / cozy at thumbnail size.

## F. Living touches
- [ ] At least one subtle idle loop that fits the subject (fb examples: wobbly gift stack, pawing dog, blinking eyes, twitching whiskers, snore bubble, sneaky tail wag, steam).
- [ ] One cute interaction (hover / drag / tap), with an idle demo when no pointer (fb examples: cane twirl on hover, snow globe you shake with the cursor, sunbeams following the cursor).
- [ ] Motion is small, eased, with rests; nothing jumps or tears (warp regions don't pull in neighbouring pixels - check two frames).
- [ ] Hooks are deterministic in `t` where possible (video export replays them).

## G. Inside page and words
- [ ] The inside echoes one identifiable cover motif and the editable greeting ties it to the occasion. Use
  words or names supplied by the user. Use the shared inside and greeting for an explicitly standard draft.
- [ ] Inside-left page has its own small on-theme doodle, sparse and pale, not generic sprinkles (fb). Main motif ~1/4-1/3 of the page height; tiny scattered bits read as specks at phone size (test: snowman's first mug was too small).
- [ ] `msg` is cute, cheesy, Christmas-y, tied to the picture, has a rhyme or pun, <= ~120 characters (fb). `name` is 1-3 words.

## H. Technical
- [ ] `scripts/preview.mjs` renders the card with no error line (it names the failing file and line, and catches a design that silently fell back to another card).
- [ ] All globals and SVG ids are prefixed with the design id (no clashes with other designs).
- [ ] Deterministic art (`rng(seed)`, no `Math.random()` in `art`/`inside`).
- [ ] Verify the hover or touch response on the live card. Capture a zoomed front for a draft, the open card
  for themed interiors, and a second front frame for polish where it helps review motion.
- Check each person in a close selfie against the source. Keep the hair silhouette and garment contrast readable at thumbnail size, including a long warm-brown cut beside a dark swept cut and a cream jacket beside an olive one.
