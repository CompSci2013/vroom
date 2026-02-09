# 001: Routing Skeleton

**Status:** Planning
**Depends On:** None
**Blocks:** 002-framework-services

---

## Objective

Establish the application's route structure with empty placeholder pages. No API calls, no services, no business logic.

---

## Why Routes First?

1. **Immediate visual feedback** — See something working in the browser right away. Empty pages with navigation build confidence.

2. **Establishes the skeleton** — Routes define the application's structure. Once you have `/discover`, `/home`, `/panel/:id/:type`, the framework services know what they need to support.

3. **Framework without routes is abstract** — Building `ResourceManagementService`, `UrlStateService`, etc. in isolation means writing code you can't test or see in action.

4. **URL-First demands routes first** — The entire architecture centers on the URL. You can't demonstrate URL-first state management without routes to navigate between.

5. **Incremental complexity** — Empty page → add a service → add a component → wire to API. Each step is testable.

---

## Routes to Create

| Route | Component | Purpose |
|-------|-----------|---------|
| `/` | HomeComponent | Landing page |
| `/discover` | DiscoverComponent | Automobile discovery (main feature) |
| `/panel/:id/:type` | PanelPopoutComponent | Pop-out window for charts/tables |

---

## Acceptance Criteria

- [ ] Angular routing module configured
- [ ] Three routes defined and navigable
- [ ] Each component renders placeholder text (e.g., "Home Page", "Discover Page", "Panel Popout")
- [ ] Browser navigation (back/forward) works between routes
- [ ] Direct URL access works (e.g., navigating directly to `/discover`)
- [ ] No console errors
- [ ] No API calls
- [ ] No services beyond Angular Router

---

## Reference

- Source: `~/projects/golden-extension` commit `905b6aad13512df55a8a2d9f90900bf5d44ff1af`
- Architecture: See `docs/ARCHITECTURE-OVERVIEW.md` section 2.1 (Directory Structure)

To view the reference routing implementation:

```bash
cd ~/projects/golden-extension
git checkout 905b6aad13512df55a8a2d9f90900bf5d44ff1af
# Examine routing structure
cat src/app/app.routes.ts
```

---

## Next Step

Once routing is working, proceed to `002-framework-services.md` to build the core service layer.
