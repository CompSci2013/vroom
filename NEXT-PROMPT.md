# Next Session Prompt

## Project Context

You are continuing work on **vroom**, an Angular 13 programming textbook project. The book teaches URL-First State Management through building an automobile discovery platform.

## Key Files to Read First

1. **`plan/000-book-conventions.md`** — Establishes writing style, document structure, and principles
2. **`plan/002-dissection-rubric.md`** — The master plan (RECENTLY UPDATED with synthesis from editor/developer agents)
3. **`plan/053-naming-conventions.md`** — Framework vs domain code separation

## What Was Accomplished This Session

### 1. Agent Vision Analysis

Two sub-agents (Editor and Developer-Author) reviewed the rubric and produced vision documents:
- `plan-agents/editor-vision.md` — Pedagogical assessment, structural critique, risk analysis
- `plan-agents/developer-author-vision.md` — Code quality strategy, "Aha Moment" map, practical challenges

### 2. Rubric Updates (002-dissection-rubric.md)

The rubric was significantly enhanced with recommendations from both agents:

**New Additions:**
- **Learning Objectives** section added to document template
- **Common Problems** section added to document template
- **Key Takeaways** section added to document template
- **Code Versioning Convention** — `// VERSION N (Section XXX)` comments for evolving code
- **Interlude A (150)** — TypeScript Generics Primer before Phase 2
- **Interlude B (250)** — RxJS Patterns Primer before Phase 3
- **Phase 3 split into 3A/3B/3C** with integration milestones:
  - 3A: Core Services (301-306) + URL state demo milestone
  - 3B: Popout & Specialized Services (307-311) + popout communication milestone
  - 3C: Error Handling (312-315) + error propagation milestone
- **Chart Sources renumbered to 650-series** (was 700-series) to reserve 700s for testing
- **Appendices (950-series)** added: RxJS Reference, Generics Reference, Debugging Guide, Glossary
- **Repository Strategy** — Tag-per-checkpoint, section commits
- **Aha Moment** targets for each phase
- **Guiding Principles 6 & 7** — "Why Before What" and "Aha Moments"

**Key Decision:** Pop-outs are CORE functionality, not optional. The milestone in Phase 3B explicitly demonstrates popout window communication.

### 3. Documents Written/Revised

- **`plan/101-project-cleanup.md`** — Revised to match new rubric (added Learning Objectives, Common Problems, Key Takeaways, VERSION comments)
- **`plan/102-app-shell.md`** — Revised to match new rubric (same additions)

## Next Steps to Continue

### Immediate: Write Document 103 (Routing)

The next document in sequence is `103-routing.md`. It should:

1. Follow the enhanced document template from the rubric
2. Configure Angular Router
3. Create empty placeholder components for Home, Discover, Popout
4. Replace `href` with `routerLink` in AppComponent
5. Add `routerLinkActive` for current route highlighting
6. Include the Phase 1 Aha Moment: "Routes are the skeleton. The URL is where state lives."

### Then: Continue Phase 1

- `104-environment-config.md` — Note: Environment was partially done in 101, this may need consolidation

### After Phase 1: Write Interludes

- `150-typescript-generics-primer.md` — Before Phase 2
- `250-rxjs-patterns-primer.md` — Before Phase 3

## Important Context

### Reference Implementation
- Location: `~/projects/golden-extension`
- Commit: `905b6aad13512df55a8a2d9f90900bf5d44ff1af`

### API Endpoint
- Base URL: `http://generic-prime.minilab/api/specs/v1`
- Endpoints documented in `plan/052-automobile-endpoints.md`

### Angular Version
- Angular 13.3.0 (check `package.json`)
- Uses NgModules (not standalone components)

## Commands to Verify State

```bash
cd ~/projects/vroom
ng build    # Should succeed
ng serve    # Should show shell with header
```

## Session Continuation Checklist

- [ ] Read `plan/002-dissection-rubric.md` (updated this session)
- [ ] Read `plan/101-project-cleanup.md` and `plan/102-app-shell.md` to see the document format
- [ ] Write `plan/103-routing.md` following the template
- [ ] Continue writing documents in sequence unless instructed otherwise

## Notes

- The book targets junior developers who will type every line
- Every code listing must be copy-paste functional
- "Why before What" — explain rationale before showing implementation
- Each phase has an Aha Moment to deliver
- Pop-outs are core functionality (user confirmed)
