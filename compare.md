# Vroom to Golden-Extension File Mapping

This table maps files in vroom to their corresponding files in golden-extension.

**Key structural differences:**
- **Vroom:** `src/app/domain-config/...` and `src/app/framework/...` (under app)
- **Golden-Extension:** `frontend/src/domain-config/...` and `frontend/src/framework/...` (sibling to app)
- **Vroom:** Angular 13 with NgModules
- **Golden-Extension:** Angular 17+ with standalone components

## App Core

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 1 | `src/app/app.component.ts` | `frontend/src/app/app.component.ts` |
| 2 | `src/app/app.module.ts` | *(standalone - no module)* |
| 3 | `src/app/app-routing.module.ts` | `frontend/src/app/app.routes.ts` |

## Domain Config - Automobile Adapters

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 4 | `src/app/domain-config/automobile/adapters/automobile-api.adapter.ts` | `frontend/src/domain-config/automobile/adapters/automobile-api.adapter.ts` |
| 5 | `src/app/domain-config/automobile/adapters/automobile-cache-key.builder.ts` | `frontend/src/domain-config/automobile/adapters/automobile-cache-key-builder.ts` |
| 6 | `src/app/domain-config/automobile/adapters/automobile-url-mapper.ts` | `frontend/src/domain-config/automobile/adapters/automobile-url-mapper.ts` |
| 7 | `src/app/domain-config/automobile/adapters/index.ts` | `frontend/src/domain-config/automobile/adapters/index.ts` |

## Domain Config - Automobile Core

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 8 | `src/app/domain-config/automobile/automobile.domain-config.ts` | `frontend/src/domain-config/automobile/automobile.domain-config.ts` |
| 9 | `src/app/domain-config/automobile/index.ts` | `frontend/src/domain-config/automobile/index.ts` |

## Domain Config - Automobile Chart Sources

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 10 | `src/app/domain-config/automobile/chart-sources/body-class-chart-source.ts` | `frontend/src/domain-config/automobile/chart-sources/body-class-chart-source.ts` |
| 11 | `src/app/domain-config/automobile/chart-sources/index.ts` | `frontend/src/domain-config/automobile/chart-sources/index.ts` |
| 12 | `src/app/domain-config/automobile/chart-sources/manufacturer-chart-source.ts` | `frontend/src/domain-config/automobile/chart-sources/manufacturer-chart-source.ts` |
| 13 | `src/app/domain-config/automobile/chart-sources/top-models-chart-source.ts` | `frontend/src/domain-config/automobile/chart-sources/top-models-chart-source.ts` |
| 14 | `src/app/domain-config/automobile/chart-sources/year-chart-source.ts` | `frontend/src/domain-config/automobile/chart-sources/year-chart-source.ts` |

## Domain Config - Automobile Configs

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 15 | `src/app/domain-config/automobile/configs/automobile.chart-configs.ts` | `frontend/src/domain-config/automobile/configs/automobile.chart-configs.ts` |
| 16 | `src/app/domain-config/automobile/configs/automobile.filter-definitions.ts` | `frontend/src/domain-config/automobile/configs/automobile.filter-definitions.ts` |
| 17 | `src/app/domain-config/automobile/configs/automobile.highlight-filters.ts` | `frontend/src/domain-config/automobile/configs/automobile.highlight-filters.ts` |
| 18 | `src/app/domain-config/automobile/configs/automobile.picker-configs.ts` | `frontend/src/domain-config/automobile/configs/automobile.picker-configs.ts` |
| 19 | `src/app/domain-config/automobile/configs/automobile.query-control-filters.ts` | `frontend/src/domain-config/automobile/configs/automobile.query-control-filters.ts` |
| 20 | `src/app/domain-config/automobile/configs/automobile.table-config.ts` | `frontend/src/domain-config/automobile/configs/automobile.table-config.ts` |
| 21 | `src/app/domain-config/automobile/configs/index.ts` | `frontend/src/domain-config/automobile/configs/index.ts` |

## Domain Config - Automobile Models

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 22 | `src/app/domain-config/automobile/models/automobile.data.ts` | `frontend/src/domain-config/automobile/models/automobile.data.ts` |
| 23 | `src/app/domain-config/automobile/models/automobile.filters.ts` | `frontend/src/domain-config/automobile/models/automobile.filters.ts` |
| 24 | `src/app/domain-config/automobile/models/automobile.statistics.ts` | `frontend/src/domain-config/automobile/models/automobile.statistics.ts` |
| 25 | `src/app/domain-config/automobile/models/index.ts` | `frontend/src/domain-config/automobile/models/index.ts` |

## Domain Config - Providers

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 26 | `src/app/domain-config/domain-providers.ts` | `frontend/src/domain-config/domain-providers.ts` |

## Legacy Domains (to be removed)

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 27 | `src/app/domains/automobile/adapters/automobile-api.adapter.ts` | *(deprecated - use domain-config)* |
| 28 | `src/app/domains/automobile/adapters/automobile-cache-key.builder.ts` | *(deprecated - use domain-config)* |
| 29 | `src/app/domains/automobile/adapters/automobile-url-mapper.ts` | *(deprecated - use domain-config)* |
| 30 | `src/app/domains/automobile/adapters/index.ts` | *(deprecated - use domain-config)* |
| 31 | `src/app/domains/automobile/models/automobile.data.ts` | *(deprecated - use domain-config)* |
| 32 | `src/app/domains/automobile/models/automobile.filters.ts` | *(deprecated - use domain-config)* |
| 33 | `src/app/domains/automobile/models/automobile.statistics.ts` | *(deprecated - use domain-config)* |
| 34 | `src/app/domains/automobile/models/index.ts` | *(deprecated - use domain-config)* |

## Features - Automobile

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 35 | `src/app/features/automobile/automobile.component.html` | `frontend/src/app/features/automobile/automobile.component.html` |
| 36 | `src/app/features/automobile/automobile.component.scss` | `frontend/src/app/features/automobile/automobile.component.scss` |
| 37 | `src/app/features/automobile/automobile.component.ts` | `frontend/src/app/features/automobile/automobile.component.ts` |
| 38 | `src/app/features/automobile/automobile-discover/automobile-discover.component.html` | `frontend/src/app/features/automobile/automobile-discover/automobile-discover.component.html` |
| 39 | `src/app/features/automobile/automobile-discover/automobile-discover.component.scss` | `frontend/src/app/features/automobile/automobile-discover/automobile-discover.component.scss` |
| 40 | `src/app/features/automobile/automobile-discover/automobile-discover.component.ts` | `frontend/src/app/features/automobile/automobile-discover/automobile-discover.component.ts` |
| 41 | `src/app/features/automobile/automobile.module.ts` | *(standalone - no module)* |
| 42 | `src/app/features/automobile/index.ts` | *(no equivalent)* |

## Features - Discover

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 43 | `src/app/features/discover/discover.component.ts` | *(no equivalent - merged into automobile)* |

## Features - Home

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 44 | `src/app/features/home/home.component.html` | `frontend/src/app/features/home/home.component.html` |
| 45 | `src/app/features/home/home.component.scss` | `frontend/src/app/features/home/home.component.scss` |
| 46 | `src/app/features/home/home.component.ts` | `frontend/src/app/features/home/home.component.ts` |
| 47 | `src/app/features/home/home.module.ts` | *(standalone - no module)* |
| 48 | `src/app/features/home/index.ts` | *(no equivalent)* |

## Features - Popout

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 49 | `src/app/features/popout/popout.component.ts` | `frontend/src/app/features/popout/popout.component.ts` |
| 50 | `src/app/features/popout/popout.module.ts` | `frontend/src/app/features/popout/popout.routes.ts` |

## Framework Components - Base Chart

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 51 | `src/app/framework/components/base-chart/base-chart.component.html` | `frontend/src/framework/components/base-chart/base-chart.component.html` |
| 52 | `src/app/framework/components/base-chart/base-chart.component.scss` | `frontend/src/framework/components/base-chart/base-chart.component.scss` |
| 53 | `src/app/framework/components/base-chart/base-chart.component.ts` | `frontend/src/framework/components/base-chart/base-chart.component.ts` |
| 54 | `src/app/framework/components/base-chart/chart-data.interface.ts` | *(no equivalent - inline)* |
| 55 | `src/app/framework/components/base-chart/index.ts` | *(no equivalent)* |

## Framework Components - Base Picker

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 56 | `src/app/framework/components/base-picker/base-picker.component.html` | `frontend/src/framework/components/base-picker/base-picker.component.html` |
| 57 | `src/app/framework/components/base-picker/base-picker.component.scss` | `frontend/src/framework/components/base-picker/base-picker.component.scss` |
| 58 | `src/app/framework/components/base-picker/base-picker.component.ts` | `frontend/src/framework/components/base-picker/base-picker.component.ts` |
| 59 | `src/app/framework/components/base-picker/index.ts` | *(no equivalent)* |
| 60 | `src/app/framework/components/base-picker/picker-state.interface.ts` | *(no equivalent - inline)* |

## Framework Components - Basic Results Table

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 61 | `src/app/framework/components/basic-results-table/basic-results-table.component.html` | `frontend/src/framework/components/basic-results-table/basic-results-table.component.html` |
| 62 | `src/app/framework/components/basic-results-table/basic-results-table.component.scss` | `frontend/src/framework/components/basic-results-table/basic-results-table.component.scss` |
| 63 | `src/app/framework/components/basic-results-table/basic-results-table.component.ts` | `frontend/src/framework/components/basic-results-table/basic-results-table.component.ts` |
| 64 | `src/app/framework/components/basic-results-table/index.ts` | *(no equivalent)* |

## Framework Components - Column Manager

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 65 | `src/app/framework/components/column-manager/column-manager.component.html` | *(no equivalent)* |
| 66 | `src/app/framework/components/column-manager/column-manager.component.scss` | *(no equivalent)* |
| 67 | `src/app/framework/components/column-manager/column-manager.component.ts` | *(no equivalent)* |
| 68 | `src/app/framework/components/column-manager/column-manager.interface.ts` | *(no equivalent)* |
| 69 | `src/app/framework/components/column-manager/index.ts` | *(no equivalent)* |

## Framework Components - Dockview Statistics Panel

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 70 | `src/app/framework/components/dockview-statistics-panel/dockview-statistics-panel.component.html` | `frontend/src/framework/components/dockview-statistics-panel/dockview-statistics-panel.component.html` |
| 71 | `src/app/framework/components/dockview-statistics-panel/dockview-statistics-panel.component.scss` | `frontend/src/framework/components/dockview-statistics-panel/dockview-statistics-panel.component.scss` |
| 72 | `src/app/framework/components/dockview-statistics-panel/dockview-statistics-panel.component.ts` | `frontend/src/framework/components/dockview-statistics-panel/dockview-statistics-panel.component.ts` |
| 73 | `src/app/framework/components/dockview-statistics-panel/index.ts` | *(no equivalent)* |

## Framework Components - Inline Filters

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 74 | `src/app/framework/components/inline-filters/index.ts` | *(no equivalent)* |
| 75 | `src/app/framework/components/inline-filters/inline-filters.component.html` | *(no equivalent)* |
| 76 | `src/app/framework/components/inline-filters/inline-filters.component.scss` | *(no equivalent)* |
| 77 | `src/app/framework/components/inline-filters/inline-filters.component.ts` | *(no equivalent)* |

## Framework Components - Query Panel

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 78 | `src/app/framework/components/query-panel/index.ts` | *(no equivalent)* |
| 79 | `src/app/framework/components/query-panel/query-panel.component.html` | `frontend/src/framework/components/query-panel/query-panel.component.html` |
| 80 | `src/app/framework/components/query-panel/query-panel.component.scss` | `frontend/src/framework/components/query-panel/query-panel.component.scss` |
| 81 | `src/app/framework/components/query-panel/query-panel.component.ts` | `frontend/src/framework/components/query-panel/query-panel.component.ts` |

## Framework Components - Statistics Panel

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 82 | `src/app/framework/components/statistics-panel-2/index.ts` | *(no equivalent)* |
| 83 | `src/app/framework/components/statistics-panel-2/statistics-panel-2.component.html` | `frontend/src/framework/components/statistics-panel-2/statistics-panel-2.component.html` |
| 84 | `src/app/framework/components/statistics-panel-2/statistics-panel-2.component.scss` | `frontend/src/framework/components/statistics-panel-2/statistics-panel-2.component.scss` |
| 85 | `src/app/framework/components/statistics-panel-2/statistics-panel-2.component.ts` | `frontend/src/framework/components/statistics-panel-2/statistics-panel-2.component.ts` |
| 86 | `src/app/framework/components/statistics-panel/index.ts` | *(no equivalent)* |
| 87 | `src/app/framework/components/statistics-panel/statistics-panel.component.html` | *(no equivalent - use statistics-panel-2)* |
| 88 | `src/app/framework/components/statistics-panel/statistics-panel.component.scss` | *(no equivalent - use statistics-panel-2)* |
| 89 | `src/app/framework/components/statistics-panel/statistics-panel.component.ts` | *(no equivalent - use statistics-panel-2)* |

## Framework Module

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 90 | `src/app/framework/framework.module.ts` | *(standalone - no module)* |

## Framework Models

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 91 | `src/app/framework/models/api-response.interface.ts` | `frontend/src/framework/models/api-response.interface.ts` |
| 92 | `src/app/framework/models/domain-config.interface.ts` | `frontend/src/framework/models/domain-config.interface.ts` |
| 93 | `src/app/framework/models/error-notification.interface.ts` | `frontend/src/framework/models/error-notification.interface.ts` |
| 94 | `src/app/framework/models/filter-definition.interface.ts` | `frontend/src/framework/models/filter-definition.interface.ts` |
| 95 | `src/app/framework/models/index.ts` | `frontend/src/framework/models/index.ts` |
| 96 | `src/app/framework/models/pagination.interface.ts` | `frontend/src/framework/models/pagination.interface.ts` |
| 97 | `src/app/framework/models/picker-config.interface.ts` | `frontend/src/framework/models/picker-config.interface.ts` |
| 98 | `src/app/framework/models/popout.interface.ts` | `frontend/src/framework/models/popout.interface.ts` |
| 99 | `src/app/framework/models/resource-management.interface.ts` | `frontend/src/framework/models/resource-management.interface.ts` |
| 100 | `src/app/framework/models/table-config.interface.ts` | `frontend/src/framework/models/table-config.interface.ts` |

## Framework Services

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 101 | `src/app/framework/services/api.service.ts` | `frontend/src/framework/services/api.service.ts` |
| 102 | `src/app/framework/services/domain-config-registry.service.ts` | `frontend/src/framework/services/domain-config-registry.service.ts` |
| 103 | `src/app/framework/services/domain-config-validator.service.ts` | `frontend/src/framework/services/domain-config-validator.service.ts` |
| 104 | `src/app/framework/services/error-notification.service.ts` | `frontend/src/framework/services/error-notification.service.ts` |
| 105 | `src/app/framework/services/filter-options.service.ts` | `frontend/src/framework/services/filter-options.service.ts` |
| 106 | `src/app/framework/services/global-error.handler.ts` | `frontend/src/framework/services/global-error.handler.ts` |
| 107 | `src/app/framework/services/http-error.interceptor.ts` | `frontend/src/framework/services/http-error.interceptor.ts` |
| 108 | `src/app/framework/services/index.ts` | `frontend/src/framework/services/index.ts` |
| 109 | `src/app/framework/services/picker-config-registry.service.ts` | `frontend/src/framework/services/picker-config-registry.service.ts` |
| 110 | `src/app/framework/services/popout-context.service.ts` | `frontend/src/framework/services/popout-context.service.ts` |
| 111 | `src/app/framework/services/popout-manager.service.ts` | `frontend/src/framework/services/popout-manager.service.ts` |
| 112 | `src/app/framework/services/request-coordinator.service.ts` | `frontend/src/framework/services/request-coordinator.service.ts` |
| 113 | `src/app/framework/services/resource-management.service.ts` | `frontend/src/framework/services/resource-management.service.ts` |
| 114 | `src/app/framework/services/url-state.service.ts` | `frontend/src/framework/services/url-state.service.ts` |
| 115 | `src/app/framework/services/user-preferences.service.ts` | `frontend/src/framework/services/user-preferences.service.ts` |

## Framework Tokens

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 116 | `src/app/framework/tokens/index.ts` | *(no equivalent)* |
| 117 | `src/app/framework/tokens/popout.token.ts` | `frontend/src/framework/tokens/popout.token.ts` |

## Environment & Build

| # | Vroom Path | Golden-Extension Path |
|---|------------|----------------------|
| 118 | `src/environments/environment.prod.ts` | `frontend/src/environments/environment.prod.ts` |
| 119 | `src/environments/environment.ts` | `frontend/src/environments/environment.ts` |
| 120 | `src/index.html` | `frontend/src/index.html` |
| 121 | `src/main.ts` | `frontend/src/main.ts` |
| 122 | `src/polyfills.ts` | `frontend/src/polyfills.ts` |

## Files to Add from Golden-Extension

These files exist in golden-extension but are missing in vroom and should be added.

### App Component Templates (Missing in Vroom)

| # | Golden-Extension Path | Vroom Target Path | Notes |
|---|----------------------|-------------------|-------|
| 123 | `frontend/src/app/app.component.html` | `src/app/app.component.html` | App component template |
| 124 | `frontend/src/app/app.component.scss` | `src/app/app.component.scss` | App component styles |

### Popout Component Styles (Missing in Vroom)

| # | Golden-Extension Path | Vroom Target Path | Notes |
|---|----------------------|-------------------|-------|
| 125 | `frontend/src/app/features/popout/popout.component.scss` | `src/app/features/popout/popout.component.scss` | Popout styling |

### Framework Components - Dynamic Results Table

| # | Golden-Extension Path | Vroom Target Path | Notes |
|---|----------------------|-------------------|-------|
| 126 | `frontend/src/framework/components/dynamic-results-table/dynamic-results-table.component.html` | `src/app/framework/components/dynamic-results-table/dynamic-results-table.component.html` | Template |
| 127 | `frontend/src/framework/components/dynamic-results-table/dynamic-results-table.component.scss` | `src/app/framework/components/dynamic-results-table/dynamic-results-table.component.scss` | Styles |
| 128 | `frontend/src/framework/components/dynamic-results-table/dynamic-results-table.component.ts` | `src/app/framework/components/dynamic-results-table/dynamic-results-table.component.ts` | Component (convert to NgModule) |

### Framework Components - Query Control

| # | Golden-Extension Path | Vroom Target Path | Notes |
|---|----------------------|-------------------|-------|
| 129 | `frontend/src/framework/components/query-control/query-control.component.html` | `src/app/framework/components/query-control/query-control.component.html` | Template |
| 130 | `frontend/src/framework/components/query-control/query-control.component.scss` | `src/app/framework/components/query-control/query-control.component.scss` | Styles |
| 131 | `frontend/src/framework/components/query-control/query-control.component.ts` | `src/app/framework/components/query-control/query-control.component.ts` | Component (convert to NgModule) |

### Framework Components - Results Table

| # | Golden-Extension Path | Vroom Target Path | Notes |
|---|----------------------|-------------------|-------|
| 132 | `frontend/src/framework/components/results-table/results-table.component.html` | `src/app/framework/components/results-table/results-table.component.html` | Template |
| 133 | `frontend/src/framework/components/results-table/results-table.component.scss` | `src/app/framework/components/results-table/results-table.component.scss` | Styles |
| 134 | `frontend/src/framework/components/results-table/results-table.component.ts` | `src/app/framework/components/results-table/results-table.component.ts` | Component (convert to NgModule) |

### Global Styles & Types

| # | Golden-Extension Path | Vroom Target Path | Notes |
|---|----------------------|-------------------|-------|
| 135 | `frontend/src/styles.scss` | `src/styles.scss` | Global styles (may need merge) |
| 136 | `frontend/src/typings.d.ts` | `src/typings.d.ts` | Type declarations (Plotly, etc.) |

### Optional/Build Files

| # | Golden-Extension Path | Vroom Target Path | Notes |
|---|----------------------|-------------------|-------|
| 137 | `frontend/src/environments/git-info.ts` | `src/environments/git-info.ts` | Git build info (optional) |

## Excluded from Vroom (Agriculture Domain)

These files are intentionally excluded from vroom as they belong to the agriculture domain:

- `frontend/src/app/features/agriculture/*` - Agriculture feature components
- `frontend/src/domain-config/agriculture/*` - Agriculture domain configuration

## Standalone → NgModule Conversion Notes

When copying components from golden-extension (Angular 17+ standalone) to vroom (Angular 13 NgModule):

1. Remove `standalone: true` from `@Component` decorator
2. Remove `imports: [...]` from `@Component` decorator
3. Add component to `declarations` array in appropriate module
4. Add required Angular modules to `imports` array of the module
5. Convert `inject()` function calls to constructor injection
6. Update any signal-based code to Observable/Subject patterns if needed
