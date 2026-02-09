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

### 6. Why Before What

Every section explains the rationale before showing implementation. Readers should understand *why* before they see *how*.

### 7. Aha Moments

Each phase targets a specific insight. The prose should deliberately build toward and deliver that insight.

---

## Document Structure (Enhanced)

Each numbered document follows this structure:

```markdown
# NNN: Title

**Status:** Planning | In Progress | Complete
**Depends On:** [list]
**Blocks:** [list]

---

## Learning Objectives

After completing this section, you will:
- [Specific skill or understanding 1]
- [Specific skill or understanding 2]
- [Specific skill or understanding 3]

---

## Objective

What this section accomplishes (1-2 sentences).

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

## Common Problems

| Symptom | Cause | Solution |
|---------|-------|----------|
| [Error message or behavior] | [Why it happens] | [How to fix] |

---

## Key Takeaways

1. [Essential point 1]
2. [Essential point 2]
3. [Essential point 3]

---

## Acceptance Criteria

- [ ] Criterion 1
- [ ] Criterion 2

---

## Next Step

Pointer to next document.
```

---

## Code Versioning Convention

When code evolves across chapters, use explicit version comments:

```typescript
// src/app/framework/services/api.service.ts
// VERSION 1 (Section 302) - Basic implementation
// This will be extended in Section 502

export class ApiService {
  // Implementation...
}
```

When replacing:

```typescript
// src/app/framework/services/api.service.ts
// VERSION 2 (Section 502) - With domain adapter support
// Replaces VERSION 1 from Section 302

export class ApiService {
  // Extended implementation...
}
```

This prevents confusion when the same file is modified in multiple sections.

---

## Phase Structure

### Phase 0: API Contract & Naming Conventions (050-series)

Define the external API contract and establish naming conventions before writing any code. This phase is the "requirements" input to all subsequent phases.

| Doc | Title | Content |
|-----|-------|---------|
| 051 | API Contract Overview | Base URL, authentication, pagination conventions, error format |
| 052 | Automobile Endpoints | Each endpoint with full request/response JSON shapes (REFERENCE) |
| 053 | Naming Conventions | Domain-agnostic (framework) vs domain-specific names |

**Aha Moment:** "The API defines everything. Design from the API inward."

**Why Phase 0?**
- You cannot design models without knowing what the API returns
- You cannot write adapters without knowing the request/response shapes
- Clear naming conventions enable future companion books (e.g., "Adding Agriculture to Vroom") to be much smaller — they only implement domain-specific code

**Note:** Document 052 is a reference document. Readers should understand it exists and skim it, but will refer back to it during Phases 4-5. It is not meant to be memorized.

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

**Aha Moment:** "Routes are the skeleton. The URL is where state lives."

**Checkpoint:** Navigation between empty pages works. Browser history works. Readers observe URL changes in dev tools.

---

### Interlude A: TypeScript Generics Primer (150-series)

Before diving into framework models, readers need foundational understanding of TypeScript generics.

| Doc | Title | Content |
|-----|-------|---------|
| 150 | TypeScript Generics Primer | Why generics exist, reading generic signatures, concrete vs generic types |

**Aha Moment:** "Generics give us type safety without code duplication."

**Why This Interlude?**
Phase 2 introduces `DomainConfig<TFilters, TData, TStats>` and similar generic interfaces. Junior developers often struggle with multi-parameter generics. This primer builds the foundation.

**Checkpoint:** Reader can explain what `Array<string>` means and write a simple generic function.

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

**Aha Moment:** "TypeScript interfaces are executable documentation."

**Checkpoint:** All interfaces compile. No runtime code yet.

---

### Interlude B: RxJS Patterns for State Management (250-series)

Before building services, readers need practical RxJS knowledge.

| Doc | Title | Content |
|-----|-------|---------|
| 250 | RxJS Patterns Primer | Observables, operators (switchMap, combineLatest, distinctUntilChanged, shareReplay), error handling, cleanup patterns |

**Aha Moment:** "Observables model change over time. That's why they fit state management."

**Why This Interlude?**
Phase 3 services use RxJS extensively. Without this foundation, readers will copy code without understanding. This primer covers only the operators used in vroom — it's practical, not comprehensive.

**Checkpoint:** Reader can explain when to use `switchMap` vs `mergeMap` and why `shareReplay(1)` prevents duplicate API calls.

---

### Phase 3: Framework Services (300-series)

Build the service layer that implements URL-First architecture.

**This phase is split into three sub-phases with integration milestones to maintain momentum.**

#### Phase 3A: Core Services (301-306)

| Doc | Title | Depends On | Source File |
|-----|-------|------------|-------------|
| 301 | URL State Service | 201-209 | `framework/services/url-state.service.ts` |
| 302 | API Service | 206 | `framework/services/api.service.ts` |
| 303 | Request Coordinator | 302 | `framework/services/request-coordinator.service.ts` |
| 304 | Domain Config Registry | 201 | `framework/services/domain-config-registry.service.ts` |
| 305 | Domain Config Validator | 201, 304 | `framework/services/domain-config-validator.service.ts` |
| 306 | Resource Management Service | 301-305 | `framework/services/resource-management.service.ts` |

**Milestone 3A:** After document 306, create a temporary demo component that displays URL state changes in the browser. Readers see the URL-First pattern in action before proceeding.

**Aha Moment (3A):** "The URL is the single source of truth. Components react to URL changes."

#### Phase 3B: Popout & Specialized Services (307-311)

| Doc | Title | Depends On | Source File |
|-----|-------|------------|-------------|
| 307 | Popout Context Service | 208 | `framework/services/popout-context.service.ts` |
| 308 | Popout Manager Service | 307 | `framework/services/popout-manager.service.ts` |
| 309 | User Preferences Service | — | `framework/services/user-preferences.service.ts` |
| 310 | Filter Options Service | 302, 304 | `framework/services/filter-options.service.ts` |
| 311 | Picker Config Registry | 205, 304 | `framework/services/picker-config-registry.service.ts` |

**Milestone 3B:** After document 308, demonstrate opening a pop-out window and logging communication between windows. Pop-outs are core functionality, not optional.

**Aha Moment (3B):** "Pop-out windows share state with the parent through a coordination service."

#### Phase 3C: Error Handling (312-315)

| Doc | Title | Depends On | Source File |
|-----|-------|------------|-------------|
| 312 | Error Notification Service | 209 | `framework/services/error-notification.service.ts` |
| 313 | HTTP Error Interceptor | 312 | `framework/services/http-error.interceptor.ts` |
| 314 | Global Error Handler | 312 | `framework/services/global-error.handler.ts` |
| 315 | Popout Token | — | `framework/tokens/popout.token.ts` |

**Milestone 3C:** Demonstrate error handling by intentionally triggering errors and observing how they propagate and display.

**Aha Moment (3C):** "Errors flow through interceptors to a central service. Handle them once, not everywhere."

**Phase 3 Checkpoint:** Services injectable. Console logs show URL state changes on navigation. Pop-out window communication works. Errors display correctly.

---

### Phase 4: Automobile Domain Models (400-series)

Define the automobile-specific data structures.

| Doc | Title | Source File |
|-----|-------|-------------|
| 401 | Automobile Filters Model | `domain-config/automobile/models/automobile.filters.ts` |
| 402 | Automobile Data Model | `domain-config/automobile/models/automobile.data.ts` |
| 403 | Automobile Statistics Model | `domain-config/automobile/models/automobile.statistics.ts` |

**Aha Moment:** "Domain models are shaped by the API. Refer back to document 052."

**Checkpoint:** Models compile. Interfaces ready for adapters.

---

### Phase 5: Automobile Domain Adapters (500-series)

Implement the URL-First adapter pattern for automobiles.

| Doc | Title | Depends On | Source File |
|-----|-------|------------|-------------|
| 501 | URL Mapper Adapter | 301, 401 | `domain-config/automobile/adapters/automobile-url-mapper.ts` |
| 502 | API Adapter | 302, 401-403 | `domain-config/automobile/adapters/automobile-api.adapter.ts` |
| 503 | Cache Key Builder | 401 | `domain-config/automobile/adapters/automobile-cache-key-builder.ts` |

**Aha Moment:** "Adapters isolate the API from the application. If the API changes, only adapters change."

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

**Aha Moment:** "Configuration is declarative code. You describe what you want, not how to get it."

**Checkpoint:** Domain config registered. Console shows config on app load.

---

### Phase 7: Chart Data Sources (650-series)

Implement chart data transformation logic.

| Doc | Title | Source File |
|-----|-------|-------------|
| 651 | Manufacturer Chart Source | `domain-config/automobile/chart-sources/manufacturer-chart-source.ts` |
| 652 | Year Chart Source | `domain-config/automobile/chart-sources/year-chart-source.ts` |
| 653 | Body Class Chart Source | `domain-config/automobile/chart-sources/body-class-chart-source.ts` |
| 654 | Top Models Chart Source | `domain-config/automobile/chart-sources/top-models-chart-source.ts` |

**Aha Moment:** "Chart sources transform domain data into visualization-ready formats."

**Checkpoint:** Chart sources compile. Ready for chart components.

**Note:** Renumbered to 650-series to reserve 700-series for testing content.

---

### Phase 8: Framework Components (800-series)

Build the reusable UI components.

| Doc | Title | Depends On | Source File |
|-----|-------|------------|-------------|
| 801 | Base Chart Component | 651-654 | `framework/components/base-chart/` |
| 802 | Base Picker Component | 311 | `framework/components/base-picker/` |
| 803 | Basic Results Table | 204 | `framework/components/basic-results-table/` |
| 804 | Results Table Component | 803 | `framework/components/results-table/` |
| 805 | Dynamic Results Table | 804 | `framework/components/dynamic-results-table/` |
| 806 | Query Panel Component | 601, 802 | `framework/components/query-panel/` |
| 807 | Query Control Component | 604, 806 | `framework/components/query-control/` |
| 808 | Statistics Panel 2 | 801, 606 | `framework/components/statistics-panel-2/` |
| 809 | Dockview Statistics Panel | 808 | `framework/components/dockview-statistics-panel/` |

**Aha Moment:** "Generic components + specific configuration = infinite reusability."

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

**Aha Moment:** "I just built a production application. I understand every line."

**Checkpoint:** Full application functional. API calls work. Pop-outs work.

---

## Appendices (950-series)

Reference materials and supplementary content.

| Doc | Title | Content |
|-----|-------|---------|
| 951 | RxJS Operators Reference | Marble diagrams and explanations for operators used in vroom |
| 952 | TypeScript Generics Reference | Extended examples beyond the primer |
| 953 | Debugging Guide | Common errors, Angular DevTools, RxJS debugging |
| 954 | Glossary | Terms introduced in the book with definitions |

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

Following the template above, including:
- Learning Objectives
- Common Problems section
- Key Takeaways

### 6. Test in vroom

Actually implement the code and verify it works before finalizing the section.

### 7. Verify Extraction

After extracting code to the manuscript:
1. Delete the code from vroom
2. Re-apply from manuscript exactly as written
3. Verify it still compiles and runs
4. This catches copy/paste errors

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
                    │                  Interlude A: TypeScript Generics                    │
                    │                              150                                     │
                    └─────────────────────────────────────────────────────────────────────┘
                                                    │
                                                    ▼
                    ┌─────────────────────────────────────────────────────────────────────┐
                    │                      Phase 2: Framework Models                       │
                    │                         201 → 202 → ... → 209                       │
                    └─────────────────────────────────────────────────────────────────────┘
                                                    │
                                                    ▼
                    ┌─────────────────────────────────────────────────────────────────────┐
                    │                    Interlude B: RxJS Patterns                        │
                    │                              250                                     │
                    └─────────────────────────────────────────────────────────────────────┘
                                                    │
                          ┌─────────────────────────┴─────────────────────────┐
                          │                                                   │
                          ▼                                                   ▼
    ┌─────────────────────────────────────────────┐     ┌─────────────────────────────────────────────┐
    │       Phase 3: Framework Services            │     │         Phase 4: Domain Models              │
    │  3A: 301-306 (Core)                          │     │               401 → 402 → 403               │
    │  3B: 307-311 (Popout & Specialized)          │     └─────────────────────────────────────────────┘
    │  3C: 312-315 (Error Handling)                │                         │
    └─────────────────────────────────────────────┘                         │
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
    │     Phase 7: Chart Data Sources (650s)       │     │       Phase 8: Framework Components         │
    │           651 → 652 → 653 → 654              │     │             801 → 802 → ... → 809           │
    └─────────────────────────────────────────────┘     └─────────────────────────────────────────────┘
                          │                                                   │
                          └─────────────────────────┬─────────────────────────┘
                                                    │
                                                    ▼
                    ┌─────────────────────────────────────────────────────────────────────┐
                    │                    Phase 9: Feature Components                       │
                    │                       901 → 902 → ... → 907                         │
                    └─────────────────────────────────────────────────────────────────────┘
                                                    │
                                                    ▼
                    ┌─────────────────────────────────────────────────────────────────────┐
                    │                        Appendices (950s)                             │
                    │                     951, 952, 953, 954                               │
                    └─────────────────────────────────────────────────────────────────────┘
```

---

## Estimated Scope

| Phase | Documents | Est. Pages | Est. Code Lines |
|-------|-----------|------------|-----------------|
| 0: API Contract | 3 | 25 | 0 (documentation only) |
| 1: Foundation | 4 | 20 | 200 |
| A: Generics Primer | 1 | 10 | 50 (examples) |
| 2: Models | 9 | 45 | 800 |
| B: RxJS Primer | 1 | 15 | 100 (examples) |
| 3A: Core Services | 6 | 60 | 1,500 |
| 3B: Popout Services | 5 | 50 | 1,000 |
| 3C: Error Handling | 4 | 40 | 1,000 |
| 4: Domain Models | 3 | 15 | 400 |
| 5: Adapters | 3 | 30 | 600 |
| 6: Configs | 8 | 60 | 1,500 |
| 7: Chart Sources | 4 | 30 | 500 |
| 8: Components | 9 | 100 | 3,000 |
| 9: Features | 7 | 50 | 1,000 |
| Appendices | 4 | 40 | 0 (reference) |
| **Total** | **71** | **~590** | **~11,650** |

---

## Quality Gates

Before moving to the next phase, verify:

1. **Compiles:** `ng build` succeeds with no errors
2. **Runs:** `ng serve` starts without console errors
3. **Functions:** Verification steps from each section pass
4. **Isolated:** No forward references to code not yet written
5. **Milestone Achieved:** Integration milestone demonstrates working functionality

---

## Repository Strategy

### Tag-Per-Checkpoint

```
main
  |
  +-- tag: phase-0-complete    (API contract documented)
  +-- tag: phase-1-complete    (Routing skeleton)
  +-- tag: interlude-a         (Generics primer)
  +-- tag: phase-2-complete    (Framework models)
  +-- tag: interlude-b         (RxJS primer)
  +-- tag: phase-3a-complete   (Core services + milestone)
  +-- tag: phase-3b-complete   (Popout services + milestone)
  +-- tag: phase-3c-complete   (Error handling + milestone)
  ...
  +-- tag: phase-9-complete    (Full application)
```

### Section Commits

Each document should be a single commit with the format:

```
git log --oneline

a1b2c3d Section 315: Popout Token (Phase 3C)
d4e5f6g Section 314: Global Error Handler (Phase 3C)
...
```

This allows readers to `git checkout` any section and have a working application.

---

*This rubric is the master plan. Individual section documents elaborate on each numbered item.*
