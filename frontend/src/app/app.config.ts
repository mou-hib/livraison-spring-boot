import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // zone.js: the screen refreshes automatically after each HTTP response or click
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),       // the Router (routes are in app.routes.ts)
    provideHttpClient()          // HttpClient, used by all the services
  ]
};
