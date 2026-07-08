# Codex Integration Prompt — RunOnAuto Brand Pack

Integrate the RunOnAuto brand asset pack into the existing Next.js project.

Tasks:
1. Copy `assets/brand`, `assets/icons`, and `assets/social` into the project root.
2. Copy `public/favicon.svg` and `public/favicon-*.png` into the project's `public/` folder.
3. Replace the current text/logo treatment in `components/header.tsx` with `runonauto-logo-horizontal-dark.svg` or `runonauto-logo-header.png`.
4. Use `runonauto-mark.svg` where icon-only branding is needed.
5. Update metadata/OpenGraph image to use `assets/social/runonauto-og-image.png` or move it to `public/og/runonauto-og-image.png` if the project expects public paths.
6. Import brand tokens from `assets/brand/brand-tokens.json` only if useful; otherwise preserve the existing Tailwind theme and manually align colors.
7. Keep the current application architecture unchanged.
8. Do not add font files. Use `Inter`, `Sora`, or system fallbacks already available.
9. Run `npx tsc --noEmit`, `npm run build`, and `npm test`.
