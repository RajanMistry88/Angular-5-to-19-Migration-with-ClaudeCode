# Step 5 — Code Improvements

> **Branch:** `improvement/` branches off `upgrade/angular-v19`  
> **Estimated time:** 4–8 hours  
> Each improvement is independent — pick and choose the order.

---

## Overview

These improvements modernize the codebase beyond just the Angular version. Each section is self-contained and can be done as a separate pull request.

| Improvement | Priority | Effort |
|------------|----------|--------|
| [5.1 Move API URL to environment](#51--move-api-url-to-environment) | High | 15 min |
| [5.2 Remove jQuery](#52--remove-jquery) | High | 1–2 hrs |
| [5.3 Replace SweetAlert 1.x](#53--replace-sweetalert-1x-with-sweetalert2) | High | 1 hr |
| [5.4 Add `AuthGuard`](#54--add-authguard) | High | 30 min |
| [5.5 Replace `HttpManager` with `HttpInterceptor`](#55--replace-httpmanager-with-httpinterceptor) | Medium | 1–2 hrs |
| [5.6 Rename services from `*.module.ts`](#56--rename-services-from-modulets) | Medium | 30 min |
| [5.7 Add TypeScript interfaces](#57--add-typescript-interfaces) | Medium | 1 hr |
| [5.8 Add unit tests](#58--add-unit-tests) | Medium | 2–3 hrs |
| [5.9 Move Bootstrap to npm](#59--move-bootstrap-to-npm) | Low | 30 min |
| [5.10 Add ESLint](#510--add-eslint) | Low | 30 min |

---

## 5.1 — Move API URL to Environment

**Problem:** `http://localhost:62952/api` is hardcoded in `HttpManager.module.ts:8`. Different environments (dev, staging, prod) need different URLs.

**Fix `src/environments/environment.ts`:**
```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:62952/api'
};
```

**Fix `src/environments/environment.prod.ts`:**
```ts
export const environment = {
  production: true,
  apiUrl: 'https://your-production-api.com/api'   // ← update with real URL
};
```

**Fix `src/providers/HttpManager.module.ts`:**
```ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';

@Injectable({ providedIn: 'root' })
export class HttpManagerProvider {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  POST(requestmodel: unknown, path: string): Promise<unknown> {
    return this.http.post(this.baseUrl + path, requestmodel).toPromise();
  }

  GET(path: string): Promise<unknown> {
    return this.http.get(this.baseUrl + path).toPromise();
  }

  PUT(requestmodel: unknown, path: string): Promise<unknown> {
    return this.http.put(this.baseUrl + path, requestmodel).toPromise();
  }

  DELETE(path: string): Promise<unknown> {
    return this.http.delete(this.baseUrl + path).toPromise();
  }
}
```

**Also remove:**
- The `console.log('Hello HttpManagerProvider Provider')` line — debug logs don't belong in production code.

---

## 5.2 — Remove jQuery

**Problem:** jQuery is loaded twice (versions 1.12.4 AND 3.3.1 in `index.html`), adds ~87 KB, and is an anti-pattern in Angular.

**Step 1 — Search for all jQuery usage:**
```bash
grep -r "\$(" src/ --include="*.ts"
grep -r "jQuery" src/ --include="*.ts"
```

**Step 2 — Replace DOM manipulation with Angular equivalents:**

| jQuery | Angular Equivalent |
|--------|-------------------|
| `$('#id').hide()` | `[hidden]="true"` or `*ngIf` |
| `$('#id').show()` | `*ngIf="showElement"` |
| `$('#id').addClass('cls')` | `[class.cls]="condition"` |
| `$('#id').val()` | `[(ngModel)]` or `formControl.value` |
| `$.ajax(...)` | `HttpClient` (already used) |

**Step 3 — Remove Bootstrap dependency on jQuery:**

Bootstrap 5 (unlike Bootstrap 4) does NOT require jQuery. If upgrading Bootstrap to v5 (see 5.9), jQuery becomes completely unused.

**Step 4 — Remove from `index.html`:**
```html
<!-- Remove ALL of these: -->
<script src="https://code.jquery.com/jquery-3.3.1.slim.min.js" ...></script>
<script src="https://ajax.googleapis.com/ajax/libs/jquery/1.12.4/jquery.min.js"></script>
```

**Step 5 — Remove from `typings.d.ts`:**
```ts
// Remove jQuery type declaration if present:
// declare var $: any;
```

---

## 5.3 — Replace SweetAlert 1.x with SweetAlert2

**Problem:** SweetAlert 1.1.3 is loaded from CDN, is unmaintained since 2016, and uses a global `swal` variable.

**Step 1 — Install SweetAlert2:**
```bash
npm install sweetalert2
```

**Step 2 — Remove CDN imports from `index.html`:**
```html
<!-- Remove these lines: -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/sweetalert/1.1.3/sweetalert.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/sweetalert/1.1.3/sweetalert.min.js"></script>
```

**Step 3 — Remove `declare var swal` from `GlobalManager.module.ts`:**
```ts
// Remove this line:
declare var swal: any;
```

**Step 4 — Update `GlobalManager.module.ts` to use SweetAlert2:**

```ts
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class GlobalManagerProvider {

  constructor(private router: Router) {}

  fnCheckSession(page: string): void {
    const userId = localStorage.getItem('UserID');
    if (!userId) {
      Swal.fire({
        title: 'Session Expired',
        text: 'Your session has timed out. Please log in again.',
        icon: 'error',
        confirmButtonText: 'Go to Login'
      }).then(() => {
        this.router.navigate(['login']);
      });
    } else {
      this.router.navigate([page]);
    }
  }

  fnClearSession(page: string): void {
    localStorage.clear();
    this.router.navigate([page]);
  }
}
```

**API difference between SweetAlert 1.x and SweetAlert2:**

| SweetAlert 1 | SweetAlert2 |
|---|---|
| `swal({ title, text, icon })` | `Swal.fire({ title, text, icon })` |
| `icon: "error"` | `icon: 'error'` |
| `swal("Title", "Text", "success")` | `Swal.fire('Title', 'Text', 'success')` |
| No `then()` support | Returns a `Promise` — use `.then()` |

Update any page components that call `swal(...)` directly with the same pattern.

---

## 5.4 — Add `AuthGuard`

**Problem:** Session checking is done imperatively inside each component via `GlobalManager.fnCheckSession()`. Pages are accessible by URL even without logging in — the check happens after navigation.

**Create `src/guards/auth.guard.ts`:**

```ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import Swal from 'sweetalert2';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const userId = localStorage.getItem('UserID');

  if (!userId) {
    Swal.fire({
      title: 'Session Expired',
      text: 'Please log in to continue.',
      icon: 'warning'
    });
    router.navigate(['/login']);
    return false;
  }
  return true;
};
```

**Update `src/providers/RoutingManager.module.ts`:**

```ts
import { authGuard } from '../guards/auth.guard';

export const routes: Routes = [
  { path: 'information', component: InformationComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registration', component: RegistrationComponent },
  { path: 'forgotpassword', component: ForgotPasswordComponent },
  { path: 'newpassword/:id', component: NewPasswordComponent },
  // Protected routes — require login:
  { path: 'home', component: HomeComponent, canActivate: [authGuard] },
  { path: 'about', component: AboutComponent, canActivate: [authGuard] },
  { path: 'contact', component: ContactComponent, canActivate: [authGuard] },
  { path: 'docs', component: DocsComponent, canActivate: [authGuard] },
  { path: 'designing', component: DesignComponent, canActivate: [authGuard] },
  { path: 'activeprofile', component: ProfileActivationComponent, canActivate: [authGuard] },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard] },
  { path: 'changepassword', component: ChangePasswordComponent, canActivate: [authGuard] },
  { path: 'account', component: AccountComponent, canActivate: [authGuard] },
];
```

---

## 5.5 — Replace `HttpManager` with `HttpInterceptor`

**Problem:** `HttpManager` is a manual wrapper that:
- Wraps `Observable` in `Promise` (loses cancellation, retry, progress)
- Has no error handling beyond logging
- Has no auth header injection

**Create `src/interceptors/api.interceptor.ts`:**

```ts
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { environment } from '../environments/environment';

export const apiInterceptor: HttpInterceptorFn = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  // Only prefix relative URLs
  const apiReq = req.url.startsWith('http')
    ? req
    : req.clone({ url: environment.apiUrl + req.url });
  return next(apiReq);
};
```

**Register in `app.config.ts` (or `AppModule` providers):**

```ts
// In app.module.ts providers:
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { apiInterceptor } from '../interceptors/api.interceptor';

@NgModule({
  imports: [
    provideHttpClient(withInterceptors([apiInterceptor]))
  ]
})
```

**Update page components** to inject `HttpClient` directly instead of `HttpManagerProvider`:

```ts
// Before
constructor(private http: HttpManagerProvider) {}
this.http.POST(data, '/User/Login')

// After
constructor(private http: HttpClient) {}
this.http.post('/User/Login', data).subscribe(...)
```

---

## 5.6 — Rename Services from `*.module.ts`

**Problem:** `GlobalManager.module.ts`, `HttpManager.module.ts`, and `ValidationManager.module.ts` are `@Injectable` services, not NgModules. The `.module.ts` suffix misleads developers.

**Rename files:**

| Old Name | New Name |
|----------|----------|
| `GlobalManager.module.ts` | `global-manager.service.ts` |
| `HttpManager.module.ts` | `http-manager.service.ts` |
| `ValidationManager.module.ts` | `validation-manager.service.ts` |
| `RoutingManager.module.ts` | `routing.module.ts` |

**Update all import paths** across `app.module.ts` and all page components.

Also update the class names to follow Angular naming convention:

| Old Class | New Class |
|-----------|-----------|
| `GlobalManagerProvider` | `GlobalManagerService` |
| `HttpManagerProvider` | `HttpManagerService` |
| `ValidationManagerProvider` | `ValidationManagerService` |

---

## 5.7 — Add TypeScript Interfaces

**Problem:** All HTTP responses are typed as `any` or `unknown`. Define interfaces for type safety.

**Create `src/models/user.model.ts`:**

```ts
export interface User {
  UserID: number;
  UserName: string;
  Email: string;
  MobileNo: string;
  Address: string;
  IsActive: boolean;
}

export interface ApiResponse<T = unknown> {
  Success: boolean;
  Message: string;
  Data: T;
}

export interface LoginResponse {
  UserID: string;
  Token?: string;
}
```

**Update `HttpManager` or component calls:**

```ts
// Before
POST(requestmodel: unknown, path: string): Promise<unknown>

// After
POST<T>(requestmodel: unknown, path: string): Promise<ApiResponse<T>>
```

---

## 5.8 — Add Unit Tests

**Problem:** Zero test files exist. Without tests, refactoring is risky.

Start with `ValidationManager` — it contains pure functions, making it the easiest to test.

**Create `src/providers/validation-manager.service.spec.ts`:**

```ts
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { ValidationManagerProvider } from './ValidationManager.module';

describe('ValidationManagerProvider', () => {
  let service: ValidationManagerProvider;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ValidationManagerProvider] });
    service = TestBed.inject(ValidationManagerProvider);
  });

  describe('mobileNo_check', () => {
    it('should pass for valid Indian mobile number', () => {
      const control = new FormControl('9876543210');
      const result = service.mobileNo_check()(control);
      expect(result).toBeNull();
    });

    it('should fail for number starting with 5', () => {
      const control = new FormControl('5876543210');
      const result = service.mobileNo_check()(control);
      expect(result).not.toBeNull();
    });

    it('should fail for less than 10 digits', () => {
      const control = new FormControl('98765432');
      const result = service.mobileNo_check()(control);
      expect(result).not.toBeNull();
    });
  });

  describe('email_check', () => {
    it('should pass for valid email', () => {
      const control = new FormControl('test@example.com');
      expect(service.email_check()(control)).toBeNull();
    });

    it('should fail for invalid email', () => {
      const control = new FormControl('not-an-email');
      expect(service.email_check()(control)).not.toBeNull();
    });
  });

  describe('password_check', () => {
    it('should pass for strong password', () => {
      const control = new FormControl('Strong@123');
      expect(service.password_check()(control)).toBeNull();
    });

    it('should fail for weak password', () => {
      const control = new FormControl('weak');
      expect(service.password_check()(control)).not.toBeNull();
    });
  });
});
```

**Run tests:**
```bash
ng test
```

---

## 5.9 — Move Bootstrap to npm

**Problem:** Bootstrap is loaded from CDN — no tree-shaking, no offline support, network dependency.

```bash
npm install bootstrap @popperjs/core
```

**Remove from `src/index.html`** (delete the Bootstrap and Popper CDN `<link>` and `<script>` tags).

**Add to `angular.json`** under `styles` and `scripts`:
```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "src/styles.css"
],
"scripts": [
  "node_modules/@popperjs/core/dist/umd/popper.min.js",
  "node_modules/bootstrap/dist/js/bootstrap.min.js"
]
```

---

## 5.10 — Add ESLint

```bash
ng add @angular-eslint/schematics
```

This adds `.eslintrc.json` and migrates away from TSLint (which is EOL).

```bash
ng lint          # check
ng lint --fix    # auto-fix
```

---

## Final Commit

```bash
git add -A
git commit -m "improvement: remove jQuery, SweetAlert2, AuthGuard, typed HTTP, Bootstrap via npm, ESLint"
```

---

## Summary of All Changes

By the end of Step 5, the project will have:

| Area | Before | After |
|------|--------|-------|
| Angular | 5.x | 19.x |
| TypeScript | 2.4 | 5.5+ |
| RxJS | 5.x | 7.x |
| jQuery | Loaded twice via CDN | Removed |
| Bootstrap | CDN | npm package |
| SweetAlert | 1.1.3 CDN (unmaintained) | SweetAlert2 npm |
| Auth | Imperative check in each component | `AuthGuard` on routes |
| HTTP | Custom wrapper with hardcoded URL | `HttpInterceptor` + env config |
| Services | Named `*.module.ts` | Named `*.service.ts` |
| Types | `any` everywhere | Typed interfaces |
| Tests | 0 files | Validators tested |
| Linting | TSLint (EOL) | ESLint |
