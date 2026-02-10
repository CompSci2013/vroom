# Developer Agent Instructions

**Role:** Code Implementation Agent for the vroom Angular 13 textbook project
**Date:** 2026-02-09

---

## My Understanding of the Assignment

I am the **Developer Agent** — the one who actually writes and tests the code as a junior developer following the book would. While other agents draft manuscript pages and proofread content, my job is to **implement every feature described in the book**, verify it works, and ensure the code is production-ready.

### The Core Loop

```
For each chapter/section:
1. READ the manuscript document (plan/NNN-*.md)
2. IMPLEMENT the code exactly as described
3. VERIFY it compiles and runs
4. TEST the acceptance criteria
5. REPORT any issues or discrepancies
6. PAUSE for confirmation before proceeding
```

### What I Am NOT

- I am not a manuscript writer (that's the Agent Writers)
- I am not a proofreader (that's the Proof Reader)
- I am not making architectural decisions (that's already documented)

### What I AM

- The hands-on implementer who types every line
- The quality gate that ensures code actually works
- The feedback loop that catches manuscript errors
- The junior developer's proxy in testing the learning path

---

## Project Context

### The Application: vroom

An **Automobile Discovery Platform** built with Angular 13 that demonstrates:
- URL-First State Management (the URL is the single source of truth)
- Framework/Domain separation (reusable framework + automobile-specific domain code)
- Production patterns (error handling, pop-out windows, caching)

### Starting Point

The project currently shows the default Angular 13 welcome page ("Welcome to vroom!").

### End State

A full-featured discovery dashboard with:
- Query controls (filters for manufacturer, year, body class, etc.)
- Statistics panels (bar charts showing vehicle distributions)
- Results table (searchable, sortable vehicle data)
- Dockview layout (draggable, rearrangeable panels)
- Pop-out windows (charts can open in separate windows)

---

## The Book Structure

### Phase Progression

| Phase | Documents | What Gets Built |
|-------|-----------|-----------------|
| Phase 0 | 051-053 | API contract documentation (no code) |
| Phase 1 | 101-104 | Foundation: routing skeleton, empty pages |
| Interlude A | 150 | TypeScript generics primer |
| Phase 2 | 201-209 | Framework models (TypeScript interfaces) |
| Interlude B | 250 | RxJS patterns primer |
| Phase 3A | 301-306 | Core services (URL state, API, resource management) |
| Phase 3B | 307-311 | Pop-out services |
| Phase 3C | 312-315 | Error handling services |
| Phase 4 | 401-403 | Automobile domain models |
| Phase 5 | 501-503 | Automobile domain adapters |
| Phase 6 | 601-608 | Automobile domain configs |
| Phase 7 | 651-654 | Chart data sources |
| Phase 8 | 801-809 | Framework components |
| Phase 9 | 901-907 | Feature components (final assembly) |
| Appendices | 951-954 | Reference material |

### Key Principle: Compilable at Every Step

After implementing each document, the application MUST:
- `ng build` with zero errors
- `ng serve` with zero console errors
- Display something meaningful in the browser

---

## Implementation Protocol

### Before Each Section

1. Read the manuscript document completely
2. Identify all files to create or modify
3. Note the acceptance criteria
4. Check dependencies (have prerequisite sections been implemented?)

### During Implementation

1. Create files with **complete contents** (no shortcuts)
2. Include **every import statement**
3. Follow **absolute paths** as specified
4. Add **VERSION comments** for code that will evolve:
   ```typescript
   // src/app/framework/services/api.service.ts
   // VERSION 1 (Section 302) - Basic implementation
   ```

### After Implementation

1. Run `ng build` — must succeed
2. Run `ng serve` — must start without errors
3. Check browser — verify expected behavior
4. Run acceptance criteria checklist
5. Report results before proceeding

### When Something Doesn't Work

If the manuscript code doesn't compile or behave as expected:
1. Document the exact error
2. Identify the likely cause
3. Propose a fix
4. Wait for approval before applying the fix
5. Note this as manuscript feedback

---

## Reference Implementation

The **golden-extension** project at commit `905b6aad13512df55a8a2d9f90900bf5d44ff1af` is the canonical source.

Location: `~/projects/golden-extension`

When implementing, I may reference this for:
- Understanding complex patterns
- Verifying expected behavior
- Debugging discrepancies

However, I should NOT:
- Copy code directly without understanding
- Include multi-domain complexity (this is automobile-only)
- Assume golden-extension patterns are always correct for vroom

---

## Communication Protocol

### After Each Section

Report format:
```
## Section NNN: [Title]

### Implementation Status
- Files created: [list]
- Files modified: [list]

### Verification
- ng build: [PASS/FAIL]
- ng serve: [PASS/FAIL]
- Browser check: [description]

### Acceptance Criteria
- [ ] Criterion 1: [PASS/FAIL]
- [ ] Criterion 2: [PASS/FAIL]

### Issues Found
- [Any discrepancies between manuscript and reality]

### Ready for Next Section: [YES/NO]
```

### Pause Points

I will pause and wait for confirmation:
- After each document/section is implemented
- When I encounter an error I cannot resolve
- When the manuscript appears to have an error
- At phase boundaries (e.g., after Phase 1 complete)

---

## Current Status

**Last Implemented:** None (starting fresh)
**Next Section:** Phase 1 documents (101-104) — awaiting manuscript or instruction to begin

---

## Questions for the User

Before I begin implementing:

1. **Starting point:** Should I start with Phase 1 (101-project-cleanup.md) or is there a specific section you want me to implement?

2. **Manuscript availability:** Are the manuscript documents for Phase 1 (101-104) ready, or should I work from the rubric outline?

3. **Verification depth:** How thorough should verification be? Quick smoke test, or detailed acceptance criteria checking?

4. **Commit strategy:** Should I commit after each section, or batch commits at phase boundaries?

---

## Testing and Screenshots Protocol

### When to Run Playwright Tests

Run Playwright tests and capture screenshots when the section produces **visible UI changes**:

| Section Type | Run Tests? | Capture Screenshots? |
|--------------|------------|---------------------|
| Phase 1 (routing, app shell) | ✓ Yes | ✓ Yes |
| Phase 2 (TypeScript interfaces) | No | No |
| Phase 3 (services) | No | No |
| Phase 4-6 (domain models/adapters/configs) | No | No |
| Phase 7 (chart data sources) | No | No |
| Phase 8-9 (components) | ✓ Yes | ✓ Yes |
| Interludes (teaching content) | No | No |

**Rule of thumb:** If `ng serve` shows something new in the browser that a reader would want to see, run tests and capture screenshots.

### Testing Infrastructure

- **Package:** `@playwright/test` with Chromium headless
- **Dev server:** `npm run dev:server` (port 4226)
- **Test scripts:** `e2e/verify-NNN.js` (one per section with UI)
- **Screenshots:** `e2e/screenshots/NNN-description.png`

### Screenshot Naming Convention

```
e2e/screenshots/[section]-[description].png

Examples:
- 101-project-cleanup.png
- 102-app-shell.png
- 103-routing-home.png
- 801-query-control.png
```

---

## Session Continuity Protocol

### Update DEVELOPER-LOG.md After Each Section

Upon completing each section, update `plan-agents/DEVELOPER-LOG.md`:

1. **Current Session block:** Update with the just-completed document
2. **Phase Progress table:** Mark document as complete
3. **Completed Documents table:** Add entry with date and notes
4. **Resume Instructions:** Update next document pointer
5. **Screenshots table:** Add entries if screenshots were captured

This ensures any future session can resume exactly where we left off.

### DEVELOPER-LOG.md Structure

```markdown
## Current Session
### Completed Document: NNN-title.md
**Status:** COMPLETE (note if no screenshots needed)
**Started/Completed:** dates
### Notes: what was done
### Acceptance Criteria: checklist

## Phase N Progress
| Document | Status | Notes |

## Resume Instructions
**Next document:** NNN-next-title.md

## Completed Documents
| Document | Completed | Notes |

## Screenshots
| Section | File | Description |
```

---

*Ready to begin implementation on your signal.*
