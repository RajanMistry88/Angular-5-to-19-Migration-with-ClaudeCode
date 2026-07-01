# Step 1 — Angular 5 → Angular 6

> **Branch:** `upgrade/angular-v6`  
> **Node required:** 8.9+ (stay on Node 8 for this step)  
> **Estimated time:** 2–4 hours  
> **Official guide:** https://update.angular.io/?v=5.0-6.0

---

## What Changes in Angular 6

| Area | Change |
|------|--------|
| RxJS | 5.x → 6.x (major breaking change — new import paths) |
| Angular CLI config | `.angular-cli.json` → `angular.json` (auto-migrated) |
| `NgModule` metadata | `entryComponents` still valid but deprecated path starts |
| Tree-shakeable providers | `providedIn: 'root'` pattern introduced |
| Angular Elements | New `@angular/elements` package available |

---

## 1.1 — Switch to Node 10

Angular 6 CLI requires Node 8.9 minimum, but Node 10 is recommended:

```bash
nvm install 10.24.1
nvm use 10.24.1
node --version   # v10.24.1
```

---

## 1.2 — Update Angular CLI Globally

```bash
npm uninstall -g @angular/cli
npm install -g @angular/cli@6
ng version
# Angular CLI: 6.x
```

---

## 1.3 — Run `ng update`

The `ng update` command reads your `package.json`, applies migration schematics, and updates `package.json` for you:

```bash
# Update Angular core packages and CLI
ng update @angular/cli@6 @angular/core@6

# Update RxJS (this is the most impactful change)
ng update rxjs
```

> **What `ng update rxjs` does:**
> - Updates `rxjs` from `^5.x` to `^6.x` in `package.json`
> - Installs `rxjs-compat` as a bridge package
> - Automatically rewrites import paths in your `.ts` files

---

## 1.4 — Install Dependencies

```bash
npm install
```

---

## 1.5 — Verify `angular.json` Was Created

`ng update` converts `.angular-cli.json` to `angular.json`. Verify it exists:

```bash
ls angular.json   # should exist now
```

If it doesn't exist, create it manually — see the Angular 6 migration guide at https://update.angular.io/?v=5.0-6.0.

---

## 1.6 — Fix RxJS Imports (if any remain)

Even with `rxjs-compat`, scan for any old-style RxJS 5 imports that weren't auto-migrated:

**Old (Angular 5 / RxJS 5):**
```ts
import { Observable } from 'rxjs/Observable';
import { Subject } from 'rxjs/Subject';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
```

**New (Angular 6 / RxJS 6):**
```ts
import { Observable, Subject } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
```

Search your project:
```bash
# Find old-style rxjs imports
grep -r "from 'rxjs/" src/ --include="*.ts"
grep -r "rxjs/add/" src/ --include="*.ts"
```

For this project the `HttpManager.module.ts` uses `Promise`-based wrappers (no direct RxJS imports in providers), so most issues will be in page components if they subscribe directly.

---

## 1.7 — Update `HttpManager.module.ts` Path

In Angular 6, `@angular/common/http` stays the same — no change needed. Verify the import:

```ts
// src/providers/HttpManager.module.ts
import { HttpClient } from '@angular/common/http';  // ✅ already correct
```

---

## 1.8 — Verify `<template>` Tags

Angular 6 removes support for `<template>` (deprecated since Angular 4). Replace with `<ng-template>`:

```bash
grep -r "<template" src/ --include="*.html"
```

Replace any found:
```html
<!-- Old -->
<template ngFor let-item [ngForOf]="items">

<!-- New -->
<ng-template ngFor let-item [ngForOf]="items">
```

---

## 1.9 — Build and Verify

```bash
ng serve
```

Smoke test:
- [ ] App loads at localhost:4200
- [ ] No TypeScript compilation errors in terminal
- [ ] No red errors in browser console
- [ ] Login page renders correctly
- [ ] Registration page renders correctly
- [ ] Navigation between pages works

---

## 1.10 — Remove `rxjs-compat` (Optional but Recommended)

Once everything compiles, remove the compatibility shim:

```bash
npm uninstall rxjs-compat
```

Then rebuild — if any errors appear, those files still have old RxJS 5 imports. Fix them using the new import style from section 1.6.

---

## 1.11 — Commit

```bash
git add -A
git commit -m "upgrade: Angular 5 → 6, RxJS 5 → 6, angular-cli.json → angular.json"
```

---

## Checklist

- [ ] Node switched to 10.x
- [ ] `ng update @angular/cli@6 @angular/core@6` completed
- [ ] `ng update rxjs` completed — no RxJS 5 imports remain
- [ ] `.angular-cli.json` replaced by `angular.json`
- [ ] `<template>` tags replaced with `<ng-template>`
- [ ] `ng serve` runs without errors
- [ ] All pages navigate correctly
- [ ] Changes committed on `upgrade/angular-v6`

**Next:** [Step 2 — Angular 6 → 8](step-02-angular6-to-8.md)
