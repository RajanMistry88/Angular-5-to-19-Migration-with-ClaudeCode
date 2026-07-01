# Angular-5-to-19-Migration-with-ClaudeCode

**Step-by-step migration of an Angular 5 CRUD app to Angular 19, with full upgrade guide, commands, and AI prompts.**

This project was originally built with Angular 5, Bootstrap 4, and an ASP.NET WebAPI backend. It has been fully upgraded to Angular 19 using Claude Code (AI-assisted development). Everything is documented so anyone can follow the same path — manually or with AI.

---

## What's in This Repo

| Area | Details |
|------|---------|
| **App** | CRUD operations — Registration, Login, Profile, Password, Account |
| **Backend** | ASP.NET WebAPI (.NET Framework) on port 62952 |
| **Database** | SQL Server 2014 |
| **From** | Angular 5, TypeScript 2.4, SweetAlert 1.x, jQuery (CDN) |
| **To** | Angular 19, TypeScript 5.6, SweetAlert2 (npm), Bootstrap 4.6 (npm) |

---

## Upgrade Guides

| Document | Description |
|----------|-------------|
| [docs/COMPLETE-UPGRADE-GUIDE.md](docs/COMPLETE-UPGRADE-GUIDE.md) | **Start here** — full guide with manual commands + Claude Code AI prompts |
| [UPGRADE-ROADMAP.md](UPGRADE-ROADMAP.md) | Overview, strategy, and version-by-version targets |
| [docs/step-00-preflight.md](docs/step-00-preflight.md) | Restore missing files, baseline setup |
| [docs/step-01-angular5-to-6.md](docs/step-01-angular5-to-6.md) | RxJS 6, Angular CLI 6 |
| [docs/step-02-angular6-to-8.md](docs/step-02-angular6-to-8.md) | TypeScript 3.4, differential loading, Ivy opt-in |
| [docs/step-03-angular8-to-12.md](docs/step-03-angular8-to-12.md) | Ivy default, strict mode, Webpack 5 |
| [docs/step-04-angular12-to-19.md](docs/step-04-angular12-to-19.md) | Standalone APIs, Signals, esbuild, Angular 19 |
| [docs/step-05-code-improvements.md](docs/step-05-code-improvements.md) | Remove jQuery, AuthGuard, HttpInterceptor, tests |
| [CLAUDE.md](CLAUDE.md) | Full project reference for AI-assisted development |

---

## Quick Start (Angular 19)

```bash
# Requirements: Node.js 18+ and Angular CLI 19
node -v        # v18.x or higher
npm install -g @angular/cli@19

# Clone and run
git clone https://github.com/RajanMistry88/Angular-5-to-19-Migration-with-ClaudeCode.git
cd Angular-5-to-19-Migration-with-ClaudeCode
npm install
ng serve
# Open http://localhost:4200
```

> **Backend required:** The ASP.NET WebAPI must be running at `http://localhost:62952/api` for data features to work.

---

## Environment Setup (Full Stack)

**Step 1:** Download and restore the SQL Server database backup.
- File: `MvcTutorial >> DataBase >> MvcTutorial.bak`
- Script: `MvcTutorialscript.sql`
- Database guide: [Asp.Net-Mvc-Tutorials README](https://github.com/RajanMistry88/Asp.Net-Mvc-Tutorials)

> **Note:** This is a shared database across projects. An account created in the MVC app can be used to log in to this Angular app.

**Step 2:** Download and configure the WebAPI backend.
- Repo: [Asp.Net-Mvc-WebAPI-Tutorials](https://github.com/RajanMistry88/Asp.Net-Mvc-WebAPI-Tutorials)
- Default port: `62952`

**Step 3:** Run this Angular app.
```bash
npm install
ng serve
```

If your WebAPI runs on a different port, update `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:YOUR_PORT/api'
};
```

---

## Features Covered

- Routing, HttpClient, Reactive Form Validation
- SweetAlert2 dialogs
- Session management via localStorage
- Auth guard (functional `CanActivateFn`)
- User Registration (Insert)
- Login / Logout (Authentication & Session)
- Forgot Password (Authenticate + Update)
- Profile Activation (Mobile + Password verify)
- Profile Update (Edit + Update)
- Change Password
- Account Delete / Deactivate

---

## Tech Stack (Angular 19)

| Technology | Version | Notes |
|---|---|---|
| Angular | 19.2.x | Upgraded from 5.x |
| TypeScript | 5.6.x | Do not upgrade to 6.x (incompatible with Angular 19) |
| RxJS | 7.8.x | Upgraded from 5.x |
| Bootstrap | 4.6.2 | Pinned — templates use Bootstrap 4-only classes |
| SweetAlert2 | 11.x | Replaced SweetAlert 1.x CDN |
| zone.js | 0.15.x | Angular 19 compatible |
| Node.js | 18+ | Required (20 or 24 LTS recommended) |

---

## AI-Assisted Upgrade

This project was upgraded using **Claude Code** by Anthropic. The upgrade guide includes:
- Exact shell commands for each step
- Claude Code AI prompts you can paste directly to replicate the migration

See [docs/COMPLETE-UPGRADE-GUIDE.md](docs/COMPLETE-UPGRADE-GUIDE.md) for the full walkthrough.
