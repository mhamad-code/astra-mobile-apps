---
name: Stillwave
description: A full-screen music player with photographic covers and native library, queue and sleep timer sheets.
colors:
  ink: "#162F42"
  white: "#FFFFFF"
  soft: "#E4EFF7"
  horizon: "#CBDCE8"
  glass: "rgba(255,255,255,0.32)"
  dark-glass: "rgba(221,241,255,0.13)"
  signal: "rgba(240,249,255,0.55)"
  tint: "#C0F2EE"
  accent: "#166B71"
  bg: "#EAF2F8"
  muted: "#475F72"
  field: "#DCE8F1"
  line: "#C5D6E1"
  dark-bg: "#132938"
  dark-text: "#F3FAFF"
  dark-muted: "#BACFDE"
  dark-field: "#223D50"
  dark-line: "#3B586A"
typography:
  display: { fontFamily: "Plus Jakarta Sans", fontWeight: 600, fontSize: "40px", lineHeight: "52px", letterSpacing: "-1.5px" }
  headline: { fontFamily: "Plus Jakarta Sans", fontWeight: 600, fontSize: "30px", lineHeight: "40px", letterSpacing: "-1.05px" }
  artist: { fontFamily: "system-ui", fontWeight: 400, fontSize: "20px", lineHeight: "27px", letterSpacing: "-0.32px" }
  title: { fontFamily: "system-ui", fontWeight: 600, fontSize: "17px", lineHeight: "23px", letterSpacing: "-0.32px" }
  body: { fontFamily: "system-ui", fontSize: "17px", lineHeight: "24px", letterSpacing: "-0.22px" }
  label: { fontFamily: "system-ui", fontWeight: 500, fontSize: "15px", lineHeight: "21px", letterSpacing: "-0.15px" }
  caption: { fontFamily: "system-ui", fontSize: "14px", lineHeight: "19px", letterSpacing: "-0.12px" }
  time: { fontFamily: "system-ui", fontSize: "13px", lineHeight: "18px", fontWeight: 500, fontFeature: "tnum" }
rounded: { radius: "14px", preview: "24px", sheet: "32px", capsule: "100px" }
spacing: { xxs: "2px", xs: "4px", s: "8px", m: "12px", l: "16px", xl: "20px", page: "24px", roomy: "28px", large: "32px", section: "48px" }
components:
  play: { size: "84px", textColor: "{colors.ink}", rounded: "{rounded.capsule}" }
  play-compact: { size: "72px", textColor: "{colors.ink}", rounded: "{rounded.capsule}" }
  header-action: { backgroundColor: "{colors.glass}", textColor: "{colors.ink}", rounded: "{rounded.capsule}" }
  favorite: { backgroundColor: "{colors.dark-glass}", textColor: "{colors.white}", rounded: "{rounded.capsule}" }
  sheet-action: { backgroundColor: "{colors.ink}", textColor: "{colors.bg}", rounded: "{rounded.capsule}" }
  close: { backgroundColor: "{colors.field}", textColor: "{colors.ink}", rounded: "{rounded.capsule}" }
  search: { backgroundColor: "{colors.field}", textColor: "{colors.ink}", rounded: "{rounded.radius}", typography: "{typography.body}" }
  filters: { textColor: "{colors.muted}", typography: "{typography.label}" }
  track: { textColor: "{colors.ink}", typography: "{typography.title}", padding: "12px 0" }
  queue-preview: { backgroundColor: "{colors.dark-glass}", textColor: "{colors.white}", rounded: "{rounded.preview}", padding: "12px 20px 12px 12px" }
  waveform: { height: "48px", textColor: "{colors.white}", typography: "{typography.time}" }
---

# Design System: Stillwave

## Overview

**Creative North Star: "A photographic print"**

A single cover fills the phone. The subject sits between a pale sky and shadowed water, leaving space above for navigation and below for playback.

During playback the photograph moves slowly closer, then recedes. Pausing holds the frame. The same photograph identifies the recording in the queue and library.

**Key Characteristics:**

- Dark controls over sky and light controls over water.
- A waveform taken from the recording.
- Native sheets with flat lists and small square crops.

## Colors

### Primary

Ink anchors the header and play symbol. White carries the track title and elapsed audio. Soft blue distinguishes the artist and duration.

**The Horizon Rule.** Keep the sky clear behind navigation and darken the water behind playback controls on every cover.

### Secondary

Teal marks the current library track and selected filter. Mint serves the same role in dark sheets and marks enabled shuffle and repeat on the player.

### Neutral

Sheets follow system appearance. Pair the light background with ink or the dark background with pale text. Each palette has a muted label, field fill and hairline separator.

## Typography

Plus Jakarta Sans SemiBold supplies the track and sheet headings. The native system face handles smaller text. Sizes in this document represent React Native layout units.

### Hierarchy

- **Display and headline** use 40/52 and 30/40. The player allows two title lines. Sheets fit one.
- **Artist and title** use 20/27 for the performer and 17/23 semibold for list titles and Now Playing.
- **Body, label and caption** use 17/24 for search and timer choices, 15/21 for filters and list artists, and 14/19 for the queue preview label.
- **Time** uses tabular figures at 13/18 to keep the readout steady.

## Layout

Center a single column up to 530 wide inside the safe area. Player gutters shrink from 28 to 20 below 360 wide. Sheets use 24. Stack title, timeline, transport and queue preview with 24 between groups and 12 inside rows.

Below 730 high or 360 wide, above 1.2× font scale or beyond 16 title characters, switch to the smaller heading, 12 gaps and 72 play button. Below 620 high or above 1.5× text, allow the controls to scroll with 8 gaps.

## Elevation & Depth

The cover fills the frame at a 30% vertical anchor. A navy gradient reaches its darkest point behind the title. Glass uses native clear glass where supported and a translucent fill with a one-unit light border elsewhere. Native sheets supply their own depth. Rows have no added shadows.

## Shapes

Circle buttons have minimum targets of 44 on iOS and 48 on Android. Search and cover crops share a 14 radius. The queue preview uses 24 and native sheets request 32.

## Components

- **Transport.** Center the white to soft blue play disc between skip controls. A 4-unit dot reinforces active shuffle and repeat. Pressing a button lowers opacity to 75% and scales it to 97% over 120 ms. Disabled buttons use 46% opacity.
- **Timeline.** Center 2.5-wide bars in a 48-high touch area. A 4-wide playhead separates white elapsed audio from the translucent remainder. Taps and drags seek. Accessibility adjustments move ten seconds.
- **Queue preview.** A 48 cover, two text lines and a queue icon share a single touch target. Show the end of the queue when no track follows.
- **Sheets.** Library, Queue and Sleep timer open at 82%, 62% and 58% respectively and can expand fully. Pair a filled import action with a lighter close button. While importing, disable the action and show a spinner. Native alerts report failed imports.
- **Library.** Search includes a clear action when populated. Mark the selected filter with a 2-unit underline. Rows use a 56 cover and a separate trailing action. The active row replaces duration with a speaker.

## Do's and Don'ts

### Do:

- **Do** hold the cover still and omit press scaling when reduced motion is enabled.
- **Do** reuse the full cover at a 13% vertical anchor in square crops.

### Don't:

- **Don't** fabricate amplitude data for imports. Use the 4-unit line with a 12-unit thumb.
- **Don't** rely on color alone to indicate the active library track or filter.
