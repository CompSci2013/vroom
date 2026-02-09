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
6. `plan/PROOF-READER.md` — Understand the proofreader's role and workflow

---

## Your Task

Spin up **3 parallel agents** (max concurrency) to draft documents for phases that have no internal dependencies.

### Agent Assignments

| Agent | Phase | Documents | Output Files |
|-------|-------|-----------|--------------|
| Agent 1 | Phase 2: Framework Models | 201-209 | `plan/201-*.md` through `plan/209-*.md` |
| Agent 2 | Phase 6: Domain Configs | 601-608 | `plan/601-*.md` through `plan/608-*.md` |
| Agent 3 | Phase 7: Chart Sources | 651-654 | `plan/651-*.md` through `plan/654-*.md` |

---

## Agent Prompts

Use the Task tool with `subagent_type: "general-purpose"` and `run_in_background: true` for each agent.

### Agent 1: Phase 2 Framework Models

```
You are drafting rough manuscript pages for an Angular 13 programming textbook called "vroom".

## Your Assignment
Write documents 201-209 (Phase 2: Framework Models) as rough drafts.

## Key Files to Reference
1. Read `/home/odin/projects/vroom/plan/002-dissection-rubric.md` for the document template and phase details
2. Read `/home/odin/projects/vroom/plan/000-book-conventions.md` for writing style
3. Read `/home/odin/projects/vroom/plan/101-project-cleanup.md` and `/home/odin/projects/vroom/plan/102-app-shell.md` as examples of the document format

## Reference Implementation
The code comes from `~/projects/golden-extension` at commit `905b6aad13512df55a8a2d9f90900bf5d44ff1af`. Check out that commit and find the framework model files to extract.

Look in: `src/app/framework/models/` for the source interfaces.

## Documents to Write
| Doc | Title | Source File |
|-----|-------|-------------|
| 201 | Domain Config Interface | `domain-config.interface.ts` |
| 202 | Resource Management Interface | `resource-management.interface.ts` |
| 203 | Filter Definition Interface | `filter-definition.interface.ts` |
| 204 | Table Config Interface | `table-config.interface.ts` |
| 205 | Picker Config Interface | `picker-config.interface.ts` |
| 206 | API Response Interface | `api-response.interface.ts` |
| 207 | Pagination Interface | `pagination.interface.ts` |
| 208 | Popout Interface | `popout.interface.ts` |
| 209 | Error Notification Interface | `error-notification.interface.ts` |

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

## Important Guidelines
- Target audience: junior developers who type every line
- "Why before What" — explain rationale before implementation
- Strip non-automobile domains from golden-extension code (remove agriculture, chemistry, physics, math)
- Include full file paths: `src/app/framework/models/domain-config.interface.ts`
- Include complete file contents — no ellipses or "add similar code"
- Phase 2 Aha Moment: "TypeScript interfaces are executable documentation."
- These are ROUGH DRAFTS — focus on content completeness over polish

## Output
Write each document to `/home/odin/projects/vroom/plan/` with filenames:
- 201-domain-config-interface.md
- 202-resource-management-interface.md
- 203-filter-definition-interface.md
- 204-table-config-interface.md
- 205-picker-config-interface.md
- 206-api-response-interface.md
- 207-pagination-interface.md
- 208-popout-interface.md
- 209-error-notification-interface.md
```

### Agent 2: Phase 6 Domain Configs

```
You are drafting rough manuscript pages for an Angular 13 programming textbook called "vroom".

## Your Assignment
Write documents 601-608 (Phase 6: Automobile Domain Configs) as rough drafts.

## Key Files to Reference
1. Read `/home/odin/projects/vroom/plan/002-dissection-rubric.md` for the document template and phase details
2. Read `/home/odin/projects/vroom/plan/000-book-conventions.md` for writing style
3. Read `/home/odin/projects/vroom/plan/101-project-cleanup.md` and `/home/odin/projects/vroom/plan/102-app-shell.md` as examples of the document format
4. Read `/home/odin/projects/vroom/plan/053-naming-conventions.md` for domain vs framework naming

## Reference Implementation
The code comes from `~/projects/golden-extension` at commit `905b6aad13512df55a8a2d9f90900bf5d44ff1af`. Check out that commit and find the automobile domain config files.

Look in: `src/app/domain-config/automobile/` for source files.

## Documents to Write
| Doc | Title | Source File |
|-----|-------|-------------|
| 601 | Filter Definitions | `configs/automobile.filter-definitions.ts` |
| 602 | Table Config | `configs/automobile.table-config.ts` |
| 603 | Picker Configs | `configs/automobile.picker-configs.ts` |
| 604 | Query Control Filters | `configs/automobile.query-control-filters.ts` |
| 605 | Highlight Filters | `configs/automobile.highlight-filters.ts` |
| 606 | Chart Configs | `configs/automobile.chart-configs.ts` |
| 607 | Domain Config Assembly | `automobile.domain-config.ts` |
| 608 | Domain Providers | `../domain-providers.ts` |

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

## Important Guidelines
- Target audience: junior developers who type every line
- "Why before What" — explain rationale before implementation
- This is AUTOMOBILE ONLY — strip all other domains from golden-extension
- Include full file paths: `src/app/domain-config/automobile/configs/automobile.filter-definitions.ts`
- Include complete file contents — no ellipses
- Phase 6 Aha Moment: "Configuration is declarative code. You describe what you want, not how to get it."
- These are ROUGH DRAFTS — focus on content completeness over polish

## Output
Write each document to `/home/odin/projects/vroom/plan/` with filenames:
- 601-filter-definitions.md
- 602-table-config.md
- 603-picker-configs.md
- 604-query-control-filters.md
- 605-highlight-filters.md
- 606-chart-configs.md
- 607-domain-config-assembly.md
- 608-domain-providers.md
```

### Agent 3: Phase 7 Chart Sources

```
You are drafting rough manuscript pages for an Angular 13 programming textbook called "vroom".

## Your Assignment
Write documents 651-654 (Phase 7: Chart Data Sources) as rough drafts.

## Key Files to Reference
1. Read `/home/odin/projects/vroom/plan/002-dissection-rubric.md` for the document template and phase details
2. Read `/home/odin/projects/vroom/plan/000-book-conventions.md` for writing style
3. Read `/home/odin/projects/vroom/plan/101-project-cleanup.md` and `/home/odin/projects/vroom/plan/102-app-shell.md` as examples of the document format

## Reference Implementation
The code comes from `~/projects/golden-extension` at commit `905b6aad13512df55a8a2d9f90900bf5d44ff1af`. Check out that commit and find the chart source files.

Look in: `src/app/domain-config/automobile/chart-sources/` for source files.

## Documents to Write
| Doc | Title | Source File |
|-----|-------|-------------|
| 651 | Manufacturer Chart Source | `manufacturer-chart-source.ts` |
| 652 | Year Chart Source | `year-chart-source.ts` |
| 653 | Body Class Chart Source | `body-class-chart-source.ts` |
| 654 | Top Models Chart Source | `top-models-chart-source.ts` |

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

## Important Guidelines
- Target audience: junior developers who type every line
- "Why before What" — explain rationale before implementation
- Include full file paths: `src/app/domain-config/automobile/chart-sources/manufacturer-chart-source.ts`
- Include complete file contents — no ellipses
- Phase 7 Aha Moment: "Chart sources transform domain data into visualization-ready formats."
- These are ROUGH DRAFTS — focus on content completeness over polish

## Output
Write each document to `/home/odin/projects/vroom/plan/` with filenames:
- 651-manufacturer-chart-source.md
- 652-year-chart-source.md
- 653-body-class-chart-source.md
- 654-top-models-chart-source.md
```

---

## Execution Command

When ready to launch all 3 agents, use a single message with 3 Task tool calls:

```
<Task>
  subagent_type: "general-purpose"
  description: "Draft Phase 2 Models (201-209)"
  prompt: [Agent 1 prompt above]
  run_in_background: true
</Task>

<Task>
  subagent_type: "general-purpose"
  description: "Draft Phase 6 Configs (601-608)"
  prompt: [Agent 2 prompt above]
  run_in_background: true
</Task>

<Task>
  subagent_type: "general-purpose"
  description: "Draft Phase 7 Charts (651-654)"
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
ls ~/projects/vroom/plan/2*.md 2>/dev/null | wc -l  # Phase 2
ls ~/projects/vroom/plan/6*.md 2>/dev/null | wc -l  # Phase 6
ls ~/projects/vroom/plan/65*.md 2>/dev/null | wc -l # Phase 7
```

Use `TaskOutput` tool with `block: false` to check agent status without waiting.

---

## Coordination with Proofreader

The proofreader (separate session) is working on:
1. Sequential documents (103, 104, 150, 250, 301-315, etc.)
2. Reviewing your agents' output in document-number order

**Do not** write documents assigned to the proofreader. See `plan/PROOF-READER.md` for the division of labor.

---

## If Agents Fail

If an agent fails or produces incomplete output:

1. Check the error in TaskOutput
2. Resume the agent with `resume: <agent_id>` parameter if possible
3. Or launch a replacement agent for just the missing documents
4. Notify the proofreader of any gaps

---

## Success Criteria

Your job is done when all these files exist:

**Phase 2 (9 files)**
- [ ] plan/201-domain-config-interface.md
- [ ] plan/202-resource-management-interface.md
- [ ] plan/203-filter-definition-interface.md
- [ ] plan/204-table-config-interface.md
- [ ] plan/205-picker-config-interface.md
- [ ] plan/206-api-response-interface.md
- [ ] plan/207-pagination-interface.md
- [ ] plan/208-popout-interface.md
- [ ] plan/209-error-notification-interface.md

**Phase 6 (8 files)**
- [ ] plan/601-filter-definitions.md
- [ ] plan/602-table-config.md
- [ ] plan/603-picker-configs.md
- [ ] plan/604-query-control-filters.md
- [ ] plan/605-highlight-filters.md
- [ ] plan/606-chart-configs.md
- [ ] plan/607-domain-config-assembly.md
- [ ] plan/608-domain-providers.md

**Phase 7 (4 files)**
- [ ] plan/651-manufacturer-chart-source.md
- [ ] plan/652-year-chart-source.md
- [ ] plan/653-body-class-chart-source.md
- [ ] plan/654-top-models-chart-source.md

**Total: 21 rough draft documents**

---

*Speed over polish. The proofreader handles quality. You handle volume.*
