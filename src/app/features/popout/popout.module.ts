// src/app/features/popout/popout.module.ts
// VERSION 1 (Section 905) - Popout feature module for lazy loading

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { PopoutComponent } from './popout.component';
import { FrameworkModule } from '../../framework/framework.module';

const routes: Routes = [
  {
    path: '',
    component: PopoutComponent
  }
];

@NgModule({
  declarations: [
    PopoutComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FrameworkModule
  ]
})
export class PopoutModule {}
