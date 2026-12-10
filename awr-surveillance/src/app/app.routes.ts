import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    title: 'Home | AWR Community Surveillance Control Room',
    loadComponent: () => import('./features/home/home-page.component').then((m) => m.HomePageComponent),
  },
  {
    path: 'services',
    title: 'Services | AWR Community Surveillance Control Room',
    loadComponent: () => import('./features/services/services-page.component').then((m) => m.ServicesPageComponent),
  },
  {
    path: 'contact',
    title: 'Contact Us | AWR Community Surveillance Control Room',
    loadComponent: () => import('./features/contact/contact-page.component').then((m) => m.ContactPageComponent),
  },
  { path: '**', redirectTo: 'home' },
];
