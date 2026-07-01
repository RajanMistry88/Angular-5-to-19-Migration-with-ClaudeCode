# Step 4 — Angular 12 → Angular 19

> **Branch:** `upgrade/angular-v19` (created from `upgrade/angular-v12`)  
> **Node required:** 18.19+ (Node 20 LTS recommended)  
> **Estimated time:** 4–6 hours  
> **Official guide:** https://update.angular.io/?v=12.0-19.0

---

## What Changes in Angular 13–19

| Version | Key Change |
|---------|-----------|
| Angular 13 | IE11 dropped, `@NgModule` no longer needed for some patterns, dynamic component API simplified |
| Angular 14 | **Standalone components** (opt-in), typed reactive forms, `inject()` function |
| Angular 15 | Standalone APIs stable, directive composition API, functional guards/resolvers |
| Angular 16 | **Signals** introduced (developer preview), `esbuild` builder preview, SSR improvements |
| Angular 17 | New `@if`, `@for`, `@switch` control flow syntax, `esbuild` default, `defer` blocks |
| Angular 18 | Signals stable, zoneless change detection (experimental), route-level render mode |
| Angular 19 | Incremental hydration, `linkedSignal`, `resource()` API, improved SSR |

---

## 4.1 — Create New Branch

```bash
git checkout -b upgrade/angular-v19
```

---

## 4.2 — Switch to Node 20 LTS

```bash
nvm install 20.18.0
nvm use 20.18.0
node --version   # v20.18.0
npm --version    # 10.x
```

---

## 4.3 — Upgrade Angular 12 → 13

```bash
ng update @angular/core@13 @angular/cli@13
npm install
ng serve   # verify
```

**Angular 13 changes:**
- IE 11 support dropped — remove IE polyfills from `polyfills.ts`
- `TestBed.configureTestingModule` now returns a `Promise` 
- `APF` (Angular Package Format) updated — impacts library authors

In `src/polyfills.ts`, remove IE-specific imports:
```ts
// REMOVE these lines:
// import 'classlist.js';
// import 'web-animations-js';
// IE-specific imports that are no longer needed
```

---

## 4.4 — Upgrade Angular 13 → 14

```bash
ng update @angular/core@14 @angular/cli@14
npm install
ng serve
```

**Angular 14 — Typed Reactive Forms**

Forms are now strictly typed. The `FormControl`, `FormGroup`, and `FormArray` classes now carry generics.

If your page components use `FormBuilder`, TypeScript will infer types. Explicit untyped forms use `UntypedFormControl` / `UntypedFormGroup` (auto-migrated).

Run the automatic migration:
```bash
ng update @angular/core@14 --migrate-only --from=13
```

This replaces `FormControl` → `UntypedFormControl` in your page components automatically, preserving existing behavior. You can then gradually adopt typed forms.

**Angular 14 — `inject()` function**

You can now inject dependencies without constructor parameters:

```ts
// New way (Angular 14+) — works in services and components
import { inject } from '@angular/core';
import { Router } from '@angular/router';

export class GlobalManagerProvider {
  private router = inject(Router);
}
```

This is optional — constructor injection still works. Adopt when refactoring.

---

## 4.5 — Upgrade Angular 14 → 15

```bash
ng update @angular/core@15 @angular/cli@15
npm install
ng serve
```

**Angular 15 — Functional Guards and Resolvers**

The `CanActivate` interface is deprecated in favor of functional guards. This affects the `AuthGuard` you'll add in Step 5.

```ts
// Old (class-based — deprecated in Angular 15)
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(): boolean { ... }
}

// New (functional — Angular 15+)
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userId = localStorage.getItem('UserID');
  if (!userId) {
    router.navigate(['/login']);
    return false;
  }
  return true;
};
```

**Angular 15 — Directive Composition**

You can now apply directives to host elements via `hostDirectives`. Not required for this project but available.

---

## 4.6 — Upgrade Angular 15 → 16

```bash
ng update @angular/core@16 @angular/cli@16
npm install
ng serve
```

**Angular 16 — Signals (Developer Preview)**

Signals are a new reactive primitive. Not required for upgrade but available to adopt:

```ts
import { signal, computed, effect } from '@angular/core';

// Instead of a regular property:
userID = signal<string | null>(null);

// Computed value based on signal
isLoggedIn = computed(() => this.userID() !== null);
```

**Angular 16 — Required Inputs**

```ts
@Input({ required: true }) title!: string;
```

**Angular 16 — esbuild (preview)**

Switch to esbuild builder in `angular.json` for faster builds:
```json
"builder": "@angular-devkit/build-angular:browser-esbuild"
```

---

## 4.7 — Upgrade Angular 16 → 17

```bash
ng update @angular/core@17 @angular/cli@17
npm install
ng serve
```

**Angular 17 — New Control Flow Syntax**

Angular 17 introduces built-in control flow that replaces `*ngIf`, `*ngFor`, `*ngSwitch`. The old structural directives still work but the new syntax is recommended.

Run the automatic migration:
```bash
ng generate @angular/core:control-flow
```

**Old syntax:**
```html
<div *ngIf="isLoggedIn">Welcome!</div>

<ul>
  <li *ngFor="let item of items">{{ item.name }}</li>
</ul>
```

**New syntax (Angular 17+):**
```html
@if (isLoggedIn) {
  <div>Welcome!</div>
}

<ul>
  @for (item of items; track item.id) {
    <li>{{ item.name }}</li>
  }
</ul>
```

**Angular 17 — `@defer` Blocks**

```html
@defer (on viewport) {
  <app-heavy-component />
} @placeholder {
  <div>Loading...</div>
}
```

**Angular 17 — esbuild is now default**

The `angular.json` builder is automatically updated to:
```json
"builder": "@angular-devkit/build-angular:application"
```

---

## 4.8 — Upgrade Angular 17 → 18

```bash
ng update @angular/core@18 @angular/cli@18
npm install
ng serve
```

**Angular 18 — Stable Signals**

Signals are now stable. Begin migrating `BehaviorSubject` usage to signals where appropriate.

**Angular 18 — `afterNextRender` / `afterRender`**

Replace `ngAfterViewInit` for rendering side effects:
```ts
import { afterNextRender } from '@angular/core';

constructor() {
  afterNextRender(() => {
    // DOM is ready
  });
}
```

---

## 4.9 — Upgrade Angular 18 → 19

```bash
ng update @angular/core@19 @angular/cli@19
npm install
ng serve
```

**Angular 19 — `linkedSignal`**

```ts
import { linkedSignal } from '@angular/core';

const count = signal(0);
const doubled = linkedSignal(() => count() * 2);
```

**Angular 19 — `resource()` API**

```ts
import { resource } from '@angular/core';
import { HttpClient } from '@angular/common/http';

userResource = resource({
  loader: () => this.http.get('/api/user').toPromise()
});
```

**Angular 19 — Incremental Hydration (SSR)**

Only relevant if you add Server-Side Rendering (SSR). Skip for this project unless SSR is needed.

---

## 4.10 — Update `index.html` Title

```html
<!-- src/index.html -->
<title>Angular Tutorial App</title>
```

---

## 4.11 — Final `tsconfig.json` for Angular 19

```json
{
  "compileOnSave": false,
  "compilerOptions": {
    "outDir": "./dist/out-tsc",
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "sourceMap": true,
    "declaration": false,
    "downlevelIteration": true,
    "experimentalDecorators": true,
    "moduleResolution": "bundler",
    "importHelpers": true,
    "target": "ES2022",
    "module": "ES2022",
    "useDefineForClassFields": false,
    "lib": ["ES2022", "dom"]
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  }
}
```

---

## 4.12 — Final Build Verification

```bash
ng serve
ng build
ng test     # run unit tests (after adding them in Step 5)
```

Check bundle sizes:
```bash
ng build --stats-json
# or view in terminal — Angular CLI prints bundle sizes after build
```

---

## 4.13 — Commit

```bash
git add -A
git commit -m "upgrade: Angular 12 → 19, new control flow syntax, esbuild, strict TypeScript 5.x"
```

---

## Checklist

- [ ] Node switched to 20.x LTS
- [ ] Angular 13 — IE polyfills removed
- [ ] Angular 14 — Typed forms migration applied
- [ ] Angular 15 — Functional guards ready (see Step 5)
- [ ] Angular 16 — esbuild preview enabled
- [ ] Angular 17 — control flow migration (`ng generate @angular/core:control-flow`) applied
- [ ] Angular 18 — upgrade applied
- [ ] Angular 19 — upgrade applied
- [ ] `tsconfig.json` updated to ES2022 targets
- [ ] `ng serve`, `ng build`, `ng test` all pass
- [ ] Committed on `upgrade/angular-v19`

**Next:** [Step 5 — Code Improvements](step-05-code-improvements.md)
