---
name: Ben Zlatin Portfolio
description: A data field that resolves into a person. Ink and paper fields, editorial variable type, colour only inside two product stories.
colors:
  ink: "#0a0a0a"
  paper: "#f3f2ee"
  paper-2: "#e7e5df"
  mute-on-ink: "#9b9992"
  mute-on-paper: "#5a5852"
  rule-on-ink: "#2b2a28"
  rule-on-paper: "#cfccc4"
  tended-night: "#0a2520"
  tended-hazel: "#dba353"
  tended-paper: "#fcfcfd"
  tended-fg: "#eef4f0"
  tended-mute: "#9cb8ae"
  tended-rule: "#1f443b"
  pp-navy: "#050816"
  pp-green: "#22c55e"
  pp-fg: "#f3f6fb"
  pp-mute: "#93a1ba"
  pp-rule: "#1a2438"
typography:
  hero-name:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(5.5rem, 17.2vw, 20rem)"
    fontWeight: 620
    lineHeight: 0.79
    letterSpacing: "-0.055em"
    fontVariation: "'wdth' 100"
  story-title:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(4.2rem, 16.5vw, 17rem)"
    fontWeight: 600
    lineHeight: 0.8
    letterSpacing: "-0.06em"
  display:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(3rem, 8.4vw, 8.5rem)"
    fontWeight: 560
    lineHeight: 0.9
    letterSpacing: "-0.05em"
  headline:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2.2rem, 5.2vw, 5rem)"
    fontWeight: 560
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  statement:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.7rem, 3.7vw, 3.6rem)"
    fontWeight: 520
    lineHeight: 1.07
    letterSpacing: "-0.032em"
  figure:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2.6rem, 6.4vw, 6rem)"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.055em"
    fontFeature: "'tnum'"
  title:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.35rem, 2.1vw, 1.9rem)"
    fontWeight: 560
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  lead-large:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.3rem, 2.1vw, 1.95rem)"
    fontWeight: 480
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.15rem, 1.55vw, 1.45rem)"
    fontWeight: 400
    lineHeight: 1.32
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    fontVariation: "'wdth' 100"
  small:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.35
  label:
    fontFamily: "'Martian Mono', ui-monospace, 'SF Mono', Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0.04em"
    fontFeature: "'tnum'"
rounded:
  none: "0"
  browser: "0.75rem"
  phone: "2.6rem"
  stage-enter: "2.75rem"
spacing:
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  measure: "62ch"
  section: "clamp(6rem, 18vh, 12rem)"
  block: "clamp(5rem, 14vh, 9rem)"
  minor: "clamp(3rem, 8vh, 6rem)"
  target: "2.75rem"
  control: "3rem"
  nav-height: "4.25rem"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "{spacing.control}"
  button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "0 1.25rem"
    height: "{spacing.control}"
  button-solid-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  link:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    height: "{spacing.target}"
  nav:
    backgroundColor: "transparent"
    textColor: "#ffffff"
    typography: "{typography.small}"
    height: "{spacing.nav-height}"
  archive-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    padding: "1.5rem clamp(1.25rem, 4vw, 4rem)"
  archive-row-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  browser-frame:
    backgroundColor: "{colors.tended-paper}"
    rounded: "{rounded.browser}"
  phone-frame:
    backgroundColor: "#000000"
    rounded: "{rounded.phone}"
---

# Design System: Ben Zlatin Portfolio

## Overview

**Creative North Star: "Datamatics softened by editorial type"**

The site is a data field that resolves into a person. The first thing on screen is a portrait printed as digits, each one its own brightness from 0 to 9, with the name set enormous across it in difference blend. From there the page alternates between two fields, near-black ink and soft paper, and every component is written against the field it sits on rather than against fixed colours. The severity of the data-art reference is softened by the type: one warm grotesque with a width axis does all the reading and all the display work, at weights between 400 and 620, in sentence case.

Data is the ornament, and it is never fake. Bars are drawn to scale, a race between two loading times runs in real seconds, the footer barcode spells the email address at eight bits per character. Monospace exists only where something is being measured, labelled or annotated. Colour is absent from the site itself and appears only when the page enters one of the two products Ben founded, where the product's own palette takes over the whole field.

Motion is scroll choreography, not decoration. Each moving scene is driven by one CSS custom property that a small script writes from scroll position; all of the easing, clipping and staging is CSS arithmetic on that number. When the property is unset (no script, reduced motion) every scene rests in its finished state.

**Key Characteristics:**
- Two neutral fields, ink and paper, that invert section to section; no cards, no panels, no tints between them.
- One variable sans (Archivo, width axis) for display and reading; one mono (Martian Mono) for metadata only.
- Colour quarantined to the Tended and Push / Pull stories and their case studies.
- Hairline rules, square corners, tabular numerals, true-scale bars.
- Hover and reveal states are clip-path wipes of the foreground colour, never fades or lifts.
- One scroll variable per scene; finished state is the default state.

## Colors

Two achromatic fields with warm undertone carry the whole site; two borrowed product palettes are let in only where those products are the subject.

### Primary
- **Ink** (`ink`, CSS `--ink`): the dark field. Hero, About, Contact, footer, mobile menu, the plain case-study page, and the `html` canvas behind everything. Also the text colour on paper.
- **Paper** (`paper`, CSS `--paper`): the light field. Statement, measured results, work intro, Experience, Earlier work. Also the text colour on ink, and the ink colour of the portrait digits.

### Secondary
- **Tended Night** (`tended-night`): the field of the Tended story and case study. Paired with `tended-fg` for text, `tended-mute` for secondary text and `tended-rule` for hairlines.
- **Tended Hazel** (`tended-hazel`): the Tended accent. Large figures, the step counter fill, the fast race bar, the square markers on the architecture row, one leaf of the Tended mark.
- **Tended Paper** (`tended-paper`): the page colour inside browser frames, behind product screenshots.

### Tertiary
- **Push / Pull Navy** (`pp-navy`): the field of the Push / Pull story and case study, with `pp-fg`, `pp-mute` and `pp-rule` in the text, secondary and hairline roles.
- **Signal Green** (`pp-green`): the Push / Pull accent, used only on its large figures.

### Neutral
- **Mute on Ink / Mute on Paper** (`mute-on-ink`, `mute-on-paper`): secondary text, mono annotations, captions. Each is tuned to its own field and must not be swapped.
- **Rule on Ink / Rule on Paper** (`rule-on-ink`, `rule-on-paper`): 1px dividers between rows. Structural rules that open a list use the full foreground colour instead.
- **Paper 2** (`paper-2`): secondary text inside an archive row while it is wiped to ink on hover. No other use.

### Named Rules
**The Field Rule.** A section is either ink or paper and declares it once (`.on-ink` / `.on-paper`, or a story scope). Everything inside reads four contextual properties, `--fg`, `--bg`, `--mute`, `--rule`, and never a palette token directly. A component that names `--ink` or `--paper` itself will break when its section inverts. The two exceptions are fixed-field furniture: the mobile menu and the next-project band are always ink.

**The Quarantine Rule.** Chromatic colour appears only inside a product scope (`.tended`, `.pushpull`, and their case-study pages). A scope rebinds the four contextual properties and adds `--accent`. Outside a scope `--accent` does not exist; on the plain case page it resolves to paper. The neutral site never gets an accent of its own.

**The Difference Rule.** The fixed navigation and the hero name are literal white under `mix-blend-mode: difference`, so they read on either field and over the portrait without knowing which they are on. Keep them pure white; a token substitution breaks the inversion.

## Typography

**Display Font:** Archivo variable, width axis loaded (with Helvetica Neue, Arial)
**Body Font:** Archivo variable, width 100
**Label/Mono Font:** Martian Mono (with ui-monospace, SF Mono, Menlo)

**Character:** One grotesque doing two jobs: packed tight and huge it behaves like signage, at reading size it is plain and warm. The mono is a caption voice, small, uppercase and tabular, and it never speaks in sentences longer than an annotation.

### Hierarchy
- **Hero name** (620, `hero-name`, line-height 0.79): the two-line name in the first viewport only. Second line indented 0.52em.
- **Story title** (600, `story-title`, line-height 0.8): product names at the head of a story; the case-study H1 and the next-project name use the same voice one step smaller.
- **Display** (560, `--t-display`, line-height 0.9): the work-intro sentence and the 404 line.
- **Headline** (560, `--t-h2`, line-height 0.98): section headings.
- **Statement** (520, `statement`, line-height 1.07): the single positioning paragraph, max 21em.
- **Figure** (600, `figure`, tabular numerals): large accent-coloured numbers in the stories and case studies.
- **Title** (560, `--t-h3`, line-height 1.05): role names, archive row titles, case-section headings, measure deltas.
- **Lead** (400, `--t-lead`, line-height 1.32 to 1.38): hero role line and About paragraphs. A heavier large lead (480, `lead-large`) introduces each story and case study, max 30em.
- **Body** (400, `--t-body`, line-height 1.55): lists and paragraphs, capped at `--measure` (62ch).
- **Small** (`--t-small`): nav links, phone captions, architecture notes.
- **Label** (Martian Mono 400, `--t-mono`, 0.04em, uppercase, tabular): metadata keys, periods and dates, bar annotations, browser-bar URLs, disclosure notes, footer line.

### Named Rules
**The Metadata Mono Rule.** Martian Mono carries measurement, labels and annotation, and the digits of the portrait. Headings, paragraphs, navigation, links and buttons are Archivo.

**The Width Axis Rule.** The width axis moves only on the giant names and only as a function of scroll: the hero name condenses from 100 toward 62 as the hero leaves, a story title opens from 66 to 100 as its stage arrives. Reading text is fixed at width 100. Width is never a hover effect and never a static style choice.

**The Tight Display Rule.** Headings take negative tracking that deepens with size (from -0.015em on small titles to -0.06em on story titles) and line-heights under 1. Weight stays between 520 and 620; there is no bold above that and no light below 400.

## Layout

Full-bleed fields with a single fluid gutter (`--gutter`); there is no max-width container. Content aligns to the gutter on both sides and width is governed per block by measure (`--measure` for body, em-based caps for larger text) rather than by a page column.

Sections are built from asymmetric two- and three-track grids, a narrow track for mono metadata or a heading and a wide track for content (1fr to 2.2fr for About and case sections, 1fr to 3.4fr for the statement, fixed-rem label tracks for measure and role rows). Section heads put the heading at the left and a right-aligned mono annotation on the same baseline. Lists are open rows separated by hairlines, never boxed.

Vertical rhythm is viewport-relative: major sections open with `section` padding, sub-blocks inside a story with `block`, trailing or joining edges with `minor`. Adjacent sections on the same field share one gap rather than stacking two.

Responsive behaviour: at 899px and below every multi-track grid collapses to one column, right-aligned annotations turn left, the four-up architecture row becomes two-up, and both pinned stories fall back to ordinary flow (a vertical stack of step and frame pairs, a horizontally scrollable snap strip of phones). The nav swaps its links for a text Menu toggle under 720px. The hero reflows under 760px: the portrait spans the full width at 66svh.

### Named Rules
**The One Variable Rule.** A scroll scene is driven by exactly one custom property on its section (`--p` from the shared scroll writer, `--s` on the hero), throttled to animation frames and only while the section is near the viewport. Derived values (`--e`, `--f`, `--t`, `--under`) are CSS `calc` and `clamp` on that one number. Fallbacks are written so that an unset property means the finished state.

**The Earned Pin Rule.** The two story pins (the Tended frame deck, the Push / Pull phone strip) exist only under `html.motion` at 900px and wider. `html.motion` is set by an inline script only when reduced motion is not requested. The hero is the one sticky that exists at every width; under reduced motion its travel collapses to a single viewport.

## Elevation & Depth

The site is flat. Depth is expressed by field inversion, by clip-path wipes that cover one field with another, and by stacking order in the Tended deck, where frames that have been passed sit behind the current one, scaled down and dimmed. Product stages enter as an inset, rounded panel that opens to full bleed as it arrives.

### Shadow Vocabulary
- **Browser frame** (`box-shadow: 0 1px 0 0 rgb(255 255 255 / 0.12) inset, 0 2.5rem 5rem -1.5rem rgb(0 0 0 / 0.55)`): under a product screenshot in a browser frame, on a story field.
- **Phone frame** (`box-shadow: 0 2rem 4rem -1.5rem rgb(0 0 0 / 0.7)`): under an app screenshot in a phone frame.

### Named Rules
**The Depicted Object Rule.** Shadows belong to pictures of products, the browser and phone frames, and to nothing the site itself is made of. Buttons, rows, navigation and sections never cast one.

## Shapes

Square. Every piece of site interface has a radius of 0: buttons, rows, bars, markers, the barcode. Borders are 1px in the foreground colour for controls and structural rules, 1px in the rule colour for row dividers.

Radii appear only on depicted objects, the browser frame (`browser`), the phone frame (`phone`, with a 0.4rem bezel) and the Push / Pull app icon (22%), and transiently on a product stage while it enters (`stage-enter`, easing to 0 at full bleed). Small solid squares (0.5 to 0.55rem) mark a current role and the nodes of the architecture row. The recurring silhouette is the vertical bar: measurement bars, the step counter, the footer strip.

## Components

Controls are quiet and exact: a hairline box or an underline at rest, a full wipe of the foreground colour on hover, a 3 percent press. All hover treatments are gated to `(hover: hover) and (pointer: fine)`; touch gets the press state only.

### Buttons
- **Shape:** square, 1px border in `--fg`, min-height `control`, padding 0 1.25rem, weight 520, optional trailing arrow at 0.65em gap.
- **Outline (default):** transparent on the current field. On hover a `--fg` layer wipes in from the left by clip-path (`--d-move`, `--ease-out`) and the label flips to `--bg` (`--d-ui`).
- **Solid:** `--fg` fill with `--bg` label; the wipe is `--bg`, so it empties on hover. Used for the one primary action in a block (read the case study, the first external link).
- **Press:** `scale: 0.97` over `--d-press`.
- **Copied state:** the copy-address button holds the solid treatment and changes its label for about two seconds; the label is a polite live region.
- **Arrow:** a 1em stroked SVG arrow (right, up-right for external or deeper, down for in-page) that nudges 0.2em in its direction on hover.

### Links
- **Style:** weight 520 with a 1px underline drawn as a background gradient below the text, min-height `target`.
- **Hover:** the underline retracts to the right (`--d-move`). Inline links inside mono metadata use a plain 1px text underline at 0.3em offset instead.
- **Contact address:** the email set at display scale with no underline at rest; a 0.045em rule draws in from the left over 700ms on hover.

### Navigation
- **Style:** fixed, `nav-height` tall, no background and no border, white in difference blend. Wordmark at weight 620 on the left, four links at `small` on the right.
- **States:** a 1px underline scales in from the left on hover and out to the right on leave; the current section's link keeps its underline (`aria-current`). The bar slides away on scroll down and returns on scroll up.
- **Mobile:** under 720px the links become a text toggle reading Menu or Close. The menu is a full-screen ink sheet revealed by a top-down clip, links set bottom-left at display size, email and location beneath. Escape closes and returns focus.

### Portrait scroll
As the hero scrolls away, each digit counts down toward zero, lifts and fades, top of the frame first, while the name compresses on its width axis. Both follow one eased scroll value (`--s`). The name's size is capped by viewport height as well as width.

### Measure row (signature)
A hairline-separated row: title and mono source at left, a bar pair in the middle, the delta at `title` size right-aligned in tabular figures. The before bar is a full-width outlined box with a faint vertical hatch; the after bar is a solid `--fg` bar scaled to the true ratio, growing from the left over 1200ms (`--ease-in-out`) the first time the row enters view. Mono values sit under each bar end. Under 900px the bars drop to their own line.

### Race bars (signature, Tended)
Two hairline-boxed tracks labelled in mono. Each bar fills linearly over the duration it reports, and the fast bar's width is its share of the slow one. The value sits right in tabular figures; a mono caption states what was measured.

### Metadata list
Mono key and value pairs on a fixed key track, each row opened by a 1px rule: story meta (5rem key track), skills (1fr to 2.2fr), case meta (four columns, two under 900px, one full-colour rule above). Keys in the mute colour.

### Archive row
A full-bleed link row (negative gutter margin, gutter padding) with title, summary, mono timeline and an up-right arrow. On hover the row wipes to `--fg` from the bottom by clip-path and all text flips; summary and meta settle on `paper-2`. The same wipe fires on press for touch. The next-project band on case pages is the same pattern at display scale on a fixed ink field, wiping to paper over 520ms.

### Role row
Three tracks: mono period (with a square marker and the word Current on the live role), organisation at `title` with the job title muted beneath, and bullet-free points capped at `--measure`. The top rule is full foreground colour and draws in from the left over `--d-scene` on first view.

### Product stage and story head
A story section rebinds the field tokens and enters under `html.motion` as an inset, rounded panel that opens to full bleed. Its head sets mark and name at `story-title`, the width axis opening as it arrives, a `lead-large` sentence at left and a mono metadata list at right.

### Browser frame and frame deck
A screenshot inside a `browser` radius frame with a 2.4rem pale bar carrying three dots and a mono URL in normal case. In the Tended pin, four frames stack: each rises from below, and passed frames step back 1.5rem, scale down and dim. Step text cross-fades at left above a four-segment progress counter in the accent. Without the pin, steps and frames alternate in normal flow.

### Phone strip
App screenshots in `phone` radius frames with a dark bezel, captions at `small` beneath. A horizontal snap-scrolling, keyboard-focusable strip by default; under the pin it becomes one long row that translates sideways with scroll, alternate phones dropped 5svh. Frames lift 0.5rem on hover.

### Barcode footer
A full-width strip of vertical bars in `currentColor` that encodes the email address, followed by a mono line that says so and the copyright. Closes the home page and every case study.

### Focus and selection
Focus is a 2px `currentColor` outline at 4px offset on every interactive element. Selection inverts to `--fg` on `--bg`. A skip link slides in at top-left on focus.

## Do's and Don'ts

### Do:
- **Do** declare a field on every section and build components from `--fg`, `--bg`, `--mute` and `--rule` so they survive inversion.
- **Do** keep colour inside a product scope and express emphasis there through `--accent` only.
- **Do** make every bar, digit and barcode encode a real value, and say what it encodes in a mono caption.
- **Do** use the motion tokens: `--d-press` for presses, `--d-ui` for colour changes, `--d-move` for wipes and underlines, `--d-scene` for one-time reveals; `--ease-out` for response, `--ease-in-out` for measured draws.
- **Do** write scroll scenes as one custom property plus CSS math, with fallbacks that leave the finished state when the property is unset.
- **Do** give every link and control a min-height of `target` (2.75rem) or `control` (3rem), and gate hover effects to fine pointers.
- **Do** set numbers with tabular figures wherever they align or change.
- **Do** label demo data as demo data in a mono note beside the screenshots.

### Don't:
- **Don't** introduce an accent colour, tint or gradient on the neutral ink and paper sections.
- **Don't** set headings, paragraphs, navigation or buttons in Martian Mono.
- **Don't** round the corners of site interface or put a shadow under it; radius and shadow are reserved for browser frames, phone frames and the app icon.
- **Don't** box content into cards. Rows are open and separated by a 1px rule.
- **Don't** animate the width axis on hover or set reading text at any width but 100.
- **Don't** add a pinned scene outside `html.motion` at 900px and wider, and never let a scene depend on script to reach a readable state.
- **Don't** swap the mute colours between fields; each is tuned for contrast on its own.
- **Don't** replace the literal white of the nav and hero name with a token; the difference blend depends on it.
- **Don't** decorate with data that measures nothing.
