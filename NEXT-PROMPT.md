# Next Session Prompt

## Project Context

You are continuing work on **vroom**, an Angular 13 programming textbook project. The book teaches URL-First State Management through building an automobile discovery platform.

---

## Current State (as of 2026-02-09)

### All Documents Complete ✅

The manuscript is now complete with all 71 documents written.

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
| Phase 4: Domain Models | 401-403 | ✅ Complete |
| Phase 5: Domain Adapters | 501-503 | ✅ Complete |
| Phase 6: Domain Configs | 601-608 | ✅ Complete |
| Phase 7: Chart Sources | 651-654 | ✅ Complete |
| Phase 8: Framework Components | 801-809 | ✅ Complete |
| Phase 9: Feature Components | 901-907 | ✅ Complete |
| Appendices | 951-954 | ✅ Complete |

---

## Key Files to Read First

1. **`plan/002-dissection-rubric.md`** — Master plan with complete document list, phase structure, and Aha Moments
2. **`plan/000-book-conventions.md`** — Writing style, document structure, and principles
3. **`plan/053-naming-conventions.md`** — Framework vs domain code separation

---

## Potential Next Steps

1. **Review and refine existing documents** — Check for consistency, completeness, and clarity
2. **Implement the actual code** — Build vroom following the manuscript
3. **Create companion materials** — Exercises, quizzes, or supplementary content
4. **Export to book format** — Convert markdown to PDF, EPUB, or print-ready format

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
