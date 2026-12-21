# ASH release audit · 21 December 2026

Scope covers the ASH application and the public TFH frame contract. The other TFH tools remain untouched.

## Changes verified locally

| Area | Finding and resolution |
| --- | --- |
| Personal styling | Chat supplied an empty profile. My style now offers footwear and coverage choices. Explicit follow-ups carry budget, weather, occasion, exclusions and garment context. Fit ID measurements remain separate. |
| Recommendations | Chat and search used conflicting lists. One preview catalog serves both. Incompatible or over-budget suggestions can return no card. The server filters unknown IDs and ignores client product lists. |
| Conversation | The client discarded questions and short replies. Valid brief answers now display. Invalid provider output keeps local guidance. |
| Photos | A single pixel was unreliable. ASH samples the center region and labels color-only use. It cannot recognize garments or predict fit from a photo. |
| Privacy | Removed the email history prompt, automatic marketing call and browser provider key path. New visitors opt into persistent chat history. Existing users can remove stored history. Local Fit ID has a clear control. |
| Integration | Embedded product actions stay in the frame. The model receives public garment text and no image URL. The browser test simulates a store on another origin. |
| Maintenance | Removed unused Firebase, repaired lint configuration, updated build tooling and added regression coverage. |

## Before a paid launch

1. Verify the ASH deployment with the actual TFH drawer on mobile and desktop. Check product switches, blocked storage, image delivery, frame policy, close and return. Verify all external product images against owned or licensed assets. The five sample entries and prices are illustrative. No live inventory, size availability, checkout or validated store deep links are connected here.
2. Test the configured Anthropic account on staging with synthetic conversations. Review answer quality, language coverage, budget adherence, retries, latency and usage cost. The local rules cover selected English requests. AI prose can diverge from the deterministic sketch or catalog filters. Verify provider data handling and retention before accepting real shopper data.
3. Configure deployment-wide request limits, spend alerts and error monitoring without chat bodies. The in-memory limiter resets between instances. Verify Supabase policies and account lifecycle before enabling cloud storage. Browser history is device-scoped and can be visible to others sharing that browser.
4. Review privacy notices, accessibility with assistive technology and customer support procedures. Confirm usage rights for external rendering. Virtual try-on is a manual overlay. Tailor delivery opens an email draft. Marketing remains disabled.
5. Validate ASH-specific conversion events and commercial terms before licensing. Tenant isolation, merchant catalog onboarding, billing and merchant analytics are outside this ASH storefront patch.
