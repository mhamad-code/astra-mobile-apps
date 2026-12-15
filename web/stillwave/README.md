# Stillwave for the web

Open [the landing page](dist/index.html) locally, or serve the contents of `dist` at your site root. There is no build step. On a server without byte-range support, the first seek loads a temporary copy of the current recording in browser memory. Switching tracks releases the copy. A local preview can be started from this folder with `npx serve dist`.

## The 3D phone

Scroll from the top toward **Inside Stillwave**. The silver phone turns from the live player to the native app screenshots. Scroll back up to resume using the player. Playback continues throughout the turn. Press **Features** to go straight to the tour, then choose any feature to update the screenshot.

[stage.js](dist/stage.js) builds the phone from individual faces using CSS 3D transforms and draws the floating drops using a refracted sample of the lake. Opening a local file in a browser that restricts image sampling uses a simple sky and water reflection instead. No external 3D assets, plug-ins or JavaScript packages are required. The system reduced-motion setting replaces the spin with a flat player and a separate feature preview.

## Connect the stores

The iOS and Android badges currently show the availability of the preview and offer the four full recordings. At launch, enter the two official HTTPS listing URLs in `storeURLs` at the top of [player.js](dist/player.js). Each platform switches independently. The header, hero and footer all use the same settings.

## Playback

One audio element drives the phone, small preview and full track list. Music loads on demand. The waveform heights come from the app’s stereo masters. Cover movement pauses with playback and respects the reduced motion setting. Preview favorites, playback order and the sleep timer last for the current visit. Timing on an inactive browser tab depends on the browser. File imports and persistent libraries are native app features.

## Assets

- The four recordings in [assets/audio](dist/assets/audio) are the original Stillwave tracks. Total running time is 10 minutes and 50 seconds.
- The [lake photograph](dist/assets/images/lake.webp) was generated for this page with the built-in ImageGen tool. See the [complete image prompt](dist/assets/images/lake.webp.json). The covers, app icon and actual iOS Library, Queue and Sleep Timer captures come from Stillwave. Each WebP has a matching JSON file with its source or prompt.
- Plus Jakarta Sans SemiBold is bundled under the [SIL Open Font License](dist/assets/fonts/License.txt). Player symbols are inline SVG. The Apple and Google Play marks identify the intended stores.
- The website has no analytics, sign-up form or third-party asset requests. The store destinations remain unconfigured.

## Design review

On the landing page, the review caught tight spacing in the headline, undersized store labels and a weak text fallback while the cover loads. The final page gives words more room, sets a minimum label size and places the phone status against a light sky even before the image appears. Actual screenshots and a working player demonstrate the app without ratings or invented usage figures.

The motion review caught droplets overlapping the tablet heading, a mirrored rear face in WebKit and low contrast on the small-screen reduced-motion layout. The final scene moves the droplets away from type, keeps the visible faces aligned across engines and fades the water before the feature heading.
