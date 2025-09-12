import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection
} from '@angular/core';
import {PreloadAllModules, provideRouter, withPreloading} from '@angular/router';

import {routes} from './app.routes';
import {HttpClient, provideHttpClient, withInterceptors} from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({eventCoalescing: true}),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    //provideAnimationsAsync(),
    // SassHelperService,
    provideAppInitializer(() => {
        const http = inject(HttpClient);
        return console.log('AppComponent Initializing');
      }
    ),
    // Add interceptors to array
    provideHttpClient(withInterceptors([])),

  ]
};
