# Stillwave screen review

The No AI Design Slop pass evaluated the rendered app on phones and checked the controls against playback state. Each screen uses the same type scale, color roles and spacing tokens in `src/theme.ts`.

| Screen | What the review flagged | What changed |
| --- | --- | --- |
| Now Playing | The largest iPhone text setting pushed the timer out of view. White status icons also disappeared against the sky in Dark Mode. | The heading now fits between the buttons and the controls can scroll at large text sizes. The native iOS screen keeps dark status icons over the sky. The two time labels share a baseline. |
| Library | The first tracks overlapped the filter row on iOS. A tap on Favorites could play a song. | The header, search field and filters now sit inside the scrolling list. The sheet has a single scroll surface. Each row has a separate menu target. |
| Queue | Repeat mode could show the current song twice and offer two different repeat controls. | The current recording stays in one place. A single repeat control sits by the section heading. Minus buttons affect only upcoming tracks. |
| Sleep timer | The end-of-track checkmark could crowd the label, and the active timer needed a distinct cancellation action. | The checkmark sits at the opposite edge. A running timer shows the stop time or track boundary, with a separate Cancel timer button. |

## Verification

- Ran the iOS release build in the iPhone 17 Pro simulator and the Android ARM64 release variant in an Android 15 emulator. Checked light and dark appearances, a compact Android layout, and enlarged text.
- Verified tap and drag seeking, art swipes, play and pause, previous and next, favorites, shuffle and repeat controls, filtering, search, Play next, removing an upcoming item, and setting and canceling the sleep timer on iOS.
- Imported a local M4A on Android, confirmed its duration and library persistence through relaunch, and played it after updating the build. Played and sought within a bundled piece as well.
- Passed the TypeScript check and seven automated tests. Verified the embedded prompts in all five images, the Android APK signature and the compressed archives.

## Device checks still open

Haptic timing, low-end phone performance, lock-screen audio across physical devices, and long background timer runs still need hardware testing. The file picker was exercised on Android. iOS used the included music.
