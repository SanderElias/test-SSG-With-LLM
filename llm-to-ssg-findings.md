# LLM → SSG findings

## TL;DR ✅
- SSG (prerender) was enabled for this Angular v21 app; static pages are produced into `dist/testSSG/browser`.  
- Main blocker was a parameterized route (`sub2/:id`) — I supplied concrete prerender routes so the build could finish.

---

## What I changed (high level)
- Updated build/prerender configuration in `angular.json`.
- Added server/SSR entries: `src/server.ts`, `src/main.server.ts`.
- Added server/client hydration config: `src/app/app.config.server.ts`.
- Created/updated `prerender-routes.txt` (explicit routes for `sub2/:id`).
- Updated `package.json` (scripts + deps) and installed: `@angular/ssr`, `@angular/platform-server`, `express`, `@types/express`.

Files touched/added (examples):
- `angular.json`, `package.json`
- `src/server.ts`, `src/main.server.ts`
- `src/app/app.config.server.ts`
- `prerender-routes.txt`
- output: `dist/testSSG/` (browser + server bundles)

---

## Problems encountered & how I fixed them
- Missing SSR packages → added `@angular/ssr` and `@angular/platform-server`.
- No server entry for SSR → added `src/server.ts` + `src/main.server.ts` and exported `reqHandler` so dev-server/prerender can use it.
- Parameterized route `sub2/:id` prevented prerender discovery → added concrete routes to `prerender-routes.txt` (alternative: implement `getPrerenderParams` on the server routes).
- Small TypeScript typings issues in `server.ts` (untyped callback parameters) → added minimal typings.
- `angular.json` needed `server`/`ssr`/`prerender` config entries — updated accordingly.

---

## What would have made this task easier
- An existing SSR/SSG scaffold (server + main.server + example prerender config) in the repo.
- A documented list of dynamic routes and example route params (or an existing `prerender-routes.txt`).
- CI that runs the prerender step (prevents regressions and documents expected output).
- Repository README note that explicitly states whether SSG/SSR is enabled and which routes are dynamic.
- Unit/E2E checks that assert prerendered HTML for parameterized pages.

---

## How you can verify locally
- Run: `pnpm run prerender` — look for `Prerendered N static routes` and check `dist/testSSG/browser`.
- To preview static output: `npx http-server dist/testSSG/browser -p 8080` (or open `dist/testSSG/browser/index.html`).
- To run SSR server (after a build): `pnpm run serve:ssr:testSSG` or `node dist/testSSG/server/server.mjs`.

---

## Recommended next steps
1. Replace hard-coded prerender IDs with `getPrerenderParams()` or dynamically generate `prerender-routes.txt` from your API.
2. Add a CI job to run `pnpm run prerender` and fail on differences.
3. Add tests that assert critical prerendered pages contain expected content.

---

If you want, I can: update `getPrerenderParams()` for `sub2/:id`, add more prerendered IDs, or create the CI job — tell me which next step to take.