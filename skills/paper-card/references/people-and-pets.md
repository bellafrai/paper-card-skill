# Turning any picture into a cute character (people, pets, things)

The core promise of this skill: **any picture - an illustration, a phone photo of real people, a pet, a house, a
mug - becomes a very cute hand-painted cut-paper drawing** that still clearly is *them*. Likeness comes from a few
traits, cuteness comes from simplifying everything else.

## 1. Read the picture (write these down before drawing)
| What | Note |
|---|---|
| Who / how many | 1 hero is best; 2-4 people as a group is fine (family, couple, friends + dog). More than 4: pick the key ones or make them smaller in a row. |
| Likeness traits (2-4 per person) | hair colour + cut + parting, fringe/bangs, curls, bun, beard/moustache, glasses shape, skin tone, freckles, a hat, a signature jumper colour, earrings. Pets: fur colour, markings (patches, socks, mask), ear shape (pointy/floppy), tail type, size relative to people. |
| Pose and gesture | don't replicate the exact pose/position - pick a simple cute pose (lean together, hold a gift, wave). |
| Expression | everyone becomes happy AND cute, even if serious in the photo: smiling squinty eyes (^ ^) or round shiny eyes with 1-2 sparkles, small smile, rosy cheeks (user: the calm boy must smile). |
| Props worth keeping | a mug, a bike, a guitar, a dog lead, a baby in arms. Max 2-3. |
| Setting | replace it with a simple Christmas scene that fits (snowy street, sofa by the tree, window, ski slope, sled). Keep ONE fun hint of the photo's place as a festive version (the mall's giant teddy in a santa hat - the user loved it). **Travel / landmark photos**: the landmark IS the point - keep it and winter it (snow on roofs, frozen pond, lights). |
| What's out of frame | selfies and busts only show heads/shoulders: still draw full little bodies (see 2c). Hands of someone out of frame (squishing a pet's cheeks) can stay as mittened hands with sleeves from the edge. |

## 2. Simplify into a cute figure
- **Chibi-leaning proportions** (ONE rule, same as 2c): adults head ~1/3-1/4 of total height (about 3-3.5 heads tall
  incl. legs, short necks hidden in the collar); kids and animals head ~1/3 or bigger; round soft bodies, short limbs, small hands (mittens) and feet (boots).
- **Face**: skin ellipse; eyes = two small dark ovals or closed-eye arcs, set a bit low and wide; tiny nose (a short
  curve or small blush-coloured oval) or none; small mouth arc; always two rosy cheek ovals. No lashes, brows only
  if they carry character, no lips, no wrinkles; teeth only as a thin cream strip inside an open laughing smile when a big toothy grin is a likeness trait. Glasses = two thin rounded frames (ink colour, 1.2 wide).
- **Hair is one big paper shape** with its own silhouette (that's the likeness), plus 2-4 lighter crayon strands
  following the flow, maybe a second darker piece behind the head for depth. Beards: one soft shape over the chin.
- **Clothes = flat colour pieces** in the photo's colours mapped to the palette; replace logos/prints with a plain
  piece or a simple stripe/gingham; add one Christmas touch (scarf, santa hat, knitted jumper with a zig-zag,
  reindeer antlers headband).
- **Eyes**: two kinds of happy closed eyes - laughing `^ ^` (arc bulging up, mid-laugh) and content `u u` (arc
  bulging down, cosy/sleepy). Pick from the input's mood. Closed eyes can't blink, so put the blink on a pet or a
  second character with open eyes.
- **Pose must sell the action** (input or not): skating = lean forward, one leg kicked back, arms out for balance;
  walking = mid-stride; reaching = up on tiptoe. Two friends overlap and interact, never stand side by side in a
  line facing us. If the result looks like people posing for a photo, push the pose further.
- **Pets**: fur base colour + 1-2 marking pieces on top (layer +1), ears as their real shape, a collar with a tag;
  big round eyes or closed happy eyes - if huge eyes ARE the pet's signature (the cheek-squish cat), keep them big and open, that's the likeness; tongue out for dogs if the photo has it.
- **Groups**: overlap figures slightly (shoulders behind shoulders) so they read as together; tallest at the back
  or side; kids/pets in front on higher layers; heads at slightly different heights; everyone's feet on one ground
  line with contact shadows.

## 2c. Body recipe for people (the fix for "blob" bodies - user feedback on the first real-photo test)
Draft results drew people as a head on a tall plain block; the user wants a normal body with real clothing.
- **Proportions** (300x400 card, hero ~250 tall): head ~70-80 wide, whole figure ~3-3.5 heads tall incl. legs; neck
  barely visible (collar/hair cover it); legs short - long necks and long legs lose the cuteness (v2 test). Kids shorter.
- **Men's hair**: side hair stays above the jaw; put the volume on top and over the ears, no hair piece behind the
  neck - otherwise a fluffy middle-parted cut reads as a girl's bob (v2 test).
- **Boys/men with longish hair** (fb: the capped young man in the trio read as a girl): keep hair short at the sides
  or tucked behind the shoulders, straighter brows, slightly broader shoulders, a cap with a real peaked bill.
- **Wavy is not curly** (fb: fluffy wavy hair became tight round curls): wavy = a few big S-shaped locks with soft
  points; only use small round bumps for genuinely curly hair.
- **Torsos**: round the shoulders and taper slightly at the hem so bodies don't read as boxes.
- **Seated scenes** (around a table): fine to hide legs; show arms and hands on the table instead.
- **Summer clothes in a winter card**: keep the photo's garment as the likeness (tee, shirt) and add one cosy
  Christmas layer if it fits (scarf, open cardigan, santa hat) - don't swap the outfit away.
- **Torso** = the garment's own silhouette: shoulders rounded, slightly wider at the hem, a visible hem/waistband;
  1-3 garment details from the photo as small pieces (zip line, hood edge, chest pocket, quilt lines, stripe).
- **Arms** = two `limb()` strokes ~16-20 wide in the sleeve colour, starting inside the shoulder, bent at the elbow,
  ending in a cuff + mitten/hand. Give hands a job: hold a gift/mug, wave, hug the other person, rest on a rail.
  Far arm on a lower layer than the torso, near arm above.
- **Legs** = two short rounded trouser/skirt pieces (or tights) and two boots resting on the ground line with a
  contact shadow. Selfie input -> invent plausible ones matching the outfit (jeans/navy trousers + boots is safe).
- **Two people**: overlap shoulders ~25%, tilt heads ~6-10 degrees toward each other, the near person's arm goes
  round the other's back (hand visible on the far shoulder) or arms linked; heads at slightly different heights.
  Tilting a head with `<g transform>` leaves live blink eyes behind - compute the eye points with the same
  rotation (or don't blink the tilted head).
- **Ears**: long hair covers them; otherwise a small simple skin-coloured half-oval tucked at eye level, never a
  flat shape stuck on top of the hair (user: the girl's ears looked weird in v3).
- **Avoid the stock 'figurine' face** (user: the boy looked like a mass-produced Japanese figure): wide staring
  dot eyes + arched brows + tiny smile reads generic. Prefer soft smiling/curved eyes, a slightly lopsided warm
  smile, eyes set a bit lower, brows lighter or hidden by the fringe.
- **Eye SIZE follows the photo** (fb: the boy has relatively large eyes but got the same tiny dots as everyone):
  compare each person's eye size to their face and scale the dot/oval eyes to match - large-eyed people get bigger
  ovals with a glint (~1/6 of face width), small/narrow eyes get smaller ovals or happy arcs. Never give everyone
  identical stock eyes.
- **Faces for likeness, not just hair**: eye shape and spacing (almond vs round, how wide-set), face shape (oval /
  round / pointed chin), brows when they carry the look (straight, arched), the mouth's mood. Hair alone was not
  enough for the user to recognise the couple.

## 2b. When the input is someone else's illustration
Invented characters' outfits and colours *are* their identity for this card - keep them (that's what the user
liked). Make it ours by changing everything else: new pose, new composition (mirror, re-stage), new setting and
props, our paper construction, original faces and hair shapes; never trace. Optionally swap one accent per person.
Never keep a famous/branded character (see guardrails.md).

## 3. Skin and hair tones (respect the person; soften, don't whitewash)
| Skin | light `#f7dccc` `#f7cdb6` · medium `#e9b896` `#d9a27a` · tan `#c88a63` · deep `#9c6446` `#7a4a34` |
|---|---|
| Blush | lighter skins `#f4a8b0` (opacity .75-.85); deeper skins `#e07f7a` / `#c9605a` (opacity .55-.7) |
| Hair | auburn `#a0573a` · brown `#6e4a35` · dark `#3a2a26` · black `#2a2224` · blonde `#e6c37a` `#d9ab5e` · grey/white `#d8d4cf` `#f1ede6` · strands one step lighter |
Keep the person's real skin and hair colour family; only shift toward warm, slightly lifted pastel values.

## 4. Pick the painting medium per piece (all on paper cut-outs)
Most of a card is **gouache cut paper** (flat opaque fills + crayon marks). Add the other two where they help:
- **Watercolour wash** for soft big areas: skies, sunset bands, hills, glows, puddles, a dress or a sea. Use the
  wash filter recipe (engine-cheatsheet): wobbly blurred edge, mottled bloom, darker pigment pooled at the rim.
- **Coloured pencil / crayon** for texture and detail: hatching on knitwear, hair strands, fur direction, wood
  grain, whiskers, little doodles on the inside page (`marks()` thin, inside `<g filter="url(#crayon)">`).
- **Gouache** for every character body, clothing, prop: flat fill + a lighter/darker shade piece + crayon marks.
The paper finish on top (tooth, satin sheen, cast shadows between layers) is automatic - see the style guide.

## 5. What to avoid with real people
- Uncanny half-realism (realistic noses, detailed eyes, shaded faces). Cute and simple wins.
- Changing skin colour, body type in an unkind way, or anything that could read as mocking.
- Brand logos, readable text from the photo, other people's faces in the background.
- Copying an illustration's exact drawing (another artist's style/characters). Use it as subject reference only and
  redraw in our style.
