---
name: paper-card
description: Turn any photo (people, pets, places or objects) or illustration into a cute, animated paper-cut Christmas card - hand-painted look, layered paper depth, a small hover/touch interaction, and a matching inside illustration with a short greeting. Use when asked to make a Christmas or holiday card from a photo, or to review and polish a paper-card design.
---

# Paper card

**The point:** any picture in - an illustration or a real photo of humans - comes out as a very cute drawing that
looks hand-painted (gouache, watercolour, coloured pencil) on real paper: visible paper texture, a soft glossy sheen,
and the depth of stacked paper cut-outs. It stays recognisably *them* (2-4 likeness traits) and becomes adorable
(simple shapes, happy closed-eye smiles, rosy cheeks).

Each card is one JavaScript file, `designs/<id>.js`, inside a **card project**: a folder holding the card engine
(`card-engine.js`, `card-engine.css`, `card-scene.js`, `dev.html`). This skill ships the engine and five example
cards in `assets/starter/`. Use the card project the user names. Otherwise create one (for example `./paper-cards`)
with `scripts/new.sh`, which copies the starter in when the folder has no engine yet (the five example cards come
along as references; leave them, or drop one by deleting its file and its lines in `card-engine.js` and `dev.html`). Paths to `scripts/` and
`references/` below are relative to this skill's folder.

## Speed: draft first, polish only on request
**Default = DRAFT mode.** Spend most of the time on the cover. Use around five minutes per photo as a
planning target and report the actual elapsed time.
- Read `references/quick-rules.md` and start from `references/design-template.js`. When you need figure
  geometry, borrow it from `references/examples/people-couple.js` or the nearest example design.
- Spend the draft on the likeness, composition, festive details and paper layers on the cover. Reuse the
  engine's twinkling snow or a similarly light overlay, one small loop, and one response to hover or touch.
- Choose one motif from the photo and reuse it on the cover, inside and in the interaction. Start with
  the gift, mug or cake when it fits. For flowers or places, make a small paper cutout of a detail such
  as a bloom, sun or fountain. Write one short greeting using the same motif. Keep supplied names and wording.
- Run the combined preview check, then check the live interaction. Allow one fix round
  for visible problems. Show the original photo beside the cover, with a live preview or an open-card view
  when the draft includes a themed inside.
- For several pictures, use one shared direction and pick the two or three features that define each photo.
  Draw in parallel when available. Use separate scratch copies for concurrent registration, then gather
  the designs in one review copy and capture the batch. Record actual batch wall time.

**POLISH mode** - when the user picks a card to perfect, review the cover and its interactions in depth.
Give the inside the same treatment when it is part of the request.

## References for a full review
0. `references/guardrails.md` - three gates: is this picture OK to draw at all (no nudity/sexual content, violence, hate, mocking real people, copyrighted characters...), how to make *any* photo convert well, and the flattering/on-style check before showing the result.
1. `references/people-and-pets.md` - how a photo or illustration of people/pets/things becomes a cute character with likeness, skin and hair tones, and which medium (gouache / watercolour / pencil) to use where.
2. `references/photo-restyle.md` - the steps from a photo to a hand-drawn design.
3. `references/style-guide.md` - the look: paper construction, layer depths, palette, characters, composition, props, avoid-list, living touches, messages.
4. `references/review-checklist.md` - what every card must pass.
5. `references/engine-cheatsheet.md` - the helpers you can call (`L`, `marks`, `gift`, `pine`, `Snowfall`...), warps, and copy-paste recipes for blinking eyes, twitching whiskers, wobbles, fx sprites, steam, sunbeams.
6. `references/design-template.js` - the skeleton to copy for a new design.
7. `references/examples/snowman.js` - a complete worked example (watercolour sky wash, pencil hatching, steam, blink, hover interaction).
8. The card project's `designs/README.md` (the design file format) and one or two example designs closest to the new subject (people: `sled.js`; animals: `ski.js`, `cozy.js`; a single standing figure: `nut.js`; an object scene: `globe.js`). Copy their tricks.

## Workflow

1. Read `references/guardrails.md` and apply the input checks. Pick one clear subject, two to four
   recognizable details and a seasonal touch that fits the scene. Keep the key silhouette for buildings
   and the dominant shapes and colors for flowers. Simplify background clutter.
2. Run `scripts/new.sh <project-folder> <id>` to create the project if needed, then copy, rename and register
   the starter design. For an existing design file use `scripts/register.sh <project-folder> <id>`.
   Draw into the 300 × 400 card, within the 9 px border. Plan the stack back to front with `L(n, ...)`.
   Prefix globals and SVG IDs with the design ID.
3. Start one local server in the project folder, in the background:
   `python3 -m http.server <port> --bind 127.0.0.1 &` (stop it when you're done, e.g. `pkill -f "http.server <port>"`).
   Run `node scripts/preview.mjs <id[,id...]> <port> [card|quick|touch] [output-dir]` with Node 22+ and Chrome.
   Pass a comma-separated list for a batch. Each card has an isolated preview in one shared browser.
   The default `card` captures the front and inside. Use `quick` for front-only iteration. `touch` also tests the
   interaction: it glides the mouse onto the card, holds the button down and captures `<id>-touch.png` while held,
   so your `pointer()` and `press()` hooks show (headless frames can still miss very short fx bursts).
   The live card is at `http://127.0.0.1:<port>/dev.html?d=<id>&state=out` (`state` = sealed | out | open).
   Fill in `to` / `from` with the names the user gave (the inside signs "love, <from>").
4. Read the per-card error if any card fails. Fix the failing design or registration and rerun its ID.
   Use the paths printed by the current run as the list of verified exports.
   Check the screenshots, test the interaction with `touch` mode (or on the live card in a browser) and use the
   six quick checks in `references/quick-rules.md` and Gate 3 in `references/guardrails.md`.
   For polish, use the full review checklist and capture a second motion frame when useful with
   `scripts/shots.sh <project-folder> <id> <port> cover [output-dir]` (macOS). Set `PAPER_CARD_CHROME` if Chrome is in
   another location.
5. Pair each source photo with its verified cover. Include the interior or a live preview and report
   measured preview time separately from the time spent making drafts.

## Keeping this skill improving
When the user gives feedback on a card, add the lesson to `references/review-checklist.md` (one line, concrete,
with the example) and, if it's a reusable trick, a recipe to `references/engine-cheatsheet.md`. Note the date in
`references/changelog.md`.
