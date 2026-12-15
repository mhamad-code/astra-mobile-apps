# Three mobile apps built with GPT-6.3 Astra

Try the apps from the video in your browser, then open the Expo project or the website source to see how each one works. All three apps use React Native, TypeScript and Expo SDK 58.

| [Mallow · Habit tracker](https://astra-mallow.pages.dev/) | [Oakory · Furniture shop](https://astra-oakory.pages.dev/) | [Stillwave · Music player](https://astra-stillwave.pages.dev/) |
| :---: | :---: | :---: |
| [![Mallow mascot beside the daily habit checklist](docs/mallow.jpg)](https://astra-mallow.pages.dev/) | [![Oakory living room with interactive furniture markers](docs/oakory.jpg)](https://astra-oakory.pages.dev/) | [![Stillwave player above a blue mountain lake](docs/stillwave.jpg)](https://astra-stillwave.pages.dev/) |
| [Try the tracker](https://astra-mallow.pages.dev/app/) | [Shop as a guest](https://astra-oakory.pages.dev/app/) | [Play the tracks](https://astra-stillwave.pages.dev/#listen) |
| [App source](apps/mallow) · [Website](web/mallow) | [App source](apps/oakory) · [Website](web/oakory) | [App source](apps/stillwave) · [Website](web/stillwave/dist) |

## What to try

- **Mallow** — Create a profile with a sample name and a six-digit test PIN. Choose a habit, check it off and open Insights. The demo saves your journal in this browser. Use sample data and keep the PIN handy if you want to come back.
- **Oakory** — Turn the room with the arrows and tap a marker to see a product. In the store, choose **Continue as guest**, add an item to the cart and try `OAK10` at checkout. Sign-in and orders are simulated. No payment is taken.
- **Stillwave** — Play one of the four original tracks, switch songs and scroll through the 3D phone tour while the music plays. The native app also lets you import your own audio files.

The App Store and Google Play badges open previews. These demos have no live store listings.

## Run an app locally

Use Node.js 24. Each app has its own dependencies and lockfile. Choose `apps/mallow`, `apps/oakory` or `apps/stillwave`.

```sh
git clone https://github.com/burakorkmez/astra-mobile-apps.git
cd astra-mobile-apps/apps/mallow
npm ci
npm start
```

Press **i** for an iOS simulator or **a** for an Android emulator with the corresponding tools installed. Run `npm test` and `npm run typecheck` in the same app folder. Oakory and Mallow also support `npm run lint`.

## Run the websites

From the repository root, build the two embedded Expo demos and start all three sites.

```sh
npm ci --prefix apps/mallow
npm ci --prefix apps/oakory
npm run build --prefix web
npm start --prefix web
```

Open [Mallow](http://localhost:4173/), [Oakory](http://localhost:4174/) or [Stillwave](http://localhost:4175/). For the music site alone, run `npm run stillwave --prefix web` without the build step.

The [build script](scripts/build-sites.mjs) produces three independent static directories under `build/`. See the [website guide](web/README.md) for how to serve them and configure store links.

## Where to look in the code

| Feature | Mobile app | Website |
| --- | --- | --- |
| Mallow | [Schedules and streaks](apps/mallow/src/lib/model.ts) | [Interactive habit checklist](web/mallow/main.js) |
| Oakory | [Cart and order totals](apps/oakory/src/lib/purchase.ts) | [Room transitions](web/shared/rooms.js) |
| Stillwave | [Playback and queue](apps/stillwave/src/player.tsx) | [3D phone animation](web/stillwave/dist/stage.js) |
