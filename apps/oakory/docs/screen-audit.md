# Oakory screen review

The final No AI Design Slop review covered all 14 screens and their shared controls. The findings below come from reviewing the interface and implementation against the guide. Product details, prices and customer records belong to the local demo.

Oakory already had a forest green and warm cream palette, DM Sans and a chair mark. Those stay in place. UI UX Pro Max was read and left inactive. Impeccable guided the layout and copy. Animate Expo guided interaction and motion.

| Screen | What the review flagged | What changed |
| --- | --- | --- |
| Sign-in | A generic login card would hide the room photography. Provider buttons could also imply a real account connection. | Cropped the reading corner for portrait screens and placed the chair mark in the clear space. Paired full-width provider buttons with a visible guest action and an explicit demo disclosure. |
| Home | Generic banner text, a popularity claim and an unsupported payment guarantee | Named the reading corner and its materials, labeled the selection “Our Picks” and linked the $199 delivery threshold to the policy. |
| Categories | Repeated cards made product types compete with room photos | Kept the four room photos together. Product types use a compact list with dividers. |
| Favorites | Generic introductory copy did little for shoppers with saved items | Show the actual saved count. Explain the heart control when the list is empty. |
| Orders | Repeated boxes made order numbers and statuses hard to scan | Use separated rows with the order number, date, status, thumbnail and total in consistent positions. |
| Profile | Duplicate edit actions and an ambiguous reset option | Kept one row per setting. Show the demo provider or guest status with a corresponding sign-out or sign-in action. Reset asks for confirmation and explains which local changes will be lost. |
| Browse and collections | Decorative tile shadows and invented review scores displaced useful information | Show finish and price directly under each image. The filter sheet counts matches. Oak furniture and alphabetical sorting replace review-based choices. |
| Search | Generic prompts gave little guidance to a new shopper | Offer searchable catalog terms and real products from New Arrivals. Keep previous searches separate and provide a reset for filtered results. |
| Product details | Ratings competed with purchase information and care instructions were easy to miss | Pair price with finish, label the dimensions in order and give care, delivery and returns their own touch areas. Multiple units show the amount on the add button. |
| Cart | Nested panels obscured the total and the discount wording implied savings on delivery | Separate items with rules, show the free delivery threshold and name merchandise as the discount base. Disable Apply until a code is entered. |
| Checkout | A generic purchase button concealed the cost and simulation | Keep the updated total on “Place demo order”. Show quantities, prices, delivery times and fees before submission. |
| Confirmation | Oversized success decoration left little room for the receipt | Use one checkmark, the delivery destination, order number, total and item list. Explicitly confirm that no payment was taken. |
| Order details | “Buy Again” could suggest an immediate purchase | Use “Add items to cart”. Show the current delivery status and require confirmation before canceling a processing order. |
| Help and returns | Repeated question cards and vague assurances slowed scanning | Use divided rows, expandable answers, exact fees and return terms. Link directly to Orders. |

## Shared controls

- The mobile tabs use Expo Router NativeTabs. The operating system draws the bar, icons and transitions. iOS 26 supplies Liquid Glass. The browser uses a separate layout with the same five destinations.
- The [theme](../src/components/theme.ts) defines the palette, type, spacing, radii and dimensions. The product grid uses the same save and cart controls across screens.
- Menu, filter, sorting, pricing, account and confirmation sheets share a drag handle, a close action and a dismissible backdrop. Form errors sit beside the field that needs attention.
- Reduce Motion removes press scaling and sheet entrance travel. Favorites, cart additions and successful demo orders have tactile feedback on supported devices.

## Checks

On an iPhone 17 Pro simulator running iOS 26.5, all five tabs opened. A search for Desk returned Ellis and Vale. Filtering the full catalog to oak chairs returned Luna and Cove. In an isolated test install, changing standard delivery to express took the three-item cart from $577 to $616. The saved order appeared in Orders with that amount and an empty cart.

Android and web production bundles were exported. Android device behavior and physical haptics remain unverified.

The sign-in review covered Google, Apple, guest entry, sign-out and relaunch in a separate simulator install. Each entry preserved the same three items. The selected provider appeared in Profile, and relaunching after Apple demo sign-in reopened Home. The release build uses light status icons over the photo and dark icons in the shop.
