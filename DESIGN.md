---
name: Rubén Villarrubia, portfolio
description: A one-page developer portfolio set as a lit maroon room at night, big tight grotesk on near-black.
colors:
  night-ground: "#0a0606"
  ember-surface: "#1a0d0c"
  bone-ink: "#f4ece8"
  ash-rose: "#b9a7a2"
  garnet: "#b8352d"
  garnet-ink: "#ffffff"
  garnet-hover: "color-mix(in oklab, #b8352d 86%, #f4ece8)"
  oxblood: "#581818"
  oxblood-lift: "#6a1e1e"
  oxblood-deep: "#4f100f"
  coal-ember: "#e0574d"
  hairline: "color-mix(in oklab, #f4ece8 11%, transparent)"
  hairline-strong: "color-mix(in oklab, #f4ece8 20%, transparent)"
typography:
  display:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "clamp(44px, 7.4vh + 1vw, 104px)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "clamp(38px, 3.24vw + 25.4px, 72px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline-section:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "clamp(30px, 1.72vw + 23.3px, 48px)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  lead:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  small:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Host Grotesk, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  btn: "8px"
  sm: "8px"
  md: "12px"
  lg: "20px"
  full: "50%"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  s-10: "128px"
components:
  button-primary:
    backgroundColor: "{colors.garnet}"
    textColor: "{colors.garnet-ink}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.garnet-hover}"
  button-secondary:
    backgroundColor: "{colors.night-ground}"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "44px"
  button-closing:
    backgroundColor: "{colors.garnet}"
    textColor: "{colors.garnet-ink}"
    rounded: "{rounded.btn}"
    padding: "0 48px"
    height: "clamp(64px, 3vw + 40px, 88px)"
    width: "100%"
  menu-button:
    backgroundColor: "transparent"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.btn}"
    padding: "0 24px"
    height: "44px"
  float-card:
    backgroundColor: "{colors.night-ground}"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.md}"
    padding: "16px"
    width: "300px"
  code-tile:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.bone-ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  code-tile-hover:
    backgroundColor: "{colors.oxblood-lift}"
  cursor-bubble:
    backgroundColor: "{colors.garnet}"
    textColor: "{colors.garnet-ink}"
    rounded: "{rounded.full}"
    size: "112px"
  project-shot:
    rounded: "{rounded.lg}"
---

# Design System: Rubén Villarrubia, portfolio

## Overview

**Creative North Star: "The Lit Maroon Room"**

A developer's portfolio set as a room at night: a near-black ground with a faint red cast, warm bone-white type, and one garnet light that marks every way to make contact. The face and the work carry the page. Photographs and real application screenshots are shown at size in softly rounded frames; everything around them is quiet, flat and set in one grotesk face, large and tightly tracked.

Density is low and the rhythm is fixed: one section per screen, a 12-column grid held to the same 1280px column from the header to the footer, and generous air above every heading. Colour is used by role, not by decoration. Garnet means "act" (email, the cursor bubble, focus); oxblood is the brand's own maroon and appears as material (the GitHub tile, selection, scrollbar); the brush-stroke texture surfaces once, behind the closing band.

Motion is clean and serves reading: a single hero entrance, two dealt moments (the "Sobre mí" photograph developing, the pinned chapters in "Experiencia"), a full-screen menu whose giant links rise out of masks, and a quiet hover layer.

**Key Characteristics:**
- Near-black warm ground (#0a0606), bone ink, one garnet action colour.
- Host Grotesk only; headings at weight 400 with negative tracking.
- Flat surfaces: no shadows anywhere; depth comes from photographs, hairlines and the one texture.
- Soft, consistent radii: 8px controls, 12px small cards, 20px pictures and tiles.
- Signature interactions: the full-screen menu of giant links and the garnet "Ver código" bubble that follows the pointer over project pictures.

## Colors

A warm near-black palette with a single garnet voice and the owner's oxblood maroons as material.

### Primary
- **Garnet** (#b8352d): the action colour. Every primary button ("Enviar un email" in the header, hero and closing), the cursor bubble, the focus ring (2px outline, 2px offset), `accent-color` and `caret-color`. White text on it (#ffffff) passes at about 5.9:1. Hover mixes 14% bone ink into it in OKLab.

### Secondary
- **Oxblood** (#581818): the owner's brand maroon used as a material, never as text. The GitHub tile beside each project, text selection and the scrollbar thumb on hover.
- **Oxblood Lift** (#6a1e1e): the GitHub tile's hover state only.
- **Oxblood Deep** (#4f100f): the second brand maroon; the scrollbar thumb at rest.

### Tertiary
- **Coal Ember** (#e0574d): the hover and focus colour of a link in the full-screen menu, where the hovered link lights while its siblings dim to 32% opacity. Not used elsewhere.

### Neutral
- **Night Ground** (#0a0606): the page, the fixed header, the full-screen menu, the float card and the secondary button's fill. Also `theme-color`.
- **Ember Surface** (#1a0d0c): the one raised tone, used for the float card's hover fill and the framed picture well in "Experiencia".
- **Bone Ink** (#f4ece8): all headings and body text.
- **Ash Rose** (#b9a7a2): muted text: the second clause of a two-tone heading, the tech group labels, project stack lines, experience paragraphs, footer column titles.
- **Hairline** (bone ink at 11%) and **Hairline Strong** (bone ink at 20%): header rule, list rules, menu rules, the secondary button border and link underlines.

### Named Rules
**The One Light Rule.** Garnet is reserved for contact and action. If an element is not something to press, it does not take garnet.

**The Maroon Is Material Rule.** Oxblood fills surfaces (the GitHub tile, selection, scrollbar); it never sets text and never becomes a second button colour.

## Typography

**Display Font:** Host Grotesk (with system-ui, sans-serif)
**Body Font:** Host Grotesk (with system-ui, sans-serif)

**Character:** One grotesk family at 400 to 600 does everything. Headings stay at 400 and close up with negative tracking so size, not weight, carries hierarchy; UI text (buttons, labels, the logo name) steps up to 500.

### Hierarchy
- **Display** (400, clamp(44px, 7.4vh + 1vw, 104px), 1.02, -0.04em): the full-screen menu's links only. 36 to 56px on a phone.
- **Headline** (400, clamp(38px, 3.24vw + 25.4px, 72px), 1.04, -0.035em): the hero h1, "Desarrollador web en Málaga".
- **Headline Section** (400, clamp(30px, 1.72vw + 23.3px, 48px), 1.1, -0.035em): section h2s, usually two-tone ("Proyectos. <muted>Dos aplicaciones completas, con el código en GitHub.</muted>").
- **Title** (400, 28px at 1024px and up, 24px below, 1.15 to 1.2, -0.035em): project names and experience chapter titles.
- **Lead** (400, 20px at 1024px and up, 18px below, 1.5): the hero lead, the about paragraph, section-head paragraphs, technology rows. Held to 46 to 60ch.
- **Body** (400, 16px, 1.55): project descriptions and facts, footer copy. Held to about 48ch.
- **Small** (400, 14px, 1.5): project stack lines, the float card's meta row.
- **Label** (500, 13px, 1.3): technology group labels ("Lenguajes", "Frameworks") in ash rose; the float card's status ("Último proyecto").
- **Closing action** (400, clamp(22px, 0.95vw + 18px, 32px), -0.035em): the full-width closing button sets its label in the display style; 500 18px on a phone.

### Named Rules
**The Size Not Weight Rule.** Headings never go bold. Hierarchy comes from the clamp scale and tracking; 500 is for UI labels and names only.

**The Two-Tone Heading Rule.** A section heading states its subject in bone ink, ends it with a full stop, then continues in ash rose with one plain sentence about it.

## Layout

One section per screen. The header is fixed at 72px (56px on a phone); each section below the hero is padded 120px above and 72px below (96 and 48 on a phone) and is one or two screens tall. The hero fills the first screen, its words starting 48px under the header.

One column for everything: `.wrap` is min(100% minus two gutters, 1280px) with 80px side gutters from 1024px, 48px from 640px and 24px on a phone. Inside it, a 12-column grid with 24px gaps (12px on a phone). The recurring split is text on columns 1 to 5 and the picture on columns 7 to 12, leaving column 6 as air; the hero, "Sobre mí" and both projects use it. "Tecnologías" is four 3-column groups (two by two on tablet and phone).

Spacing runs on a 4/8 scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128). Heading to content is 48px (32px on a phone). Breakpoints are 640px, 1024px and 1280px.

## Elevation & Depth

Flat. No element casts a shadow, including the hero's float card, which is explicitly flat at rest. Depth comes from three things: photographs and screenshots shown large in rounded frames, the single ember surface tone, and 1px hairlines in bone ink at 11 to 20%. The patron brush-stroke texture (maroon strokes on black, at 90% opacity) sits behind the closing band as the one atmospheric layer.

### Named Rules
**The Flat Room Rule.** Surfaces are flat at rest and stay flat on hover; hover answers with a 2px lift, a fill change or a border step, never a shadow.

**The One Texture Rule.** The patron texture appears once, as the ground of the closing "Contacto" band.

## Shapes

Soft and consistent. Buttons and the menu button use an 8px radius; the float card 12px; photographs, project screenshots and the GitHub tile 20px. The logo mark (the client's "rvg" brush circle) and the cursor bubble are full circles. Lines are always 1px hairlines; lists close each row with a rule below and none above the first. Pictures are clipped to their frame and cropped with `object-fit: cover`, portraits anchored at 50% 30% so faces stay in frame.

## Components

### Buttons
Solid, compact and few: one filled family, one outlined companion.
- **Shape:** gently rounded (8px), 44px tall, 24px side padding, label 500 16px.
- **Primary:** garnet fill, white text. In the hero and closing it ends with a drawn 12px SVG arrow whose stem grows on hover.
- **Hover / Focus:** fill steps 14% toward bone ink over 180ms; press settles 1px down at 98.5% scale; focus shows a 2px garnet outline at 2px offset.
- **Secondary:** night ground fill, bone text, strong hairline border; hover warms the fill 6% toward ink. On a phone it becomes an underlined text link at full width.
- **Closing:** the full-width garnet bar in "Contacto": 64 to 88px tall, 48px side padding, label in the display style, arrow pushed to the right edge.

### Navigation
- **Header:** fixed, night ground, a hairline below. Left, the "rvg" mark (32px circle) and the name in 500 22px. Right, the garnet "Enviar un email" button (hidden on a phone) and the "Menú" button: transparent, hairline border, 8px radius, a two-bar icon that crosses into an X while its label reads "Cerrar".
- **Full-screen menu:** a night-ground sheet under the header that opens by wiping down (clip-path, 520ms, cubic-bezier(.65,0,.35,1)). Six display-size links separated by hairlines rise out of masks with a 50ms stagger (760ms, cubic-bezier(.22,1,.36,1)). On a fine pointer, hovering the list dims every link to 32% and lights the hovered one in coal ember. The foot carries the email, LinkedIn, GitHub and "Descargar el CV" as underlined links. Escape closes it; focus is trapped while open; reduced motion removes the wipe and the rise.

### Cards / Containers
- **Float card:** a 300px night-ground card pinned 24px inside the hero portrait's lower-left corner: 12px radius, hairline border, 16px padding, a small meta row ("Último proyecto" with a garnet dot, "2025") over a 500-weight title. Hover lifts it 2px, steps the border and fills it with ember surface.
- **GitHub tile:** an oxblood tile beside the second project screenshot: 20px radius, 24px padding, the GitHub mark top-left and "Ver el código de Procheck" bottom-left in 500. Hover lifts 2px and lightens to oxblood lift. On a phone it collapses to a single row.
- **Project shot:** a link wrapping a real screenshot at 1800:899, 20px radius, clipped. The image scales to 1.03 over 600ms on hover.

### Lists
- **Fact rows:** two-column rows (name and small muted detail on the left, value right-aligned in tabular figures) separated by hairlines; used for "Formación" and "Idiomas".
- **Technology rows:** a 13px ash-rose group label over rows of a 40px icon cell (the vendor's colour logo, monochrome marks inverted to light) and the name at lead size, each closed by a hairline.
- **Project facts:** body-size lines between hairlines, top and bottom, followed by the stack line in small ash rose.

### Cursor Bubble (signature)
A 112px garnet circle with "Ver código" in 500 15px white that follows a fine pointer over the project pictures, replacing the cursor. It scales in from 0 over 260ms on cubic-bezier(.22,1,.36,1) and hides on leave and on scroll. Not rendered on touch, coarse pointers or with reduced motion.

## Do's and Don'ts

### Do:
- **Do** keep every action that leads to contact in garnet (#b8352d) with white text, and nothing else in garnet.
- **Do** set headings in Host Grotesk 400 with -0.035em tracking (-0.04em at menu size) and let the clamp scale carry hierarchy.
- **Do** write section headings two-tone: subject in bone ink with a full stop, then one sentence in ash rose.
- **Do** place text on columns 1 to 5 and the picture on columns 7 to 12 when a section pairs words with an image.
- **Do** show real photographs and real application screenshots in 20px-radius frames, cropped with object-fit: cover.
- **Do** separate list items with 1px hairlines in bone ink at 11%, a rule below each row and none above the first.
- **Do** answer hover with a 2px lift, a fill step or a border step on the shared ease (cubic-bezier(.2, .8, .2, 1), 150 to 180ms), and give every animation a reduced-motion fallback.
- **Do** use the owner's maroons (#581818, #4f100f) as surfaces and browser chrome.

### Don't:
- **Don't** add box-shadows; the room is flat.
- **Don't** introduce a second accent hue or a second button colour.
- **Don't** set oxblood or garnet as body text on the night ground.
- **Don't** bold headings or switch to a second typeface.
- **Don't** number the menu links or use emojis (owner's commitment).
- **Don't** let the page go black-and-white only; the maroons must be present (owner's commitment).
- **Don't** spread the patron texture beyond the closing band.
