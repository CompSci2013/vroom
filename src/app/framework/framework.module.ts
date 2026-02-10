// src/app/framework/framework.module.ts
// VERSION 10 (Section 809) - Add DockviewStatisticsPanelComponent
// Replaces VERSION 9 from Section 808

import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageModule } from 'primeng/message';
import { RippleModule } from 'primeng/ripple';
import { ChipModule } from 'primeng/chip';
import { TooltipModule } from 'primeng/tooltip';
import { DropdownModule } from 'primeng/dropdown';
import { MultiSelectModule } from 'primeng/multiselect';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { CalendarModule } from 'primeng/calendar';
import { DialogModule } from 'primeng/dialog';

import { BaseChartComponent } from './components/base-chart/base-chart.component';
import { BasePickerComponent } from './components/base-picker/base-picker.component';
import { BasicResultsTableComponent } from './components/basic-results-table/basic-results-table.component';
import { StatisticsPanelComponent } from './components/statistics-panel/statistics-panel.component';
import { InlineFiltersComponent } from './components/inline-filters/inline-filters.component';
import { QueryPanelComponent } from './components/query-panel/query-panel.component';
import { ColumnManagerComponent } from './components/column-manager/column-manager.component';
import { StatisticsPanel2Component } from './components/statistics-panel-2/statistics-panel-2.component';
import { DockviewStatisticsPanelComponent } from './components/dockview-statistics-panel/dockview-statistics-panel.component';

@NgModule({
  declarations: [
    BaseChartComponent,
    BasePickerComponent,
    BasicResultsTableComponent,
    StatisticsPanelComponent,
    InlineFiltersComponent,
    QueryPanelComponent,
    ColumnManagerComponent,
    StatisticsPanel2Component,
    DockviewStatisticsPanelComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    DragDropModule,
    ButtonModule,
    TableModule,
    CheckboxModule,
    InputTextModule,
    InputNumberModule,
    SkeletonModule,
    MessageModule,
    RippleModule,
    ChipModule,
    TooltipModule,
    DropdownModule,
    MultiSelectModule,
    AutoCompleteModule,
    CalendarModule,
    DialogModule
  ],
  exports: [
    BaseChartComponent,
    BasePickerComponent,
    BasicResultsTableComponent,
    StatisticsPanelComponent,
    InlineFiltersComponent,
    QueryPanelComponent,
    ColumnManagerComponent,
    StatisticsPanel2Component,
    DockviewStatisticsPanelComponent
  ]
})
export class FrameworkModule {}
