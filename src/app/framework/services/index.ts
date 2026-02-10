// src/app/framework/services/index.ts
// VERSION 12 (Section 313) - Added HttpErrorInterceptor

// This barrel file exports all framework services.
// Import from '@app/framework/services' instead of individual files.

export * from './url-state.service';
export * from './api.service';
export * from './request-coordinator.service';
export * from './domain-config-validator.service';
export * from './domain-config-registry.service';
export * from './popout-context.service';
export * from './popout-manager.service';
export * from './user-preferences.service';
export * from './filter-options.service';
export * from './picker-config-registry.service';
export * from './resource-management.service';
export * from './error-notification.service';
export * from './http-error.interceptor';
