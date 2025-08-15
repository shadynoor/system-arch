import { provideEventPlugins } from "@taiga-ui/event-plugins";
import { provideAnimations } from "@angular/platform-browser/animations";
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { TestBase } from './core/logic/bases/test.base';
import { TestService } from './core/logic/services/test';
import { MockTestService } from './core/logic/services/mock-test';
import { CheckMockService } from './core/init/check-mock';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
        provideAnimations(),
        provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    provideRouter(routes),
    // { provide: TestBase, useClass: true ? MockTestService : TestService },
    {
      provide: TestBase,
      useFactory: () => {
        const checkMockService = new CheckMockService();
        return checkMockService.isRunningInMockMode()
          ? new MockTestService()
          : new TestService();
      },
    },
        provideEventPlugins()
    ],
};
