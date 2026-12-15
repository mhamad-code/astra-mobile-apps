---
name: Stillwave Web
description: A lakeside introduction to the iOS and Android music player with four playable recordings.
colors:
  ink: "#162f42"
  night: "#132938"
  white: "#fff"
  frost: "#f3faff"
  pale: "#eaf2f8"
  muted: "#475f72"
  line: "#c5d6e1"
  cool: "#bacfde"
  deep-line: "#3b586a"
  mint: "#c0f2ee"
  accent: "#166b71"
  field: "#dce8f1"
  surface: "#f7fafc"
  glass: "rgba(255,255,255,.32)"
typography:
  display: { fontFamily: "Jakarta, system-ui, sans-serif", fontSize: "clamp(3.6rem,min(6.58vw,11.35svh),6rem)", fontWeight: 600, lineHeight: 1.065, letterSpacing: "-.034em" }
  headline: { fontFamily: "Jakarta, system-ui, sans-serif", fontSize: "clamp(2.6rem,4.2vw,4.35rem)", fontWeight: 600, lineHeight: 1.12, letterSpacing: "-.034em" }
  body: { fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif', fontSize: "clamp(1rem,1.24vw,1.175rem)", lineHeight: 1.55, letterSpacing: "-.016em" }
  track: { fontSize: "1.125rem", fontWeight: 500, letterSpacing: "-.02em" }
  time: { fontSize: ".9375rem", fontWeight: 400, fontFeature: "tnum" }
rounded: { radius: "14px", round: "100px", sleeve: "24px", dialog: "28px" }
spacing: { space: "clamp(5rem,9.25vw,10rem)", space-mobile: "4.65rem" }
components:
  get: { backgroundColor: "{colors.ink}", textColor: "{colors.white}", rounded: "{rounded.round}", padding: ".7rem 1.5rem" }
  store: { backgroundColor: "{colors.ink}", textColor: "{colors.white}", rounded: ".63em", height: "2.82em", padding: "0 .85em" }
  play: { backgroundColor: "{colors.frost}", textColor: "{colors.ink}", rounded: "50%" }
  preset: { backgroundColor: "{colors.pale}", textColor: "{colors.ink}", rounded: "{rounded.radius}", padding: ".8rem" }
  dialog: { backgroundColor: "{colors.surface}", textColor: "{colors.ink}", rounded: "{rounded.dialog}", width: "min(30rem,94vw)", padding: "2.75rem 1.5rem 2rem" }
---

# Design System: Stillwave Web

## Overview

**Creative North Star: "A photographic print"**

A lake photograph extends the mood of the app’s covers across the first screen. A pale sky leaves room for the headline and store buttons. A soft reflection places the playable phone on the lake.

The page follows the same shift from light to dark as the player. The feature section and questions frame the deep blue album section with cool white space.

**Key Characteristics**

- One recording plays across the preview, phone and album.
- Each track keeps its photograph from the full cover to the smallest crop.
- Thin rules separate tracks, features and questions.

## Colors

**The Horizon Rule.** Set navigation and preview controls in ink over the sky. Darken the lower half of each cover so the white title and waveform stay legible.

Pair muted text with the light surface and cool text with night. Teal marks the expanded feature. Mint marks the selected recording, filled hearts and active playback modes. Use a 3px keyboard focus outline with a 4px offset, switching from teal to white on dark surfaces and ink in the phone header.

## Typography

Plus Jakarta Sans SemiBold loads locally as `Jakarta` for the wordmark, headings and cover titles. System text carries descriptions and controls. Keep track durations and playback times in tabular figures.

At 740px and below, the main heading scales from 2.65rem to 4.6rem with a 1.085 line height. Section headings scale from 2.15rem to 3rem. The phone’s type scales with its screen width.

## Layout

On wide screens, center content at 81% width up to 80rem. Give the masthead 87% up to 92rem. The hero splits 56/44 between copy and device. The phone stays on the right as the feature controls scroll into view on the left. The next section places the track list on the left and the album cover on the right.

Widen the content to 86% at 1100px and 89% at 880px. At 740px, switch to a menu and stack the sections. Center the hero, place the phone between the introduction and the feature controls, and cap the lower sections at 31rem. At 370px, reduce badge type and thumbnail size.

## Elevation & Depth

The phone has a metallic rim, soft cast shadow and blurred reflection. Translucent controls sit on the photograph. Lists stay flat. The modal casts a broad shadow (`0 32px 96px rgba(11,33,51,.23)`) over an 8px blurred backdrop.

## Motion

The phone turns toward the listener on arrival. A small pointer response pauses over the controls so the hit targets remain steady. The page scrolls freely, and the turn follows scroll position in either direction. Change from the live player to the selected feature only when the back faces the viewer. Keep the audio element mounted throughout.

Draw the handset with a common rotation for the display, brushed metal edges and silver back. In WebKit, use an orthographic camera to keep their seams together. The reflected light follows the turning glass, and the water droplets float while the player is running. Stop the moving cover and drops offscreen.

For reduced motion, keep the player front-facing in normal document flow. Use a separate static feature image and preserve all the same controls.

## Shapes

Playback controls are circular. The header action is a capsule. Platform buttons have tighter corners to hold their two lines of text. Round the track crops by 12px and the feature image frame by 32px, reducing the frame radius to 20px on mobile.

## Components

- **Playback.** All three seek bars use the recording’s amplitude data and share one audio element. The preview samples every other bar. Arrow keys seek five seconds. The phone and album covers slowly enlarge and recede during playback, pausing with the audio.
- **Tracks.** Pair a play or pause symbol, square crop, title and right-aligned duration with a separate favorite button. Keep the phone and list hearts synchronized.
- **Features and questions.** Opening a feature closes the previous one and updates the screenshot and its alternative text. Questions expand independently. Both rotate a plus by 45 degrees when open.
- **Store buttons.** Reuse the same platform controls in the hero, footer and platform chooser. Until a listing URL is configured in `player.js`, show availability in a dialog with a direct link to the album.
- **Sleep timer.** Reuse the dialog with two columns of presets. An active timer adds a full-width cancel action.

## Do's and Don'ts

### Do

- **Do** keep keyboard seeking available through a labeled range input under each waveform.
- **Do** disable cover drift, image fades, transitions and smooth scrolling for reduced motion.

### Don't

- **Don't** start audio on page load or restart a recording when the listener moves between sections.
- **Don't** apply the player’s dark gradient over feature screenshots. Keep their native colors intact.
