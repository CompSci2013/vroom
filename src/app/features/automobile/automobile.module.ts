// src/app/features/automobile/automobile.module.ts
// VERSION 2 (Section 905) - Add routing and framework components

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { AutomobileComponent } from './automobile.component';
import { AutomobileDiscoverComponent } from './automobile-discover/automobile-discover.component';

// Framework module exports all framework components
import { FrameworkModule } from '../../framework/framework.module';

const routes: Routes = [
  {
    path: '',
    component: AutomobileComponent
  },
  {
    path: 'discover',
    component: AutomobileDiscoverComponent
  }
];

@NgModule({
  declarations: [
    AutomobileComponent,
    AutomobileDiscoverComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FrameworkModule
  ]
})
export class AutomobileModule {}
