# Next Session Prompt

## Project Context

You are continuing work on **vroom**, an Angular 13 programming textbook project. The book teaches URL-First State Management through building an automobile discovery platform.

---

## Current State (as of 2026-02-09)

### Documents Complete

| Phase | Document Numbers | Status |
|-------|------------------|--------|
| Phase 0: API Contract | 051, 052, 053 | ✅ Complete |
| Phase 1: Foundation | 101, 102, 103, 104 | ✅ Complete |
| Interlude A | 150 | ✅ Complete |
| Phase 2: Framework Models | 201-209 | ✅ Complete |
| Interlude B | 250 | ✅ Complete |
| Phase 3A: Core Services | 301-306 | ✅ Complete |
| Phase 3B: Popout Services | 307-311 | ✅ Complete |
| Phase 3C: Error Handling | 312-315 | ✅ Complete |
| Phase 6: Domain Configs | 601-608 | ✅ Complete |
| Phase 7: Chart Sources | 651-654 | ✅ Complete |

### Phase 4: Domain Models (Complete)

Pedagogical approach: patterns first, then implementation.

- `401-base-model-interface.md` — Base patterns (class vs interface, partial constructor, factory)
- `402-domain-data-models.md` — VehicleResult and VinInstance data models
- `403-domain-filter-statistics-models.md` — AutoSearchFilters and VehicleStatistics

### Phase 5: Domain Adapters (Complete)

Pedagogical approach: adapter pattern concepts first, then implementations.

- `501-domain-adapter-pattern.md` — Adapter pattern, three interfaces, separation of concerns
- `502-url-mapper-adapter.md` — AutomobileUrlMapper implementation
- `503-api-adapter.md` — AutomobileApiAdapter and AutomobileCacheKeyBuilder

### Documents Missing

| Phase | Missing Documents |
|-------|-------------------|
| Phase 8: Framework Components | 808, 809 |
| Appendices | 952, 953, 954 |

**Phase 8 per rubric:**
- 808: Statistics Panel 2
- 809: Dockview Statistics Panel

**Appendices per rubric:**
- 952: TypeScript Generics Reference
- 953: Debugging Guide
- 954: Glossary

### Documents Present (Phase 8 & 9)

**Phase 8 (801-807):** All present
**Phase 9 (901-907):** All present
**Appendices:** Only 951 (RxJS Operator Reference) exists

---

## Key Files to Read First

1. **`plan/002-dissection-rubric.md`** — Master plan with complete document list, phase structure, and Aha Moments
2. **`plan/000-book-conventions.md`** — Writing style, document structure, and principles
3. **`plan/053-naming-conventions.md`** — Framework vs domain code separation

---

## Immediate Tasks

### 1. Write Missing Phase 8 Documents

- 808-statistics-panel-2.md
- 809-dockview-statistics-panel.md

### 2. Write Missing Appendices

- 952-typescript-generics-reference.md
- 953-debugging-guide.md
- 954-glossary.md

---

## Document Writing Rules

### Template Compliance

Every document must include these sections (see rubric for full template):

```markdown
# NNN: Title

**Status:** Planning | In Progress | Complete
**Depends On:** [list]
**Blocks:** [list]

---

## Learning Objectives
## Objective
## Why
## What (with Step NNN.X subsections)
## Verification
## Common Problems (table format)
## Key Takeaways
## Acceptance Criteria
## Next Step
```

### Code Conventions

1. **VERSION comments** — All code blocks must include version tracking:
   ```typescript
   // src/app/path/to/file.ts
   // VERSION 1 (Section NNN) - Description
   ```

2. **Full file paths** — Always show complete path as first line comment

3. **Complete code** — No ellipses, no "add similar code" — show everything

4. **Every import** — Never assume the reader knows what to import

### Aha Moments (Per Phase)

| Phase | Aha Moment |
|-------|------------|
| Phase 0 | "The API defines everything. Design from the API inward." |
| Phase 1 | "Routes are the skeleton. The URL is where state lives." |
| Interlude A | "Generics give us type safety without code duplication." |
| Phase 2 | "TypeScript interfaces are executable documentation." |
| Interlude B | "Observables model change over time. That's why they fit state management." |
| Phase 3A | "The URL is the single source of truth. Components react to URL changes." |
| Phase 3B | "Pop-out windows share state with the parent through a coordination service." |
| Phase 3C | "Errors flow through interceptors to a central service. Handle them once." |
| Phase 4 | "Domain models are shaped by the API. Refer back to document 052." |
| Phase 5 | "Adapters isolate the API from the application. Only adapters change." |
| Phase 6 | "Configuration is declarative code. Describe what you want, not how." |
| Phase 7 | "Chart sources transform domain data into visualization-ready formats." |
| Phase 8 | "Generic components + specific configuration = infinite reusability." |
| Phase 9 | "I just built a production application. I understand every line." |

---

## Reference Implementation

All code extracts from the golden-extension project:

| Property | Value |
|----------|-------|
| Location | `~/projects/golden-extension` |
| Commit | `905b6aad13512df55a8a2d9f90900bf5d44ff1af` |

To access:
```bash
cd ~/projects/golden-extension
git checkout 905b6aad13512df55a8a2d9f90900bf5d44ff1af
```

---

## API Endpoint

| Property | Value |
|----------|-------|
| Base URL | `http://generic-prime.minilab/api/specs/v1` |
| Documentation | `plan/052-automobile-endpoints.md` |

---

## Angular Version

- Angular 13.3.0 (check `package.json`)
- Uses NgModules (not standalone components)

---

## Quality Gates

Before moving to the next phase:

1. **Compiles:** `ng build` succeeds with no errors
2. **Runs:** `ng serve` starts without console errors
3. **Functions:** Verification steps from each section pass
4. **Isolated:** No forward references to code not yet written
5. **Milestone Achieved:** Integration milestone demonstrates working functionality

---

## Notes

- The book targets junior developers who will type every line
- Every code listing must be copy-paste functional
- "Why before What" — explain rationale before showing implementation
- Each phase has an Aha Moment to deliver
- Pop-outs are CORE functionality (user confirmed), not optional
