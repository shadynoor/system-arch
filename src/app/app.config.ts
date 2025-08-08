import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { TestBase } from './core/logic/bases/test.base';
import { TestService } from './core/logic/services/test';
import { MockTestService } from './core/logic/services/mock-test';
import { CheckMockService } from './core/init/check-mock';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    provideRouter(routes),
    // provideClientHydration(withEventReplay()),
    { provide: TestBase, useClass: true ? MockTestService : TestService },
    {
      provide: TestBase,
      useFactory: () => {
        const checkMockService = new CheckMockService();
        return checkMockService.isRunningInMockMode()
          ? new MockTestService()
          : new TestService();
      },
    },
  ],
};
