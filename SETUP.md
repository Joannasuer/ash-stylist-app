# ASH setup

Follow the [current build and integration instructions](README.md) and [release audit](docs/stylist-audit.md). Use Node 24. The local browser app works without credentials. Only the Vercel server function needs ANTHROPIC_API_KEY for AI refinement. Never provide a private key through a browser setting.

Optional Supabase configuration requires both public settings from .env.example. Verify the migrations against a staging project before enabling profile or sketch persistence. Test with two unrelated users and a signed-out browser. Keep all service credentials server-side.

Marketing signup is disabled. The preview catalog and bag do not take payments. Paid provider tests, inventory and deployment checks are separate release steps.
