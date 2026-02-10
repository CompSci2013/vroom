// src/app/features/automobile/automobile-discover/automobile-discover.component.ts
// VERSION 1 (Section 903) - Main discovery page for automobile domain

import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Inject,
  OnDestroy,
  OnInit
} from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { DomainConfig } from '../../../framework/models/domain-config.interface';
import { DOMAIN_CONFIG } from '../../../framework/services/domain-config-registry.service';
import { ResourceManagementService } from '../../../framework/services/resource-management.service';
import { UrlStateService } from '../../../framework/services/url-state.service';

/**
 * Automobile Discover Component
 *
 * Main discovery page for the Automobile domain. This component orchestrates
 * framework components to provide a data exploration experience.
 *
 * Responsibilities:
 * - Provides ResourceManagementService instance for URL-first state management
 * - Coordinates events between child components
 * - Manages panel visibility and layout
 */
@Component({
  selector: 'app-automobile-discover',
  templateUrl: './automobile-discover.component.html',
  styleUrls: ['./automobile-discover.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ResourceManagementService]
})
export class AutomobileDiscoverComponent implements OnInit, OnDestroy {

  /** Domain configuration injected from registry */
  domainConfig: DomainConfig<any, any, any>;

  /** Track which panels are collapsed */
  collapsedPanels: Set<string> = new Set(['picker']);

  /** Total results count */
  totalResults = 0;

  private destroy$ = new Subject<void>();

  constructor(
    @Inject(DOMAIN_CONFIG) domainConfig: DomainConfig<any, any, any>,
    public resourceService: ResourceManagementService<any, any, any>,
    private urlStateService: UrlStateService,
    private cdr: ChangeDetectorRef
  ) {
    this.domainConfig = domainConfig;
  }

  ngOnInit(): void {
    // Subscribe to total results for display
    this.resourceService.totalResults$
      .pipe(takeUntil(this.destroy$))
      .subscribe(total => {
        this.totalResults = total;
        this.cdr.markForCheck();
      });
  }

  /**
   * Check if a panel is collapsed
   */
  isPanelCollapsed(panelId: string): boolean {
    return this.collapsedPanels.has(panelId);
  }

  /**
   * Toggle panel collapse state
   */
  togglePanel(panelId: string): void {
    if (this.collapsedPanels.has(panelId)) {
      this.collapsedPanels.delete(panelId);
    } else {
      this.collapsedPanels.add(panelId);
    }
    this.cdr.markForCheck();
  }

  /**
   * Handle URL parameter changes from child components
   */
  async onUrlParamsChange(params: { [key: string]: any }): Promise<void> {
    await this.urlStateService.setParams(params);
  }

  /**
   * Handle clear all filters request
   */
  async onClearAllFilters(): Promise<void> {
    await this.urlStateService.clearParams();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
