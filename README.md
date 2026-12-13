# ASH Stylist

This is the React and Vite storefront for ASH. Keep the black, white and red collection page, day and night chat themes, and two-column Designer Studio. The app keeps its own domain and hides the standalone header inside an iframe.

## Run and verify

Use Node 24 and npm. From the repository root run `npm ci`, then `npm run dev`. Run `npm run build` for the production bundle. Use `npm run preview -- --host 127.0.0.1 --port 4297` to serve it. Vite serves the browser app only. Vercel supplies the API functions and the rewrites for direct visits to /chat and /sketch.

To repeat the interaction checks, install Python Playwright and Chromium with `python -m pip install playwright` and `python -m playwright install chromium`. With the preview running, use `python scripts/check.py`. Optionally set CHROMIUM to an existing executable. The suite blocks external HTTPS and mocks chat responses. It checks widths from 320 to 1440 pixels, the collection and fit forms, all six starters, history, drawer controls, studio selections, persistence, export and recovery.

## Pages

- **/** opens the original collection. Start Styling opens chat. Minimal, Glam, Street and Avant start distinct conversations. Product cards open details. Save hearts update Closet. Search filters the edit. The bag supports review, subtotal and removal. It is a preview with no charge or checkout. Only configure verified product links. Virtual Try-On is a local comparison overlay with scale, position and opacity controls.
- **/chat** gives an immediate local outfit and requests optional AI refinement. Enter or Send submits. The attachment tool samples the center color on this device. Use history to create, rename, reopen and delete chats. Switch themes, copy answers, regenerate, shop a look or choose Sketch This Look. Local history is browser-specific. The optional email label is not an authenticated account.
- **/sketch** accepts the chat design or an independent prompt. Select fabric and silhouette, generate, save and reopen, or download a PNG. Local exports are 2800 × 3600. Optional Pollinations renders are saved at the returned resolution. Send to Tailor prepares a draft in the user's mail app. Attach the downloaded PNG and review before sending.
- The nine-dot menu and Powered by HUSH links read from src/config/ecosystem.config.ts. AHD opens the HUSH preview.

## Optional integrations

The basic storefront, styling rules and local canvas work without secrets. Restart or rebuild after environment changes.

| Setting | Purpose |
| --- | --- |
| ANTHROPIC_API_KEY | Server only. Enables /api/chat enhancement. Without it local advice remains visible. |
| VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY | Public project settings for optional signup, profiles and sketch storage. Configure profiles and sketches with per-user access policies before launch. Without them Fit ID is local. |
| KLAVIYO_LIST_ID and KLAVIYO_PRIVATE_KEY | Server-only settings for the existing /api/subscribe integration. |
| VITE_SHOPIFY_DOMAIN and VITE_SHOPIFY_STOREFRONT_TOKEN | Optional legacy Storefront adapter settings. The displayed edit uses the local product list. Use only a public Storefront token. |

Never put private credentials in VITE variables. Selecting Render with Pollinations sends the design description and options to that provider. The chat API receives submitted text and recent text history. Browser storage retains saved designs, fit details, preferences and conversations until removed or site data is cleared. See ARCHITECTURE.md for ownership and fallback behavior.
