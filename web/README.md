# Mallow, Oakory and Stillwave

The landing pages include interactive demos. Mallow and Oakory embed web builds of the Expo apps. Stillwave has a browser player with four tracks and a 3D phone. See [Stillwave for the web](stillwave/README.md) for the player details.

## Run locally

Use Node.js 24. From the repository root, install the two app dependencies and export the demos once.

```sh
npm ci --prefix apps/mallow
npm ci --prefix apps/oakory
npm run build --prefix web
npm start --prefix web
```

The local server serves each site on its own port. Start a single site from the `web` directory with the command in the last column. Stillwave can also run on its own without the build step. After building, macOS users can double-click **Start.command** to launch all three.

| Product | Landing page | Full browser demo | Run only this site |
| --- | --- | --- | --- |
| Mallow | [Open Mallow](http://localhost:4173/) | [Habit tracker](http://localhost:4173/app/) | `npm run mallow` |
| Oakory | [Open Oakory](http://localhost:4174/) | [Furniture store](http://localhost:4174/app/) | `npm run oakory` |
| Stillwave | [Open Stillwave](http://localhost:4175/) | [Track list](http://localhost:4175/#listen) | `npm run stillwave` |

The servers listen on the local computer. Use the HTTP links above so web storage, modules and Mallow’s browser encryption work correctly. Each app has its own browser storage. If another program uses either port, start on free ports with a command such as `MALLOW_PORT=4273 OAKORY_PORT=4274 STILLWAVE_PORT=4275 npm start`. Changing ports or switching between localhost and 127.0.0.1 gives you a separate browser profile for that site.

## Explore the motion

- **Mallow** — Scroll down slowly to bring the habit rows forward from the phone. Add two glasses and check off the reading goal to finish the sample day.
- **Oakory** — Drag across the furniture to turn the room, use the circular arrows or focus a room control and press the left or right arrow key. Scroll down past the collection to see the two screens open out.
- On a desktop, move the pointer across each scene to change the viewing angle. The sites follow the system’s reduced-motion setting and respond to changes while the page is open.

The perspective effects run in the browser with CSS and JavaScript. [Shared motion code](shared/motion.js) handles scene visibility and phone depth. [Oakory room controls](shared/rooms.js) handle the moving walls. The local demos and the original Expo projects are unchanged.

## Try Mallow and Oakory

Select an App Store or Google Play badge to see that product’s install preview. Choose **Open Mallow demo** or **Open Oakory demo**. The close button returns you to the page. The arrow in the demo header opens the app in a new tab.

- **Mallow** — Try the sample habits on the page first. In the app, choose **Get started**, enter a sample name and a six-digit test PIN, then select habits. Use the same PIN when you reopen the demo. Your journal stays in this browser. The sample on the landing page resets independently. Biometric unlock, scheduled reminders and haptics require the mobile app.
- **Oakory** — Use the arrows or swipe across the furniture to change rooms. Select a plus sign for measurements, finishes and prices. In the demo choose **Continue as guest**, open a product and try the cart and checkout. Use sample details. The catalog, provider sign-in, payments, shipping and orders are simulated.

Clearing site data removes the local demo data. Avoid entering personal information. No store listing is connected, no actual orders are placed, and running the sites does not spend image or video credits.

## Connect the Mallow and Oakory store listings

Open [shared/stores.js](shared/stores.js). For each product replace `ios: null` with its quoted App Store URL and `android: null` with its quoted Google Play URL. A configured badge opens that listing. Any platform left at `null` keeps its local preview. Reload the page to see changes. The browser demos remain available independently.

## Project layout

- Each of the Mallow and Oakory folders contains its own `index.html`, `style.css`, `main.js`, fonts and media. [Oakory’s catalog](oakory/catalog.js) supplies the furniture details.
- [shared/base.css](shared/base.css) and [shared/launch.js](shared/launch.js) handle the shared controls, native dialogs, navigation and demo frame. [server.mjs](server.mjs) mounts each product at its own origin and handles video ranges and app navigation.
- The [site build script](../scripts/build-sites.mjs) sets `EMBEDDED_DEMO=1` for the two Expo exports. This mounts browser previews at `/app`. Rebuild after you change either Expo app. The generated app folders stay out of Git.
- The `build` directory contains one standalone site per product. Deploy each folder at the root of a separate static host. The generated `_redirects` files handle direct app links on Cloudflare Pages.
- [Design guide](DESIGN.md) and [artwork notes](ARTWORK.md) cover type, colors and image sources.

## Design review notes

- **Mallow** — The mobile review caught joined words in two section titles and a hard edge around the animation. The headings now wrap with natural spaces. The typing scene sits in an arch, with a pause control and a still frame for reduced motion.
- **Oakory** — The original sofa marker landed on a decorative branch. It now sits on the upholstery. On small screens the store buttons have more space above the room and the collection filters stay on one line.
- **Install previews** — The original screen reader label implied a live install. Each badge now announces a preview until its listing URL is present. Matching SVG arrows and disclosure marks keep the controls consistent. Escape returns to the landing page even when the embedded demo has focus.
