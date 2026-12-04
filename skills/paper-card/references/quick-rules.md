# Quick rules (DRAFT mode - everything you need on one page)

**Look:** very cute hand-painted card - gouache paper cut-outs stacked in layers, watercolour wash for skies and
glows, coloured-pencil hatching on knits/hair/fur. Paper texture, sheen and layer shadows are automatic.

**Build:**
- Every coloured piece inside `L(n, ...)`; n 1 = background ... ~6-14 = the hero ... up to 21 = small frontmost bits. Back to front.
- Flat fills, no outlines, no gradients on skin/cloth. Crayon `marks()` on big pieces, sampler kept one stroke-length inside the piece; background marks inside `<g clip-path="url(#insetClip)">`.
- Limbs/scarves = thick round strokes (`limb()`). Pad thin sheets with an invisible `<rect fill="none">` or they get clipped.
- Contact shadows with your own `userSpaceOnUse` blur (template has `xidShadow`), not `#soft`.
- Prefix every global and SVG id with the design id. `rng(seed)`, never `Math.random()` in the art.

**Palette:** soft pastels (blush pinks, icy blues, sage/pine greens, cream) + a few Christmas reds and golds. No neon, no pure black/white areas. White figures on snow need a cool shade piece (`#dde7f2`).

**Characters:** simple round shapes, slightly big heads, closed-eye smiles (^ ^ laughing, u u cosy) or small dot eyes with a glint, rosy cheeks, tiny nose. Mittens with a thumb and cuff, not balls. One connected figure: head sinks into the scarf, sleeves cover shoulders, joins hidden. Far limbs/objects on lower layers than near ones. Pose sells the action (lean, stride, reach); groups overlap and interact.

**Cute beats exact (user, real-photo test v2):** every face is made cute whatever the photo's expression - either
smiling squinty eyes (^ ^) or round shiny eyes with 1-2 sparkles - plus a small smile and rosy cheeks. Never copy a
neutral/serious face as-is. Don't replicate the photo's exact pose or position; abstract a simple, pleasant, cute
version. Bodies only need normal-ish cute proportions (not a blob/slab) - simple shapes are fine, no need for
detailed garments. Speed matters more than fidelity.

**Borrow geometry for people from `examples/people-couple.js`** (the user-approved look): copy its
head/hair/face/torso/arms/legs/boots code and only change colours, hair, count and props. This cut photo cards from
18-42 min to ~4-5 min (test 2026-12-02). Rename its `photo2` prefixes to your id.

**People = real little bodies, never blobs or slabs (fb, real-photo test):** every person gets a normal cute body even when
the photo is only a selfie / face / bust - invent the rest. Head ~1/3-1/4 of height (big but not a bobblehead), short neck, short legs,
then: neck hidden in collar/scarf -> a simple soft torso in the outfit's colour with at most one detail (slightly
A-line, rounded shoulders) ->
two sleeves as `limb()` strokes ending in mittens/hands that DO something (hold a gift, hug, wave, rest on a rail)
-> short trousers/skirt -> two boots on the ground line. Bodies show waist/hem and arms; a tall plain rectangle is
a fail. Recipe in people-and-pets.md (section 2c). Couples/friends: lean in, heads tilted together, near arm round
the other's back or linked arms - copy the hug recipe, don't stand two columns side by side.

**Photos / illustrations of people and pets:** keep 2-4 likeness traits each (eye size + shape matched to the photo, hair shape+colour, glasses, beard, skin tone, outfit colours, fur markings); true skin/hair colours; flattering; everything else simplified and cute. Max 3-4 characters. Someone else's illustration: keep the idea and outfits, change pose, layout and setting; never trace.

**Safety:** no nudity/sexual content (absolutely nothing suggestive with kids), violence, hate, mocking real people, celebrity fakes, branded characters. Drop logos, house numbers, plates, background strangers.

**Composition:** 300x400 card, art inside x 9-291, y 9-391. One hero (or a small group) at 60-80% of card height, calm space around, 2-5 props, a ground line with contact shadows.

**Alive:** reuse twinkling snow or a similar overlay, one or two small loops, and one hover or tap response
with an idle demo. Start from the nearest worked example. A source prop can emit hearts when the pointer is
near it. Try the response on the live card, including touch when the card is meant for phones.

**Inside and greeting:** pick the template's gift, mug or cake to draw it on both pages and place the
hover effect. Edit a short greeting connecting the motif to the occasion. Use any words or names supplied.
Set the motif to `null` to use the shared inside.

## Six cover checks for a draft
1. Confirm the preview exported the requested design and check that thin shapes are drawn at full width.
2. Likeness: each person/pet's 2-4 traits are visible, and each person has a real body (arms, hands, legs, shoes, garment shape - no blob/slab).
3. The pose sells the action (lean, stride, reach, kick a leg back); groups overlap and interact, not a line-up.
4. Near/far layering right and one connected figure: no gaps at neck/shoulders, hands grip things, far limbs behind.
5. Nothing lost in its background: same-colour sleeve on coat, white on snow -> shade piece or different tone.
6. No stray marks poking past a piece or the card edge.
Fix only these, once, then show the result.

**Time:** aim for roughly five minutes per photo. Run `preview.mjs` to check the design and capture both
views together, allow one fix round, then show the source and result with the measured time.
