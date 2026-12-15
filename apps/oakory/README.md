# Oakory

An Expo furniture shop for iOS and Android, with a web preview. The storefront uses Expo SDK 58, React Native, TypeScript and Expo Router. It includes 18 products, five native mobile tabs and three swipeable room banners.

See the [screen-by-screen design review](./docs/screen-audit.md) for findings and changes. The mobile layout uses [Expo Router native tabs](https://docs.expo.dev/router/advanced/native-tabs/) with system Liquid Glass on iOS 26. The browser has its own tab layout.

## Run locally

Use Node 24. If you use nvm, run `nvm use` from this directory. On a fresh checkout, install from the lockfile first.

```sh
npm ci
npm start
```

Scan the QR code in the terminal with an SDK 58 compatible Expo Go on the same network. Press **i** for the iOS Simulator, **a** for an Android emulator or **w** for a browser preview. You can also use `npm run ios`, `npm run android` or `npm run web`.

## Sign in or shop as a guest

On first launch choose **Continue with Google**, **Continue with Apple**, or **Continue as guest**. Each opens the store. The simulator remembers this choice across launches. Go to **Profile → Sign out** or **Profile → Sign in** to see the welcome screen again.

The [sign-in screen](./src/app/sign-in.tsx) simulates provider selection. The app never requests credentials, contacts an identity provider or stores tokens. All three options share one local sample store. Signing out keeps the cart, favorites, order history and profile edits on this device. This demo has no account isolation or cross-device sync.

The Google mark comes from [Google’s sign-in assets](https://developers.google.com/identity/branding-guidelines). The Apple silhouette comes from [Simple Icons](https://cdn.jsdelivr.net/npm/simple-icons@v14/icons/apple.svg).

## Try a purchase

1. Start on **Home**, tap **Living Room**, open **Filter**, choose **Chairs** and **Oak furniture**, then tap **Show 1 result**. Open Luna, save it with the heart, then choose a quantity and add it to the cart.
2. Open **View Cart**. Change quantities, remove an item or apply **OAK10** for 10% off merchandise. Standard delivery is free from $199 before discounts. Express costs $39.
3. Continue to checkout. Use the sample payment options and delivery address. Choose **Place demo order**, then **View orders** to see the saved order. A processing order can be canceled. **Add items to cart** copies its items back into the current cart.
4. To repeat the demo, open **Profile → Reset demo store** and confirm. This restores the original cart, favorites, profile, sample orders and search history on that device, then opens the welcome screen.

## Data and boundaries

Products, materials, customer details, delivery options, prices in USD and sample orders are fictional. The cart starts with three items. Data persists locally in AsyncStorage. The simulator, Expo Go, and each web origin have independent storage. Use sample details only.

All photos and fonts are bundled locally. There is no remote backend, live authentication, inventory sync, tax service, live payment processing, shipping, or automatic status updates. No actual transaction, refund or communication occurs. New demo orders stay in Processing until canceled.

## Project map

| Path | Purpose |
| --- | --- |
| `src/app/(tabs)` | Home, categories, favorites, orders and profile |
| `src/app` | Root navigation, listings, search, product, cart, checkout, confirmation, order details and help |
| `src/components` | Shared controls, product cards, filters and account forms |
| `src/lib/catalog.ts` | Product records, curated collections, search and filters |
| `src/lib/purchase.ts` | Sample data, totals, delivery, quantities and order creation |
| `src/lib/shop.tsx` | App state, local storage and feedback |
| `assets` and `src/lib/photos.ts` | Local photo files and their static Expo imports |
| `tests/shop.test.mjs` | Catalog and purchase rules |

To add a product, create a catalog entry, put its photo under `assets/catalog`, add the corresponding static import to `src/lib/photos.ts`, then update the relevant curated room lists. Run the tests to catch missing images or collection entries.

## Checks

```sh
npm run typecheck
npm run lint
npm test
npx expo-doctor
npx expo export --platform all
```

The export produces production bundles. To make a local iOS simulator build with Xcode and CocoaPods, use `npx expo run:ios --configuration Release`. For store releases, choose your own package identifiers, signing credentials and production services.

## Visual assets

The user-supplied reference guided the store concept and layout. The chair mark is custom. The room photos and product catalog were generated with built-in ImageGen and packaged from three source sheets. See [image prompts](./docs/image-prompts.md). No Higgsfield credits were spent. DM Sans is packaged through Expo Google Fonts, and the interface uses Lucide icons alongside platform icons in the native tab bar.
