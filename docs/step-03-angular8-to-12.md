# Step 3 — Angular 8 → Angular 12

> **Branch:** `upgrade/angular-v12` (created from `upgrade/angular-v8`)  
> **Node required:** 12.20+ (Node 14 recommended)  
> **Estimated time:** 3–5 hours  
> **Official guide:** https://update.angular.io/?v=8.0-12.0

---

## What Changes in Angular 9–12

| Version | Key Change |
|---------|-----------|
| Angular 9 | **Ivy is now the default compiler** — ViewEngine removed |
| Angular 10 | TypeScript 3.9, CommonJS import warnings, strict mode option |
| Angular 11 | Automatic font inlining, faster builds, `RouterModule` change |
| Angular 12 | **Ivy-only** (ViewEngine fully removed), Webpack 5, `ng build` produces ES2017+ |

---

## 3.1 — Create New Branch

```bash
git checkout -b upgrade/angular-v12
```

---

## 3.2 — Switch to Node 14

```bash
nvm install 14.21.3
nvm use 14.21.3
node --version   # v14.21.3
```

---

## 3.3 — Upgrade Angular 8 → 9 (Ivy Default)

This is the most impactful step — Ivy replaces ViewEngine.

```bash
ng update @angular/core@9 @angular/cli@9
npm install
```

**What `ng update` does automatically:**
- Removes `enableIvy` from tsconfig (Ivy is now on by default)
- Removes `entryComponents` arrays from `@NgModule` (not needed with Ivy)
- Updates `ModuleWithProviders` to require a generic type

---

## 3.4 — Remove `entryComponents` (Angular 9)

With Ivy, Angular no longer uses `entryComponents`. The `ng update` schematic removes these automatically, but verify your `AppModule`:

```ts
// src/app/app.module.ts
// BEFORE (Angular 8):
@NgModule({
  entryComponents: [SomeDialogComponent],  // ← remove this entire property
  ...
})

// AFTER (Angular 9+):
@NgModule({
  // entryComponents gone — Ivy handles this automatically
  ...
})
```

---

## 3.5 — Fix `ModuleWithProviders` Generic Type

If any of your route modules use `ModuleWithProviders`, add the generic:

```ts
// Before
static forRoot(): ModuleWithProviders { ... }

// After
static forRoot(): ModuleWithProviders<RoutingManagerModule> { ... }
```

In `RoutingManager.module.ts`, the `RouterModule.forRoot(routes)` call is already typed correctly by Angular — no change needed.

---

## 3.6 — Upgrade Angular 9 → 10

```bash
ng update @angular/core@10 @angular/cli@10
npm install
ng serve   # verify before continuing
```

**Angular 10 will warn about CommonJS imports.** If any package in your `node_modules` is CommonJS-only (not ES module), you'll see:

```
WARNING in ... depends on 'some-package'. CommonJS or AMD dependencies can cause
optimization bailouts.
```

For now, you can suppress individual warnings in `angular.json`:

```json
"allowedCommonJsDependencies": [
  "sweetalert"
]
```

---

## 3.7 — Upgrade Angular 10 → 11

```bash
ng update @angular/core@11 @angular/cli@11
npm install
ng serve
```

**Angular 11 changes the `relativeLinkResolution` default.** Ensure this is set explicitly in your router config to avoid warnings:

In `src/providers/RoutingManager.module.ts`:
```ts
@NgModule({
  imports: [
    CommonModule,
    RouterModule.forRoot(routes, { relativeLinkResolution: 'corrected' })
  ],
  exports: [RouterModule],
})
export class RoutingManagerModule {}
```

---

## 3.8 — Upgrade Angular 11 → 12

```bash
ng update @angular/core@12 @angular/cli@12
npm install
```

**Angular 12 key changes:**
- ViewEngine fully removed — Ivy only
- `ng build` now uses production mode by default
- Webpack 5 is the bundler

---

## 3.9 — Enable Strict Mode (Angular 12)

Angular 12 strongly recommends strict TypeScript. Enable it in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  },
  "angularCompilerOptions": {
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  }
}
```

After enabling strict mode, TypeScript will likely show errors in providers. Here are the common ones and their fixes:

### Fix `any` Types in `HttpManager.module.ts`

```ts
// Before (implicit any)
POST(requestmodel, path) { ... }

// After (typed parameters)
POST(requestmodel: unknown, path: string): Promise<unknown> { ... }
GET(path: string): Promise<unknown> { ... }
PUT(requestmodel: unknown, path: string): Promise<unknown> { ... }
DELETE(path: string): Promise<unknown> { ... }
```

### Fix `any` Type in `GlobalManager.module.ts`

```ts
// Before
UserID: any;

// After
UserID: string | null = null;
```

### Fix Validator Return Types in `ValidationManager.module.ts`

The `{ [key: string]: any }` return type causes strict-mode warnings. Update all validators:

```ts
import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

mobileNo_check(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const re = /^[6-9][0-9]{9}$/;
    return re.test(control.value as string) ? null : { pattern: true };
  };
}
```

Apply this pattern to: `email_check`, `password_check`, `checkNotequal`, `checkEqual`, `number_check`, `URL_check`.

---

## 3.10 — Fix `number_check` Regex in `ValidationManager.module.ts`

The current `number_check()` has a broken regex — the `\d` is not escaped correctly in a `new RegExp()` string:

```ts
// Current (BROKEN — \d is not escaped)
var re = new RegExp("^(\d+)$");

// Fixed — use regex literal instead
const re = /^(\d+)$/;
```

---

## 3.11 — Replace Deprecated `ng build --prod`

In Angular 12, `--prod` is deprecated. Use:

```bash
# Old
ng build --prod

# New
ng build --configuration production
# or just:
ng build   # production is now the default
```

---

## 3.12 — Build and Verify

```bash
ng serve
ng build
```

Smoke test:
- [ ] No TypeScript strict-mode errors
- [ ] App loads at localhost:4200
- [ ] Form validation works (registration, login forms)
- [ ] Session management works (login → redirect, logout clears session)
- [ ] `ng build` produces output in `dist/`

---

## 3.13 — Commit

```bash
git add -A
git commit -m "upgrade: Angular 8 → 12, Ivy default, strict TypeScript, Webpack 5, fix regex in ValidationManager"
```

---

## Checklist

- [ ] Node switched to 14.x
- [ ] Angular 9 upgrade applied — Ivy default, `entryComponents` removed
- [ ] Angular 10 upgrade applied
- [ ] Angular 11 upgrade applied — `relativeLinkResolution: 'corrected'` set
- [ ] Angular 12 upgrade applied — Webpack 5
- [ ] Strict TypeScript enabled — all `any` types resolved
- [ ] `number_check()` regex fixed
- [ ] `ng serve` and `ng build` both pass without errors or warnings
- [ ] All pages and forms work correctly
- [ ] Committed on `upgrade/angular-v12`

**Next:** [Step 4 — Angular 12 → 19](step-04-angular12-to-19.md)
