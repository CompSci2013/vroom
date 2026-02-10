import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DragDropModule } from '@angular/cdk/drag-drop';

// PrimeNG modules
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

import { AutomobileComponent } from './automobile.component';
import { AutomobileDiscoverComponent } from './automobile-discover/automobile-discover.component';

// Framework module exports all framework components
import { FrameworkModule } from '../../framework/framework.module';

// Domain configuration provider
import { AUTOMOBILE_DOMAIN_PROVIDER } from '../../domain-config/automobile';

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
    DragDropModule,
    ButtonModule,
    TooltipModule,
    FrameworkModule
  ],
  providers: [
    AUTOMOBILE_DOMAIN_PROVIDER
  ]
})
export class AutomobileModule {}
