# Complete Angular 5 → 19 Upgrade Guide

**Project:** Angular 5 Tutorials (CRUD + ASP.NET WebAPI)  
**Upgraded by:** Rajan Mistry (rajan.mistry@accenture.com)  
**Date:** 2026-07-01  
**From:** Angular 5.x, Node 8.x, TypeScript 2.4  
**To:** Angular 19.2.x, Node 24.x, TypeScript 5.6

---

## How to Use This Guide

This guide covers two paths:

- **Manual Path** — shell commands you run yourself, step by step
- **AI Path** — exact Claude Code prompts you paste into Claude Code to let AI do the work

Both paths produce the same result.

---

## Table of Contents

1. [Prerequisites & Environment Setup](#1-prerequisites--environment-setup)
2. [Project Inventory & Analysis](#2-project-inventory--analysis)
3. [Create Missing Config Files](#3-create-missing-config-files)
4. [Install Dependencies](#4-install-dependencies)
5. [Migrate Source Code](#5-migrate-source-code)
6. [Fix Build Errors](#6-fix-build-errors)
7. [Package Version Reference](#7-package-version-reference)
8. [Known Audit Issues](#8-known-audit-issues)
9. [Verify the Build](#9-verify-the-build)

---

## 1. Prerequisites & Environment Setup

### What you need before starting

| Tool | Minimum Version | Check Command |
|---|---|---|
| Node.js | 18.x (20 or 24 recommended) | `node -v` |
| npm | 9.x | `npm -v` |
| Angular CLI | 19.x | `ng version` |
| Git | Any | `git --version` |

### Manual: Install Node.js (Windows)

```powershell
# Option A: winget (Windows 11)
winget install OpenJS.NodeJS.LTS

# Option B: Download installer from https://nodejs.org (LTS version)

# After install, verify:
node -v   # Should print v20.x.x or v24.x.x
npm -v    # Should print 10.x.x or higher
```

### Manual: Install Angular CLI globally

```powershell
npm install -g @angular/cli@19
ng version
```

### AI Prompt

```
I'm starting an Angular 5 to Angular 19 upgrade on Windows 11.
Node.js is not installed yet. Please:
1. Tell me the winget command to install Node.js LTS
2. Give me the command to install Angular CLI 19 globally
3. Verify both are installed correctly
```

---

## 2. Project Inventory & Analysis

### What this project had (Angular 5 era)

```
Angular-5-Tutorials/
├── src/
│   ├── app/
│   │   ├── app.module.ts          ← root NgModule
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   └── app.component.css
│   ├── pages/                     ← 15 feature components
│   │   ├── About/
│   │   ├── Account/
│   │   ├── ChangePassword/
│   │   ├── Contact/
│   │   ├── Design/
│   │   ├── Docs/
│   │   ├── ForgotPassword/
│   │   ├── Header/
│   │   ├── Home/
│   │   ├── Information/
│   │   ├── Login/
│   │   ├── NewPassword/
│   │   ├── Profile/
│   │   ├── ProfileActivation/
│   │   └── Registration/
│   ├── providers/
│   │   ├── GlobalManager.module.ts
│   │   ├── HttpManager.module.ts
│   │   ├── RoutingManager.module.ts
│   │   └── ValidationManager.module.ts
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   ├── index.html
│   ├── main.ts
│   ├── polyfills.ts
│   └── styles.css
```

**Missing files (not committed to repo):**
- `package.json` — no way to install deps
- `angular.json` — no CLI config
- `tsconfig.json` — no TypeScript config

**Tech debt found:**
- SweetAlert 1.x loaded from CDN (`declare var swal: any`)
- jQuery loaded from CDN (anti-pattern in Angular)
- Hardcoded API URL: `http://localhost:62952/api`
- All HTTP calls routed through `HttpManager.module.ts` wrapper
- No auth guard — session checking done imperatively in components

### Manual: Inspect what's in the repo

```bash
git log --oneline
ls src/
ls src/pages/
```

### AI Prompt

```
Analyze this Angular 5 project structure. The project is at the root with a src/ folder.
Tell me:
1. What config files are missing (package.json, angular.json, tsconfig.json)
2. What Angular 5 patterns need to change for Angular 19
3. What third-party libraries are used and if they need replacing
4. List all components in src/pages/
```

---

## 3. Create Missing Config Files

These files were missing from the repo entirely. They must be created from scratch targeting Angular 19.

### 3a. package.json

**Manual: Create `package.json` at project root**

```json
{
  "name": "angular5-tutorials",
  "version": "19.0.0",
  "description": "Angular tutorial project upgraded from Angular 5 to Angular 19",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "watch": "ng build --watch --configuration development",
    "test": "ng test",
    "lint": "ng lint"
  },
  "private": true,
  "dependencies": {
    "@angular/animations": "^19.0.0",
    "@angular/common": "^19.0.0",
    "@angular/compiler": "^19.0.0",
    "@angular/core": "^19.0.0",
    "@angular/forms": "^19.0.0",
    "@angular/platform-browser": "^19.0.0",
    "@angular/platform-browser-dynamic": "^19.0.0",
    "@angular/router": "^19.0.0",
    "bootstrap": "^4.6.2",
    "rxjs": "~7.8.0",
    "sweetalert2": "^11.14.5",
    "tslib": "^2.8.1",
    "zone.js": "~0.15.0"
  },
  "devDependencies": {
    "@angular-devkit/build-angular": "^19.0.0",
    "@angular/cli": "^19.0.0",
    "@angular/compiler-cli": "^19.0.0",
    "@types/jasmine": "~5.1.0",
    "jasmine-core": "~5.4.0",
    "karma": "~6.4.0",
    "karma-chrome-launcher": "~3.2.0",
    "karma-coverage": "~2.2.0",
    "karma-jasmine": "~5.1.0",
    "karma-jasmine-html-reporter": "~2.1.0",
    "typescript": "~5.6.0"
  }
}
```

> **Why Bootstrap 4.6.2 (not 5)?**  
> All 15 templates use Bootstrap 4-only classes: `panel`, `panel-body`, `jumbotron`, `navbar-toggle`, `btn-default`. Bootstrap 5 removed all of these. Upgrading to Bootstrap 5 would require rewriting all 15 templates.

> **Why TypeScript ~5.6.0 (not 6)?**  
> Angular 19 is certified for TypeScript 5.6. TypeScript 6.0 is a major release and Angular 19 is not compatible with it. Do NOT upgrade TypeScript while staying on Angular 19.

### 3b. angular.json

**Manual: Create `angular.json` at project root**

```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "newProjectRoot": "projects",
  "projects": {
    "angular5-tutorials": {
      "projectType": "application",
      "schematics": {
        "@schematics/angular:component": {
          "style": "css"
        }
      },
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular-devkit/build-angular:application",
          "options": {
            "outputPath": "dist/angular5-tutorials",
            "index": "src/index.html",
            "browser": "src/main.ts",
            "polyfills": ["zone.js"],
            "tsConfig": "tsconfig.app.json",
            "assets": [
              { "glob": "**/*", "input": "public" },
              { "glob": "**/*", "input": "src/assets", "output": "assets" }
            ],
            "styles": [
              "node_modules/bootstrap/dist/css/bootstrap.min.css",
              "src/styles.css"
            ],
            "scripts": [
              "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
            ]
          },
          "configurations": {
            "production": {
              "budgets": [
                { "type": "initial", "maximumWarning": "500kB", "maximumError": "1MB" },
                { "type": "anyComponentStyle", "maximumWarning": "4kB", "maximumError": "8kB" }
              ],
              "outputHashing": "all"
            },
            "development": {
              "optimization": false,
              "extractLicenses": false,
              "sourceMap": true
            }
          },
          "defaultConfiguration": "production"
        },
        "serve": {
          "builder": "@angular-devkit/build-angular:dev-server",
          "configurations": {
            "production": { "buildTarget": "angular5-tutorials:build:production" },
            "development": { "buildTarget": "angular5-tutorials:build:development" }
          },
          "defaultConfiguration": "development"
        },
        "test": {
          "builder": "@angular-devkit/build-angular:karma",
          "options": {
            "polyfills": ["zone.js", "zone.js/testing"],
            "tsConfig": "tsconfig.spec.json",
            "assets": [
              { "glob": "**/*", "input": "public" },
              { "glob": "**/*", "input": "src/assets", "output": "assets" }
            ],
            "styles": [
              "node_modules/bootstrap/dist/css/bootstrap.min.css",
              "src/styles.css"
            ],
            "scripts": []
          }
        }
      }
    }
  }
}
```

> **Key change:** Builder changed from `browser` (Webpack) to `application` (esbuild). Angular 17+ uses esbuild by default — it's 2-3× faster. Bootstrap CSS/JS is in the `styles`/`scripts` arrays instead of CDN.

### 3c. tsconfig.json

**Manual: Create `tsconfig.json` at project root**

```json
{
  "compileOnSave": false,
  "compilerOptions": {
    "outDir": "./dist/out-tsc",
    "forceConsistentCasingInFileNames": true,
    "strict": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": false,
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
    "strictTemplates": false
  }
}
```

> **Why `strictTemplates: false`?**  
> The Angular 5-era templates use patterns like `form.get('field').hasError('required')` where `form.get()` can return `null`. Angular 19's strict template checking rejects these. Setting this to `false` preserves the original template patterns without rewriting all 15 templates.

> **Why `noPropertyAccessFromIndexSignature: false`?**  
> The validation messages object uses dot notation (`validationMessages.password`) on a type with an index signature (`Record<string, ...>`). TypeScript 4.2+ requires bracket notation by default; this setting relaxes it.

**Manual: Create `tsconfig.app.json`**

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "types": []
  },
  "files": ["src/main.ts"],
  "include": ["src/**/*.ts"]
}
```

**Manual: Create `tsconfig.spec.json`**

```json
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/spec",
    "types": ["jasmine"]
  },
  "include": ["src/**/*.spec.ts", "src/**/*.d.ts"]
}
```

### AI Prompt

```
This Angular 5 project has no package.json, angular.json, or tsconfig.json.
Create all three files targeting Angular 19 with these constraints:
- Bootstrap must be version 4.6.2 (templates use Bootstrap 4-only classes like panel, jumbotron)
- TypeScript must be ~5.6.0 (Angular 19 does not support TypeScript 6)
- SweetAlert must be replaced with sweetalert2 npm package
- Use esbuild builder (@angular-devkit/build-angular:application)
- Bootstrap CSS and JS should be loaded via angular.json styles/scripts arrays, not CDN
- The project name is "angular5-tutorials"
- Source is in the src/ folder
```

---

## 4. Install Dependencies

### Manual

```powershell
# Install all packages
npm install

# If you get allow-scripts warnings, approve each package:
npm approve-scripts esbuild @parcel/watcher lmdb msgpackr-extract

# Verify install
npm list --depth=0
```

### AI Prompt

```
Run npm install for this Angular 19 project and handle any approval prompts for
install scripts from esbuild, @parcel/watcher, lmdb, and msgpackr-extract.
Show me the final npm list --depth=0 output.
```

---

## 5. Migrate Source Code

This is the largest step. The following files all needed changes.

### 5a. Remove CDN Scripts from index.html

**Problem:** `index.html` loaded jQuery (twice!), Bootstrap, Popper.js, and SweetAlert from CDN.  
**Fix:** Remove all `<script>` and Bootstrap `<link>` CDN tags. Bootstrap is now in `angular.json`.

**Manual: Edit `src/index.html`**

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Angular5Tutorials</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/x-icon" href="favicon.ico">
</head>
<body>
  <app-root></app-root>
</body>
</html>
```

### 5b. Add apiUrl to environments

**Manual: Edit `src/environments/environment.ts`**

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:62952/api'
};
```

**Manual: Edit `src/environments/environment.prod.ts`**

```typescript
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com/api'
};
```

### 5c. Update HttpManager

**Problem:** Hardcoded API URL. Uses `.toPromise()` which is deprecated in RxJS 7.  
**Fix:** Read URL from `environment.apiUrl`. Replace `.toPromise()` with `firstValueFrom()`.

**Manual: Replace `src/providers/HttpManager.module.ts`**

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class HttpManagerProvider {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  POST(requestmodel: unknown, path: string): Promise<unknown> {
    return firstValueFrom(this.http.post(this.baseUrl + path, requestmodel));
  }

  GET(path: string): Promise<unknown> {
    return firstValueFrom(this.http.get(this.baseUrl + path));
  }

  PUT(requestmodel: unknown, path: string): Promise<unknown> {
    return firstValueFrom(this.http.put(this.baseUrl + path, requestmodel));
  }

  DELETE(path: string): Promise<unknown> {
    return firstValueFrom(this.http.delete(this.baseUrl + path));
  }
}
```

### 5d. Update GlobalManager

**Problem:** Used `declare var swal: any` (CDN SweetAlert). Injected HttpClient directly.  
**Fix:** Import SweetAlert2 from npm. Remove HttpClient injection.

**Manual: Edit `src/providers/GlobalManager.module.ts`**

- Remove: `declare var swal: any;`
- Add: `import Swal from 'sweetalert2';`
- Replace all `swal(...)` calls with `Swal.fire(...)`
- Remove `HttpClient` from constructor

### 5e. Update ValidationManager

**Problem:** Two broken regex literals.

```typescript
// BROKEN — \d doesn't escape inside double-quoted string
number_check(): ValidatorFn {
  return (control) => new RegExp("^(\d+)$").test(control.value) ? null : { number_check: true };
}

// BROKEN — {2,3}+ is possessive quantifier, invalid in JavaScript
URL_check(): ValidatorFn {
  return (control) => /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,3}+)\/([a-z\d-]+)/.test(...)
}
```

**Fix:**

```typescript
// FIXED
number_check(): ValidatorFn {
  return (control) => /^(\d+)$/.test(control.value) ? null : { number_check: true };
}

// FIXED
URL_check(): ValidatorFn {
  return (control) => /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,3})\/([a-z\d-]+)/.test(...)
}
```

### 5f. Add TypeScript Models

**Manual: Create `src/models/user.model.ts`**

```typescript
export interface User {
  UserID: number | string;
  UserName: string;
  MobileNo: string;
  EmailAddress: string;
  Address: string;
  IsActive?: number;
}

export interface ApiResponse<T> {
  statusCode: number;
  response: T;
  error?: { response: string };
}

export interface LoginResponse {
  UserID: string;
  UserName: string;
}
```

### 5g. Add Auth Guard

**Manual: Create `src/guards/auth.guard.ts`**

```typescript
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import Swal from 'sweetalert2';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const userId = localStorage.getItem('UserID');
  if (!userId) {
    Swal.fire({ title: 'Session Expired', text: 'Please log in.', icon: 'warning' })
      .then(() => router.navigate(['/login']));
    return false;
  }
  return true;
};
```

**Manual: Update `src/providers/RoutingManager.module.ts`** — add `canActivate: [authGuard]` to protected routes.

### 5h. Update AppModule

**Problem:** `HttpClientModule` is deprecated in Angular 19.  
**Fix:** Use `provideHttpClient()` in the `providers` array instead.

**Manual: Edit `src/app/app.module.ts`**

```typescript
import { provideHttpClient } from '@angular/common/http';

@NgModule({
  // Remove HttpClientModule from imports array
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    RoutingManagerModule,
  ],
  providers: [
    provideHttpClient(),  // Add this
  ],
})
export class AppModule {}
```

### 5i. Fix All 15 Components — Angular 19 Breaking Change

> **Critical:** Angular 19 changed the default for components to `standalone: true`. All existing NgModule-declared components must explicitly set `standalone: false` or the compiler errors with *"Component X is standalone, cannot be declared in NgModule"*.

**Manual: Add `standalone: false` to every `@Component` decorator**

```typescript
@Component({
  standalone: false,   // ← Add this line to ALL 15 components
  selector: 'app-...',
  templateUrl: './....component.html',
  styleUrls: ['./....component.css']
})
```

Components to update:
- `src/app/app.component.ts`
- `src/pages/About/About.component.ts`
- `src/pages/Account/Account.component.ts`
- `src/pages/ChangePassword/ChangePassword.component.ts`
- `src/pages/Contact/Contact.component.ts`
- `src/pages/Design/Design.component.ts`
- `src/pages/Docs/Docs.component.ts`
- `src/pages/ForgotPassword/ForgotPassword.component.ts`
- `src/pages/Header/Header.component.ts`
- `src/pages/Home/Home.component.ts`
- `src/pages/Information/Information.component.ts`
- `src/pages/Login/Login.component.ts`
- `src/pages/NewPassword/NewPassword.component.ts`
- `src/pages/Profile/Profile.component.ts`
- `src/pages/ProfileActivation/ProfileActivation.component.ts`
- `src/pages/Registration/Registration.component.ts`

### 5j. Replace SweetAlert 1.x with SweetAlert2 in All Components

**In every component that shows an alert:**

```typescript
// REMOVE this line:
declare var swal: any;

// ADD this import:
import Swal from 'sweetalert2';

// REPLACE all swal() calls (SweetAlert 1.x API):
swal('Success', 'User registered!', 'success');

// WITH Swal.fire() (SweetAlert2 API):
Swal.fire('Success', 'User registered!', 'success');

// For object-style calls:
swal({ title: 'Error', text: 'Something went wrong', type: 'error' });
// Becomes:
Swal.fire({ title: 'Error', text: 'Something went wrong', icon: 'error' });
// Note: 'type' → 'icon' in SweetAlert2
```

### 5k. Fix Template: Escape @ Symbol

**Problem:** Angular 17+ reserves `@` as the control flow block prefix. Any `@` in a template is interpreted as a block.

```html
<!-- BROKEN in Angular 17+ templates -->
<a href="...">bootstrap@3.3.7</a>

<!-- FIXED -->
<a href="...">bootstrap&#64;3.3.7</a>
```

### 5l. Fix Method Signatures

**Problem:** Templates call methods with form arguments, but TypeScript methods had no parameters.

```typescript
// Template calls:
(ngSubmit)="fnlogin(loginForm)"
(ngSubmit)="fnregistration(registrationForm)"

// BROKEN — TypeScript method signature:
fnlogin(): void { ... }

// FIXED — accept optional unused param:
fnlogin(_form?: unknown): void { ... }
```

Methods that needed this fix:
- `fnlogin(_form?: unknown)`
- `fnregistration(_form?: unknown)`
- `fnforgotpassword(_form?: unknown)`
- `fnchangepassword(_form?: unknown)`
- `fnCreateNewPassword(_form?: unknown)`
- `fnProfileUpdate(_form?: unknown)`

### AI Prompt (for entire step 5)

```
This Angular 5 project needs to be migrated to Angular 19. Please make all necessary changes:

1. src/index.html — Remove ALL CDN script and link tags (jQuery, Bootstrap, Popper, SweetAlert). Keep only base href and meta tags.

2. src/environments/environment.ts — Add apiUrl: 'http://localhost:62952/api'

3. src/providers/HttpManager.module.ts — Replace .toPromise() with firstValueFrom() from rxjs. Read base URL from environment.apiUrl.

4. src/providers/GlobalManager.module.ts — Remove 'declare var swal: any'. Add 'import Swal from sweetalert2'. Replace all swal() with Swal.fire(). Remove HttpClient injection.

5. src/providers/ValidationManager.module.ts — Fix regex: change new RegExp("^(\d+)$") to /^(\d+)$/. Fix {2,3}+ to {2,3}. Add ValidatorFn return types.

6. src/models/user.model.ts — Create new file with User, ApiResponse<T>, and LoginResponse interfaces.

7. src/guards/auth.guard.ts — Create functional CanActivateFn that checks localStorage for UserID.

8. src/providers/RoutingManager.module.ts — Add canActivate: [authGuard] to protected routes.

9. src/app/app.module.ts — Remove HttpClientModule from imports. Add provideHttpClient() to providers.

10. ALL 15 component .ts files in src/pages/ and src/app/ — Add standalone: false to @Component decorator. Replace declare var swal with import Swal from sweetalert2. Replace swal() calls with Swal.fire(). Change 'type' to 'icon' in SweetAlert2 object calls.

11. src/pages/Design/Design.component.html — Replace @ in bootstrap@3.3.7 with &#64;

12. Any template method signature mismatches where template passes a form argument but TypeScript method takes no params — add _form?: unknown parameter.
```

---

## 6. Fix Build Errors

After making all the changes above, run `ng build` and fix remaining errors.

### Error: Component is standalone, cannot be declared in NgModule

```
Error: Component LoginComponent is standalone, and cannot be declared in NgModule...
```

**Fix:** Add `standalone: false` to the `@Component` decorator of the affected component.

### Error: `productJsonList` not initialized

```
Error: Property 'productJsonList' has no initializer
```

**Fix:** Change `productJsonList: string[]` to `productJsonList: unknown[] = []`

### Error: `Unexpected character "@"`

```
Error: Parser Error: Unexpected character "@" at column 22
```

**Fix:** Replace `@` in templates with `&#64;` (HTML entity for @).

### Error: Method arity mismatch

```
Error: Expected 0 arguments, but got 1
```

**Fix:** Add `_form?: unknown` parameter to the method.

### Error: GPG signing failure (Windows git)

```
error: gpg failed to sign the data
```

**Fix:** Either configure GPG signing or disable it for a commit:

```bash
git -c commit.gpgsign=false commit -m "your message"

# Or disable globally:
git config commit.gpgsign false
```

### AI Prompt

```
Run ng build and fix all TypeScript and template compilation errors.
Common errors to expect:
- "Component X is standalone, cannot be declared in NgModule" → add standalone: false
- Regex errors in ValidationManager → fix as described
- Method arity mismatches → add _form?: unknown parameters
- Bootstrap CSS not applied → check angular.json styles array includes bootstrap path
Fix each error and rebuild until ng build succeeds with no errors.
```

---

## 7. Package Version Reference

Current installed versions (as of 2026-07-01) and why each version was chosen:

| Package | Installed | Latest | Pin? | Reason |
|---|---|---|---|---|
| `@angular/core` | 19.2.x | 22.x | No (19 intentional) | Stable LTS-adjacent; 20/21/22 are too new |
| `@angular/cli` | 19.2.x | 22.x | No (19 intentional) | Matches core version |
| `@angular-devkit/build-angular` | 19.2.x | 22.x | No (19 intentional) | Matches CLI version |
| `bootstrap` | **4.6.2** | 5.3.x | **YES — do not upgrade** | Templates use panel, jumbotron, btn-default; all removed in Bootstrap 5 |
| `rxjs` | 7.8.x | 7.8.x | No | Angular 19 compatible |
| `zone.js` | 0.15.x | 0.15.x | No | Angular 19 compatible |
| `sweetalert2` | 11.x | 11.x | No | Replaced SweetAlert 1.x CDN |
| `typescript` | **5.6.x** | 6.x | **YES — do not upgrade** | Angular 19 requires ~5.6; TS 6 is not compatible |
| `tslib` | 2.8.x | 2.x | No | Angular 19 compatible |

### Packages removed from CDN and replaced with npm

| Was (CDN) | Replaced with (npm) |
|---|---|
| `sweetalert@1.1.3` | `sweetalert2@^11` |
| `bootstrap@4.x` CSS | `bootstrap@^4.6.2` via angular.json styles |
| `bootstrap@4.x` JS | `bootstrap@^4.6.2` via angular.json scripts |
| `popper.js@1.14.3` | Removed (Bootstrap 4 bundles it in `bootstrap.bundle.min.js`) |
| `jquery@3.3.1` | Removed (Angular has built-in DOM binding) |
| `jquery@1.12.4` | Removed (duplicate) |

### Packages NOT to upgrade

```
bootstrap — LOCK AT 4.6.2
All templates use Bootstrap 4 classes that do not exist in Bootstrap 5.
Upgrading would break the UI of all 15 pages.

typescript — LOCK AT ~5.6.0
Angular 19 peer dependency is typescript >=5.5.0 <5.8.0.
TypeScript 6 is incompatible with Angular 19.

@angular/* packages — STAY ON 19.x
Upgrading to Angular 20+ would require additional migration work.
Angular 19 → 20 introduced further breaking changes in SSR and build tooling.
```

---

## 8. Known Audit Issues

Running `npm audit` shows vulnerabilities in Angular 19.2.x packages. These are **known issues** in Angular 19.2.25 and earlier:

| Vulnerability | Severity | Package | Fix |
|---|---|---|---|
| DoS via Date Formatting | High | `@angular/common <=19.2.25` | Upgrade to Angular 20+ |
| Cache poisoning | High | `@angular/common <=19.2.25` | Upgrade to Angular 20+ |
| XSS via property binding | Moderate | `@angular/compiler <=19.2.25` | Upgrade to Angular 20+ |
| DOM Clobbering | High | `@angular/core <=19.2.25` | Upgrade to Angular 20+ |

**`npm audit fix` will NOT help** — it wants to install Angular 22 which is a breaking change.

**Decision:** Stay on Angular 19.2.x for this tutorial project. The vulnerabilities are in the framework itself, not in project code, and require full framework upgrade to resolve.

**If you need to fix the audit issues:**

```bash
# WARNING: This upgrades to Angular 22, which is a major breaking change
# Do NOT run this without reading the Angular 20, 21, 22 migration guides first
npm audit fix --force
```

---

## 9. Verify the Build

### Manual

```powershell
# Development build with source maps
ng build --configuration development

# Production build
ng build

# Start dev server
ng serve
# Open http://localhost:4200 in browser

# Check installed packages
npm list --depth=0
```

### Expected output from `ng build`

```
Application bundle generation complete.
✓ Browser application bundle generation complete.

Initial chunk files | Names         | Size
main.js             | main          | ~450 kB
polyfills.js        | polyfills     | ~35 kB
styles.css          | styles        | ~150 kB (Bootstrap CSS included)

Application bundle generation complete. [X.XXX seconds]
```

### AI Prompt

```
Run ng build for this Angular 19 project. If there are build errors, fix them.
After a successful build, run ng serve and tell me what URL to open to verify
the app is running. Check that Bootstrap CSS is applied correctly by inspecting
whether Bootstrap classes like navbar, btn, etc. are styled.
```

---

## Appendix: Files Created or Modified

### New files created

| File | Purpose |
|---|---|
| `package.json` | npm dependencies |
| `angular.json` | Angular CLI configuration |
| `tsconfig.json` | TypeScript configuration |
| `tsconfig.app.json` | App-specific TS config |
| `tsconfig.spec.json` | Test-specific TS config |
| `src/guards/auth.guard.ts` | Route protection guard |
| `src/models/user.model.ts` | TypeScript interfaces |
| `CLAUDE.md` | Project reference for AI |
| `UPGRADE-ROADMAP.md` | Quick upgrade overview |
| `docs/COMPLETE-UPGRADE-GUIDE.md` | This document |

### Modified files

| File | Change |
|---|---|
| `src/index.html` | Removed all CDN scripts |
| `src/main.ts` | Added error handler |
| `src/polyfills.ts` | Simplified (zone.js now in angular.json) |
| `src/environments/environment.ts` | Added apiUrl |
| `src/environments/environment.prod.ts` | Added apiUrl |
| `src/app/app.module.ts` | provideHttpClient(), removed HttpClientModule |
| `src/app/app.component.ts` | Added standalone: false |
| `src/providers/HttpManager.module.ts` | firstValueFrom(), environment.apiUrl |
| `src/providers/GlobalManager.module.ts` | SweetAlert2, removed HttpClient injection |
| `src/providers/ValidationManager.module.ts` | Fixed regex, typed return values |
| `src/providers/RoutingManager.module.ts` | Added authGuard to protected routes |
| All 15 page components | standalone: false, SweetAlert2, typed APIs |
| `src/pages/Design/Design.component.html` | Escaped @ as &#64; |
| `src/pages/Docs/Docs.component.html` | Replaced jQuery toggle with Angular binding |

---

*Generated from a live upgrade session. All commands were executed and verified on Windows 11 with Node.js 24.x and Angular CLI 19.x.*
