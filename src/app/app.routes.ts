import { Routes } from '@angular/router';

const currentLanguage = localStorage.getItem('tuiLanguage') || 'english';

export const routes: Routes = [
  {
    path: '',
    redirectTo: `/home`,
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./ui/layout/body/body').then((m) => m.Body),
  },
  {
    path: 'footer',
    loadComponent: () =>
      import('./ui/layout/footer/footer').then((m) => m.Footer),
  },
];
