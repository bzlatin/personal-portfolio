# Asset prompts

The redesign ships with no generated imagery. Everything on screen is code (the digit portrait, bars, barcode), real product captures, or your own headshot. These are the assets that would raise it further. Each prompt is ready to paste into Nano Banana (Gemini image). Nothing here has been generated and no API spend was incurred.

House rules for every prompt: no text, letters, numbers, logos, watermarks, UI, people's faces, or hands; no purple or blue gradients; no glassmorphism, neon, bokeh orbs, or 3D blobs; photographic realism over illustration; leave the stated negative space empty.

## 1. Hero portrait source (re-shoot, not generation)

- **File:** `public/headshot.jpg`, then regenerate `public/art/portrait-data.png`
- **Why:** the digit field is only as good as its tonal range. The current headshot is flat-lit, so the cheek and jaw sit in a narrow band of 7s to 9s.
- **Do not generate this.** It is your face; use a real photo. Brief for the photo: head and shoulders, 4:5, at least 2000 px tall, plain mid-grey or dark background, one soft key light 45° camera-left and slightly above, no fill on the right so the far cheek falls two stops darker, dark top, looking at the lens, neutral expression.
- **Optional Nano Banana edit of that real photo** (image-to-image, keep identity): "Relight this portrait with a single soft key light from upper left and a deep natural shadow on the right side of the face. Keep the face, hair, expression and clothing exactly as they are. Convert to neutral black and white with a full tonal range from near-black to near-white. Replace the background with flat pure black. Do not retouch skin, do not change facial features." Output 1600×2240, PNG.

## 2. Tended story backdrop: lens still life

- **File:** `public/work/tended/lens-still.webp`
- **Placement:** behind the Tended title block on the home page and at the top of `/projects/tended`, full-bleed, under the type at about 35% opacity.
- **Intent:** give the green section a physical, optical subject so it reads as an eye-care product rather than a generic SaaS panel.
- **Prompt:** "Studio still life photograph, top-down at a slight angle. Three uncut round optical lens blanks and one pair of thin acetate spectacle frames resting on a deep green matte surface, colour #0a2520. A single hard light from the upper right throws long caustic refractions and soft-edged shadows across the surface to the left. Warm amber highlights, colour #dba353, appear only inside the refractions. Objects are grouped in the right third of the frame; the left two thirds are empty dark green surface with only the light patterns crossing it. Fine film grain, shallow but realistic depth of field, medium-format look, restrained and quiet."
- **Aspect / size:** 16:9, 3200×1800. Opaque. Export WebP quality 78.
- **Negative:** faces, eyes, eye charts, text, brand marks, clinical equipment, teal or blue tint, lens flare, glossy 3D render look.

## 3. Push / Pull story backdrop: knurled steel

- **File:** `public/work/pushpull/steel.webp`
- **Placement:** behind the Push / Pull title and the three headline numbers, full-bleed, at about 30% opacity with the navy laid over it.
- **Intent:** texture and weight for the gym product without stock-photo athletes.
- **Prompt:** "Extreme macro photograph of the knurled grip section of a steel barbell lying diagonally from lower left to upper right, with a light dusting of white lifting chalk caught in the diamond pattern. Very dark scene, background pure near-black navy, colour #050816. One narrow rim light from behind picks out the knurling in cool steel grey; a faint green edge light, colour #22c55e, catches only the lower edge of the bar. The bar occupies the lower right half; the upper left half is empty darkness. Razor-thin depth of field, crisp centre, fine grain."
- **Aspect / size:** 21:9, 3360×1440. Opaque. Export WebP quality 76.
- **Negative:** people, hands, weight plates with lettering, gym interiors, logos, text, orange or red light, motion blur, smoke.

## 4. Archive plates (four, one per earlier project)

- **Files:** `public/work/archive/ud-cis-bot.webp`, `studyguider.webp`, `starterhelpi.webp`, `foodhunt.webp`
- **Placement:** a hover preview that follows the pointer over each archive row on desktop, and the header band on each small case-study page.
- **Intent:** the archive is type-only today, which is correct for its weight, but a consistent family of monochrome plates would make it feel curated.
- **Shared prompt stem:** "Black and white high-contrast studio photograph on a seamless off-white background, colour #f3f2ee. One object, centred, shot straight on, hard directional light from the left with a clean cast shadow to the right. Coarse halftone-friendly tonality with deep blacks. Plenty of empty space around the object. Documentary, catalogue-plate feeling."
  - `ud-cis-bot`: "The object is a small stack of paper class schedules held by a black bulldog clip."
  - `studyguider`: "The object is a fanned stack of blank index cards with one card standing upright."
  - `starterhelpi`: "The object is a single brass compass lying open."
  - `foodhunt`: "The object is a diner order-ticket spike holding blank paper tickets."
- **Aspect / size:** 4:5, 1600×2000 each. Opaque. Export WebP quality 80.
- **Negative:** text or printing on the paper, colour, hands, screens, laptops, gradients, drop-shadow fakery.

## 5. Social card portrait plate (optional)

- **File:** `public/art/og-portrait.png`
- **Placement:** right half of the Open Graph image (`src/app/opengraph-image.tsx`), which is bars and type only today.
- **Do not generate.** Export a 630 px tall still of the live digit portrait instead: open the site at 1440 wide, click Invert off, and capture the canvas. It is the real artwork and costs nothing.

## Regenerating the portrait data

If you replace the headshot, rebuild the data texture (blue channel is luminance, green is the subject matte, 240×336). The Vision-based matte script from this session is not in the repo; ask and I will add it as `scripts/portrait.sh`.
