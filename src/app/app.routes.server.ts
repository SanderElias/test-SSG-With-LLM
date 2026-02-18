import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'home', renderMode: RenderMode.Prerender },
  { path: 'sub1', renderMode: RenderMode.Prerender },
  { path: 'sub2', renderMode: RenderMode.Prerender },
  // Parameterized route - do not prerender without getPrerenderParams
  { path: 'sub2/:id', renderMode: RenderMode.Server },
  { path: '**', renderMode: RenderMode.Server },
];
