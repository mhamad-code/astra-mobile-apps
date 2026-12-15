# Stillwave

A portrait music player for iOS and Android built with Expo SDK 58, React Native and TypeScript. Four original recordings totaling 10 minutes and 50 seconds come with the app. The installed builds play local files without a network connection.

## Listen

- Tap **Play**. Drag or tap the waveform to seek. Swipe the artwork or use the previous and next buttons to change songs.
- Open the music-note button in the upper left for **Library**. Tap **+** to choose one or more audio files. Try unprotected MP3, AAC/M4A or WAV files that your phone supports.
- Tap a heart to add a favorite. Selecting a track in Favorites or Imports plays that collection. The menu next to each song can put it next in the queue.
- Tap the strip at the bottom to see the queue. A minus button removes a song from the queue while keeping the file in your library. Choose All songs in Library and play any track to restore the full order.
- Tap the moon to choose a sleep timer. The repeat button cycles through off, all and one.

## Files and privacy

Stillwave copies imports into its own documents directory and stores the library, favorites, last selected track, shuffle, repeat and queue in local SQLite storage. Removing an imported song deletes only this copy. Deleting the app clears its local data. Keep the original files. The app starts paused and starts each track at the beginning.

For imports, names in the form `Artist - Title.mp3` provide both fields. Other filenames show the title with “On this device”. Imports use the Stillwave artwork set and a plain timeline. The four original pieces have waveforms sampled from their stereo masters. See [artwork credits and prompts](Artwork.md).

## Run from source

Use Node.js 24, npm, and Expo Go for SDK 58 or a native development environment. In this folder run

```sh
npm ci
npm start
```

Press **i** for an iPhone simulator or **a** for an Android emulator. On a phone, scan the local QR code in Expo Go with both devices on the same network. Expo Go needs the development server and may have different background or lock screen behavior. For native projects use `npx expo run:ios` or `npx expo run:android`.

Run `npm run typecheck` and `npm test` for TypeScript and transport tests. The test suite also reads the durations from the bundled audio files.

## Motion

Press feedback takes 120 ms. Playback starts a slow 4.5% movement into the cover. Pausing holds the frame. Track changes use a short dissolve, and swipes settle with a velocity-aware Reanimated spring. Native sheets keep their system dismissal gestures. Reduced motion disables cover drift and press scaling. Drag feedback runs on the UI thread, and a single light haptic marks a committed seek or swipe. Check momentum, interruption and haptic timing on physical phones before publication.

## Design

See [screen review and testing](Audit.md) and [design system](DESIGN.md).
