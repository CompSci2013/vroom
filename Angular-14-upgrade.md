# Angular 14 Upgrade Notes

**Upgrade Date:** 2026-02-10
**Previous Version:** Angular 13.3.0
**New Version:** Angular 14.3.0

---

## Summary

The upgrade from Angular 13 to Angular 14 was straightforward. **No code changes were required** — only dependency version updates in `package.json`.

---

## Required Dependency Changes

### package.json Updates

| Package | From | To | Notes |
|---------|------|-----|-------|
| `@angular/core` | ~13.3.0 | ~14.3.0 | All Angular packages updated together |
| `@angular/animations` | ~13.3.0 | ~14.3.0 | |
| `@angular/cdk` | ~13.3.0 | ~14.2.0 | CDK version tracks Angular |
| `@angular/common` | ~13.3.0 | ~14.3.0 | |
| `@angular/compiler` | ~13.3.0 | ~14.3.0 | |
| `@angular/forms` | ~13.3.0 | ~14.3.0 | |
| `@angular/platform-browser` | ~13.3.0 | ~14.3.0 | |
| `@angular/platform-browser-dynamic` | ~13.3.0 | ~14.3.0 | |
| `@angular/router` | ~13.3.0 | ~14.3.0 | |
| `@angular-devkit/build-angular` | ~13.3.11 | ~14.2.0 | Build tooling |
| `@angular/cli` | ~13.3.11 | ~14.2.0 | CLI version |
| `@angular/compiler-cli` | ~13.3.0 | ~14.3.0 | |
| `primeng` | ^13.4.1 | ^14.2.0 | PrimeNG 14 for Angular 14 |
| `primeicons` | ^5.0.0 | ^6.0.1 | **Required by PrimeNG 14** |
| `typescript` | ~4.6.2 | ~4.7.0 | TypeScript 4.7 for Angular 14 |

### Unchanged Dependencies

These dependencies did not require changes:

- `dockview-core`: ^4.13.1 (already compatible)
- `plotly.js-dist-min`: ^2.27.0
- `rxjs`: ~7.5.0 (Angular 14 supports RxJS 7.5)
- `tslib`: ^2.3.0
- `zone.js`: ~0.11.4

---

## Breaking Changes Encountered

### None

No breaking changes were encountered during this upgrade. The application built successfully without any code modifications.

---

## Installation Notes

### npm Install Required `--legacy-peer-deps`

Due to cached packages from Angular 13, a clean install required the `--legacy-peer-deps` flag:

```bash
rm package-lock.json
npm install --legacy-peer-deps
```

This resolves peer dependency conflicts between the old cached packages and the new Angular 14 packages.

### PrimeNG Requires primeicons 6.x

PrimeNG 14 has a peer dependency on `primeicons@^6.0.1`. The upgrade from primeicons 5.x to 6.x is required.

**No icon changes** were required in application code — primeicons 6 maintains backward compatibility with icon class names.

---

## Build Output Comparison

### Angular 13 (Before)
```
Initial Total: ~640 kB
```

### Angular 14 (After)
```
Initial Chunk Files           | Names         |  Raw Size | Estimated Transfer Size
main.7e00ad31a5098573.js      | main          | 396.94 kB |               105.01 kB
styles.08ae49c4a7352132.css   | styles        | 209.24 kB |                20.66 kB
polyfills.536882aed17bb501.js | polyfills     |  33.12 kB |                10.70 kB
runtime.a0d44d99c48785aa.js   | runtime       |   2.79 kB |                 1.32 kB
Initial Total                                 | 642.09 kB |               137.70 kB
```

Bundle size is effectively unchanged.

---

## Warnings

### CommonJS Dependency Warning

```
Warning: /home/odin/projects/vroom/src/app/framework/components/base-chart/base-chart.component.ts
depends on 'plotly.js-dist-min'. CommonJS or AMD dependencies can cause optimization bailouts.
```

This warning existed before the upgrade and is not related to Angular 14. It can be suppressed by adding to `angular.json`:

```json
"allowedCommonJsDependencies": ["plotly.js-dist-min"]
```

### Node Version Warning

```
Warning: The current version of Node (20.x) is not supported by Angular.
```

Angular 14 officially supports Node 14.15+, 16.10+. While Node 20 shows a warning, the application builds and runs correctly.

---

## Features Available in Angular 14 (Not Used)

Angular 14 introduced several new features that this codebase does **not** use to maintain Angular 13 compatibility patterns:

| Feature | Description | Why Not Used |
|---------|-------------|--------------|
| Standalone Components | Components without NgModules | Maintaining NgModule architecture |
| Typed Reactive Forms | Strictly typed FormGroup/FormControl | Using existing template-driven forms |
| `inject()` function | Functional dependency injection | Using constructor injection |
| Extended Diagnostics | Enhanced template type checking | Available but no config changes needed |

These features remain available for future adoption but are not required for the upgrade.

---

## Verification Steps

After upgrade, verify:

1. **Build succeeds**: `npm run build` completes without errors
2. **Development server works**: `npm start` serves the application
3. **All routes load**: Navigate to `/`, `/automobile/discover`
4. **Charts render**: Verify Plotly charts display correctly
5. **Tables work**: Verify PrimeNG tables with pagination/sorting
6. **Drag-drop works**: Verify CDK drag-drop in statistics panel

---

## Rollback Instructions

To rollback to Angular 13:

1. Checkout the previous branch: `git checkout main`
2. Run `npm install`

Or manually restore `package.json` with Angular 13 versions and reinstall.
