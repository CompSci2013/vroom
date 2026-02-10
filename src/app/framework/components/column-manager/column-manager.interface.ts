// src/app/framework/components/column-manager/column-manager.interface.ts
// VERSION 1 (Section 807) - Column manager types

import { PrimeNGColumn } from '../../models';

/**
 * Column visibility state
 */
export interface ColumnState {
  /**
   * Column field name (unique identifier)
   */
  field: string;

  /**
   * Whether column is visible
   */
  visible: boolean;

  /**
   * Display order (lower = earlier)
   */
  order: number;
}

/**
 * Column manager output event
 */
export interface ColumnConfigEvent {
  /**
   * Visible columns in display order
   */
  visibleColumns: PrimeNGColumn<any>[];

  /**
   * All column states (for persistence)
   */
  allColumnStates: ColumnState[];
}
