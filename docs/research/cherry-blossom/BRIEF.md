# Cherry Blossom Light — page brief

Source: https://cherry-blossom-single.vercel.app/
Clone route: `/` (single page, no sub-routes)
Owner: `src/components/sites/cherry-blossom/`, assets in `public/sites/cherry-blossom/`

## Point of view

A florist's night stall: aubergine dark, blush paper, one warm bulb. The product photos are the only bright thing on the page, so they get the room.

## Palette from a source

Every colour is lifted from the product photography and the LEDs themselves.

| Token | Value | Source |
| --- | --- | --- |
| night | `#24101f` | the dark bedroom walls in the hero photos |
| night-2 | `#341a2d` | the shadowed headboard |
| ink | `#2a1626` | body text, a softened aubergine instead of black |
| petal | `#fdf1ee` | the pale blossom petals |
| petal-2 | `#f8e2dd` | petal shadow, used for the reviews band |
| bloom | `#e23d78` | the pink LED glow |
| bloom-d | `#c42d63` | pressed/active state of the same pink |
| lamp | `#ffbe73` | the warm centre of each LED |
| cool | `#7a6070` | muted body copy |
| line | `rgba(42,22,38,.14)` | hairline rules |

One accent (bloom), used for action and emphasis only. Lamp appears on selected bundles and focus rings. No pure black except the "what's in the box" band, which is deliberate: the product cut-outs there have black backgrounds.

## Two fonts on purpose

- **Fraunces** (serif, 500–700) for every headline. Soft, botanical, slightly wonky, so the page reads like a catalogue rather than a SaaS landing page.
- **Figtree** (400–700) for body, UI, prices and buttons. It disappears.

Both are served locally from `public/sites/cherry-blossom/fonts/` so the clone does not depend on Google Fonts at runtime.

## One signature detail

The hero gallery: a single glowing branch image sitting in a pool of pink and warm light (`radial-gradient` at 15% 0% and 100% 40%) on aubergine, with a "Save 52%" badge and scroll-snap thumbnails. Everything else stays quiet.

## Building blocks

- Hand-built sections. The source has no component library, so there is nothing stock to retune.
- Shared primitives: `Button` (shadcn base) restyled to the site's bloom/lamp palette, `BundlePicker` (real radio inputs, keyboard operable), `Field` (labelled input with inline error).
- Icons: inline SVGs measured from the source (32×32, stroke 2, round caps). The source used three emoji in the trust row; replaced with matching SVGs because emoji-as-icon is an audit tell.
- Motion: CSS only. Scroll-snap gallery, hover/active on buttons, one sticky-bar reveal. Nothing else moves.

## Motion

- One reveal: the sticky order bar slides up 110% after the hero leaves and hides while the order form is on screen. 250ms, `cubic-bezier` default, honouring `prefers-reduced-motion`.
- No scroll-triggered fade-up on sections. The source has none and adding it would be slop.

## Page structure

1. Pink shipping bar
2. Hero: gallery + name, price, ticks, bundle picker, CTA, trust row
3. Promise strip (4 items)
4. Order form with live summary (placed high, before the pitch finishes)
5. What comes in the box
6. Ideas for your space (8 photos + 3 reels)
7. Remote control (8 modes, timer note)
8. Set up in three steps
9. Reviews (10, average 4.8)
10. FAQ (7)
11. Final CTA
12. Footer + sticky mobile order bar

## Real content list

Real and reused verbatim from the source:

- Product name, descriptions, all 7 FAQs, all 10 reviews, all mode names, all bundle prices (Rs. 3,500 / 6,500 / 9,500) and was-prices, 15 product photos, city list, shipping/warranty/returns claims.

Missing / not invented:

- No analytics IDs, no Meta Pixel, no Google Ads conversion ID. Those belong to the source's ad account and are omitted on purpose.
- No order endpoint. The form validates and confirms locally; set `NEXT_PUBLIC_ORDER_ENDPOINT` to POST to a real sheet. The source's Apps Script URL is not reused because it would deliver real orders to the original merchant.

## Avoid

- Purple-to-blue gradient, centred hero, three identical feature cards.
- Glassmorphism or glow blobs anywhere except the one hero light pool.
- Invented stats, invented reviews, "trusted by" with no logos.
- Emoji as icons.
- Section-wide fade-up animations.
- Stock shadcn radius/colour defaults.
