# 002: Dissection Rubric

**Status:** Reference Document
**Purpose:** Define the systematic approach for extracting and rebuilding golden-extension functionality in vroom

---

## Overview

The golden-extension project at commit `905b6aad` contains approximately:

| Category | Files | Lines of Code |
|----------|-------|---------------|
| Framework Services & Models | 26 | ~7,000 |
| Framework Components | 9 | ~4,100 |
| Automobile Domain Config | 22 | ~4,400 |
| App Components & Routes | 12 | ~1,500 |
| **Total** | ~69 | ~17,000 |

This rubric defines how to systematically extract this functionality into vroom while teaching Angular 13 concepts.

---

## Guiding Principles

### 1. Dependency Order

Build in order of dependencies. Never reference code that doesn't exist yet.

```
Models → Services → Components → Domain Config → App Features
```

### 2. Compilable at Every Step

After each section, the application must:
- Compile without errors (`ng build`)
- Run without runtime errors (`ng serve`)
- Display something meaningful in the browser

### 3. Test Before Proceed

Each section includes verification steps. Do not proceed until verification passes.

### 4. One Concept Per Section

Each document introduces ONE major concept:
- One service
- One component
- One pattern

Avoid combining unrelated changes in a single section.

### 5. Automobile Only

Strip all agriculture, chemistry, physics, and math domain references. The final application serves automobiles exclusively.

---

## Phase Structure

### Phase 0: API Contract & Naming Conventions (050-series)

Define the external API contract and establish naming conventions before writing any code. This phase is the "requirements" input to all subsequent phases.

| Doc | Title | Content |
|-----|-------|---------|
| 051 | API Contract Overview | Base URL, authentication, pagination conventions, error format |
| 052 | Automobile Endpoints | Each endpoint with full request/response JSON shapes |
| 053 | Naming Conventions | Domain-agnostic (framework) vs domain-specific names |

**Why Phase 0?**
- You cannot design models without knowing what the API returns
- You cannot write adapters without knowing the request/response shapes
- Clear naming conventions enable future companion books (e.g., "Adding Agriculture to Vroom") to be much smaller — they only implement domain-specific code

**Checkpoint:** API contract documented. Naming table distinguishes framework code from domain code.

---

### Phase 1: Foundation (100-series)

Establish the project skeleton with routing but no business logic.

| Doc | Title | Introduces |
|-----|-------|------------|
| 101 | Project Cleanup | Remove Angular 13 boilerplate, establish structure |
| 102 | App Shell | AppComponent with basic navigation |
| 103 | Routing | Routes for Home, Discover, Popout (empty components) |
| 104 | Environment Config | environment.ts with API base URL |

**Checkpoint:** Navigation between empty pages works. Browser history works.

---

### Phase 2: Framework Models (200-series)

Define the TypeScript interfaces that shape the entire application.

| Doc | Title | Source File |
|-----|-------|-------------|
| 201 | Domain Config Interface | `framework/models/domain-config.interface.ts` |
| 202 | Resource Management Interface | `framework/models/resource-management.interface.ts` |
| 203 | Filter Definition Interface | `framework/models/filter-definition.interface.ts` |
| 204 | Table Config Interface | `framework/models/table-config.interface.ts` |
| 205 | Picker Config Interface | `framework/models/picker-config.interface.ts` |
| 206 | API Response Interface | `framework/models/api-response.interface.ts` |
| 207 | Pagination Interface | `framework/models/pagination.interface.ts` |
| 208 | Popout Interface | `framework/models/popout.interface.ts` |
| 209 | Error Notification Interface | `framework/models/error-notification.interface.ts` |

**Checkpoint:** All interfaces compile. No runtime code yet.

---

### Phase 3: Framework Services (300-series)

Build the service layer that implements URL-First architecture.

| Doc | Title | Depends On | Source File |
|-----|-------|------------|-------------|
| 301 | URL State Service | 201-209 | `framework/services/url-state.service.ts` |
| 302 | API Service | 206 | `framework/services/api.service.ts` |
| 303 | Request Coordinator | 302 | `framework/services/request-coordinator.service.ts` |
| 304 | Domain Config Registry | 201 | `framework/services/domain-config-registry.service.ts` |
| 305 | Domain Config Validator | 201, 304 | `framework/services/domain-config-validator.service.ts` |
| 306 | Resource Management Service | 301-305 | `framework/services/resource-management.service.ts` |
| 307 | Popout Context Service | 208 | `framework/services/popout-context.service.ts` |
| 308 | Popout Manager Service | 307 | `framework/services/popout-manager.service.ts` |
| 309 | User Preferences Service | — | `framework/services/user-preferences.service.ts` |
| 310 | Filter Options Service | 302, 304 | `framework/services/filter-options.service.ts` |
| 311 | Picker Config Registry | 205, 304 | `framework/services/picker-config-registry.service.ts` |
| 312 | Error Notification Service | 209 | `framework/services/error-notification.service.ts` |
| 313 | HTTP Error Interceptor | 312 | `framework/services/http-error.interceptor.ts` |
| 314 | Global Error Handler | 312 | `framework/services/global-error.handler.ts` |
| 315 | Popout Token | — | `framework/tokens/popout.token.ts` |

**Checkpoint:** Services injectable. Console logs show URL state changes on navigation.

---

### Phase 4: Automobile Domain Models (400-series)

Define the automobile-specific data structures.

| Doc | Title | Source File |
|-----|-------|-------------|
| 401 | Automobile Filters Model | `domain-config/automobile/models/automobile.filters.ts` |
| 402 | Automobile Data Model | `domain-config/automobile/models/automobile.data.ts` |
| 403 | Automobile Statistics Model | `domain-config/automobile/models/automobile.statistics.ts` |

**Checkpoint:** Models compile. Interfaces ready for adapters.

---

### Phase 5: Automobile Domain Adapters (500-series)

Implement the URL-First adapter pattern for automobiles.

| Doc | Title | Depends On | Source File |
|-----|-------|------------|-------------|
| 501 | URL Mapper Adapter | 301, 401 | `domain-config/automobile/adapters/automobile-url-mapper.ts` |
| 502 | API Adapter | 302, 401-403 | `domain-config/automobile/adapters/automobile-api.adapter.ts` |
| 503 | Cache Key Builder | 401 | `domain-config/automobile/adapters/automobile-cache-key-builder.ts` |

**Checkpoint:** Adapters compile. URL changes log filter parsing.

---

### Phase 6: Automobile Domain Configs (600-series)

Configure the UI elements for the automobile domain.

| Doc | Title | Source File |
|-----|-------|-------------|
| 601 | Filter Definitions | `domain-config/automobile/configs/automobile.filter-definitions.ts` |
| 602 | Table Config | `domain-config/automobile/configs/automobile.table-config.ts` |
| 603 | Picker Configs | `domain-config/automobile/configs/automobile.picker-configs.ts` |
| 604 | Query Control Filters | `domain-config/automobile/configs/automobile.query-control-filters.ts` |
| 605 | Highlight Filters | `domain-config/automobile/configs/automobile.highlight-filters.ts` |
| 606 | Chart Configs | `domain-config/automobile/configs/automobile.chart-configs.ts` |
| 607 | Domain Config Assembly | `domain-config/automobile/automobile.domain-config.ts` |
| 608 | Domain Providers | `domain-config/domain-providers.ts` |

**Checkpoint:** Domain config registered. Console shows config on app load.

---

### Phase 7: Chart Data Sources (700-series)

Implement chart data transformation logic.

| Doc | Title | Source File |
|-----|-------|-------------|
| 701 | Manufacturer Chart Source | `domain-config/automobile/chart-sources/manufacturer-chart-source.ts` |
| 702 | Year Chart Source | `domain-config/automobile/chart-sources/year-chart-source.ts` |
| 703 | Body Class Chart Source | `domain-config/automobile/chart-sources/body-class-chart-source.ts` |
| 704 | Top Models Chart Source | `domain-config/automobile/chart-sources/top-models-chart-source.ts` |

**Checkpoint:** Chart sources compile. Ready for chart components.

---

### Phase 8: Framework Components (800-series)

Build the reusable UI components.

| Doc | Title | Depends On | Source File |
|-----|-------|------------|-------------|
| 801 | Base Chart Component | 701-704 | `framework/components/base-chart/` |
| 802 | Base Picker Component | 311 | `framework/components/base-picker/` |
| 803 | Basic Results Table | 204 | `framework/components/basic-results-table/` |
| 804 | Results Table Component | 803 | `framework/components/results-table/` |
| 805 | Dynamic Results Table | 804 | `framework/components/dynamic-results-table/` |
| 806 | Query Panel Component | 601, 802 | `framework/components/query-panel/` |
| 807 | Query Control Component | 604, 806 | `framework/components/query-control/` |
| 808 | Statistics Panel 2 | 801, 606 | `framework/components/statistics-panel-2/` |
| 809 | Dockview Statistics Panel | 808 | `framework/components/dockview-statistics-panel/` |

**Checkpoint:** Components render with mock data. No API calls yet.

---

### Phase 9: Feature Components (900-series)

Wire everything together in feature pages.

| Doc | Title | Depends On | Source File |
|-----|-------|------------|-------------|
| 901 | Home Component | — | `app/features/home/home.component.ts` |
| 902 | Automobile Landing | 304 | `app/features/automobile/automobile.component.ts` |
| 903 | Automobile Discover | 306, 800s | `app/features/automobile/automobile-discover/` |
| 904 | Popout Component | 307, 308 | `app/features/popout/popout.component.ts` |
| 905 | Popout Routes | 904 | `app/features/popout/popout.routes.ts` |
| 906 | App Config | All | `app/app.config.ts` |
| 907 | Final Route Assembly | All | `app/app.routes.ts` |

**Checkpoint:** Full application functional. API calls work. Pop-outs work.

---

## Section Template

Each numbered document follows this structure:

```markdown
# NNN: Title

**Status:** Planning | In Progress | Complete
**Depends On:** [list]
**Blocks:** [list]

---

## Objective

What this section accomplishes.

---

## Why

Rationale with references to:
- Angular Style Guide (link to specific rule)
- URL-First pattern (link to docs/)
- TypeScript/RxJS best practices

---

## What

### Step N.1: [Action]

Full file path and complete contents or modification instructions.

### Step N.2: [Action]

...

---

## Verification

1. Terminal command and expected output
2. Browser behavior to observe
3. Console output to check

---

## Acceptance Criteria

- [ ] Criterion 1
- [ ] Criterion 2

---

## Next Step

Pointer to next document.
```

---

## Extraction Workflow

When writing each section, follow this process:

### 1. Identify Source

```bash
cd ~/projects/golden-extension
git checkout 905b6aad13512df55a8a2d9f90900bf5d44ff1af
```

### 2. Read the Source File

Understand what it does before writing the section.

### 3. Strip Non-Automobile Code

Remove references to:
- Agriculture
- Chemistry
- Physics
- Math
- Any multi-domain abstractions that are unnecessary for single-domain use

### 4. Simplify Where Possible

If golden-extension has complexity for extensibility that vroom doesn't need (because it only has automobiles), simplify.

### 5. Write the Section

Following the template above.

### 6. Test in vroom

Actually implement the code and verify it works before finalizing the section.

---

## Dependencies Graph

```
                    ┌─────────────────────────────────────────────────────────────────────┐
                    │                  Phase 0: API Contract & Naming                      │
                    │                       051 → 052 → 053                                │
                    └─────────────────────────────────────────────────────────────────────┘
                                                    │
                                                    ▼
                    ┌─────────────────────────────────────────────────────────────────────┐
                    │                         Phase 1: Foundation                          │
                    │                    101 → 102 → 103 → 104                            │
                    └─────────────────────────────────────────────────────────────────────┘
                                                    │
                                                    ▼
                    ┌─────────────────────────────────────────────────────────────────────┐
                    │                      Phase 2: Framework Models                       │
                    │                         201 → 202 → ... → 209                       │
                    └─────────────────────────────────────────────────────────────────────┘
                                                    │
                          ┌─────────────────────────┴─────────────────────────┐
                          │                                                   │
                          ▼                                                   ▼
    ┌─────────────────────────────────────────────┐     ┌─────────────────────────────────────────────┐
    │          Phase 3: Framework Services         │     │         Phase 4: Domain Models              │
    │             301 → 302 → ... → 315            │     │               401 → 402 → 403               │
    └─────────────────────────────────────────────┘     └─────────────────────────────────────────────┘
                          │                                                   │
                          │                                                   ▼
                          │                         ┌─────────────────────────────────────────────┐
                          │                         │        Phase 5: Domain Adapters             │
                          │                         │             501 → 502 → 503                 │
                          │                         └─────────────────────────────────────────────┘
                          │                                                   │
                          └─────────────────────────┬─────────────────────────┘
                                                    │
                                                    ▼
                    ┌─────────────────────────────────────────────────────────────────────┐
                    │                     Phase 6: Domain Configs                          │
                    │                       601 → ... → 608                                │
                    └─────────────────────────────────────────────────────────────────────┘
                                                    │
                          ┌─────────────────────────┴─────────────────────────┐
                          │                                                   │
                          ▼                                                   ▼
    ┌─────────────────────────────────────────────┐     ┌─────────────────────────────────────────────┐
    │        Phase 7: Chart Data Sources           │     │       Phase 8: Framework Components         │
    │             701 → 702 → 703 → 704            │     │             801 → 802 → ... → 809           │
    └─────────────────────────────────────────────┘     └─────────────────────────────────────────────┘
                          │                                                   │
                          └─────────────────────────┬─────────────────────────┘
                                                    │
                                                    ▼
                    ┌─────────────────────────────────────────────────────────────────────┐
                    │                    Phase 9: Feature Components                       │
                    │                       901 → 902 → ... → 907                         │
                    └─────────────────────────────────────────────────────────────────────┘
```

---

## Estimated Scope

| Phase | Documents | Est. Pages | Est. Code Lines |
|-------|-----------|------------|-----------------|
| 0: API Contract | 3 | 25 | 0 (documentation only) |
| 1: Foundation | 4 | 20 | 200 |
| 2: Models | 9 | 45 | 800 |
| 3: Services | 15 | 150 | 3,500 |
| 4: Domain Models | 3 | 15 | 400 |
| 5: Adapters | 3 | 30 | 600 |
| 6: Configs | 8 | 60 | 1,500 |
| 7: Chart Sources | 4 | 30 | 500 |
| 8: Components | 9 | 100 | 3,000 |
| 9: Features | 7 | 50 | 1,000 |
| **Total** | **65** | **~525** | **~11,500** |

---

## Quality Gates

Before moving to the next phase, verify:

1. **Compiles:** `ng build` succeeds with no errors
2. **Runs:** `ng serve` starts without console errors
3. **Functions:** Verification steps from each section pass
4. **Isolated:** No forward references to code not yet written

---

*This rubric is the master plan. Individual section documents elaborate on each numbered item.*
