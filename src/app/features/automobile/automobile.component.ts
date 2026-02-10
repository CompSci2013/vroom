// src/app/features/automobile/automobile.component.ts
// VERSION 1 (Section 902) - Automobile domain landing page

import { Component } from '@angular/core';

/**
 * Automobile Component - Domain Landing Page
 *
 * Feature component serving as the entry point for the Automobile domain.
 * Provides navigation and context for automobile-related data exploration.
 *
 * This component:
 * - Introduces the automobile domain to users
 * - Previews available features (search, analytics, specs)
 * - Guides users to the Discover page for data exploration
 * - Displays dataset information and usage tips
 *
 * This is a pure presentation component with no business logic.
 * All data exploration happens in the Discover component.
 */
@Component({
  selector: 'app-automobile',
  templateUrl: './automobile.component.html',
  styleUrls: ['./automobile.component.scss']
})
export class AutomobileComponent {}
