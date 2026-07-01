# Step 0 — Pre-flight Checks

> Complete this before touching any Angular version. This step makes the repo reproducible and sets up a safe branching strategy.

---

## 0.1 — Understand What Is Missing

This repo was committed **without** `package.json` or `angular.json`. That means:
- Anyone who clones it cannot run `npm install`.
- `ng update` cannot work without `package.json`.

You need to **reconstruct** these files first.

---

## 0.2 — Reconstruct `package.json`

Create the file at the project root (same level as `src/`):

```json
{
  "name": "angular5-tutorials",
  "version": "1.0.0",
  "description": "Angular 5 tutorial project with CRUD operations and ASP.NET WebAPI backend",
  "scripts": {
    "ng": "ng",
    "start": "ng serve",
    "build": "ng build",
    "test": "ng test",
    "lint": "ng lint",
    "e2e": "ng e2e"
  },
  "private": true,
  "dependencies": {
    "@angular/animations": "^5.2.0",
    "@angular/common": "^5.2.0",
    "@angular/compiler": "^5.2.0",
    "@angular/core": "^5.2.0",
    "@angular/forms": "^5.2.0",
    "@angular/http": "^5.2.0",
    "@angular/platform-browser": "^5.2.0",
    "@angular/platform-browser-dynamic": "^5.2.0",
    "@angular/router": "^5.2.0",
    "core-js": "^2.4.1",
    "rxjs": "^5.5.6",
    "zone.js": "^0.8.19"
  },
  "devDependencies": {
    "@angular/cli": "^1.7.4",
    "@angular/compiler-cli": "^5.2.0",
    "@angular/language-service": "^5.2.0",
    "@types/jasmine": "~2.8.3",
    "@types/jasminewd2": "~2.0.2",
    "@types/node": "~6.0.60",
    "codelyzer": "^4.0.1",
    "jasmine-core": "~2.8.0",
    "jasmine-spec-reporter": "~4.2.1",
    "karma": "~2.0.0",
    "karma-chrome-launcher": "~2.2.0",
    "karma-coverage-istanbul-reporter": "^1.2.1",
    "karma-jasmine": "~1.1.0",
    "karma-jasmine-html-reporter": "^0.2.2",
    "protractor": "~5.1.2",
    "ts-node": "~4.1.0",
    "tslint": "~5.9.1",
    "typescript": "~2.5.3"
  }
}
```

---

## 0.3 — Reconstruct `.angular-cli.json`

Create at the project root:

```json
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "project": {
    "name": "angular5-tutorials"
  },
  "apps": [
    {
      "root": "src",
      "outDir": "dist",
      "assets": [
        "assets",
        "favicon.ico"
      ],
      "index": "index.html",
      "main": "main.ts",
      "polyfills": "polyfills.ts",
      "test": "test.ts",
      "tsconfig": "tsconfig.app.json",
      "testTsconfig": "tsconfig.spec.json",
      "prefix": "app",
      "styles": [
        "styles.css"
      ],
      "scripts": [],
      "environmentSource": "environments/environment.ts",
      "environments": {
        "dev": "environments/environment.ts",
        "prod": "environments/environment.prod.ts"
      }
    }
  ],
  "e2e": {
    "protractor": {
      "config": "./protractor.conf.js"
    }
  },
  "lint": [
    {
      "project": "src/tsconfig.app.json",
      "exclude": "**/node_modules/**"
    },
    {
      "project": "src/tsconfig.spec.json",
      "exclude": "**/node_modules/**"
    }
  ],
  "test": {
    "karma": {
      "config": "./karma.conf.js"
    }
  },
  "defaults": {
    "styleExt": "css",
    "component": {}
  }
}
```

---

## 0.4 — Reconstruct Root `tsconfig.json`

The `src/tsconfig.app.json` references `../tsconfig.json`. Create it at the project root:

```json
{
  "compileOnSave": false,
  "compilerOptions": {
    "outDir": "./dist/out-tsc",
    "sourceMap": true,
    "declaration": false,
    "moduleResolution": "node",
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true,
    "target": "es5",
    "typeRoots": [
      "node_modules/@types"
    ],
    "lib": [
      "es2017",
      "dom"
    ]
  }
}
```

---

## 0.5 — Install Node.js 8.x

Angular 5 requires Node 8.x. If you have a newer Node, use [nvm-windows](https://github.com/coreybutler/nvm-windows):

```bash
# Install nvm-windows first, then:
nvm install 8.17.0
nvm use 8.17.0
node --version   # v8.17.0
```

---

## 0.6 — Install Angular CLI 1.x

```bash
npm install -g @angular/cli@1.7.4
ng version
# Angular CLI: 1.7.4
# Angular: 5.2.x
```

---

## 0.7 — Install Dependencies

```bash
npm install
ng serve
```

Open http://localhost:4200 and verify:
- [ ] App loads without console errors
- [ ] Navigation works (login page, registration page)
- [ ] No red text in the browser console

---

## 0.8 — Fix the Duplicate jQuery Issue

`index.html` currently loads jQuery **twice** — once slim (3.3.1) and once full (1.12.4). This causes conflicts. Remove the older one:

In `src/index.html`, delete this line:
```html
<!-- DELETE THIS LINE -->
<script src="https://ajax.googleapis.com/ajax/libs/jquery/1.12.4/jquery.min.js"></script>
```

Keep only the jQuery 3.3.1 slim version.

---

## 0.9 — Commit the Baseline

```bash
git add package.json .angular-cli.json tsconfig.json src/index.html
git commit -m "chore: add missing package.json, angular-cli.json, tsconfig.json; fix duplicate jQuery"
```

---

## 0.10 — Set Up Branching Strategy

Use one branch per major version upgrade. Never upgrade on `master` directly.

```
master
  └── upgrade/angular-v6      ← Step 1
        └── upgrade/angular-v8     ← Step 2
              └── upgrade/angular-v12    ← Step 3
                    └── upgrade/angular-v19    ← Step 4
```

```bash
git checkout -b upgrade/angular-v6
```

---

## Checklist Before Proceeding

- [ ] `package.json` committed to repo
- [ ] `.angular-cli.json` committed to repo
- [ ] `tsconfig.json` (root) committed to repo
- [ ] `npm install` completes without errors
- [ ] `ng serve` starts and app loads at localhost:4200
- [ ] Duplicate jQuery line removed from `index.html`
- [ ] Baseline committed on `master`
- [ ] `upgrade/angular-v6` branch created

**Next:** [Step 1 — Angular 5 → 6](step-01-angular5-to-6.md)
