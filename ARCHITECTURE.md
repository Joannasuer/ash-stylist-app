# ASH architecture

## Runtime and navigation

React mounts in src/main.jsx. App.jsx owns the router and boundaries for the header, route content, global shopping panel and fit dialogs. BrowserRouter routes /, /chat and /sketch map to the existing Home, ChatPage and SketchPage components. vercel.json resolves direct chat and sketch requests to the same shell. The embedded version omits the fixed header. Standalone content starts below its 64-pixel height. The history sidebar overlays compact screens and the shop drawer sits above the header.

Header and Connections render the shared venture menu and parent credit. Maintain names and URLs in src/config/ecosystem.config.ts. AppContext owns the bag, saved pieces and product selection. AuthContext uses one optional Supabase client. A Shopify email hint never grants a database identity. Fit ID uses local storage or Supabase signup according to configuration.

## Chat and illustrations

ChatPage stores text history in ash_convos_v5. The active conversation ID is retained in browser navigation state. A new conversation or selection cancels pending work. Regeneration replaces only the last pair. Each request writes a complete local reply from src/services/stylist.ts first. A valid response from api/chat.js can replace that reply. Empty, uncertain or question-only replies retain the local suggestion. The client cancels after 12 seconds. Retry reuses the same turn. Reference images stay in memory and are excluded from server requests and saved conversation data.

DesignerStudio receives the design through router state. The existing canvas area displays a seeded illustration from src/services/croquis.ts. Export redraws the original coordinates at four times the base resolution. The optional remote renderer in src/utils/sketch.js checks the response and image before replacing the local drawing. Failure leaves the illustration available. Local saves keep up to 100 entries in ash-drawings, subject to browser limits. Authenticated saves also use sketches with user_id, prompt, design_options, image_url and created_at. The tailor form opens a mail draft and never reports unverified delivery.

## Failure handling and maintenance

src/components/ui/Recovery.jsx isolates render failures. Its Action and Retry controls handle rejected operations separately from render exceptions. Individual panels and messages can retry independently. A blocked clipboard offers selectable text. If third-party artwork fails, the original local ASH mark is the fallback.

Use the Node and browser checks in README.md after edits. Production uses the optional settings listed there. Serve dist from the domain root with the same-origin API routes. Test live vendor credentials separately from the local regression suite. Keep API keys server-side.
