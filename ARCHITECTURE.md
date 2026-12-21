# ASH architecture

## Runtime and navigation

React mounts in src/main.jsx. App.jsx owns the router and boundaries for the header, route content, global shopping panel and fit dialogs. BrowserRouter routes /, /chat and /sketch map to the existing Home, ChatPage and SketchPage components. vercel.json resolves direct chat, embed and sketch requests to the same shell. The embedded version omits the fixed header. Standalone content starts below its 64-pixel height. The history sidebar overlays compact screens and the shop drawer sits above the header.

Header and Connections render the shared venture menu and parent credit. Maintain names and URLs in src/config/ecosystem.config.ts. AppContext owns the bag, saved pieces and product selection. AuthContext uses one optional Supabase client. A Shopify email hint never grants a database identity. Fit ID uses local storage or Supabase signup according to configuration.

## Chat and illustrations

ChatPage keeps sessions in AppContext memory across route changes. My style persists choices in ash_preferences_v1. New visitors can opt into ash_convos_v5 text history. Existing saved history is retained. Turning storage off removes the persisted copy. Chat attachments remain in memory. Only the color and user text enter prompts. Embedded history is filtered by garment title.

src/services/personal.ts applies user constraints and garment context to the deterministic design from stylist.ts. It selects preview pieces from the same PRODUCT_DATABASE used by the collection and search. The chat saves a complete local turn before refinement. Regeneration replaces the last pair. New turns abort older work. The server allows ten prior messages, uses an allowlist for preference and garment fields and supplies its own catalog. It filters returned IDs, prices and budget totals. A short question is valid. Failed refinement leaves local guidance with Retry. The browser cancels at 12 seconds and the provider timeout is 9.5 seconds. The per-instance limiter allows 20 requests per minute per address. Deployment-wide controls remain necessary.

The old /api/subscribe and /api/ash-ai routes return 410. Sign-in no longer triggers marketing. The legacy client adapter delegates to /api/chat. See README.md for setup.

DesignerStudio receives the design through router state. The existing canvas area displays a seeded illustration from src/services/croquis.ts. Export redraws the original coordinates at four times the base resolution. The optional remote renderer in src/utils/sketch.js checks the response and image before replacing the local drawing. Failure leaves the illustration available. Local saves keep up to 100 entries in ash-drawings, subject to browser limits. Authenticated saves also use sketches with user_id, prompt, design_options, image_url and created_at. The tailor form opens a mail draft and never reports unverified delivery.

## Failure handling and maintenance

src/components/ui/Recovery.jsx isolates render failures. Its Action and Retry controls handle rejected operations separately from render exceptions. Individual panels and messages can retry independently. A blocked clipboard offers selectable text. If third-party artwork fails, the original local ASH mark is the fallback.

Use the Node and browser checks in README.md after edits. Production uses the optional settings listed there. Serve dist from the domain root with the same-origin API routes. Test live vendor credentials separately from the local regression suite. Keep API keys server-side.

## Theme and frame contract

`src/context/Theme.jsx` owns #FAF9F6, #121417 and #FF5A1F, updates the browser theme color and shares the existing ash_theme preference. The toggle still works in memory if storage is blocked. Style controls in src/index.css. Cormorant Garamond and DM Sans ship via Fontsource. Keep the illustration pigment palette separate from the UI. The original Unsplash collection photos are bundled in public/collection. AppLogo and the chat and app views use src/assets/ash-mark.svg. Header.jsx pairs the original mark with serif ASH lettering and keeps the HUSH credit accessible. The circular welcome background stays inside chat.

scripts/badge.py fits the branch-H paths to all four sides of a transparent 32 × 32 canvas with thicker orange strokes for small tabs. It checks the rendered edges at 16px and 32px. Playwright renders public/favicon.svg at 180px for Apple and 192px and 512px for launchers with transparent corners. Icon and manifest URLs carry a cache version. index.html links the favicon, Apple icon and public/manifest.webmanifest. The manifest supplies both launcher sizes. The browser suite checks metadata, header size and responsive spacing.

`src/pages/Embed.jsx` keeps ChatPage mounted while DesignerStudio receives a brief and design in memory. Separate boundaries isolate failures. Fragment limits are 90 characters for title, 150 for brief and 500 for styling. The local interpreter seeds the garment and optional model calls include the brief after a shopper sends a message. The frame posts only ash:ready to the referring origin. After registering a listener, it accepts a tfh:outfit message only from the parent window at the referring origin with a matching title. The preview URL must be a root catalog WebP path or /api/garment/ followed by a lowercase SHA-256 digest. ChatPage shows this public image in the welcome area without adding it to model calls or persisted chat. The listener is removed at unmount. Validate both the frame window and origin in the host. Preserve origin referrers and allow the TFH host in any deployment frame-ancestors policy. Test /embed directly and in the TFH drawer before release.

Production embeds use https://ash-stylist-app.vercel.app/embed. Before enabling public traffic, verify the custom domain resolves and serves the current build without a platform login.

## Powered by HUSH

[HUSH Holding](https://hush-holding.vercel.app) maintains [the public directory](https://hush-holding.vercel.app/api/ecosystem).

- [TimeForHush](https://time-for-hush.vercel.app) — Korean Contemporary Fashion House
- [ASH](https://ash-stylist-app.vercel.app) — AI Couture Stylist & Live Sketcher
- [Alës](https://people-review-studio.joa-su.chatgpt.site) — Human-Centric HR & CRM Platform
- [AHD](https://timeforhush-invitations.joa-su.chatgpt.site/ahd/) — AI Legal & Contract Assistant
- [AVÉ](https://ave-design-studio.joa-su.chatgpt.site) — Digital Invitations & Design Studio

AVÉ and the AHD presentation retain their access controls. The [AHD document workspace](https://people-review-studio.joa-su.chatgpt.site/ahd) requires the appropriate account. The only ASH application is [Joannasuer/ash-stylist-app](https://github.com/Joannasuer/ash-stylist-app). Its [embedded studio](https://ash-stylist-app.vercel.app/embed) receives public garment context from TFH.

Edit the venture list in HUSH Holding’s `src/config/ecosystem.config.ts` and redeploy the parent. Use a unique id, HTTPS destination, name, type, stage and image basename with a matching WebP. The cards, switcher, status checks and public GET route share the list. The endpoint allows credential-free cross-origin reads and caches for five minutes. Never include private data.

The nine-dot switcher reads the public list on mount and retains a bundled snapshot in `src/config/ecosystem.config.ts` during outages. Refresh that fallback when releasing a client. No new credentials are needed. The footer links directly to the parent.

Run `npm run build` and the Playwright suite in `scripts/check.py`. Explicit sketch prompts open the designer immediately. Styling requests render locally before optional API refinement. Retry uses the original conversation through the affected reply.

DesignerStudio maps the full stylist material and cut lists to the active drawing. The local chat prioritizes the latest occasion and uses the previous garment as context. The server logs only a coarse provider failure category for support. Keep credentials, messages, images and profile data out of diagnostics.
A changed embed fragment remounts the product context, including when the browser reuses the same document.

## Brand scope
The standalone ASH header uses the original branch-H and serif wordmark; browser tabs, desktop shortcuts and Apple icons use the original full-size orange branch-H on transparency, without a dark circle. The circular venture artwork belongs to HUSH Holding only. The ecosystem directory remains synchronized.
