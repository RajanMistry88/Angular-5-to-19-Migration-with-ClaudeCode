# Step 2 — Angular 6 → Angular 8

> **Branch:** `upgrade/angular-v8` (created from `upgrade/angular-v6`)  
> **Node required:** 10.9+  
> **Estimated time:** 2–3 hours  
> **Official guide:** https://update.angular.io/?v=6.0-8.0

---

## What Changes in Angular 7 and 8

Angular 7 is a stepping-stone release — upgrade through it to reach 8.

| Version | Key Change |
|---------|-----------|
| Angular 7 | TypeScript 3.1, `@angular/core` Ivy preview, CLI prompts |
| Angular 8 | TypeScript 3.4, Differential Loading, Ivy opt-in, lazy loading syntax change, `ViewChild` / `ContentChild` required `static` flag |

---

## 2.1 — Create New Branch

```bash
git checkout -b upgrade/angular-v8
```

---

## 2.2 — Switch to Node 12

```bash
nvm install 12.22.12
nvm use 12.22.12
node --version   # v12.22.12
```

---

## 2.3 — Upgrade Angular 6 → 7 First

Never skip minor major steps. Run:

```bash
ng update @angular/cli@7 @angular/core@7
npm install
ng serve   # verify, then continue
```

---

## 2.4 — Upgrade Angular 7 → 8

```bash
ng update @angular/cli@8 @angular/core@8
npm install
```

---

## 2.5 — Fix `ViewChild` and `ContentChild` (Angular 8 Breaking Change)

Angular 8 requires a `static` flag on `@ViewChild` and `@ContentChild` decorators.

**Search your components:**
```bash
grep -r "@ViewChild\|@ContentChild" src/ --include="*.ts"
```

**Old (Angular 7 and below):**
```ts
@ViewChild('myRef') myRef: ElementRef;
```

**New (Angular 8 — must choose one):**
```ts
// static: true  → resolved before change detection (use for static templates)
@ViewChild('myRef', { static: true }) myRef: ElementRef;

// static: false → resolved after change detection (use for *ngIf/*ngFor wrapped refs)
@ViewChild('myRef', { static: false }) myRef: ElementRef;
```

> **Rule of thumb:** If the element is always in the DOM (not inside `*ngIf`), use `static: true`. Otherwise use `static: false`.

---

## 2.6 — Update Lazy Loading Syntax

Angular 8 introduces a new lazy loading syntax using dynamic `import()`. This applies to `RoutingManager.module.ts` if you add lazy routes in Step 5.

**Old syntax (Angular 7 and below):**
```ts
{ path: 'login', loadChildren: '../pages/Login/Login.module#LoginModule' }
```

**New syntax (Angular 8+):**
```ts
{ path: 'login', loadChildren: () => import('../pages/Login/Login.module').then(m => m.LoginModule) }
```

The `LoginModule` is the only module in this project currently, so update that route:

In `src/providers/RoutingManager.module.ts`:
```ts
// Replace this (if lazy loading Login):
{ path: 'login', loadChildren: '../pages/Login/Login.module#LoginModule' }

// With this:
{ path: 'login', loadChildren: () => import('../pages/Login/Login.module').then(m => m.LoginModule) }
```

---

## 2.7 — Differential Loading

Angular 8 automatically builds two bundles:
- **ES2015** for modern browsers (smaller)
- **ES5** for legacy browsers (larger, with polyfills)

This is configured via `tsconfig.json`. Update your root `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "es2015"
  }
}
```

The CLI handles the ES5 fallback automatically.

---

## 2.8 — TypeScript 3.4 Strict Checks

TypeScript 3.4 is stricter about certain patterns. Check `ValidationManager.module.ts` for this pattern:

**Current code in `ValidationManager.module.ts` (line 21):**
```ts
// This return type needs updating
return (control: AbstractControl): { [key: string]: any } => {
```

This is still valid in TypeScript 3.4 but consider updating to the newer `ValidationErrors | null` return type:

```ts
import { AbstractControl, ValidatorFn, ValidationErrors } from '@angular/forms';

mobileNo_check(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const re = /^[6-9][0-9]{9}$/;
    return re.test(control.value) ? null : { pattern: true };
  };
}
```

Apply the same pattern to all validators in `ValidationManager.module.ts`.

---

## 2.9 — Enable Ivy (Optional for Angular 8)

Ivy is opt-in in Angular 8. You can test it:

In `src/tsconfig.app.json`:
```json
{
  "angularCompilerOptions": {
    "enableIvy": true
  }
}
```

If the app compiles and runs — great. If not, revert and enable it in Angular 9 where it becomes the default.

---

## 2.10 — Build and Verify

```bash
ng serve
ng build --prod   # verify production build works too
```

Smoke test:
- [ ] App loads at localhost:4200
- [ ] No TypeScript compilation errors
- [ ] `ng build --prod` completes — check `dist/` folder has both `es2015` and `es5` bundles
- [ ] Login, Registration, Profile pages work
- [ ] Form validation messages appear correctly

---

## 2.11 — Commit

```bash
git add -A
git commit -m "upgrade: Angular 6 → 8, TypeScript 3.4, differential loading, fix ViewChild static flag"
```

---

## Checklist

- [ ] Node switched to 12.x
- [ ] Angular 6 → 7 upgrade applied
- [ ] Angular 7 → 8 upgrade applied
- [ ] `@ViewChild`/`@ContentChild` updated with `static` flag
- [ ] Lazy loading string syntax updated to `import()` (for `LoginModule`)
- [ ] Validator return types updated to `ValidationErrors | null`
- [ ] `ng serve` and `ng build --prod` both pass
- [ ] Committed on `upgrade/angular-v8`

**Next:** [Step 3 — Angular 8 → 12](step-03-angular8-to-12.md)
