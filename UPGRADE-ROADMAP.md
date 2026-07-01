# Angular-5-to-19-Migration-with-ClaudeCode — Upgrade Roadmap

> **Goal:** Upgrade this project from Angular 5 (EOL 2018) to Angular 19 without breaking existing features.  
> **Audience:** Any developer picking up this repo — no prior Angular upgrade experience needed.  
> **Strategy:** Incremental major-version steps. Never skip a major version.  
> **AI-assisted:** This upgrade was completed using Claude Code. See [docs/COMPLETE-UPGRADE-GUIDE.md](docs/COMPLETE-UPGRADE-GUIDE.md) for the full guide including Claude Code prompts.

---

## Quick Navigation

| Step | From → To | Document | Effort |
|------|-----------|----------|--------|
| 0 | Pre-flight checks | [docs/step-00-preflight.md](docs/step-00-preflight.md) | 1–2 hrs |
| 1 | Angular 5 → 6 | [docs/step-01-angular5-to-6.md](docs/step-01-angular5-to-6.md) | 2–4 hrs |
| 2 | Angular 6 → 8 | [docs/step-02-angular6-to-8.md](docs/step-02-angular6-to-8.md) | 2–3 hrs |
| 3 | Angular 8 → 12 | [docs/step-03-angular8-to-12.md](docs/step-03-angular8-to-12.md) | 3–5 hrs |
| 4 | Angular 12 → 19 | [docs/step-04-angular12-to-19.md](docs/step-04-angular12-to-19.md) | 4–6 hrs |
| 5 | Code improvements | [docs/step-05-code-improvements.md](docs/step-05-code-improvements.md) | 4–8 hrs |

**Total estimated effort:** 16–28 hours for one developer.

---

## Why Incremental?

Angular's `ng update` tool applies migration schematics. Each major version's schematics only know how to migrate from the **previous** major version. Skipping versions leaves migrations un-run and causes compilation failures or silent runtime bugs that are very hard to debug.

```
Angular 5 ──► 6 ──► 7 ──► 8 ──► 9 ──► 10 ──► 11 ──► 12 ──► 13 ──► 14 ──► 15 ──► 16 ──► 17 ──► 18 ──► 19
             ↑ RxJS 6   ↑ Ivy opt-in          ↑ Ivy default           ↑ Standalone APIs        ↑ Signals
```

---

## Current State (Angular 5)

| Item | Value | Problem |
|------|-------|---------|
| Angular | 5.x | EOL since April 2018 — no security fixes |
| TypeScript | 2.4.x | EOL — missing modern type features |
| RxJS | 5.x | Incompatible with Angular 6+ |
| jQuery | 3.3.1 + 1.12.4 (both loaded!) | Anti-pattern in Angular, doubles HTTP |
| SweetAlert | 1.1.3 | Unmaintained since 2016 |
| Bootstrap | 4.x (CDN) | Not tree-shaken |
| `package.json` | Missing from repo | Repo is not reproducible |
| Unit tests | 0 files | No regression safety net |

---

## Golden Rules

1. **One major version at a time.** Complete, commit, verify before moving to the next.
2. **Commit after every step.** If something breaks, you can `git bisect` back.
3. **Run `ng serve` and smoke-test after every step** — login, registration, profile, logout.
4. **Read the official guide** at https://update.angular.io/ — select your current and target version for the exact checklist.
5. **Back up your `node_modules`-free project** before starting (zip the `src/` folder).

---

## Target State (Angular 19)

| Item | Target Value |
|------|-------------|
| Angular | 19.x |
| TypeScript | 5.5+ |
| RxJS | 7.x |
| Node.js | 20.x LTS |
| npm | 10.x |
| Bootstrap | 4.6.2 (via npm, pinned — templates use Bootstrap 4-only classes) |
| jQuery | Removed |
| SweetAlert | SweetAlert2 via npm |
| Auth guard | `CanActivateFn` (functional guard) |
| HTTP | `HttpInterceptorFn` |
| Components | Standalone (optional) |
| Tests | Jasmine + Karma unit tests |

---

## Before You Start

```bash
# Verify your current environment
node --version   # should be 8.x for Angular 5
npm --version
ng version       # should show Angular CLI 1.x / Angular 5.x

# Create a safety branch
git checkout -b upgrade/angular-v6
```

Official Angular update helper: **https://update.angular.io/**

---

## Step Index

- **[Step 0 — Pre-flight](docs/step-00-preflight.md):** Restore missing `package.json`, lock current state, set up git branching strategy.
- **[Step 1 — Angular 5→6](docs/step-01-angular5-to-6.md):** RxJS 6 migration, `.angular-cli.json` → `angular.json`, Angular CLI 6.
- **[Step 2 — Angular 6→8](docs/step-02-angular6-to-8.md):** TypeScript 3.4, differential loading, Ivy opt-in.
- **[Step 3 — Angular 8→12](docs/step-03-angular8-to-12.md):** Ivy mandatory, remove `entryComponents`, Webpack 5.
- **[Step 4 — Angular 12→19](docs/step-04-angular12-to-19.md):** Standalone APIs, Signals, ESBuild, strict TypeScript, functional guards.
- **[Step 5 — Code Improvements](docs/step-05-code-improvements.md):** Remove jQuery, replace SweetAlert, add `HttpInterceptor`, `AuthGuard`, unit tests.
