// src/app/framework/tokens/popout.token.ts
// VERSION 1 (Section 306) - Placeholder, fully implemented in Section 315

import { InjectionToken } from '@angular/core';

/**
 * Injection token to indicate if component is in a pop-out window
 *
 * When true, ResourceManagementService disables auto-fetching
 * and waits for state to be synced from the main window.
 */
export const IS_POPOUT_TOKEN = new InjectionToken<boolean>('IS_POPOUT_TOKEN');
