# Release checks

## Completed on December 12, 2026

- TypeScript and Expo lint passed. Expo Doctor passed all 20 checks.
- The 640 × 640 mascot video is a six-second H.264 loop with no audio track. The browser build played the local video on welcome, profile setup and unlock. The test checked actual playback, muted looping and live changes to Reduce Motion. With reduced motion on, the player unmounts and the original illustration remains visible.
- An iPhone 17 Pro simulator recording of the release build captured two complete typing and eye-contact cycles. The laptop and sign-in layout remained fixed as the video repeated.
- All 11 model tests passed in both America/New_York and Asia/Dubai. These exercise date shifts, leap years, weekdays, goals, streaks, archive and restore, schedule revisions and historical totals.
- Expo produced iOS, Android and browser bundles. Xcode built the arm64 Release simulator app using simulator signing. The extracted ZIP passed code signature verification and opened to an empty welcome screen on an iPhone 17 Pro simulator running iOS 26.5.
- A separate iOS test installation ran the native journal code against a disposable profile. The test created a journal, rejected a wrong PIN, opened it with the right PIN, wrote five synthetic routines, changed the PIN and reopened its history after a restart. The Today preview uses that test fixture. The shipping project contains no sample history, PIN or test login.
- The browser build accepted a profile, four starter habits and two types of check-in. One completion out of four showed 25%. Locking, rejecting an incorrect PIN and unlocking retained the water count. A fifth custom habit changed the result to 20%. Archiving and restoring it retained its daily note. The Insights view showed the matching total in both ranges.

## Before store distribution

- Build and test on physical iOS and Android devices. Confirm cold and background locking, small screens, large text, VoiceOver and TalkBack, Reduce Motion, keyboard behavior, haptics and the JSON share sheet. Check biometric enrollment, cancellation and recovery using the PIN. Test local reminder opt-in, refusal, recurrence and cancellation across time-zone changes. Android was bundled but not device-tested.
- Run a security review of PIN protection, local key storage, file export and deletion. App-level PIN retry delays do not protect against attacks on extracted device or browser data. Removing the app can delete the journal. A user must not depend on an export as a restorable backup.
- The npm audit of the locked tree reported seven moderate advisories, zero high and zero critical. The affected package chains run through Expo fingerprinting, minimatch, Lucide and SVG selector dependencies. npm offered no compatible automatic fix. Recheck with current Expo-compatible packages before release.
- Confirm ownership of the proposed app identifiers, mascot rights, privacy disclosures, encryption declarations and store metadata. Use your own signing team and release credentials. The simulator archive does not contain an App Store or Play Store submission.
