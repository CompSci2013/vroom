import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

/**
 * Application Routes Configuration
 *
 * Defines all routes and navigation paths for the Vroom application.
 * Uses Angular 13 NgModule pattern with lazy loading for feature modules.
 *
 * Route Structure:
 * - Root & Home: '', 'home' -> HomeModule (lazy-loaded)
 * - Automobile: 'automobiles/**' -> AutomobileModule (lazy-loaded)
 * - Pop-out: 'popout/:gridId/:componentId/:type' -> PopoutModule (lazy-loaded)
 */
const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadChildren: () => import('./features/home/home.module').then(m => m.HomeModule)
  },
  {
    path: 'automobiles',
    loadChildren: () => import('./features/automobile/automobile.module').then(m => m.AutomobileModule)
  },
  {
    path: 'popout/:gridId/:componentId',
    loadChildren: () => import('./features/popout/popout.module').then(m => m.PopoutModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
