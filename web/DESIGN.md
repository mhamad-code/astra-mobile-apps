---
name: "Mallow and Oakory"
description: "Two app landing pages with branded install previews and local browser demos."
colors:
  mallow-paper: "#fcf8f4"
  mallow-ink: "#3e302c"
  mallow-hover: "#61483d"
  mallow-muted: "#6a5851"
  mallow-rose: "#c26354"
  mallow-clay: "#a34d3f"
  mallow-tint: "#f7dfd6"
  mallow-sand: "#f2eae3"
  mallow-rule: "#e6d9d2"
  mallow-white: "#fff"
  mallow-leaf: "#e5efdf"
  mallow-green: "#456240"
  mallow-sky: "#e2edf6"
  mallow-blue: "#3c5f7e"
  oakory-paper: "#fbf8f3"
  oakory-ivory: "#fffdf9"
  oakory-ink: "#1c1c19"
  oakory-muted: "#68675f"
  oakory-primary: "#285638"
  oakory-hover: "#1d422e"
  oakory-sand: "#f2ece4"
  oakory-rule: "#e7e1d8"
  oakory-tint: "#e8efe4"
typography:
  mallow-display:
    fontFamily: "Fredoka, ui-rounded, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 6.18vw, 6rem)"
    fontWeight: 600
    lineHeight: 1.005
    letterSpacing: "-0.032em"
  mallow-headline:
    fontFamily: "Fredoka, ui-rounded, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.1vw, 4rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  mallow-body:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.55
  mallow-action:
    fontFamily: "Nunito, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.4
  oakory-display:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(3.45rem, 6.45vw, 6rem)"
    fontWeight: 500
    lineHeight: 1.015
    letterSpacing: "-0.04em"
  oakory-headline:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.1vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.04em"
  oakory-body:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  oakory-action:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
  oakory-filter:
    fontFamily: "DM Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.55
rounded:
  mallow-pill: "99px"
  mallow-round: "32px"
  mallow-habit: "21px"
  mallow-symbol: "16px"
  oakory-pill: "64px"
  oakory-round: "24px"
  oakory-portrait: "18px"
  oakory-tooltip: "12px"
  circle: "50%"
spacing:
  mallow-gutter: "7.25vw"
  mallow-section: "clamp(94px, 10vw, 158px)"
  oakory-gutter: "6.5vw"
  oakory-section: "clamp(75px, 7.2vw, 130px)"
  oakory-gap: "clamp(16px, 1.6vw, 28px)"
  badge-gap: "14px"
components:
  mallow-get:
    backgroundColor: "{colors.mallow-ink}"
    textColor: "{colors.mallow-paper}"
    rounded: "{rounded.mallow-pill}"
    typography: "{typography.mallow-action}"
    padding: "13px 23px"
  mallow-get-hover:
    backgroundColor: "{colors.mallow-hover}"
  mallow-inline:
    textColor: "{colors.mallow-ink}"
  mallow-habit:
    backgroundColor: "{colors.mallow-white}"
    textColor: "{colors.mallow-ink}"
    rounded: "{rounded.mallow-habit}"
    padding: "15px 16px"
  mallow-counter:
    textColor: "{colors.mallow-blue}"
    rounded: "{rounded.circle}"
    size: "44px"
  mallow-checkins:
    backgroundColor: "{colors.mallow-sand}"
    rounded: "{rounded.mallow-round}"
  oakory-get:
    backgroundColor: "{colors.oakory-primary}"
    textColor: "{colors.oakory-paper}"
    rounded: "{rounded.oakory-pill}"
    typography: "{typography.oakory-action}"
    padding: "14px 25px"
  oakory-get-hover:
    backgroundColor: "{colors.oakory-hover}"
  oakory-try:
    backgroundColor: "{colors.oakory-primary}"
    textColor: "{colors.oakory-paper}"
    rounded: "{rounded.oakory-pill}"
    typography: "{typography.oakory-action}"
    padding: "16px 26px"
  oakory-pin:
    rounded: "{rounded.circle}"
    size: "56px"
  oakory-tooltip:
    backgroundColor: "{colors.oakory-ivory}"
    textColor: "{colors.oakory-ink}"
    rounded: "{rounded.oakory-tooltip}"
    padding: "13px 17px"
  oakory-room-arrow:
    textColor: "{colors.oakory-ivory}"
    rounded: "{rounded.circle}"
    size: "48px"
  oakory-filter:
    textColor: "{colors.oakory-muted}"
    typography: "{typography.oakory-filter}"
  oakory-filter-selected:
    textColor: "{colors.oakory-primary}"
  oakory-portrait:
    backgroundColor: "{colors.oakory-sand}"
    rounded: "{rounded.oakory-portrait}"
  mallow-install:
    backgroundColor: "{colors.mallow-paper}"
    textColor: "{colors.mallow-ink}"
    rounded: "{rounded.mallow-round}"
    width: "min(92vw, 440px)"
    padding: "42px clamp(20px, 5vw, 36px) 34px"
  oakory-install:
    backgroundColor: "{colors.oakory-paper}"
    textColor: "{colors.oakory-ink}"
    rounded: "{rounded.oakory-round}"
    width: "min(92vw, 440px)"
    padding: "42px clamp(20px, 5vw, 36px) 34px"
---

# Design System: Mallow and Oakory

## Overview

**Creative North Star: "Mallow’s daily journal and Oakory’s room lookbook"**

Mallow puts a plush companion beside the Today screen in a felt landscape. The round lettering, warm paper and hand-drawn heart carry the softness of the toy into the journal. A working example lets visitors check off a walk or count glasses of water.

Oakory places the headline on the shaded wall of a furnished room. Daylight draws the eye to oak, linen and green upholstery. Three markers connect the photograph to prices, dimensions and finishes in the catalog.

**Key characteristics**

- Keep each page’s typography, color and artwork with its app.
- Show the app’s own screens inside warm metal phone frames.
- Let visitors try an everyday task before opening the demo.

## Colors

The prefixes identify the stylesheet that owns each token. For example, `mallow-paper` maps to `--paper` in `mallow/style.css`. The same property in `oakory/style.css` supplies `oakory-paper`. Shared components consume the active page’s properties through `shared/base.css`.

### Primary

- **Mallow cocoa** serves as ink and the primary action color. The hover state warms to brown.
- **Oakory leaf green** marks actions, prices and selected filters. The hover state deepens to forest green.

### Secondary

- **Mallow rose** accents the wordmark dot, hero phrase, illustrations and progress fill. Clay carries smaller emphasis, completed checks and reset text. Leaf and sky distinguish walking and water.
- **Oakory ivory** keeps text and markers legible over the room photograph. A pale green tint grounds the paired app screens.

### Neutral

Both pages use warm paper for dialogs, muted ink for supporting text and fine rules between rows. Mallow sets white habit rows on sand. Oakory uses sand behind product photography.

## Typography

### Hierarchy

**Mallow.** Fredoka gives the lowercase wordmark, headlines and Today title their rounded shapes. Keep emphasis upright. Nunito steps from body copy to navigation (700) and actions (800).

**Oakory.** DM Sans runs from body copy through medium headings to the bold chair wordmark (800). Use the local medium italic for “home” and “pocket”. Set product names at 600 and prices at 500 in the collection.

Both displays use a deliberate two-line break. At 780px and below, Mallow’s display scales with 11.8vw and Oakory’s with 12.8vw within their mobile limits. Oakory switches to 14vw at 385px and below. Use tabular figures for moving counts, prices and specifications.

## Layout

| Area | Mallow | Oakory |
| --- | --- | --- |
| Wide screens | Center the hero within 1280px. Use 1120px for the split sections and FAQ. | Run the room edge to edge. Set the usual content limit at 1480px and the app spread at 1280px. |
| 781–980px | Keep the plush and phone beside the copy in a 610px scene. | Keep the controls below the copy in a 525px room. Stack prices under product names. |
| Up to 780px | Center the copy over the scene. Stack the journal sections within 520px and use 74px section padding. | Center the copy above the right crop of the room. Use two product columns with a 14px gap and 64px section spacing. |

At the mobile breakpoint the header retains the primary action and moves section links into a menu. The menu opens on the first link. Escape returns focus to its button.

## Elevation & Depth

The phone rim, contact shadows and overlap give the screenshots a physical setting. Mallow’s plush sits in front of a phone tilted 6°. Oakory’s two phones tilt −7° and 6°. Catalog photos sit flat on the page.

**Shadow vocabulary**

- Oakory pins and tooltips share a short shadow (`0 4px 20px #1b170d38`).
- Dialogs use a broad shadow (`0 24px 90px #1b100f36`) over a brand-tinted backdrop with 7px blur.
- Menus use the current page’s veil color (`0 14px 36px var(--veil)`).

## Shapes

Mallow nests rounded white rows and smaller colored symbols inside the journal. Oakory clips square product photos to gently rounded corners, reducing the radius to 14px on mobile. Both use circular icon controls, pill actions and a 23% corner radius on app icons.

## Components

**Navigation and actions.** Keep the wordmark on the left, links centered and the install action on the right. Use inline SVG paths for arrows and disclosure marks. Links underline on hover. Filled buttons darken on hover and scale to 97% when pressed. Keyboard focus uses a 3px outline with a 5px offset, switching to ivory over Oakory’s rooms.

**Install preview.** The header action opens a branded platform chooser. Each badge’s accessible label starts with “Preview” while its store URL is unset. Either badge opens the matching preview with the app icon, platform name, availability and a full-width demo button. With the listings unset in `shared/stores.js`, this copy explains that the store listing is pending. The demo opens the app’s local `/app/` in a dialog with a separate-tab link. At 480px and below the demo uses the full viewport height. Closing returns focus to the original control.

**Mallow check-ins.** Completing a row changes its check and strikes through the label. Water counts toward the total at six glasses. Disable the matching counter button at each limit. The progress bar and live total update together. Reset restores the example.

**Oakory rooms and collection.** Arrows, pagination and swipes change rooms and select the corresponding collection. A filter changes the grid independently. Each pin has a 56px target. On wide screens hover or focus reveals the name and price. Pins and product tiles open the same detail dialog. The selected filter keeps a 2px green underline.

### Motion

Keep headings, navigation and store actions stable. The main scenes use an 800ms entrance and follow native scrolling in either direction. The phone faces sit on a layered metal rim with a separate glass highlight. Mouse movement changes the angle a few degrees. The artwork and app screens are local.

- **Mallow** turns the journal and lifts the three rows from the Today screen in perspective. The practice list levels out as it reaches reading height. The progress bar follows the count in 300ms, and a final heart marks a complete day. The lifted rows share the Today image. If replacing that screenshot, update the row positions and crop proportions in the Mallow script and stylesheet.
- **Oakory** turns the room photographs on a shared vertical edge. Turn time is 600ms for a button and up to 460ms after releasing a drag. The markers travel with the furniture and recede during turns. The paired phones separate as the app section comes into view.
- **Reduced motion** keeps the static compositions, shows state changes immediately, turns off smooth scrolling and leaves the mascot video available for manual playback.

## Do's and Don'ts

### Do

- **Do** preserve the screen aspect ratio of 868:1887 inside each phone.
- **Do** position Oakory’s pins relative to the room image so they stay on their pieces through the mobile crop.
- **Do** tell visitors where Mallow saves entries and that Oakory simulates orders.

### Don't

- **Don't** share brand colors or font stacks across the two page stylesheets.
- **Don't** make hover the only way to inspect a piece.
- **Don't** describe the browser demo as a store download.
