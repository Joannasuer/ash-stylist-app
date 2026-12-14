# ASH architecture

## Runtime and navigation

React mounts in src/main.jsx. App.jsx owns the router and boundaries for the header, route content, global shopping panel and fit dialogs. BrowserRouter routes /, /chat and /sketch map to the existing Home, ChatPage and SketchPage components. vercel.json resolves direct chat, embed and sketch requests to the same shell. The embedded version omits the fixed header. Standalone content starts below its 64-pixel height. The history sidebar overlays compact screens and the shop drawer sits above the header.

Header and Connections render the shared venture menu and parent credit. Maintain names and URLs in src/config/ecosystem.config.ts. AppContext owns the bag, saved pieces and product selection. AuthContext uses one optional Supabase client. A Shopify email hint never grants a database identity. Fit ID uses local storage or Supabase signup according to configuration.

## Chat and illustrations

ChatPage stores text history in ash_convos_v5. The active conversation ID is retained in browser navigation state. A new conversation or selection cancels pending work. Regeneration replaces only the last pair. Each request writes a complete local reply from src/services/stylist.ts first. A valid response from api/chat.js can replace that reply. Empty, uncertain or question-only replies retain the local suggestion. The client cancels after 12 seconds. Retry reuses the same turn. Reference images stay in memory and are excluded from server requests and saved conversation data.

DesignerStudio receives the design through router state. The existing canvas area displays a seeded illustration from src/services/croquis.ts. Export redraws the original coordinates at four times the base resolution. The optional remote renderer in src/utils/sketch.js checks the response and image before replacing the local drawing. Failure leaves the illustration available. Local saves keep up to 100 entries in ash-drawings, subject to browser limits. Authenticated saves also use sketches with user_id, prompt, design_options, image_url and created_at. The tailor form opens a mail draft and never reports unverified delivery.

## Failure handling and maintenance

src/components/ui/Recovery.jsx isolates render failures. Its Action and Retry controls handle rejected operations separately from render exceptions. Individual panels and messages can retry independently. A blocked clipboard offers selectable text. If third-party artwork fails, the original local ASH mark is the fallback.

Use the Node and browser checks in README.md after edits. Production uses the optional settings listed there. Serve dist from the domain root with the same-origin API routes. Test live vendor credentials separately from the local regression suite. Keep API keys server-side.

## Theme and frame contract

`src/context/Theme.jsx` owns #FAF9F6, #121417 and #FF5A1F, updates the browser theme color and shares the existing ash_theme preference. The toggle still works in memory if storage is blocked. Style controls in src/index.css. Cormorant Garamond and DM Sans ship via Fontsource. Keep the illustration pigment palette separate from the UI. The original Unsplash collection photos are bundled in public/collection. The ashLogo export in src/config/brand.config.ts points to public/brand/ash-logo.svg. AppLogo renders the same paths in the header, chat and embedded stylist. The #FF5A1F rectangle fills the 84 × 42 viewBox with 21-unit corner radii. White paths preserve the lettering without a font dependency.

scripts/badge.py wraps the branch-H paths from src/assets/ash-mark.svg in a 32 × 32 SVG with a warm rim and #181414 disc. The #FF5A1F glow stays inside the circle. Playwright renders public/favicon.svg at 180px for Apple and 192px and 512px for launchers with transparent corners. Icon and manifest URLs carry a cache version. index.html links the favicon, Apple icon and public/manifest.webmanifest. The manifest supplies both launcher sizes. The browser suite checks metadata, header size and responsive spacing.

`src/pages/Embed.jsx` keeps ChatPage mounted while DesignerStudio receives a brief and design in memory. Separate boundaries isolate failures. Fragment limits are 90 characters for title, 150 for brief and 500 for styling. The local interpreter seeds the garment and optional model calls include the brief after a shopper sends a message. The frame posts only ash:ready to the referring origin. After registering a listener, it accepts a tfh:outfit message only from the parent window at the referring origin with a matching title. The preview URL must be a root catalog WebP path or /api/garment/ followed by a lowercase SHA-256 digest. ChatPage shows this public image in the welcome area without adding it to model calls or persisted chat. The listener is removed at unmount. Validate both the frame window and origin in the host. Preserve origin referrers and allow the TFH host in any deployment frame-ancestors policy. Test /embed directly and in the TFH drawer before release.

Production embeds use https://ash.timeforhush.com/embed. Before enabling public traffic, verify the custom domain resolves and serves the current build without a platform login.
