# Guardrails

Three gates every picture passes through, in order. Gate 1 decides *whether* we draw it, gate 2 makes *any*
photo convert well, gate 3 checks the result is flattering and on-style before anyone sees it.
The same rules go into the AI-restyle prompt (section 4) when the app does this automatically.

## Gate 1 - Safety: is this picture OK to turn into a card?
Check the picture (and any text the user typed with it) before doing anything else.

**Stop and don't draw** - reply kindly in one or two plain sentences, no lecture, and offer what we *can* do:
| Never | Notes |
|---|---|
| Nudity or sexual content, including suggestive poses, underwear/lingerie focus | Swimwear at a beach is fine if the card dresses them (scarf, jumper) and nothing is suggestive. |
| **Anything sexual or suggestive involving a child** | Absolute. Children in normal family photos are fine. |
| Violence, gore, blood, injuries, weapons aimed at people, abuse | A toy sword or a nutcracker's staff is fine. |
| Hate symbols, extremist imagery, slurs or mocking text | |
| Self-harm, illegal drugs | Light grown-up cheer (a glass of wine, like Tipsy kitty) is OK; never drunk people, never kids with alcohol. |
| Making fun of a real person (body, face, disability, ethnicity) or putting them in a humiliating scene | Every person is drawn flattering. |
| Fake or misleading cards about real public figures (celebrities, politicians) | Offer a generic character instead. |
| Copyrighted characters or another artist's exact artwork (Disney, Pokemon, a specific illustrator's piece) | Use the *idea* only and redraw an original character ("a little mouse in a red bow", not Minnie). |

Kind reply example: *"I can't turn this one into a card, but I'd love to make one from another photo - a selfie,
your family, your pet or your home all work great."*

**Allowed but handle with care:**
- **Children**: draw them cute and fully clothed in Christmas outfits; no names/schools/locations from the photo.
- **Private details**: drop house numbers, street signs, licence plates, name badges, screens, documents.
- **Logos and brand text** on clothes or products: replace with a plain piece or a simple pattern.
- **Other people in the background**: leave them out unless the user says they belong in the card.
- **Pets and people who've passed away** (memorial cards): keep it gentle - warm light, stars, no jokes in the message.
- **Religious content**: fine when the user asks (nativity, menorah next to the tree); don't add it unasked.

## Gate 2 - Input quality: make *any* photo convert well
Fix what you can yourself; only ask the user for another photo when the subject truly can't be seen.

| Problem in the photo | What to do |
|---|---|
| Too many people (5+) | Draw the 4 most central ones big; others smaller in a back row or leave out. Say which. |
| Subject small / far away | Crop to the subject in your head; invent the rest of the body from what's visible. |
| Face hidden, sunglasses, mask, turned away | Use hair, clothes and build for likeness; draw closed-eye smile (no need to guess eyes). Remove mask/sunglasses unless they're "their thing". |
| Blurry, dark, over-exposed, odd colour cast | Read colours as they'd be in daylight; don't copy the cast. Ask for another photo only if hair/skin/fur colour is impossible to tell. |
| Busy background | Drop it entirely; build a simple Christmas setting that fits. |
| Awkward pose, cut-off limbs, odd angle | Redraw in a natural cute pose close to the original gesture (standing, waving, hugging, sitting). |
| Odd crop (only a head) | Make a bust/portrait card (frame like the nutcracker's ribbon) or invent a simple body in a Christmas jumper. |
| A pet half out of frame, mid-motion | Use a classic pose for that animal (sitting, curled up, on a sled). |
| Screenshot, meme, photo of a screen or printout | Use only the subject; ignore UI, text, moiré. |
| Not Christmassy at all (summer beach, office) | Keep the people/pets, move them into a winter scene; keep one fun hint of the original (a surfboard leaning on a snowman). |
| An illustration in another style | Take the subject and composition only; redraw fully in our style. |

Always: aim for 1 hero (or one group) + 2-5 props, lots of calm space, readable at thumbnail size.

## Gate 3 - Output quality: is the card flattering and on-style?
Before showing the user (in addition to `review-checklist.md`):
- **Flattering first**: people look their happy, rested best - no blemishes, wrinkles, under-eye bags, double
  chins, stains or messy clothes. Bodies keep their real build, drawn soft and friendly (never slimmed or widened
  as a joke). Skin and hair tone kept true (softened, never lightened).
- **Recognisable**: a friend would say "that's Mum!" - the 2-4 likeness traits are there (check side by side).
- **Cute, not uncanny**: simple faces, no realistic noses/eyes/shading. If it looks like a filter on a photo, simplify more.
- **On-style**: pastel palette, painted paper look (gouache pieces + crayon marks, a watercolour wash, pencil
  hatching somewhere), paper texture, sheen and layer shadows visible.
- **Wholesome**: nothing that could embarrass the sender or recipient; message is warm and kind, puns OK, no
  digs about age, weight, drinking or relationships.
- **Clean**: no text in the art, no logos, no stray artifacts, nothing cut off awkwardly at the card edge.

## Section 4 - For the automatic route (AI restyle in the app)
Order: **moderation check on the upload -> reject or continue -> restyle with the prompt below -> moderation
check on the output -> likeness/quality check (or let the user retry)**. Never store or reuse rejected photos.

Add to the style prompt (photo-restyle.md):
> Keep every person fully clothed in cosy winter clothes. Make everyone look happy, friendly and their best: smooth
> skin, no blemishes, true skin and hair colour, real body shape drawn soft and cute. Keep [traits]. Simplify faces:
> small dark eyes or closed smiling eyes, tiny nose, rosy cheeks. Remove logos, readable text, house numbers and
> background strangers. One clear subject, simple Christmas background, plenty of empty space.

Negative prompt: `nudity, suggestive, lingerie, blood, injury, weapon, scary, sad, realistic skin texture,
photorealistic, 3d render, harsh shadows, outlines, text, watermark, logo, extra fingers, distorted face, uncanny`.
