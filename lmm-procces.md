# LMM — process

Date: 2026-02-18

## Summary ✅
SSG was enabled for this repository (Angular v21). The app was prerendered successfully — 4 static routes were generated and written to `dist/testSSG/browser`.

## Progress (what I did)
1. Added SSR/SSG support using the Angular schematic:
   - Command: `pnpm exec ng add @angular/ssr --defaults`
2. Inspected and updated project configuration to enable full SSG:
   - Set `build.options.outputMode` to `static` in `angular.json`.
   - Added `prerender` script to `package.json`.
3. Fixed a prerender error reported by the build (parameterized route):
   - `sub2/:id` cannot be prerendered without `getPrerenderParams()` → set to `RenderMode.Server`.
4. Built and verified prerender output:
   - Command: `pnpm run prerender` (production build)
   - Output: `dist/testSSG/browser` (static files + hydration assets)

## Files added / modified
- Added: `src/main.server.ts`, `src/server.ts`, `src/app/app.config.server.ts`, `src/app/app.routes.server.ts`
- Modified: `angular.json`, `package.json`, `src/app/app.config.ts`, `src/app/app.routes.server.ts`

## Build result (verified) 📦
- Prerendered routes (from `dist/testSSG/prerendered-routes.json`):
  - `/`
  - `/home`
  - `/sub1`
  - `/sub2`
- Static output location: `dist/testSSG/browser`

## How I found the needed information (methodology)
- Primary reference: Angular docs — "Setting up hybrid rendering" (official guide for SSR/SSG). I used the v21 documentation for exact APIs and recommendations.
- Project inspection: read `angular.json`, `package.json`, `src/main.ts`, and the routing files to determine current setup and where to apply changes.
- CLI / experiments:
  - Ran `ng add @angular/ssr` to scaffold required server/route files.
  - Executed `pnpm run prerender` and iterated on build errors reported by the toolchain.
- Grep / file reads: searched for SSR-related symbols (`provideServerRendering`, `RenderMode`) and updated `app.routes.server.ts` accordingly.
- Decision points were driven by build errors and the Angular guide (e.g., parameterized routes require `getPrerenderParams`).

## Next steps / recommendations ✨
- If you want `sub2/:id` prerendered, implement `getPrerenderParams()` for `sub2/:id` and change its `renderMode` to `Prerender`.
- Add a `preview:ssg` script (static-server) or a GitHub Pages/Netlify/Vercel deploy pipeline for the static output.
- Add CI job to run `pnpm run prerender` and fail on prerender errors.

## Commands I ran (repro)
- `pnpm exec ng add @angular/ssr --defaults`
- `pnpm run prerender` (build + prerender)
- `pnpm run start` / `python -m http.server 5000 --directory dist/testSSG/browser` (local preview)

## References
- Angular docs — Server and hybrid rendering (Setting up hybrid rendering):
  - https://angular.dev/guide/ssr#setting-up-hybrid-rendering
- Project Angular version: v21

---

If you want, I can: add `getPrerenderParams()` for `sub2/:id`, add a `preview:ssg` npm script, or add a CI check. Pick which next step you want.
