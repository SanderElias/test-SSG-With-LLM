import { ServerRoute, RenderMode, PrerenderFallback } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'home', renderMode: RenderMode.Prerender },
  { path: 'sub1', renderMode: RenderMode.Prerender },
  { path: 'sub2', renderMode: RenderMode.Prerender },
  {
    path: 'sub2/:id',
    renderMode: RenderMode.Prerender,
    // Return the list of parameter values the prerenderer should generate.
    // Adjust these IDs to match your real data source.
    async getPrerenderParams() {
      return [{ id: '1' }, { id: '2' }];
    },
    // Optional: if a path isn't pre-rendered, fall back to client rendering instead of 404
    fallback: PrerenderFallback.Client,
  },
];
