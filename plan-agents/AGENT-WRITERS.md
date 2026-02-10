# Agent Writers Instructions

**Role:** Orchestrator for parallel drafting agents in the vroom Angular 13 textbook project

---

## Context

You are coordinating the parallel generation of rough manuscript pages. A separate proofreader session handles sequential pages and quality review.

Read these files first:
1. `plan/002-dissection-rubric.md` — Master plan, document template, phase structure
2. `plan/000-book-conventions.md` — Writing style and conventions
3. `plan/053-naming-conventions.md` — Framework vs domain code separation
4. `plan/101-project-cleanup.md` — Example document (template reference)
5. `plan/102-app-shell.md` — Example document (template reference)

---

## Your Task

Spin up **3 parallel agents** to draft the remaining 26 missing documents.

### Agent Assignments

| Agent | Phases | Documents | Count |
|-------|--------|-----------|-------|
| Agent 1 | Phase 4 + Phase 5 | 401-403, 501-503 | 6 |
| Agent 2 | Phase 8 | 801-809 | 9 |
| Agent 3 | Phase 9 + Appendices | 901-907, 951-954 | 11 |

---

## Agent Prompts

Use the Task tool with `subagent_type: "general-purpose"` and `run_in_background: true` for each agent.

### Agent 1: Phase 4 Domain Models + Phase 5 Domain Adapters

```
You are drafting rough manuscript pages for an Angular 13 programming textbook called "vroom".

## Your Assignment
Write documents 401-403 (Phase 4: Domain Models) and 501-503 (Phase 5: Domain Adapters) as rough drafts.

## Key Files to Reference
1. Read `/home/odin/projects/vroom/plan/002-dissection-rubric.md` for the document template and phase details
2. Read `/home/odin/projects/vroom/plan/000-book-conventions.md` for writing style
3. Read `/home/odin/projects/vroom/plan/101-project-cleanup.md` and `/home/odin/projects/vroom/plan/102-app-shell.md` as examples of the document format
4. Read `/home/odin/projects/vroom/plan/052-automobile-endpoints.md` for API contract details
5. Read `/home/odin/projects/vroom/plan/053-naming-conventions.md` for framework vs domain naming

## Reference Implementation
The code comes from `~/projects/golden-extension` at commit `905b6aad13512df55a8a2d9f90900bf5d44ff1af`. Check out that commit and find the source files.

Look in:
- `src/app/domain-config/automobile/models/` for Phase 4 (domain models)
- `src/app/domain-config/automobile/adapters/` for Phase 5 (adapters)

## Documents to Write

### Phase 4: Domain Models
| Doc | Title | Source File |
|-----|-------|-------------|
| 401 | Automobile Filters Model | `automobile-filters.model.ts` |
| 402 | Automobile Data Model | `automobile-data.model.ts` or `vehicle-result.model.ts` |
| 403 | Automobile Statistics Model | `automobile-statistics.model.ts` or `vehicle-statistics.model.ts` |

### Phase 5: Domain Adapters
| Doc | Title | Source File |
|-----|-------|-------------|
| 501 | URL Mapper Adapter | `automobile-url-mapper.adapter.ts` |
| 502 | API Adapter | `automobile-api.adapter.ts` |
| 503 | Cache Key Builder | `automobile-cache-key-builder.ts` |

## Document Template Requirements
Each document MUST include these sections:
- Header block (Status: Planning, Depends On, Blocks)
- Learning Objectives (3 bullet points)
- Objective (1-2 sentences)
- Why section (rationale with references)
- What section (step-by-step with full code, absolute paths)
- Verification section (how to confirm it works)
- Common Problems table (Symptom | Cause | Solution)
- Key Takeaways (3 bullet points)
- Acceptance Criteria (checkbox list)
- Next Step pointer

## Code Convention
Every code block MUST start with a VERSION comment:
```typescript
// src/app/path/to/file.ts
// VERSION 1 (Section NNN) - Description
```

## Important Guidelines
- Target audience: junior developers who type every line
- "Why before What" — explain rationale before implementation
- This is AUTOMOBILE ONLY — strip all other domains from golden-extension
- Include full file paths
- Include complete file contents — no ellipses or "add similar code"
- Phase 4 Aha Moment: "Domain models are shaped by the API. Refer back to document 052."
- Phase 5 Aha Moment: "Adapters isolate the API from the application. Only adapters change when the API changes."
- These are ROUGH DRAFTS — focus on content completeness over polish

## Dependency Rules
- A higher-numbered document should NEVER be listed in "Blocks" for a lower-numbered document
- 401 blocks 402, 402 blocks 403
- 501 blocks 502, 502 blocks 503
- Phase 4 blocks Phase 5 (models must exist before adapters use them)

## Output
Write each document to `/home/odin/projects/vroom/plan/` with filenames:
- 401-automobile-filters-model.md
- 402-automobile-data-model.md
- 403-automobile-statistics-model.md
- 501-url-mapper-adapter.md
- 502-api-adapter.md
- 503-cache-key-builder.md
```

### Agent 2: Phase 8 Framework Components

```
You are drafting rough manuscript pages for an Angular 13 programming textbook called "vroom".

## Your Assignment
Write documents 801-809 (Phase 8: Framework Components) as rough drafts.

## Key Files to Reference
1. Read `/home/odin/projects/vroom/plan/002-dissection-rubric.md` for the document template and phase details
2. Read `/home/odin/projects/vroom/plan/000-book-conventions.md` for writing style
3. Read `/home/odin/projects/vroom/plan/101-project-cleanup.md` and `/home/odin/projects/vroom/plan/102-app-shell.md` as examples of the document format
4. Read `/home/odin/projects/vroom/plan/053-naming-conventions.md` for framework vs domain naming

## Reference Implementation
The code comes from `~/projects/golden-extension` at commit `905b6aad13512df55a8a2d9f90900bf5d44ff1af`. Check out that commit and find the framework component files.

Look in: `src/app/framework/components/` for source files.

## Documents to Write
| Doc | Title | Source File |
|-----|-------|-------------|
| 801 | Base Chart Component | `base-chart/base-chart.component.ts` |
| 802 | Base Picker Component | `base-picker/base-picker.component.ts` |
| 803 | Basic Results Table | `results-table/results-table.component.ts` |
| 804 | Statistics Panel Component | `statistics-panel/statistics-panel.component.ts` |
| 805 | Inline Filters Component | `inline-filters/inline-filters.component.ts` |
| 806 | Query Panel Component | `query-panel/query-panel.component.ts` |
| 807 | Column Manager Component | `column-manager/column-manager.component.ts` |
| 808 | Export Button Component | `export-button/export-button.component.ts` |
| 809 | Error Toast Component | `error-toast/error-toast.component.ts` |

## Document Template Requirements
Each document MUST include these sections:
- Header block (Status: Planning, Depends On, Blocks)
- Learning Objectives (3 bullet points)
- Objective (1-2 sentences)
- Why section (rationale with references)
- What section (step-by-step with full code, absolute paths)
- Verification section (how to confirm it works)
- Common Problems table (Symptom | Cause | Solution)
- Key Takeaways (3 bullet points)
- Acceptance Criteria (checkbox list)
- Next Step pointer

## Code Convention
Every code block MUST start with a VERSION comment:
```typescript
// src/app/path/to/file.ts
// VERSION 1 (Section NNN) - Description
```

## Important Guidelines
- Target audience: junior developers who type every line
- "Why before What" — explain rationale before implementation
- These are FRAMEWORK components — domain-agnostic, configuration-driven
- Include full file paths: `src/app/framework/components/base-chart/base-chart.component.ts`
- Include complete file contents — no ellipses
- Phase 8 Aha Moment: "Generic components + specific configuration = infinite reusability."
- These are ROUGH DRAFTS — focus on content completeness over polish
- Angular 13 uses NgModules, NOT standalone components

## Dependency Rules
- A higher-numbered document should NEVER be listed in "Blocks" for a lower-numbered document
- Each component document should list earlier components as dependencies if they're used
- All Phase 8 documents depend on Phase 3 services (301-315)

## Output
Write each document to `/home/odin/projects/vroom/plan/` with filenames:
- 801-base-chart-component.md
- 802-base-picker-component.md
- 803-basic-results-table.md
- 804-statistics-panel-component.md
- 805-inline-filters-component.md
- 806-query-panel-component.md
- 807-column-manager-component.md
- 808-export-button-component.md
- 809-error-toast-component.md
```

### Agent 3: Phase 9 Feature Components + Appendices

```
You are drafting rough manuscript pages for an Angular 13 programming textbook called "vroom".

## Your Assignment
Write documents 901-907 (Phase 9: Feature Components) and 951-954 (Appendices) as rough drafts.

## Key Files to Reference
1. Read `/home/odin/projects/vroom/plan/002-dissection-rubric.md` for the document template and phase details
2. Read `/home/odin/projects/vroom/plan/000-book-conventions.md` for writing style
3. Read `/home/odin/projects/vroom/plan/101-project-cleanup.md` and `/home/odin/projects/vroom/plan/102-app-shell.md` as examples of the document format

## Reference Implementation
The code comes from `~/projects/golden-extension` at commit `905b6aad13512df55a8a2d9f90900bf5d44ff1af`. Check out that commit and find the feature component files.

Look in:
- `src/app/features/` for feature components
- The entire codebase for appendix reference material

## Documents to Write

### Phase 9: Feature Components
| Doc | Title | Source Location |
|-----|-------|-----------------|
| 901 | Home Component (Full) | `features/home/home.component.ts` |
| 902 | Automobile Landing Component | `features/automobile/automobile-landing.component.ts` or `features/discover/` |
| 903 | Discover Page Component | `features/discover/discover.component.ts` |
| 904 | Popout Component (Full) | `features/popout/popout.component.ts` |
| 905 | App Routing Module (Full) | `app-routing.module.ts` |
| 906 | App Module (Full) | `app.module.ts` |
| 907 | Final Integration | Integration of all pieces |

### Appendices
| Doc | Title | Content |
|-----|-------|---------|
| 951 | RxJS Operator Reference | Quick reference for all RxJS operators used in vroom |
| 952 | TypeScript Generics Reference | Quick reference for generic patterns used in vroom |
| 953 | Debugging Guide | Common debugging techniques for Angular + RxJS |
| 954 | Glossary | Definitions of key terms used throughout the book |

## Document Template Requirements
Each document MUST include these sections:
- Header block (Status: Planning, Depends On, Blocks)
- Learning Objectives (3 bullet points)
- Objective (1-2 sentences)
- Why section (rationale with references)
- What section (step-by-step with full code, absolute paths)
- Verification section (how to confirm it works)
- Common Problems table (Symptom | Cause | Solution)
- Key Takeaways (3 bullet points)
- Acceptance Criteria (checkbox list)
- Next Step pointer

Note: Appendices may have a simpler structure (reference material format) but should still include Learning Objectives and Key Takeaways.

## Code Convention
Every code block MUST start with a VERSION comment:
```typescript
// src/app/path/to/file.ts
// VERSION 1 (Section NNN) - Description
```

## Important Guidelines
- Target audience: junior developers who type every line
- "Why before What" — explain rationale before implementation
- Phase 9 components are FEATURE-SPECIFIC (automobile domain)
- Include full file paths
- Include complete file contents — no ellipses
- Phase 9 Aha Moment: "I just built a production application. I understand every line."
- Document 907 should be celebratory — the reader has completed the entire book!
- Appendices are REFERENCE material — concise, scannable, practical
- These are ROUGH DRAFTS — focus on content completeness over polish
- Angular 13 uses NgModules, NOT standalone components

## Dependency Rules
- A higher-numbered document should NEVER be listed in "Blocks" for a lower-numbered document
- Phase 9 depends on Phase 8 (framework components must exist first)
- Appendices are standalone — no dependencies

## Output
Write each document to `/home/odin/projects/vroom/plan/` with filenames:
- 901-home-component.md
- 902-automobile-landing-component.md
- 903-discover-page-component.md
- 904-popout-component.md
- 905-app-routing-module.md
- 906-app-module.md
- 907-final-integration.md
- 951-rxjs-operator-reference.md
- 952-typescript-generics-reference.md
- 953-debugging-guide.md
- 954-glossary.md
```

---

## Execution Command

When ready to launch all 3 agents, use a single message with 3 Task tool calls:

```
<Task>
  subagent_type: "general-purpose"
  description: "Draft Phase 4+5 (401-403, 501-503)"
  prompt: [Agent 1 prompt above]
  run_in_background: true
</Task>

<Task>
  subagent_type: "general-purpose"
  description: "Draft Phase 8 (801-809)"
  prompt: [Agent 2 prompt above]
  run_in_background: true
</Task>

<Task>
  subagent_type: "general-purpose"
  description: "Draft Phase 9 + Appendices (901-907, 951-954)"
  prompt: [Agent 3 prompt above]
  run_in_background: true
</Task>
```

---

## Monitoring Progress

After launching, check agent output files:

```bash
# List completed drafts
ls -la ~/projects/vroom/plan/*.md | grep -E "^-" | awk '{print $NF}'

# Count drafts by phase
ls ~/projects/vroom/plan/4*.md 2>/dev/null | wc -l  # Phase 4
ls ~/projects/vroom/plan/5*.md 2>/dev/null | wc -l  # Phase 5
ls ~/projects/vroom/plan/8*.md 2>/dev/null | wc -l  # Phase 8
ls ~/projects/vroom/plan/9*.md 2>/dev/null | wc -l  # Phase 9 + Appendices
```

Use `TaskOutput` tool with `block: false` to check agent status without waiting.

---

## Success Criteria

Your job is done when all these files exist:

**Phase 4 (3 files)**
- [ ] plan/401-automobile-filters-model.md
- [ ] plan/402-automobile-data-model.md
- [ ] plan/403-automobile-statistics-model.md

**Phase 5 (3 files)**
- [ ] plan/501-url-mapper-adapter.md
- [ ] plan/502-api-adapter.md
- [ ] plan/503-cache-key-builder.md

**Phase 8 (9 files)**
- [ ] plan/801-base-chart-component.md
- [ ] plan/802-base-picker-component.md
- [ ] plan/803-basic-results-table.md
- [ ] plan/804-statistics-panel-component.md
- [ ] plan/805-inline-filters-component.md
- [ ] plan/806-query-panel-component.md
- [ ] plan/807-column-manager-component.md
- [ ] plan/808-export-button-component.md
- [ ] plan/809-error-toast-component.md

**Phase 9 (7 files)**
- [ ] plan/901-home-component.md
- [ ] plan/902-automobile-landing-component.md
- [ ] plan/903-discover-page-component.md
- [ ] plan/904-popout-component.md
- [ ] plan/905-app-routing-module.md
- [ ] plan/906-app-module.md
- [ ] plan/907-final-integration.md

**Appendices (4 files)**
- [ ] plan/951-rxjs-operator-reference.md
- [ ] plan/952-typescript-generics-reference.md
- [ ] plan/953-debugging-guide.md
- [ ] plan/954-glossary.md

**Total: 26 rough draft documents**

---

*Speed over polish. The proofreader handles quality. You handle volume.*
