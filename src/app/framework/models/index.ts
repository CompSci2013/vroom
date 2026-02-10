// src/app/framework/models/index.ts
// VERSION 9 (Section 209) - Added error notification exports - PHASE 2 COMPLETE
// Replaces VERSION 8 from Section 208

// This barrel file exports all framework model interfaces.
// Import from '@app/framework/models' instead of individual files.

export * from './domain-config.interface';
export * from './resource-management.interface';
export * from './filter-definition.interface';
export * from './table-config.interface';
export * from './picker-config.interface';
export * from './api-response.interface';
export * from './pagination.interface';
export * from './popout.interface';
export * from './error-notification.interface';
