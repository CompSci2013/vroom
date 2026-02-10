// src/app/domain-config/domain-providers.ts
// VERSION 1 (Section 608) - Domain providers registry

import { Provider } from '@angular/core';
import { AUTOMOBILE_DOMAIN_PROVIDER as automobileDomainProvider } from './automobile';

/**
 * Array of all domain configuration providers.
 *
 * Each domain should export a `DOMAIN_PROVIDER` that can be added to this array.
 * This allows for dynamic registration of domains at application startup.
 *
 * @example
 * ```typescript
 * // Add a new domain
 * import { AUTOMOBILE_DOMAIN_PROVIDER as automobileDomainProvider } from './automobile';
 * import { AGRICULTURE_DOMAIN_PROVIDER as agricultureDomainProvider } from './agriculture';
 *
 * export const DOMAIN_PROVIDERS: Provider[] = [
 *   automobileDomainProvider,
 *   agricultureDomainProvider
 * ];
 * ```
 */
export const DOMAIN_PROVIDERS: Provider[] = [
  automobileDomainProvider
];
