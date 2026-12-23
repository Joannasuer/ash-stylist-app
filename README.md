# ASH Stylist

This is the React and Vite storefront for ASH. The collection, stylist and two-column Designer Studio share a persistent alabaster and obsidian mode switch. The app keeps its own domain and hides the standalone header inside an iframe.

[Collection](docs/home.jpg) · [Chat](docs/chat.jpg) · [Designer Studio](docs/studio.jpg)

## Run and verify

Use Node 24 and npm. From the repository root run `npm ci`, then `npm run dev`. Run `npm run build` for the production bundle. Use `npm run preview -- --host 127.0.0.1 --port 4297` to serve it. Vite serves the browser app only. Vercel supplies the API functions and the rewrites for direct visits to /chat, /sketch and /embed.

To repeat the interaction checks, install Python Playwright and Chromium with `python -m pip install playwright` and `python -m playwright install chromium`. With the preview running, use `python scripts/check.py`. Optionally set CHROMIUM to an existing executable. The suite blocks external HTTPS and mocks chat responses. It checks widths from 320 to 1440 pixels, the collection and fit forms, all six starters, history, drawer controls, studio selections, persistence, export and recovery.

## Official badge

The [original branch-H](src/assets/ash-mark.svg) appears with the serif ASH name in the header and within the circular welcome badge in chat. Tabs and app launchers use a bolder, full-size orange branch-H with a transparent background. The Powered by HUSH link sits beside it and moves directly underneath at widths of 520px or less.

After editing the branch-H, use the Chromium setup above and run `python scripts/badge.py` from the repository root. Bump icon versions in index.html and public/manifest.webmanifest, update scripts/check.py and commit the regenerated files in public. Run the build and interaction checks. No new credentials are needed. If an installed shortcut retains the old icon, remove and re-add that shortcut.

## Pages

- **/** opens the original collection. Start Styling opens chat. Minimal, Glam, Street and Avant start distinct conversations. Product cards open details. Save hearts update Closet. Search filters the edit. The bag supports review, subtotal and removal. It is a preview with no charge or checkout. Only configure verified product links. Virtual Try-On is a local comparison overlay with scale, position and opacity controls.
- **/chat** gives an immediate local outfit and requests optional AI refinement. Enter or Send submits. The attachment tool samples the center color on this device. Use history to create, rename, reopen and delete chats. Switch themes, copy answers, regenerate, shop a look or choose Sketch This Look. Local history is browser-specific. The optional email label is not an authenticated account.
- **/sketch** accepts the chat design or an independent prompt. Select fabric and silhouette, generate, save and reopen, or download a PNG. Local exports are 2800 × 3600. Optional Pollinations renders are saved at the returned resolution. Send to Tailor prepares a draft in the user's mail app. Attach the downloaded PNG and review before sending.
- Powered by HUSH links to the parent site.

## Optional integrations

The basic storefront, styling rules and local canvas work without secrets. Restart or rebuild after environment changes.

| Setting | Purpose |
| --- | --- |
| ANTHROPIC_API_KEY | Server only. Enables /api/chat enhancement. Without it local advice remains visible. |
| VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY | Public project settings for optional signup, profiles and sketch storage. Configure profiles and sketches with per-user access policies before launch. Without them Fit ID is local. |
| KLAVIYO_LIST_ID and KLAVIYO_PRIVATE_KEY | Server-only settings for the existing /api/subscribe integration. |
| VITE_SHOPIFY_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN | Optional legacy Storefront adapter settings. The displayed edit uses the local product list. Use only a public Storefront token. |

Never put private credentials in VITE variables. Selecting Render with Pollinations sends the design description and options to that provider. The chat API receives submitted text and recent text history. Browser storage retains saved designs, fit details, preferences and conversations until removed or site data is cleared. See ARCHITECTURE.md for ownership and fallback behavior.

## Embed the stylist

Open `/embed` for a header-free stylist with the same chat, theme control and sketch tools. Select Sketch This Look and use Back to chat to continue. The host should supply a close control outside the frame.

```html
<iframe title="ASH couture studio" referrerpolicy="origin"
  src="https://ash-stylist-app.vercel.app/embed#title=Seoul+Coat&brief=ivory+wool+coat"
  sandbox="allow-scripts allow-same-origin allow-downloads allow-forms allow-popups"
  allow="clipboard-write" style="width:100%;height:80dvh;border:0"></iframe>
```

Serve ASH on its own trusted origin. Use URLSearchParams for optional public catalog fields in the fragment. Keep names, fit profiles, customer identifiers and tokens out of links. Browsers can partition or block third-party storage, so download important sketches before closing the drawer. No extra ASH environment variable is required.

## TimeForHush outfit preview

The embedded greeting displays the selected storefront angle or published garment alongside the name. Serve /embed from the configured ASH host and keep referrerpolicy="origin" on the TFH frame. No new credentials are required. Test the two local servers using tests/embed.py in TimeForHush. Direct visits without a host still work as a standalone stylist.

## Powered by HUSH

[HUSH Holding](https://hush-holding.vercel.app) maintains [the public directory](https://hush-holding.vercel.app/api/ecosystem).

- [TimeForHush](https://time-for-hush.vercel.app) — Korean Contemporary Fashion House
- [ASH](https://ash-stylist-app.vercel.app) — AI Couture Stylist & Live Sketcher
- [Alës](https://people-review-studio.joa-su.chatgpt.site) — Human-Centric HR & CRM Platform
- [AHD](https://timeforhush-invitations.joa-su.chatgpt.site/ahd/) — AI Legal & Contract Assistant
- [AVÉ](https://ave-design-studio.joa-su.chatgpt.site) — Digital Invitations & Design Studio

AVÉ and the AHD presentation retain their access controls. The [AHD document workspace](https://people-review-studio.joa-su.chatgpt.site/ahd) requires the appropriate account. The only ASH application is [Joannasuer/ash-stylist-app](https://github.com/Joannasuer/ash-stylist-app). Its [embedded studio](https://ash-stylist-app.vercel.app/embed) receives public garment context from TFH.

Edit the venture list in HUSH Holding’s `src/config/ecosystem.config.ts` and redeploy the parent. Use a unique id, HTTPS destination, name, type, stage and image basename with a matching WebP. The cards, status checks and public GET route share the list. The endpoint allows credential-free cross-origin reads and caches for five minutes. Never include private data.

The footer links directly to HUSH. The nine-dot menu has been removed.

Run `npm run build` and the Playwright suite in `scripts/check.py`. Explicit sketch prompts open the designer immediately. Styling requests render locally before optional API refinement. Retry uses the original conversation through the affected reply.

The fabric and silhouette selectors follow the drawing when you open a product, generate or restore a sketch. You can send a follow-up while online refinement is pending. Local styling stays visible when the provider is unavailable.

## Brand scope
The standalone ASH header uses the original branch-H and serif wordmark; browser tabs, desktop shortcuts and Apple icons use the original full-size orange branch-H on transparency, without a dark circle. The circular venture artwork belongs to HUSH Holding only. The ecosystem directory remains synchronized.

## Opening ASH

The HTML entry page shows a temporary status and a Retry link until React renders. Retry requests fresh HTML on the same route and retains query parameters and the fragment. Vercel revalidates the HTML routes. To test recovery, block the entry script, open /chat, unblock the script and select Retry. No additional configuration is needed.

The production build inlines CSS so a stalled stylesheet cannot hide the initial page. The homepage offers /open.html on a slow start. This alternate entry includes the same compiled application in one document. Images, fonts and API requests still use the network. Test both entry points with external CSS and script requests blocked, then verify Start Styling from /open.html.
