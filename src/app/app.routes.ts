import { inject } from '@angular/core';
import { Route, Router, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

/** Garde les adresses de l'ancien site valides. */
const redirectToSection = (path: string, section?: string): Route => ({
  path,
  pathMatch: 'full',
  redirectTo: () => inject(Router).parseUrl(section ? `/#${section}` : '/'),
});

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: HomeComponent, title: 'Ibrahima Soly Coulibaly, ingénieur logiciel à Bamako' },
  redirectToSection('home'),
  redirectToSection('acceuil'),
  redirectToSection('acceuil/propo'),
  redirectToSection('acceuil/competence', 'competences'),
  redirectToSection('acceuil/projets', 'projets'),
  redirectToSection('acceuil/contact', 'contact'),
  redirectToSection('cabinet', 'projets'),
  redirectToSection('busTransport', 'projets'),
  redirectToSection('myLogoment', 'projets'),
  redirectToSection('ecommerce', 'projets'),
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'Page introuvable, Ibrahima Soly Coulibaly',
  },
];
