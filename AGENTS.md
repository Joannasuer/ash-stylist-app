# ASH project rules

Preserve the existing ASH layout, branding, assets, embedded behavior and working features. Maintain shared venture destinations and the parent credit in src/config/ecosystem.config.ts. Isolate interactive failures and give users a local Retry action.

- After completing any feature, fix, or design update, automatically update `README.md` and `ARCHITECTURE.md` to reflect the latest pages, components, environment variables, and setup steps so a human developer always has up-to-date documentation.
- Run a build check to verify zero errors, then commit and push the updated code and docs to GitHub with a clear commit message.

Run npm run build from the root and verify the intended branch after pushing. Report any access blocker accurately.
