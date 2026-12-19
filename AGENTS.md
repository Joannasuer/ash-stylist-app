# ASH project rules

Preserve the existing ASH layout, branding, assets, embedded behavior and working features. Maintain shared venture destinations and the parent credit in src/config/ecosystem.config.ts. Isolate interactive failures and give users a local Retry action.

- After completing any feature, fix, or design update, automatically update `README.md` and `ARCHITECTURE.md` to reflect the latest pages, components, environment variables, and setup steps so a human developer always has up-to-date documentation.
- Run a build check to verify zero errors, then commit and push the updated code and docs to GitHub with a clear commit message.

Run npm run build from the root and verify the intended branch after pushing. Report any access blocker accurately.

## Official ASH badge

Preserve the original src/assets/ash-mark.svg and serif ASH header, the adjacent Powered by HUSH credit and the circular chat emblem. Keep the archived orange pill out of the app. External icons use only the full-size orange branch-H on transparency. Run python scripts/badge.py after approved icon changes and commit the SVG and all three PNGs. Avoid ICO files and version the icon URLs in index.html and public/manifest.webmanifest together.

The circular ASH venture-card artwork is exclusive to HUSH Holding. Do not replace the standalone ASH header, transparent launcher icons or their backgrounds when updating the parent site.
