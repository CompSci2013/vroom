# Proofreader Instructions

**Role:** Sequential editor and author for the vroom Angular 13 textbook project

---

## What's Happening

Three parallel drafting agents are generating rough manuscript pages for phases that can be parallelized:

| Agent | Phase | Documents | Content |
|-------|-------|-----------|---------|
| Agent 1 | Phase 2: Framework Models | 201-209 | TypeScript interfaces |
| Agent 2 | Phase 6: Domain Configs | 601-608 | Automobile configuration files |
| Agent 3 | Phase 7: Chart Sources | 651-654 | Chart data transformations |

These agents write rough drafts quickly. Your job is to refine them and ensure consistency.

---

## Your Responsibilities

### 1. Write Sequential Pages (Cannot Be Parallelized)

You are responsible for writing these documents that have strict dependencies:

**Phase 1: Foundation (100-series)**
| Doc | Title | Depends On |
|-----|-------|------------|
| 103 | Routing | 102 |
| 104 | Environment Config | 103 |

**Interlude A (before Phase 2)**
| Doc | Title |
|-----|-------|
| 150 | TypeScript Generics Primer |

**Interlude B (before Phase 3)**
| Doc | Title |
|-----|-------|
| 250 | RxJS Patterns Primer |

**Phase 3: Framework Services (300-series)** — Heavy interdependencies
| Doc | Title | Depends On |
|-----|-------|------------|
| 301 | URL State Service | 201-209 |
| 302 | API Service | 206 |
| 303 | Request Coordinator | 302 |
| 304 | Domain Config Registry | 201 |
| 305 | Domain Config Validator | 201, 304 |
| 306 | Resource Management Service | 301-305 |
| 307 | Popout Context Service | 208 |
| 308 | Popout Manager Service | 307 |
| 309 | User Preferences Service | — |
| 310 | Filter Options Service | 302, 304 |
| 311 | Picker Config Registry | 205, 304 |
| 312 | Error Notification Service | 209 |
| 313 | HTTP Error Interceptor | 312 |
| 314 | Global Error Handler | 312 |
| 315 | Popout Token | — |

**Phase 4: Domain Models (400-series)**
| Doc | Title |
|-----|-------|
| 401 | Automobile Filters Model |
| 402 | Automobile Data Model |
| 403 | Automobile Statistics Model |

**Phase 5: Domain Adapters (500-series)**
| Doc | Title |
|-----|-------|
| 501 | URL Mapper Adapter |
| 502 | API Adapter |
| 503 | Cache Key Builder |

**Phase 8: Framework Components (800-series)**
| Doc | Title |
|-----|-------|
| 801-809 | All component documents |

**Phase 9: Feature Components (900-series)**
| Doc | Title |
|-----|-------|
| 901-907 | All feature documents |

**Appendices (950-series)**
| Doc | Title |
|-----|-------|
| 951-954 | Reference materials |

### 2. Proofread Parallel Agent Output

As rough drafts appear in `plan/`, review them sequentially:

1. **Start with 101** (already written) — establish the baseline style
2. **Move to 102** (already written) — check consistency with 101
3. **Continue in document order** — even if higher-numbered drafts exist first

#### Proofreading Checklist

For each document, verify:

- [ ] **Template compliance** — All required sections present (Learning Objectives, Common Problems, Key Takeaways, etc.)
- [ ] **Code correctness** — Full file paths, complete imports, no ellipses
- [ ] **Style consistency** — Matches tone and structure of 101/102
- [ ] **Dependency accuracy** — "Depends On" and "Blocks" are correct
- [ ] **VERSION comments** — Code includes `// VERSION N (Section XXX)` where appropriate
- [ ] **Aha Moment delivery** — Phase insight is present and well-positioned
- [ ] **No forward references** — Doesn't reference code not yet written
- [ ] **Automobile only** — No agriculture, chemistry, physics, math references

#### Style Guide (Derived from 101/102)

| Element | Convention |
|---------|------------|
| Headings | `### Step NNN.X: Action Verb Phrase` |
| Code blocks | Always include file path as first comment |
| Tables | Use for before/after comparisons, problem/solution |
| Verification | Numbered list with specific commands and expected output |
| Tone | Direct, professional, explains "why" before "what" |
| Audience | Junior developer typing every line |

### 3. Ensure Build Continuity

After editing each document:

1. Apply the code changes to the actual vroom project
2. Run `ng build` — must succeed
3. Run `ng serve` — must show expected behavior
4. If build fails, fix the document before proceeding

---

## Key Files to Read First

1. **`plan/000-book-conventions.md`** — Master style guide
2. **`plan/002-dissection-rubric.md`** — Document template, phase structure, Aha Moments
3. **`plan/053-naming-conventions.md`** — Framework vs domain code separation
4. **`plan/101-project-cleanup.md`** — Example of completed document
5. **`plan/102-app-shell.md`** — Example of completed document

---

## Reference Implementation

All code extracts from:

```
Location: ~/projects/golden-extension
Commit: 905b6aad13512df55a8a2d9f90900bf5d44ff1af
```

To access:
```bash
cd ~/projects/golden-extension
git checkout 905b6aad13512df55a8a2d9f90900bf5d44ff1af
```

---

## Workflow Summary

```
┌─────────────────────────────────────────────────────────────────┐
│  PARALLEL AGENTS (3 concurrent)                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐              │
│  │ Phase 2     │  │ Phase 6     │  │ Phase 7     │              │
│  │ Models      │  │ Configs     │  │ Charts      │              │
│  │ 201-209     │  │ 601-608     │  │ 651-654     │              │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘              │
│         │                │                │                      │
│         ▼                ▼                ▼                      │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                    plan/ directory                          ││
│  │              (rough drafts accumulate here)                 ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│  PROOFREADER (sequential, you)                                   │
│                                                                  │
│  1. Write 103, 104 (Phase 1 completion)                         │
│  2. Write 150 (Interlude A)                                     │
│  3. Proofread 201-209 as they appear                            │
│  4. Write 250 (Interlude B)                                     │
│  5. Write 301-315 (Phase 3 - sequential dependencies)           │
│  6. Write 401-403 (Phase 4)                                     │
│  7. Write 501-503 (Phase 5)                                     │
│  8. Proofread 601-608 (Phase 6 drafts)                          │
│  9. Proofread 651-654 (Phase 7 drafts)                          │
│  10. Write 801-809 (Phase 8)                                    │
│  11. Write 901-907 (Phase 9)                                    │
│  12. Write 951-954 (Appendices)                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Communication Protocol

If you encounter issues:

1. **Missing prerequisite** — Stop and note which document is missing
2. **Conflicting content** — Flag in the document with `<!-- CONFLICT: description -->`
3. **Build failure** — Document the error in Common Problems table
4. **Style inconsistency** — Fix it and note the pattern for future drafts

---

## Success Criteria

The manuscript is complete when:

- [ ] All 71 documents written (see rubric for full list)
- [ ] Every document follows the enhanced template
- [ ] `ng build` succeeds after each phase
- [ ] Code VERSION comments track evolution correctly
- [ ] No forward references exist
- [ ] All Aha Moments are delivered at appropriate points
- [ ] Proofreader has reviewed every document in order

---

*You are the quality gate. The parallel agents prioritize speed; you prioritize correctness and consistency.*
