import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideServerRendering, withRoutes } from '@angular/ssr';

import { routes } from './app.routes';
import { serverRoutes } from './app.routes.server';

export const config: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideRouter(routes, withComponentInputBinding()),
    // Register server-side routing configuration (SSG / SSR behavior)
    provideServerRendering(withRoutes(serverRoutes)),
  ],
};
