# Angular Complete Roadmap
### From Beginner to Expert

---

# Table of Contents

## 🟢 Beginner Level — Angular Fundamentals

1. [Prerequisites](#1-prerequisites)
2. [What is Angular?](#2-what-is-angular)
3. [Angular Architecture](#3-angular-architecture)
4. [Installation & Setup](#4-installation--setup)
5. [TypeScript Essentials](#5-typescript-essentials)
6. [Components](#6-components)
7. [Templates & Data Binding](#7-templates--data-binding)
8. [Directives](#8-directives)
9. [Pipes](#9-pipes)
10. [Modules (NgModule)](#10-modules-ngmodule)
11. [Services & Dependency Injection](#11-services--dependency-injection)
12. [Beginner Hands-On Checklist](#12-beginner-checklist)

---

## 🔵 Intermediate Level — Building Real Applications

13. [Routing & Navigation](#1-routing--navigation)
14. [Child Routes & Named Router Outlets](#2-child-routes--named-router-outlets)
15. [Query Parameters, Fragments & Navigation Extras](#3-query-parameters-fragments--navigation-extras)
16. [Forms — Template-Driven](#4-forms--template-driven)
17. [Forms — Reactive](#5-forms--reactive)
18. [FormArray & Dynamic Forms](#6-formarray--dynamic-forms)
19. [HTTP Client](#7-http-client)
20. [HTTP Context & Request Metadata](#8-http-context--request-metadata)
21. [RxJS & Observables](#9-rxjs--observables)
22. [Component Communication](#10-component-communication)
23. [Lifecycle Hooks](#11-lifecycle-hooks)
24. [Content Projection (ng-content)](#12-content-projection-ng-content)
25. [ViewChild & ContentChild](#13-viewchild--contentchild)
26. [Custom Pipes](#14-custom-pipes)
27. [Custom Directives](#15-custom-directives)
28. [Environment Configuration](#16-environment-configuration)
29. [Error Handling](#17-error-handling)
30. [Intermediate Hands-On Checklist](#18-intermediate-checklist)

---

## 🟠 Advanced Level — Production & Scale

31. [Standalone Components (Angular 14+)](#1-standalone-components-angular-14)
32. [Signals (Angular 17+)](#2-signals-angular-17)
33. [Signal Inputs, Outputs & Queries (Angular 17.1+)](#3-signal-inputs-outputs--queries-angular-171)
34. [Signals ↔ RxJS Interop (toSignal, toObservable, linkedSignal)](#4-signals--rxjs-interop-tosignal-toobservable-linkedsignal)
35. [Deferrable Views (@defer) (Angular 17+)](#5-deferrable-views-defer-angular-17)
36. [Change Detection Deep Dive](#6-change-detection-deep-dive)
37. [Zoneless Angular (Angular 18+)](#7-zoneless-angular-angular-18)
38. [Lazy Loading & Code Splitting](#8-lazy-loading--code-splitting)
39. [Route Guards & Resolvers](#9-route-guards--resolvers)
40. [Route Preloading Strategies](#10-route-preloading-strategies)
41. [Injection Tokens & Advanced DI](#11-injection-tokens--advanced-di)
42. [APP_INITIALIZER & ENVIRONMENT_INITIALIZER](#12-app_initializer--environment_initializer)
43. [State Management — NgRx Classic](#13-state-management--ngrx-classic)
44. [State Management — @ngrx/signals Store](#14-state-management--ngrxsignals-store)
45. [Angular Material](#15-angular-material)
46. [Angular Animations](#16-angular-animations)
47. [Angular CDK](#17-angular-cdk)
48. [Accessibility (a11y)](#18-accessibility-a11y)
49. [Internationalization (i18n)](#19-internationalization-i18n)
50. [Performance Optimization](#20-performance-optimization)
51. [Bundle Analysis](#21-bundle-analysis)
52. [Testing — Unit & Integration](#22-testing--unit--integration)
53. [Testing — E2E with Playwright](#23-testing--e2e-with-playwright)
54. [Storybook Integration](#24-storybook-integration)
55. [Advanced Checklist](#25-advanced-checklist)

---

## 🔴 Expert Level — Platform Engineering & Scale

56. [Angular Libraries (nx / ng-packagr)](#1-angular-libraries-nx--ng-packagr)
57. [Micro-Frontends](#2-micro-frontends)
58. [Server-Side Rendering (SSR / Angular Universal)](#3-server-side-rendering-ssr--angular-universal)
59. [Hydration (Angular 16+)](#4-hydration-angular-16)
60. [Static Site Generation (SSG)](#5-static-site-generation-ssg)
61. [Analog.js — Angular Meta-Framework](#6-analogjs--angular-meta-framework)
62. [Custom Schematics & Builders](#7-custom-schematics--builders)
63. [Design Systems with Angular](#8-design-systems-with-angular)
64. [Security Best Practices](#9-security-best-practices)
65. [CI/CD for Angular](#10-cicd-for-angular)
66. [Monorepo with Nx](#11-monorepo-with-nx)
67. [Web Workers & Service Workers (PWA)](#12-web-workers--service-workers-pwa)
68. [Angular DevTools & Debugging](#13-angular-devtools--debugging)
69. [Contributing to Angular OSS](#14-contributing-to-angular-oss)
70. [Expert Checklist](#15-expert-checklist)

---

## 🧪 Real-World Projects

71. [Beginner Projects](#beginner-projects)
72. [Intermediate Projects](#intermediate-projects)
73. [Advanced Projects](#advanced-projects)
74. [Expert-Level Projects](#expert-level-projects)

---

## 📚 Learning Resources

75. [Official Documentation](#official-documentation)
76. [Books](#books)
77. [Hands-On Labs](#hands-on-labs)
78. [Video Courses](#video-courses)

---

## 🗺️ Learning Timeline Summary

79. [Complete Learning Path Summary](#-complete-learning-path-summary)

---

## 🟢 Beginner Level

> **Goal:** Understand what Angular is, how it is structured, and how to build basic UI components.
> **Estimated Time:** 3–5 weeks

---

### 1. Prerequisites

Before touching Angular, be comfortable with:

- **HTML & CSS** — semantic markup, box model, Flexbox, Grid
- **JavaScript (ES6+)** — arrow functions, destructuring, modules, Promises, `async/await`
- **TypeScript basics** — types, interfaces, classes, generics (can learn alongside Angular)
- **Command line proficiency** — basic terminal usage, environment variables
- **Node.js & npm** — installing packages, understanding `package.json`
- **Git** — version control, branching, pull requests

---

### 2. What is Angular?

- **Full-featured SPA framework** created and maintained by Google
- Uses **TypeScript** as its primary language
- Follows the **component-based architecture** with a strong opinion on project structure
- First released as AngularJS (2010), completely rewritten as Angular 2+ (2016)
- Current major release: **Angular 17/18** (with standalone components and Signals as first-class features)

#### Why Angular?

| Feature | Benefit |
|---------|---------|
| **Opinionated structure** | Consistent codebases across large teams |
| **TypeScript-first** | Type safety, better IDE support, fewer runtime bugs |
| **Built-in DI system** | Testable, loosely coupled services |
| **Angular CLI** | Scaffolding, builds, testing — all in one tool |
| **RxJS integration** | Powerful reactive programming model |
| **Enterprise adoption** | Large ecosystem, long-term support (LTS) releases |

---

### 3. Angular Architecture

```
Angular Application
┌───────────────────────────────────────────────┐
│  AppModule (or standalone bootstrapApplication)│
│  ┌─────────────────────────────────────────┐  │
│  │  Components (UI + Logic)                │  │
│  │  ┌─────────────────────────────────┐    │  │
│  │  │  Template (HTML + Bindings)     │    │  │
│  │  │  Component Class (TypeScript)   │    │  │
│  │  │  Styles (CSS/SCSS)              │    │  │
│  │  └─────────────────────────────────┘    │  │
│  └─────────────────────────────────────────┘  │
│  Services (Business Logic / HTTP)              │
│  Router (Navigation)                           │
│  Directives & Pipes (DOM & Data Transform)     │
└───────────────────────────────────────────────┘
```

#### Key Building Blocks

| Block | Description |
|-------|-------------|
| **Component** | The fundamental UI building block; owns a template, styles, and logic |
| **Module** | Logical grouping of components, directives, pipes, and services |
| **Service** | Singleton class for shared logic or data access; injected via DI |
| **Directive** | Extends HTML with custom behavior (structural or attribute) |
| **Pipe** | Transforms displayed values in templates |
| **Router** | Maps URL paths to components; enables SPA navigation |
| **Injector** | Hierarchical dependency injection container |

---

### 4. Installation & Setup

```bash
# Install Node.js (v18+ recommended)
node -v   # verify
npm -v    # verify

# Install Angular CLI globally
npm install -g @angular/cli

# Verify CLI installation
ng version

# Create a new Angular project
ng new my-app
# ↳ Prompts: stylesheet format (CSS/SCSS/SASS), SSR (yes/no)

# Navigate into the project
cd my-app

# Start the development server
ng serve --open   # opens http://localhost:4200
```

#### Recommended Project Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── core/             # Singleton services, guards, interceptors
│   │   ├── shared/           # Reusable components, pipes, directives
│   │   ├── features/         # Feature modules / standalone feature folders
│   │   │   └── home/
│   │   │       ├── home.component.ts
│   │   │       ├── home.component.html
│   │   │       └── home.component.scss
│   │   ├── app.component.ts
│   │   ├── app.config.ts     # (standalone) provideRouter, provideHttpClient
│   │   └── app.routes.ts
│   ├── assets/
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.scss
├── angular.json              # CLI workspace config
├── tsconfig.json             # TypeScript config
└── package.json
```

#### Useful CLI Commands

```bash
# Generate a component
ng generate component features/home
ng g c features/home           # shorthand

# Generate a service
ng g s core/services/auth

# Generate other schematics
ng g module features/dashboard --routing
ng g pipe shared/pipes/truncate
ng g directive shared/directives/highlight
ng g guard core/guards/auth

# Build for production
ng build --configuration production

# Run unit tests
ng test

# Run lint
ng lint
```

---

### 5. TypeScript Essentials

Angular is TypeScript-first. Focus on these concepts:

```typescript
// Types & Interfaces
interface User {
  id: number;
  name: string;
  email?: string;   // optional
}

// Classes with access modifiers
class UserService {
  private users: User[] = [];

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>('/api/users');
  }
}

// Generics
function getFirst<T>(items: T[]): T {
  return items[0];
}

// Decorators (used everywhere in Angular)
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent {
  title = 'my-app';
}

// Enums
enum UserRole {
  Admin = 'ADMIN',
  Editor = 'EDITOR',
  Viewer = 'VIEWER',
}

// Union types & type aliases
type Status = 'active' | 'inactive' | 'pending';

// Non-null assertion
const el = document.getElementById('app')!;

// Utility types (very useful in Angular)
type PartialUser = Partial<User>;
type ReadonlyUser = Readonly<User>;
type UserKeys = keyof User;
```

---

### 6. Components

Components are the core building block of every Angular application.

```typescript
// home.component.ts
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',           // HTML tag: <app-home />
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  // For standalone components (Angular 14+):
  // standalone: true,
  // imports: [CommonModule, RouterLink],
})
export class HomeComponent implements OnInit {
  title = 'Welcome to Angular';
  items: string[] = ['Angular', 'React', 'Vue'];

  ngOnInit(): void {
    console.log('Component initialized');
  }
}
```

```html
<!-- home.component.html -->
<h1>{{ title }}</h1>

<ul>
  <li *ngFor="let item of items">{{ item }}</li>
</ul>
```

---

### 7. Templates & Data Binding

Angular provides four types of data binding:

```html
<!-- 1. Interpolation — display data -->
<h1>{{ user.name }}</h1>

<!-- 2. Property Binding — bind to DOM property -->
<img [src]="user.avatarUrl" [alt]="user.name" />
<button [disabled]="isLoading">Submit</button>

<!-- 3. Event Binding — listen to DOM events -->
<button (click)="onSubmit()">Click Me</button>
<input (input)="onInput($event)" />

<!-- 4. Two-Way Binding — sync model and view (requires FormsModule) -->
<input [(ngModel)]="searchQuery" />

<!-- Template reference variables -->
<input #emailInput type="email" />
<button (click)="logValue(emailInput.value)">Log</button>

<!-- Safe navigation operator -->
<p>{{ user?.address?.city }}</p>

<!-- Nullish coalescing in templates (Angular 16+) -->
<p>{{ user.nickname ?? 'Anonymous' }}</p>
```

---

### 8. Directives

#### Built-in Structural Directives

```html
<!-- *ngIf / @if (Angular 17+) -->
<div *ngIf="isLoggedIn; else guestBlock">Welcome back!</div>
<ng-template #guestBlock><p>Please log in.</p></ng-template>

<!-- Angular 17+ control flow syntax -->
@if (isLoggedIn) {
  <p>Welcome back!</p>
} @else {
  <p>Please log in.</p>
}

<!-- *ngFor / @for -->
<li *ngFor="let item of items; let i = index; trackBy: trackById">
  {{ i + 1 }}. {{ item.name }}
</li>

@for (item of items; track item.id) {
  <li>{{ item.name }}</li>
} @empty {
  <li>No items found.</li>
}

<!-- @switch (Angular 17+) -->
@switch (status) {
  @case ('active') { <span class="green">Active</span> }
  @case ('inactive') { <span class="red">Inactive</span> }
  @default { <span>Unknown</span> }
}
```

#### Built-in Attribute Directives

```html
<!-- ngClass -->
<div [ngClass]="{ 'active': isActive, 'disabled': !isEnabled }">...</div>

<!-- ngStyle -->
<div [ngStyle]="{ 'color': textColor, 'font-size': fontSize + 'px' }">...</div>
```

---

### 9. Pipes

Pipes transform data directly in templates.

```html
<!-- Built-in pipes -->
{{ user.name | uppercase }}
{{ price | currency:'USD':'symbol':'1.2-2' }}
{{ today | date:'mediumDate' }}
{{ user | json }}
{{ longText | slice:0:100 }}
{{ 0.5 | percent }}
{{ items | keyvalue }}

<!-- Chaining pipes -->
{{ user.name | uppercase | slice:0:5 }}

<!-- Async pipe — subscribes/unsubscribes automatically -->
<ul>
  <li *ngFor="let user of users$ | async">{{ user.name }}</li>
</ul>
```

---

### 10. Modules (NgModule)

> **Note:** Angular 14+ promotes standalone components. Modules are still widely used in existing codebases.

```typescript
// app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './features/home/home.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

#### Standalone Bootstrap (Angular 14+)

```typescript
// main.ts — no AppModule needed
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
  ],
});
```

---

### 11. Services & Dependency Injection

Services contain business logic and are injected via Angular's DI system.

```typescript
// user.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',   // singleton across the app
})
export class UserService {
  private apiUrl = 'https://api.example.com/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }

  createUser(user: Partial<User>): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
}
```

```typescript
// Inject and use in a component
@Component({ ... })
export class UserListComponent implements OnInit {
  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
    });
  }
}
```

---

### 12. Beginner Checklist

- [ ] Install Angular CLI and scaffold a new project with `ng new`
- [ ] Create a component using `ng g c` and render it in `app.component.html`
- [ ] Use interpolation, property binding, and event binding in a template
- [ ] Use `*ngFor` (or `@for`) to render a list of items
- [ ] Use `*ngIf` (or `@if`) for conditional rendering
- [ ] Implement two-way binding with `[(ngModel)]`
- [ ] Use at least 3 built-in pipes (date, currency, uppercase)
- [ ] Create a service with `ng g s` and inject it into a component
- [ ] Use the `async` pipe to display data from an Observable
- [ ] Build and serve a production bundle with `ng build`

---

## 🔵 Intermediate Level

> **Goal:** Build feature-complete, navigable applications with forms, HTTP communication, and reusable components.
> **Estimated Time:** 4–8 weeks

---

### 1. Routing & Navigation

```typescript
// app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'users', component: UserListComponent },
  { path: 'users/:id', component: UserDetailComponent },
  {
    path: 'admin',
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES),
    canActivate: [authGuard],
  },
  { path: '**', component: NotFoundComponent },
];
```

```html
<!-- In templates -->
<nav>
  <a routerLink="/home" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Home</a>
  <a [routerLink]="['/users', user.id]">View User</a>
</nav>

<!-- Router outlet — where routed components are rendered -->
<router-outlet />
```

```typescript
// Programmatic navigation
constructor(private router: Router, private route: ActivatedRoute) {}

goToUser(id: number): void {
  this.router.navigate(['/users', id]);
}

// Read route params
ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    const id = params.get('id');
  });
}
```

---

### 2. Child Routes & Named Router Outlets

Child routes nest components inside a parent's `<router-outlet>`, enabling layouts like dashboards with persistent sidebars.

```typescript
// admin.routes.ts
export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    component: AdminShellComponent,   // contains a <router-outlet>
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'users', component: AdminUsersComponent },
      { path: 'users/:id/edit', component: AdminUserEditComponent },
    ],
  },
];
```

```html
<!-- admin-shell.component.html — parent layout -->
<aside class="sidebar">
  <a routerLink="dashboard">Dashboard</a>
  <a routerLink="users">Users</a>
</aside>
<main>
  <router-outlet />   <!-- child components render here -->
</main>
```

#### Named (Auxiliary) Router Outlets

Named outlets allow rendering secondary components (e.g., a slide-over panel or chat widget) independently of the primary route.

```typescript
// Routes with a named outlet
{
  path: 'help',
  component: HelpPanelComponent,
  outlet: 'sidebar',           // named outlet
}
```

```html
<!-- Shell template -->
<router-outlet />                     <!-- primary -->
<router-outlet name="sidebar" />      <!-- secondary / auxiliary -->

<!-- Link that activates the named outlet -->
<a [routerLink]="[{ outlets: { sidebar: ['help'] } }]">Open Help</a>

<!-- Close / clear the named outlet -->
<a [routerLink]="[{ outlets: { sidebar: null } }]">Close</a>
```

---

### 3. Query Parameters, Fragments & Navigation Extras

```typescript
// Navigate with query params
this.router.navigate(['/users'], {
  queryParams: { page: 2, sort: 'name', order: 'asc' },
  queryParamsHandling: 'merge',   // merge with existing params (vs 'preserve' or default replace)
  fragment: 'results',            // appends #results to URL
});

// Read query params reactively
this.route.queryParamMap.subscribe(params => {
  const page = Number(params.get('page') ?? '1');
  const sort = params.get('sort') ?? 'id';
  this.loadUsers(page, sort);
});

// Read fragment
this.route.fragment.subscribe(fragment => {
  if (fragment) {
    document.getElementById(fragment)?.scrollIntoView();
  }
});

// Snapshot (non-reactive — use for one-time reads on init)
const id = this.route.snapshot.paramMap.get('id');
const page = this.route.snapshot.queryParamMap.get('page');
```

---

### 4. Forms — Template-Driven

Suitable for simple forms. Requires `FormsModule`.

```html
<form #userForm="ngForm" (ngSubmit)="onSubmit(userForm)">
  <input
    name="email"
    [(ngModel)]="formData.email"
    required
    email
    #emailField="ngModel"
  />
  <div *ngIf="emailField.invalid && emailField.touched">
    <span *ngIf="emailField.errors?.['required']">Email is required.</span>
    <span *ngIf="emailField.errors?.['email']">Enter a valid email.</span>
  </div>

  <input
    name="password"
    type="password"
    [(ngModel)]="formData.password"
    required
    minlength="8"
  />

  <button type="submit" [disabled]="userForm.invalid">Register</button>
</form>
```

---

### 5. Forms — Reactive

More powerful and testable. Requires `ReactiveFormsModule`.

```typescript
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

@Component({ ... })
export class RegisterComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required],
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(control: AbstractControl) {
    const pw = control.get('password')?.value;
    const confirm = control.get('confirmPassword')?.value;
    return pw === confirm ? null : { passwordMismatch: true };
  }

  get email() { return this.form.get('email'); }

  onSubmit(): void {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }
}
```

```html
<form [formGroup]="form" (ngSubmit)="onSubmit()">
  <input formControlName="email" />
  <div *ngIf="email?.invalid && email?.touched">
    <span *ngIf="email?.errors?.['required']">Required</span>
    <span *ngIf="email?.errors?.['email']">Invalid email</span>
  </div>
  <button type="submit" [disabled]="form.invalid">Register</button>
</form>
```

---

### 6. FormArray & Dynamic Forms

`FormArray` manages a dynamic list of form controls — essential for adding/removing rows at runtime.

```typescript
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({ ... })
export class InvoiceComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      clientName: ['', Validators.required],
      lineItems: this.fb.array([this.createLineItem()]),  // start with one row
    });
  }

  get lineItems(): FormArray {
    return this.form.get('lineItems') as FormArray;
  }

  createLineItem(): FormGroup {
    return this.fb.group({
      description: ['', Validators.required],
      qty: [1, [Validators.required, Validators.min(1)]],
      price: [0, [Validators.required, Validators.min(0)]],
    });
  }

  addLineItem(): void {
    this.lineItems.push(this.createLineItem());
  }

  removeLineItem(index: number): void {
    this.lineItems.removeAt(index);
  }

  get total(): number {
    return this.lineItems.controls.reduce((sum, ctrl) => {
      return sum + ctrl.value.qty * ctrl.value.price;
    }, 0);
  }
}
```

```html
<form [formGroup]="form">
  <input formControlName="clientName" placeholder="Client" />

  <div formArrayName="lineItems">
    <div
      *ngFor="let item of lineItems.controls; let i = index"
      [formGroupName]="i"
      class="line-item"
    >
      <input formControlName="description" placeholder="Description" />
      <input formControlName="qty" type="number" />
      <input formControlName="price" type="number" />
      <button type="button" (click)="removeLineItem(i)">✕</button>
    </div>
  </div>

  <button type="button" (click)="addLineItem()">+ Add Item</button>
  <p>Total: {{ total | currency }}</p>
</form>
```

---

### 7. HTTP Client

```typescript
// Provide HttpClient (standalone)
// main.ts → provideHttpClient(withInterceptors([authInterceptor]))

// GET with typed response
getUsers(): Observable<User[]> {
  return this.http.get<User[]>('/api/users');
}

// POST
createUser(data: Partial<User>): Observable<User> {
  return this.http.post<User>('/api/users', data);
}

// PUT / PATCH / DELETE
updateUser(id: number, data: Partial<User>): Observable<User> {
  return this.http.put<User>(`/api/users/${id}`, data);
}

deleteUser(id: number): Observable<void> {
  return this.http.delete<void>(`/api/users/${id}`);
}

// HTTP Interceptor (Angular 15+ functional style)
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;
  return next(authReq);
};
```

---

### 8. HTTP Context & Request Metadata

`HttpContext` passes metadata through the interceptor chain without modifying request headers.

```typescript
import { HttpContext, HttpContextToken } from '@angular/common/http';

// Define a context token with a default value
export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);
export const CACHE_TTL = new HttpContextToken<number>(() => 0);

// Use in a service call
this.http.get('/api/public-data', {
  context: new HttpContext()
    .set(SKIP_AUTH, true)
    .set(CACHE_TTL, 60),
});

// Read in an interceptor
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(SKIP_AUTH)) {
    return next(req);   // bypass auth for this request
  }
  const token = inject(AuthService).getToken();
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
```

---

### 9. RxJS & Observables

RxJS is central to Angular. Master these operators:

```typescript
import {
  Observable, Subject, BehaviorSubject, combineLatest, of, forkJoin, throwError
} from 'rxjs';
import {
  map, filter, switchMap, mergeMap, concatMap, exhaustMap,
  catchError, debounceTime, distinctUntilChanged, takeUntil,
  tap, shareReplay, retry, finalize, withLatestFrom
} from 'rxjs/operators';

// switchMap — cancel previous inner observable (e.g., search)
searchControl.valueChanges.pipe(
  debounceTime(300),
  distinctUntilChanged(),
  switchMap(query => this.userService.search(query)),
  catchError(err => of([])),
).subscribe(results => this.results = results);

// exhaustMap — ignore new emissions while inner is active (e.g., submit button)
this.submitClick$.pipe(
  exhaustMap(() => this.userService.save(this.form.value)),
).subscribe();

// concatMap — queue and execute in order (e.g., sequential uploads)
from(files).pipe(
  concatMap(file => this.uploadService.upload(file)),
).subscribe();

// BehaviorSubject as local state store
private usersSubject = new BehaviorSubject<User[]>([]);
users$ = this.usersSubject.asObservable();

// Unsubscribe with takeUntil pattern
private destroy$ = new Subject<void>();

ngOnInit(): void {
  this.data$.pipe(takeUntil(this.destroy$)).subscribe(data => this.data = data);
}

ngOnDestroy(): void {
  this.destroy$.next();
  this.destroy$.complete();
}
```

---

### 10. Component Communication

```typescript
// Parent → Child: @Input()
@Component({ selector: 'app-user-card' })
export class UserCardComponent {
  @Input() user!: User;
  @Input({ required: true }) title!: string;   // Angular 16+
}

// Child → Parent: @Output() with EventEmitter
@Component({ selector: 'app-user-form' })
export class UserFormComponent {
  @Output() formSubmit = new EventEmitter<User>();

  onSubmit(user: User): void {
    this.formSubmit.emit(user);
  }
}

// Sibling / unrelated: Shared Service with Subject
@Injectable({ providedIn: 'root' })
export class EventBusService {
  private eventSubject = new Subject<string>();
  event$ = this.eventSubject.asObservable();

  emit(event: string): void {
    this.eventSubject.next(event);
  }
}
```

```html
<!-- Parent template -->
<app-user-card [user]="selectedUser" [title]="'Profile'" />
<app-user-form (formSubmit)="handleSubmit($event)" />
```

---

### 11. Lifecycle Hooks

```typescript
@Component({ ... })
export class MyComponent implements OnInit, OnChanges, AfterViewInit, OnDestroy {

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['user']) {
      console.log('User changed:', changes['user'].currentValue);
    }
  }

  ngOnInit(): void {
    this.loadData();
  }

  ngAfterViewInit(): void {
    // @ViewChild refs are available here
  }

  ngOnDestroy(): void {
    // Cleanup: unsubscribe, clear timers
  }
}
```

#### Lifecycle Order

```
constructor → ngOnChanges → ngOnInit → ngDoCheck
→ ngAfterContentInit → ngAfterContentChecked
→ ngAfterViewInit → ngAfterViewChecked
→ (ngDoCheck + AfterChecked repeat each CD cycle)
→ ngOnDestroy
```

---

### 12. Content Projection (ng-content)

```typescript
// card.component.ts
@Component({
  selector: 'app-card',
  template: `
    <div class="card">
      <div class="card-header">
        <ng-content select="[card-title]" />
      </div>
      <div class="card-body">
        <ng-content />
      </div>
      <div class="card-footer">
        <ng-content select="[card-actions]" />
      </div>
    </div>
  `
})
export class CardComponent {}
```

```html
<app-card>
  <h2 card-title>My Title</h2>
  <p>Default slot content.</p>
  <button card-actions>Save</button>
</app-card>
```

---

### 13. ViewChild & ContentChild

```typescript
@Component({ ... })
export class ParentComponent implements AfterViewInit {
  @ViewChild(UserFormComponent) userForm!: UserFormComponent;
  @ViewChild('myInput') inputRef!: ElementRef<HTMLInputElement>;
  @ViewChildren(UserCardComponent) cards!: QueryList<UserCardComponent>;

  ngAfterViewInit(): void {
    this.inputRef.nativeElement.focus();
    this.cards.changes.subscribe(() => console.log('Cards updated'));
  }
}
```

---

### 14. Custom Pipes

```typescript
// truncate.pipe.ts
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'truncate', standalone: true })
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 100, ellipsis = '...'): string {
    if (!value) return '';
    return value.length > limit ? `${value.substring(0, limit)}${ellipsis}` : value;
  }
}
```

```html
{{ article.body | truncate:150:'…' }}
```

---

### 15. Custom Directives

```typescript
// highlight.directive.ts
@Directive({ selector: '[appHighlight]', standalone: true })
export class HighlightDirective {
  @Input() appHighlight = 'yellow';

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onEnter() {
    this.el.nativeElement.style.backgroundColor = this.appHighlight;
  }
  @HostListener('mouseleave') onLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}
```

---

### 16. Environment Configuration

Angular supports environment-specific configuration without code changes.

```typescript
// src/environments/environment.ts  (development)
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api',
  featureFlags: {
    enableBeta: true,
  },
};

// src/environments/environment.prod.ts  (production)
export const environment = {
  production: true,
  apiUrl: 'https://api.myapp.com',
  featureFlags: {
    enableBeta: false,
  },
};
```

```typescript
// Use in a service — import once, Angular CLI swaps the file at build time
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiUrl;
}
```

```json
// angular.json — file replacement configuration
"configurations": {
  "production": {
    "fileReplacements": [
      {
        "replace": "src/environments/environment.ts",
        "with": "src/environments/environment.prod.ts"
      }
    ]
  }
}
```

> **Modern alternative (Angular 15+):** Use `provideEnvironment()` or inject a typed `APP_CONFIG` token for better testability and tree-shaking.

---

### 17. Error Handling

```typescript
// Global HTTP error interceptor
export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) { /* redirect to login */ }
      else if (error.status === 403) { /* show forbidden */ }
      else if (error.status >= 500) { /* show server error toast */ }
      return throwError(() => error);
    })
  );
};

// Global ErrorHandler
@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    console.error('Global error:', error);
    // Send to Sentry, Datadog, etc.
  }
}

// Register
{ provide: ErrorHandler, useClass: GlobalErrorHandler }
```

---

### 18. Intermediate Checklist

- [ ] Implement a multi-page app with Angular Router (including a 404 route)
- [ ] Build a parent layout with child routes using `<router-outlet>`
- [ ] Use a named auxiliary outlet for a slide-over panel
- [ ] Read and update query parameters reactively with `queryParamMap`
- [ ] Build a reactive form with cross-field validators
- [ ] Use `FormArray` to add/remove rows in a dynamic form
- [ ] Write an HTTP interceptor to attach an auth token
- [ ] Use `HttpContext` tokens to skip auth on specific requests
- [ ] Use `switchMap`, `exhaustMap`, and `concatMap` in real scenarios
- [ ] Use `BehaviorSubject` to share state between components via a service
- [ ] Create a custom pipe and a custom directive
- [ ] Configure environment files for dev and production

---

## 🟠 Advanced Level

> **Goal:** Build scalable, performant, and testable Angular applications using modern patterns.
> **Estimated Time:** 6–10 weeks

---

### 1. Standalone Components (Angular 14+)

Standalone components remove the need for NgModules.

```typescript
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    UserCardComponent,    // import another standalone component
    AsyncPipe,
  ],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  // inject() function — use anywhere in the constructor context
  private userService = inject(UserService);
  users$ = this.userService.getUsers();
}
```

---

### 2. Signals (Angular 17+)

Signals provide fine-grained, synchronous reactivity — a simpler alternative to RxJS for local state.

```typescript
import { signal, computed, effect } from '@angular/core';

@Component({ ... })
export class CounterComponent {
  count = signal(0);
  doubled = computed(() => this.count() * 2);

  constructor() {
    effect(() => {
      console.log('Count is now:', this.count());
    });
  }

  increment(): void { this.count.update(c => c + 1); }
  reset(): void     { this.count.set(0); }
}
```

```html
<p>Count: {{ count() }}</p>
<p>Doubled: {{ doubled() }}</p>
<button (click)="increment()">+1</button>
```

#### When to use Signals vs RxJS

| Use Case | Prefer |
|----------|--------|
| Local component state | Signals |
| Async operations (HTTP, WebSocket) | RxJS |
| Derived/computed values | Signals (`computed`) |
| Complex event streams | RxJS |
| Cross-component shared state | `@ngrx/signals` or RxJS service |

---

### 3. Signal Inputs, Outputs & Queries (Angular 17.1+)

The new signal-based API replaces decorator-based `@Input`, `@Output`, and `@ViewChild`.

```typescript
import { input, output, viewChild, contentChild, model } from '@angular/core';

@Component({ ... })
export class UserCardComponent {
  // Signal input — read as user()
  user = input.required<User>();
  theme = input<'light' | 'dark'>('light');

  // Signal output
  selected = output<User>();

  // Two-way bindable signal (model input)
  isExpanded = model(false);

  // Signal queries — replaces @ViewChild
  saveBtn = viewChild<ElementRef>('saveBtn');
  items = viewChildren(ItemComponent);

  onSelect(): void {
    this.selected.emit(this.user());
  }
}
```

```html
<!-- Two-way binding with model() -->
<app-user-card
  [user]="currentUser"
  [(isExpanded)]="panelOpen"
  (selected)="handleSelect($event)"
/>
```

---

### 4. Signals ↔ RxJS Interop (toSignal, toObservable, linkedSignal)

```typescript
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { linkedSignal } from '@angular/core';

@Component({ ... })
export class UsersComponent {
  private userService = inject(UserService);

  // Convert Observable → Signal (auto-subscribes, auto-unsubscribes)
  users = toSignal(this.userService.getUsers(), { initialValue: [] as User[] });

  // Convert Signal → Observable
  count = signal(0);
  count$ = toObservable(this.count);

  // linkedSignal — a writable signal derived from another signal
  // Resets when the source changes, but can also be set manually
  selectedUser = signal<User | null>(null);
  displayName = linkedSignal(() => this.selectedUser()?.name ?? '');

  updateName(name: string): void {
    this.displayName.set(name);   // manual override until selectedUser changes
  }
}
```

---

### 5. Deferrable Views (@defer) (Angular 17+)

`@defer` lazily loads a block of template — including its component dependencies — only when a trigger condition is met. This reduces initial bundle size without writing any lazy-route boilerplate.

```html
<!-- Load HeavyChartComponent only when it enters the viewport -->
@defer (on viewport) {
  <app-heavy-chart [data]="chartData" />
} @placeholder {
  <div class="chart-skeleton">Loading chart...</div>
} @loading (minimum 300ms) {
  <app-spinner />
} @error {
  <p>Failed to load chart.</p>
}

<!-- Trigger options -->
@defer (on idle) { ... }                        <!-- browser is idle -->
@defer (on immediate) { ... }                   <!-- immediately after render -->
@defer (on timer(2s)) { ... }                   <!-- after a delay -->
@defer (on interaction) { ... }                 <!-- on user interaction -->
@defer (when isLoggedIn()) { ... }              <!-- when a signal/expression is true -->
@defer (on viewport; prefetch on idle) { ... }  <!-- render on viewport, prefetch on idle -->
```

---

### 6. Change Detection Deep Dive

```typescript
// Default: checks entire component tree on every browser event
@Component({ changeDetection: ChangeDetectionStrategy.Default })

// OnPush: only checks when:
//  1. @Input() reference changes (or signal input changes)
//  2. An event originates from this component
//  3. An async pipe emits
//  4. markForCheck() is called
@Component({ changeDetection: ChangeDetectionStrategy.OnPush })
export class UserCardComponent {
  @Input() user!: User;

  constructor(private cdr: ChangeDetectorRef) {}

  refreshData(): void {
    this.cdr.markForCheck();     // schedule a check
    // this.cdr.detectChanges(); // synchronous immediate check
  }
}
```

> **Best Practice:** Use `OnPush` everywhere. Pair it with the `async` pipe or Signals to get automatic, efficient re-renders with zero manual `markForCheck()` calls.

---

### 7. Zoneless Angular (Angular 18+)

Angular traditionally relies on `zone.js` to trigger change detection after every async operation. Zoneless mode removes this dependency, reducing bundle size and improving performance.

```typescript
// main.ts — opt into zoneless
import { provideExperimentalZonelessChangeDetection } from '@angular/core';

bootstrapApplication(AppComponent, {
  providers: [
    provideExperimentalZonelessChangeDetection(),
  ],
});
```

```json
// angular.json — remove zone.js from polyfills
"polyfills": []
// Previously: "polyfills": ["zone.js"]
```

```typescript
// In zoneless mode, change detection only runs when:
//   - A Signal value changes
//   - markForCheck() / detectChanges() is called
//   - An async pipe triggers

// Components must be OnPush or use Signals
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductComponent {
  count = signal(0);   // signal change automatically schedules a check
}
```

> **Status (2025):** Experimental but production-tested. Pairs perfectly with Signals. Zoneless + OnPush + Signals is the direction of Angular's future.

---

### 8. Lazy Loading & Code Splitting

```typescript
// Lazy load feature routes
export const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () =>
      import('./features/admin/admin.routes').then(m => m.ADMIN_ROUTES),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then(
        m => m.DashboardComponent
      ),
  },
];

// Programmatic lazy load (e.g., a dialog)
async openHeavyDialog(): Promise<void> {
  const { HeavyDialogComponent } = await import('./heavy-dialog.component');
  // open via dialog service
}
```

---

### 9. Route Guards & Resolvers

```typescript
// Functional guard (Angular 15+)
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isLoggedIn()) return true;
  return router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

// Resolver — prefetch data before navigating
export const userResolver: ResolveFn<User> = route => {
  return inject(UserService).getUserById(Number(route.paramMap.get('id')));
};

// Apply in routes
{
  path: 'users/:id',
  component: UserDetailComponent,
  canActivate: [authGuard],
  resolve: { user: userResolver },
}

// Access resolved data in component
export class UserDetailComponent {
  user = inject(ActivatedRoute).snapshot.data['user'] as User;
}
```

---

### 10. Route Preloading Strategies

Preloading fetches lazy module bundles in the background after the initial load — so they feel instant when navigated to.

```typescript
import { PreloadAllModules, RouterModule } from '@angular/router';

// Built-in: preload all lazy modules after app bootstrap
provideRouter(routes, withPreloading(PreloadAllModules))

// Custom strategy — only preload routes marked with data.preload
import { PreloadingStrategy, Route } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class SelectivePreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    return route.data?.['preload'] ? load() : of(null);
  }
}

// Mark a route for selective preloading
{
  path: 'checkout',
  loadChildren: () => import('./checkout/checkout.routes'),
  data: { preload: true },
}
```

> **Third-party option:** [ngx-quicklink](https://github.com/mgechev/ngx-quicklink) — `QuicklinkStrategy` preloads only routes whose `routerLink` is visible in the current viewport.

---

### 11. Injection Tokens & Advanced DI

`InjectionToken` lets you inject non-class values (config objects, primitives, factory functions) into the DI system.

```typescript
import { InjectionToken, inject } from '@angular/core';

// Define typed tokens
export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');
export const BASE_URL   = new InjectionToken<string>('BASE_URL');

// Provide at bootstrap
bootstrapApplication(AppComponent, {
  providers: [
    { provide: APP_CONFIG, useValue: { theme: 'dark', pageSize: 20 } },
    { provide: BASE_URL,   useValue: environment.apiUrl },
  ],
});

// Inject anywhere
@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = inject(BASE_URL);
}

// Multi-providers — collect multiple values under one token
export const VALIDATORS_TOKEN = new InjectionToken<ValidatorFn[]>('VALIDATORS');

providers: [
  { provide: VALIDATORS_TOKEN, useValue: emailValidator, multi: true },
  { provide: VALIDATORS_TOKEN, useValue: phoneValidator, multi: true },
]

// Injected as an array
const validators = inject(VALIDATORS_TOKEN);   // [emailValidator, phoneValidator]
```

#### DI Hierarchy & Scope

```typescript
// providedIn scopes
@Injectable({ providedIn: 'root' })       // app-wide singleton
@Injectable({ providedIn: 'platform' })   // shared across micro-apps
@Injectable({ providedIn: 'any' })        // new instance per lazy module

// Component-level provider — new instance per component subtree
@Component({
  providers: [UserService],   // overrides root instance for this component + children
})
export class AdminComponent {}
```

---

### 12. APP_INITIALIZER & ENVIRONMENT_INITIALIZER

Run code during the Angular bootstrap process — before the app is rendered.

```typescript
import { APP_INITIALIZER, ENVIRONMENT_INITIALIZER, inject } from '@angular/core';

// APP_INITIALIZER — runs before app bootstrap; can return a Promise or Observable
function initApp(configService: ConfigService): () => Promise<void> {
  return () => configService.loadConfig();   // blocks rendering until resolved
}

providers: [
  {
    provide: APP_INITIALIZER,
    useFactory: (config: ConfigService) => () => config.loadConfig(),
    deps: [ConfigService],
    multi: true,
  },
]

// ENVIRONMENT_INITIALIZER — lighter alternative (Angular 14+); use inject()
providers: [
  {
    provide: ENVIRONMENT_INITIALIZER,
    useValue: () => {
      const analytics = inject(AnalyticsService);
      analytics.init();
    },
    multi: true,
  },
]
```

---

### 13. State Management — NgRx Classic

NgRx implements the Redux pattern for Angular using RxJS.

```bash
ng add @ngrx/store @ngrx/effects @ngrx/entity @ngrx/store-devtools
```

```typescript
// user.actions.ts
export const UserActions = createActionGroup({
  source: 'Users',
  events: {
    'Load Users': emptyProps(),
    'Load Users Success': props<{ users: User[] }>(),
    'Load Users Failure': props<{ error: string }>(),
  },
});

// user.reducer.ts
export const userReducer = createReducer(
  initialState,
  on(UserActions.loadUsers, state => ({ ...state, loading: true })),
  on(UserActions.loadUsersSuccess, (state, { users }) => ({ ...state, users, loading: false })),
  on(UserActions.loadUsersFailure, (state, { error }) => ({ ...state, error, loading: false })),
);

// user.selectors.ts
export const selectUsers   = createSelector(selectUserState, s => s.users);
export const selectLoading = createSelector(selectUserState, s => s.loading);

// user.effects.ts
@Injectable()
export class UserEffects {
  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadUsers),
      switchMap(() =>
        this.userService.getUsers().pipe(
          map(users => UserActions.loadUsersSuccess({ users })),
          catchError(err => of(UserActions.loadUsersFailure({ error: err.message }))),
        )
      )
    )
  );
  constructor(private actions$: Actions, private userService: UserService) {}
}
```

---

### 14. State Management — @ngrx/signals Store

A lightweight, Signal-based state solution without the boilerplate of classic NgRx. Ideal for feature-level state.

```bash
npm install @ngrx/signals
```

```typescript
import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { rxMethod } from '@ngrx/signals/rxjs-interop';

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
}

export const UserStore = signalStore(
  { providedIn: 'root' },

  withState<UserState>({ users: [], loading: false, error: null }),

  withComputed(({ users }) => ({
    activeUsers: computed(() => users().filter(u => u.active)),
    totalCount:  computed(() => users().length),
  })),

  withMethods((store, userService = inject(UserService)) => ({
    loadUsers: rxMethod<void>(
      pipe(
        tap(() => patchState(store, { loading: true })),
        switchMap(() =>
          userService.getUsers().pipe(
            tapResponse(
              users => patchState(store, { users, loading: false }),
              err   => patchState(store, { error: err.message, loading: false }),
            )
          )
        )
      )
    ),

    addUser(user: User): void {
      patchState(store, state => ({ users: [...state.users, user] }));
    },
  }))
);

// Use in a component
@Component({ providers: [UserStore] })
export class UserListComponent {
  store = inject(UserStore);

  ngOnInit(): void { this.store.loadUsers(); }
}
```

```html
@if (store.loading()) {
  <app-spinner />
}
@for (user of store.activeUsers(); track user.id) {
  <app-user-card [user]="user" />
}
<p>Total: {{ store.totalCount() }}</p>
```

---

### 15. Angular Material

The official Google Material Design component library for Angular.

```bash
ng add @angular/material
# Prompts: theme, typography, animations
```

```typescript
// Import individual Material modules (standalone)
import { MatButtonModule }   from '@angular/material/button';
import { MatInputModule }    from '@angular/material/input';
import { MatTableModule }    from '@angular/material/table';
import { MatDialogModule }   from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule }     from '@angular/material/sort';
```

```html
<!-- Material form field -->
<mat-form-field appearance="outline">
  <mat-label>Email</mat-label>
  <input matInput formControlName="email" type="email" />
  <mat-error *ngIf="email?.hasError('required')">Required</mat-error>
</mat-form-field>

<!-- Material data table with sort + pagination -->
<mat-table [dataSource]="dataSource" matSort>
  <ng-container matColumnDef="name">
    <mat-header-cell *matHeaderCellDef mat-sort-header>Name</mat-header-cell>
    <mat-cell *matCellDef="let row">{{ row.name }}</mat-cell>
  </ng-container>
  <mat-header-row *matHeaderRowDef="displayedColumns" />
  <mat-row *matRowDef="let row; columns: displayedColumns;" />
</mat-table>
<mat-paginator [pageSizeOptions]="[10, 25, 50]" showFirstLastButtons />
```

```typescript
// Open a dialog programmatically
constructor(private dialog: MatDialog) {}

openConfirm(): void {
  const ref = this.dialog.open(ConfirmDialogComponent, {
    width: '400px',
    data: { message: 'Are you sure?' },
  });

  ref.afterClosed().subscribe(result => {
    if (result) this.deleteItem();
  });
}
```

---

### 16. Angular Animations

```typescript
import {
  trigger, state, style, animate, transition, keyframes, query, stagger
} from '@angular/animations';

@Component({
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('300ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ opacity: 0, transform: 'translateY(-20px)' })),
      ]),
    ]),

    trigger('listAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateX(-20px)' }),
          stagger(50, animate('300ms ease-out', style({ opacity: 1, transform: 'none' }))),
        ], { optional: true }),
      ]),
    ]),
  ],
})
export class AnimatedListComponent {}
```

---

### 17. Angular CDK

The Component Dev Kit provides unstyled, accessible primitives for building UI components.

```bash
npm install @angular/cdk
```

```typescript
// Drag and Drop
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';

onDrop(event: CdkDragDrop<string[]>): void {
  if (event.previousContainer === event.container) {
    moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
  } else {
    transferArrayItem(event.previousContainer.data, event.container.data,
      event.previousIndex, event.currentIndex);
  }
}
```

Other CDK modules: `@angular/cdk/overlay` (popups), `@angular/cdk/a11y` (focus trap, live announcer), `@angular/cdk/scrolling` (virtual scroll), `@angular/cdk/portal` (dynamic component rendering), `@angular/cdk/table` (data table foundation), `@angular/cdk/stepper`, `@angular/cdk/layout` (breakpoints).

---

### 18. Accessibility (a11y)

Accessibility is not optional — it is a legal requirement in many jurisdictions and a mark of production quality.

```typescript
// CDK FocusTrap — keep focus inside a modal/dialog
import { A11yModule, FocusTrap, FocusTrapFactory } from '@angular/cdk/a11y';

@Component({
  imports: [A11yModule],
  template: `<div cdkTrapFocus><!-- modal content --></div>`
})
export class ModalComponent {}

// LiveAnnouncer — announce dynamic changes to screen readers
import { LiveAnnouncer } from '@angular/cdk/a11y';

constructor(private announcer: LiveAnnouncer) {}

saveSuccess(): void {
  this.announcer.announce('Record saved successfully', 'polite');
}
```

```html
<!-- ARIA attributes in templates -->
<button
  [attr.aria-label]="'Delete ' + user.name"
  [attr.aria-disabled]="isDeleting"
  (click)="deleteUser(user)"
>
  <mat-icon>delete</mat-icon>
</button>

<!-- Skip navigation link (must be the first focusable element) -->
<a class="skip-link" href="#main-content">Skip to main content</a>
<main id="main-content">...</main>

<!-- Role and live regions -->
<div role="alert" aria-live="assertive">{{ errorMessage }}</div>
<div role="status" aria-live="polite">{{ statusMessage }}</div>

<!-- Labelling form fields explicitly -->
<label for="email">Email address</label>
<input id="email" type="email" formControlName="email" aria-describedby="email-hint email-error" />
<div id="email-hint">We will never share your email.</div>
<div id="email-error" role="alert">{{ emailError }}</div>
```

#### A11y Checklist

| Area | Check |
|------|-------|
| **Keyboard navigation** | All interactions reachable and operable by keyboard |
| **Focus management** | Focus moves predictably (e.g., into/out of dialogs) |
| **Color contrast** | WCAG AA — 4.5:1 for normal text, 3:1 for large text |
| **Screen readers** | Meaningful ARIA labels, roles, live regions |
| **Images** | Descriptive `alt` text; `alt=""` for decorative images |
| **Forms** | Every input has an associated `<label>` or `aria-label` |
| **Error messages** | Linked to inputs via `aria-describedby` |

---

### 19. Internationalization (i18n)

```html
<h1 i18n="@@homeTitle">Welcome to my app</h1>
<p i18n>Hello, {{ username }}!</p>
```

```bash
ng extract-i18n --output-path src/locale   # generates messages.xlf

ng build --configuration production --localize
```

```typescript
// angular.json
"i18n": {
  "sourceLocale": "en-US",
  "locales": {
    "fr": { "translation": "src/locale/messages.fr.xlf" },
    "de": { "translation": "src/locale/messages.de.xlf" }
  }
}
```

For runtime i18n (without rebuilding per locale) use **@jsverse/transloco** or **ngx-translate**.

---

### 20. Performance Optimization

```typescript
// 1. OnPush + Signals everywhere
@Component({ changeDetection: ChangeDetectionStrategy.OnPush })

// 2. TrackBy for *ngFor
trackByUserId(index: number, user: User): number { return user.id; }
```

```html
<!-- 3. Virtual scrolling for large lists (CDK) -->
<cdk-virtual-scroll-viewport itemSize="56" class="list-viewport">
  <div *cdkVirtualFor="let user of users">{{ user.name }}</div>
</cdk-virtual-scroll-viewport>

<!-- 4. @defer for heavy components -->
@defer (on viewport) {
  <app-heavy-chart />
} @placeholder { <div class="skeleton" /> }

<!-- 5. Lazy load images -->
<img loading="lazy" [src]="imageUrl" [alt]="imageAlt" />
```

```typescript
// 6. Pure pipes over method calls in templates
// Bad:  {{ formatName(user) }}   ← called every CD cycle
// Good: {{ user | formatName }}  ← only when input changes

// 7. Preloading strategies
provideRouter(routes, withPreloading(PreloadAllModules))

// 8. shareReplay — avoid duplicate HTTP requests for shared observables
users$ = this.userService.getUsers().pipe(shareReplay(1));
```

---

### 21. Bundle Analysis

Understand what is in your production bundle and trim the fat.

```bash
# 1. Angular's built-in budget warnings
# Set in angular.json under "budgets"
"budgets": [
  { "type": "initial", "maximumWarning": "500kb", "maximumError": "1mb" },
  { "type": "anyComponentStyle", "maximumWarning": "2kb" }
]

# 2. source-map-explorer — visualize bundle contents
npm install -g source-map-explorer
ng build --source-map
source-map-explorer dist/my-app/**/*.js

# 3. webpack-bundle-analyzer
npm install -D webpack-bundle-analyzer
ng build --stats-json
webpack-bundle-analyzer dist/my-app/stats.json

# 4. esbuild-based analysis (Angular 17+ with esbuild builder)
ng build --configuration production
# Check the build output — Angular prints chunk sizes by default
```

#### Common Bundle Wins

| Optimization | Typical Saving |
|--------------|---------------|
| Remove unused Angular Material modules | 50–300 KB |
| Switch to `@defer` for heavy components | 20–200 KB |
| Replace moment.js with date-fns / Temporal | 60–200 KB |
| Enable `sideEffects: false` in library `package.json` | Varies |
| Use `providedIn: 'root'` (tree-shakeable) | Varies |

---

### 22. Testing — Unit & Integration

```typescript
// user.service.spec.ts
describe('UserService', () => {
  let service: UserService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(UserService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should fetch users', () => {
    const mockUsers: User[] = [{ id: 1, name: 'Alice', email: 'a@a.com' }];
    service.getUsers().subscribe(users => expect(users).toEqual(mockUsers));
    http.expectOne('/api/users').flush(mockUsers);
  });
});

// counter.component.spec.ts
describe('CounterComponent', () => {
  let fixture: ComponentFixture<CounterComponent>;
  let component: CounterComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CounterComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should increment count on button click', () => {
    fixture.debugElement
      .query(By.css('[data-testid="increment"]'))
      .triggerEventHandler('click', null);
    fixture.detectChanges();
    expect(component.count()).toBe(1);
  });
});
```

#### Testing with Jest (alternative to Karma/Jasmine)

```bash
npm install -D jest jest-preset-angular @types/jest
# Configure jest.config.ts with preset: 'jest-preset-angular'
```

---

### 23. Testing — E2E with Playwright

```bash
npm install -D @playwright/test
npx playwright install
```

```typescript
// e2e/login.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login page', () => {
  test('should login with valid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[data-testid="email"]', 'user@example.com');
    await page.fill('[data-testid="password"]', 'password123');
    await page.click('[data-testid="submit"]');
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('h1')).toContainText('Dashboard');
  });

  test('should show error for invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[data-testid="email"]', 'bad@email.com');
    await page.fill('[data-testid="password"]', 'wrong');
    await page.click('[data-testid="submit"]');
    await expect(page.locator('[data-testid="error-msg"]')).toBeVisible();
  });
});
```

---

### 24. Storybook Integration

Storybook lets you build, document, and visually test components in isolation.

```bash
npx storybook@latest init
# Auto-detects Angular, sets up .storybook/ and example stories
```

```typescript
// button.stories.ts
import type { Meta, StoryObj } from '@storybook/angular';
import { ButtonComponent } from './button.component';

const meta: Meta<ButtonComponent> = {
  title: 'UI/Button',
  component: ButtonComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'danger'] },
    size:    { control: 'radio',  options: ['sm', 'md', 'lg'] },
    label:   { control: 'text' },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<ButtonComponent>;

export const Primary: Story = {
  args: { variant: 'primary', size: 'md', label: 'Click Me' },
};

export const Danger: Story = {
  args: { variant: 'danger', size: 'md', label: 'Delete' },
};
```

```bash
# Run Storybook dev server
npm run storybook

# Build static Storybook for deployment
npm run build-storybook

# Visual regression testing with Chromatic
npx chromatic --project-token=YOUR_TOKEN
```

---

### 25. Advanced Checklist

- [ ] Migrate a module-based component tree to standalone components using `inject()`
- [ ] Use Signals with `computed` and `effect` for local state; replace `BehaviorSubject` where appropriate
- [ ] Use signal inputs/outputs (`input()`, `output()`, `model()`) in a child component
- [ ] Use `toSignal` to wrap an HTTP Observable; use `linkedSignal` for derived writable state
- [ ] Replace a heavy component with `@defer (on viewport)` and add a placeholder
- [ ] Apply `ChangeDetectionStrategy.OnPush` to all components; verify with Angular DevTools
- [ ] Enable experimental zoneless mode on a side project
- [ ] Implement lazy-loaded feature routes with `loadComponent` and `loadChildren`
- [ ] Write a functional route guard, a data resolver, and a custom preloading strategy
- [ ] Implement `InjectionToken` for app config; use multi-providers for a plugin pattern
- [ ] Use `APP_INITIALIZER` to load remote config before bootstrap
- [ ] Migrate feature state from classic NgRx to `@ngrx/signals` store
- [ ] Build a CRUD data table with Angular Material + CDK sort + paginator
- [ ] Add proper ARIA labels, focus management, and run an axe accessibility audit
- [ ] Analyse the production bundle with `source-map-explorer`; reduce initial chunk below 200 KB
- [ ] Write unit tests for a service and component (>80% coverage)
- [ ] Write E2E tests for the main user flow with Playwright
- [ ] Add at least 5 component stories in Storybook with controls and autodocs

---

## 🔴 Expert Level

> **Goal:** Architect, scale, and govern Angular across multiple teams and large production applications.
> **Estimated Time:** Ongoing — shaped by production experience

---

### 1. Angular Libraries (nx / ng-packagr)

Build publishable Angular libraries shared across projects.

```bash
# With Nx (recommended for monorepos)
nx generate @nx/angular:library ui-components --publishable --importPath @myorg/ui

# With Angular CLI
ng generate library my-lib
ng build my-lib --configuration production
cd dist/my-lib && npm publish
```

```typescript
// Export public API from public-api.ts
export { ButtonComponent }  from './lib/button/button.component';
export { CardComponent }    from './lib/card/card.component';
export { TruncatePipe }     from './lib/pipes/truncate.pipe';
```

---

### 2. Micro-Frontends

Compose multiple Angular apps into one shell using **Native Federation** (webpack 5 Module Federation wrapper).

```bash
npm install @angular-architects/native-federation
ng add @angular-architects/native-federation --project shell --type dynamic-host
ng add @angular-architects/native-federation --project mfe-users --type remote
```

```typescript
// federation.config.js (remote)
module.exports = withNativeFederation({
  name: 'mfe-users',
  exposes: { './UsersModule': './src/app/users/users.routes.ts' },
});

// shell — load remote at runtime
{
  path: 'users',
  loadChildren: () =>
    loadRemoteModule({ remoteName: 'mfe-users', exposedModule: './UsersModule' })
      .then(m => m.USERS_ROUTES),
}
```

---

### 3. Server-Side Rendering (SSR / Angular Universal)

```bash
ng add @angular/ssr
```

```typescript
// Guard browser-only APIs with platform checks
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID, inject } from '@angular/core';

@Component({ ... })
export class MyComponent {
  private platformId = inject(PLATFORM_ID);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('visited', 'true');
    }
  }
}

// TransferState — avoid duplicate HTTP calls between server and browser
const USERS_KEY = makeStateKey<User[]>('users');

if (this.transferState.hasKey(USERS_KEY)) {
  this.users = this.transferState.get(USERS_KEY, []);
  this.transferState.remove(USERS_KEY);
} else {
  this.userService.getUsers().subscribe(users => {
    this.users = users;
    this.transferState.set(USERS_KEY, users);
  });
}
```

---

### 4. Hydration (Angular 16+)

Without hydration, SSR destroys and re-creates the server-rendered DOM in the browser. **Non-destructive hydration** reuses existing DOM nodes, eliminating flicker and cutting Time to Interactive.

```typescript
// main.ts — enable hydration
import { provideClientHydration } from '@angular/platform-browser';

bootstrapApplication(AppComponent, {
  providers: [
    provideClientHydration(),
    provideRouter(routes),
    provideHttpClient(withFetch()),   // withFetch() required for SSR HTTP
  ],
});
```

```typescript
// Opt a component out of hydration (e.g., canvas, WebGL)
@Component({
  selector: 'app-canvas',
  template: `<canvas #c></canvas>`,
  host: { ngSkipHydration: 'true' },
})
export class CanvasComponent {}
```

> **Angular 17+:** Event replay is available — user interactions during hydration are captured and replayed once the app is fully bootstrapped. Enable with `provideClientHydration(withEventReplay())`.

---

### 5. Static Site Generation (SSG)

```typescript
// Provide all possible URLs for parameterised routes
export default {
  async getPrerenderParams(): Promise<{ slug: string }[]> {
    const posts = await fetch('https://api.example.com/posts').then(r => r.json());
    return posts.map((p: Post) => ({ slug: p.slug }));
  }
} satisfies RouteMeta;
```

```json
// angular.json — prerender configuration
"prerender": {
  "routesFile": "routes.txt",
  "discoverRoutes": true
}
```

```bash
ng build --configuration production
# Static HTML files generated in dist/ for every prerendered route
```

---

### 6. Analog.js — Angular Meta-Framework

Analog is to Angular what Next.js is to React — a full-stack meta-framework built on Vite.

```bash
npm create analog@latest
```

**Key features:**

| Feature | Description |
|---------|-------------|
| **File-based routing** | `src/app/pages/` mirrors URL structure |
| **Single-file components** | `.analog` files with `<script>`, `<template>`, `<style>` |
| **API routes** | `src/server/routes/` — full-stack with h3/Nitro |
| **SSR + SSG** | Built-in, configured in `vite.config.ts` |
| **Vite build** | Significantly faster builds than `@angular/build` webpack |
| **Markdown pages** | `.md` files rendered as Angular routes |

```typescript
// src/app/pages/blog/[slug].page.ts — file-based route with param
import { injectLoad, RouteMeta } from '@analogjs/router';

export const routeMeta: RouteMeta = {
  title: 'Blog Post',
};

@Component({
  standalone: true,
  template: `<h1>{{ post().title }}</h1>`,
})
export default class BlogPostPage {
  post = injectLoad<Post>();
}
```

---

### 7. Custom Schematics & Builders

```bash
npm install -g @angular-devkit/schematics-cli
schematics blank --name=my-schematics
```

```typescript
// src/my-component/index.ts
export function myComponent(options: any): Rule {
  return mergeWith(apply(url('./files'), [
    template({ ...strings, ...options }),
    move(options.path),
  ]));
}
```

Custom builders let you extend or replace the Angular CLI build pipeline — add custom steps, integrate non-standard tools, or wrap Vite/esbuild.

---

### 8. Design Systems with Angular

```
design-system/
├── tokens/
│   └── _tokens.scss    # CSS custom properties: --ds-color-primary, --ds-spacing-md
├── components/
│   ├── button/
│   ├── input/
│   ├── modal/
│   └── data-table/
├── directives/
├── pipes/
└── public-api.ts
```

```scss
// _tokens.scss
:root {
  --ds-color-primary:   #1a73e8;
  --ds-color-danger:    #d93025;
  --ds-spacing-sm:      8px;
  --ds-spacing-md:      16px;
  --ds-border-radius:   4px;
  --ds-font-sans:       'Inter', sans-serif;
}
```

Pair with **Storybook** for visual testing and documentation, and **Chromatic** for visual regression CI.

---

### 9. Security Best Practices

```typescript
// Angular auto-escapes interpolated values — safe by default
// NEVER bypass sanitization without deliberate review

// DomSanitizer — only for trusted external URLs (iframes, video)
constructor(private sanitizer: DomSanitizer) {
  this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
    'https://www.youtube.com/embed/VIDEO_ID'
  );
}
```

| Threat | Angular Default | Best Practice |
|--------|-----------------|---------------|
| **XSS** | Auto-escapes interpolation | Never use `innerHTML` with user input |
| **CSRF** | Not handled by default | Use `HttpClientXsrfModule` |
| **Clickjacking** | Not handled | Set `X-Frame-Options` / CSP server-side |
| **Open Redirect** | Not handled | Validate `returnUrl` against allowlist |
| **Sensitive state** | Not handled | Never store tokens in NgRx/localStorage |
| **Supply chain** | Not handled | Audit deps with `npm audit`; use Snyk/Socket |

```typescript
// CSRF protection
importProvidersFrom(HttpClientXsrfModule.withOptions({
  cookieName: 'XSRF-TOKEN',
  headerName: 'X-XSRF-TOKEN',
}))

// Content Security Policy — set in HTTP response headers (not Angular)
// Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
```

---

### 10. CI/CD for Angular

```yaml
# .github/workflows/ci.yml
name: Angular CI

on:
  push:    { branches: [main] }
  pull_request: { branches: [main] }

jobs:
  build-test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }

      - run: npm ci

      - name: Lint
        run: ng lint

      - name: Unit Tests
        run: ng test --watch=false --browsers=ChromeHeadless --code-coverage

      - name: Build
        run: ng build --configuration production

      - name: E2E Tests
        run: npx playwright test

      - name: Upload coverage
        uses: codecov/codecov-action@v4

      - name: Deploy to Firebase Hosting
        if: github.ref == 'refs/heads/main'
        run: npx firebase deploy --only hosting --token ${{ secrets.FIREBASE_TOKEN }}
```

---

### 11. Monorepo with Nx

```bash
npx create-nx-workspace@latest myorg --preset=angular-monorepo
```

```
myorg/
├── apps/
│   ├── web/
│   ├── admin/
│   └── api/            # NestJS backend
├── libs/
│   ├── shared/ui/      # Design system components
│   ├── shared/data/    # Data access + stores
│   └── feature-auth/
└── nx.json
```

```bash
nx g @nx/angular:app mobile-app
nx g @nx/angular:lib shared-ui --publishable

nx affected:test          # only run tests for changed projects
nx affected:build
nx graph                  # visualise the dependency graph

# Module boundaries — enforce in eslint config
"@nx/enforce-module-boundaries": ["error", {
  "depConstraints": [
    { "sourceTag": "type:app",     "onlyDependOnLibsWithTags": ["type:feature", "type:ui"] },
    { "sourceTag": "type:feature", "onlyDependOnLibsWithTags": ["type:ui", "type:data"] }
  ]
}]
```

---

### 12. Web Workers & Service Workers (PWA)

```bash
ng add @angular/pwa
ng generate web-worker heavy-computation
```

```typescript
// heavy-computation.worker.ts
addEventListener('message', ({ data }) => {
  postMessage(expensiveOperation(data));
});

// Use in a component
const worker = new Worker(new URL('./heavy-computation.worker', import.meta.url));
worker.onmessage = ({ data }) => { this.result = data; };
worker.postMessage(inputData);
```

```json
// ngsw-config.json
{
  "dataGroups": [
    {
      "name": "api-freshness",
      "urls": ["/api/**"],
      "cacheConfig": { "strategy": "freshness", "maxSize": 100, "maxAge": "3d" }
    }
  ]
}
```

---

### 13. Angular DevTools & Debugging

**Angular DevTools** is a Chrome/Firefox extension for inspecting Angular apps at runtime.

```bash
# Install from browser extension store:
# Chrome: "Angular DevTools" by Google
# Firefox: same
```

**Key DevTools features:**

| Panel | What It Shows |
|-------|--------------|
| **Component tree** | Full component hierarchy, inputs, outputs, state |
| **Change detection** | Which components ran CD, how long each took |
| **Injector tree** | DI providers at every level of the injector hierarchy |
| **Profiler** | Frame-by-frame CD timeline — spot performance bottlenecks |

```typescript
// Enable detailed source maps for better DevTools experience
// angular.json
"sourceMap": { "scripts": true, "vendor": true }

// Inspect component state from browser console
// Click a component in DevTools → access it as $0 in console:
ng.getComponent($0)           // returns component instance
ng.applyChanges($0)           // trigger CD on this component

// Debug DI
ng.getOwningComponent($0)
ng.getInjector($0)
```

---

### 14. Contributing to Angular OSS

- **Angular Framework:** [github.com/angular/angular](https://github.com/angular/angular)
- **Angular CLI:** [github.com/angular/angular-cli](https://github.com/angular/angular-cli)
- **Angular CDK / Material:** [github.com/angular/components](https://github.com/angular/components)
- **NgRx:** [github.com/ngrx/platform](https://github.com/ngrx/platform)
- **Nx:** [github.com/nrwl/nx](https://github.com/nrwl/nx)
- **Analog.js:** [github.com/analogjs/analog](https://github.com/analogjs/analog)

**How to contribute:**
1. Search for `good first issue` or `help wanted` labels
2. Read `CONTRIBUTING.md` for coding style, testing, and commit conventions
3. Fork → branch → commit with [Conventional Commits](https://www.conventionalcommits.org/) style
4. Open a PR with a clear description, linked issue, and test coverage

---

### 15. Expert Checklist

- [ ] Build and publish a reusable Angular component library with ng-packagr
- [ ] Set up a Micro-Frontend shell using Native Federation with 2+ remotes
- [ ] Add SSR with `@angular/ssr` and handle `TransferState` to avoid duplicate HTTP
- [ ] Enable non-destructive hydration with `provideClientHydration()`
- [ ] Enable experimental zoneless change detection on a project
- [ ] Build a custom Angular schematic to scaffold feature modules
- [ ] Configure an Nx monorepo with apps + libs + module boundary rules
- [ ] Implement a full CI/CD pipeline (lint → unit test → build → E2E → deploy)
- [ ] Set up PWA with custom service worker caching strategies
- [ ] Achieve >85% unit test coverage with Jest on a feature library
- [ ] Publish a Storybook and set up Chromatic for visual regression CI
- [ ] Build a design system library with design tokens and theming
- [ ] Integrate `@ngrx/signals` store to replace classic NgRx in a feature
- [ ] Profile an app with Angular DevTools; identify and fix CD bottlenecks
- [ ] Analyse bundle with `source-map-explorer`; reduce initial chunk below 150 KB
- [ ] Perform a Lighthouse audit (>90 Performance, A11y, Best Practices)
- [ ] Run an axe accessibility audit and resolve all critical violations
- [ ] Contribute a PR to an Angular OSS project

---

## 🧪 Real-World Projects

### Beginner Projects

| Project | Skills Practiced |
|---------|-----------------|
| **Personal portfolio site** | Components, routing, static data binding |
| **To-do list app** | Two-way binding, `@for`, `@if`, services |
| **Weather dashboard** | HttpClient, async pipe, API integration |
| **Quiz app with score tracking** | Event binding, component communication, pipes |

### Intermediate Projects

| Project | Skills Practiced |
|---------|-----------------|
| **Blog platform with auth** | Router guards, JWT, reactive forms, HTTP interceptors |
| **Invoice builder** | FormArray, dynamic forms, currency pipe |
| **Admin CRUD dashboard** | Reactive forms, route resolvers, Angular Material table |
| **Real-time chat app** | WebSockets, RxJS operators, query params, named outlets |

### Advanced Projects

| Project | Skills Practiced |
|---------|-----------------|
| **E-commerce store with `@ngrx/signals`** | Signal store, effects, entity management |
| **Kanban board** | CDK Drag & Drop, Signals, OnPush CD, `@defer` |
| **Multi-language news app** | Transloco i18n, lazy loading, SSR |
| **Data visualization dashboard** | Virtual scrolling, `@defer`, bundle analysis, a11y |

### Expert-Level Projects

| Project | Skills Practiced |
|---------|-----------------|
| **Internal UI component library + Storybook** | ng-packagr, design tokens, a11y, Chromatic |
| **Micro-frontend platform** | Native Federation, shell + MFEs, shared auth |
| **SSR + hydration marketing site** | Angular Universal, TransferState, hydration, SEO |
| **Nx monorepo with full CI/CD** | Nx, affected builds, publishable libraries, Playwright |

---

## 📚 Learning Resources

### Official Documentation

- [Angular Docs](https://angular.dev) — Official documentation (modern Angular)
- [Angular Blog](https://blog.angular.dev) — Release announcements, best practices
- [Angular CLI Docs](https://angular.dev/tools/cli) — Full CLI reference
- [Angular Update Guide](https://update.angular.io) — Step-by-step migration tool
- [RxJS Docs](https://rxjs.dev/guide/overview) — Operators, subjects, observables
- [NgRx Docs](https://ngrx.io/docs) — Store, effects, signals store
- [Analog.js Docs](https://analogjs.org/docs) — Angular meta-framework

### Books

| Title | Author | Level |
|-------|--------|-------|
| *Angular Development with TypeScript* | Yakov Fain & Anton Moiseev | Beginner–Intermediate |
| *Enterprise Angular* | Manfred Steyer | Intermediate–Advanced |
| *Angular in Action* | Jeremy Wilken | Beginner–Intermediate |
| *Reactive Programming with RxJS* | Paul Daniels & Luis Atencio | Intermediate–Advanced |
| *Angular Signals Handbook* | Santosh Yadav | Intermediate |

### Hands-On Labs

- [Angular.dev Tutorials](https://angular.dev/tutorials) — Official, browser-based interactive tutorials
- [StackBlitz Angular Starter](https://stackblitz.com/fork/angular) — Zero-setup online IDE
- [RxJS Marbles](https://rxmarbles.com) — Visual RxJS operator explorer
- [Nx Interactive Tutorial](https://nx.dev/getting-started/tutorials) — Guided monorepo setup
- [Angular Challenges](https://github.com/tomalaforge/angular-challenges) — Practical coding challenges

### Video Courses

| Course | Platform | Level |
|--------|----------|-------|
| Angular — The Complete Guide | Udemy (Maximilian Schwarzmüller) | Beginner–Advanced |
| Angular Essentials | Angular.dev | Beginner |
| Angular Architecture & Best Practices | Pluralsight (Deborah Kurata) | Intermediate |
| NgRx (with NgRx Signals) | Ultimate Courses | Advanced |
| Angular Signals Deep Dive | YouTube (Joshua Morony) | Intermediate–Advanced |
| Modern Angular Workshop | Rainer Hahnekamp | Intermediate–Advanced |

---

## 🗺️ Complete Learning Path Summary

```
Week 1–5    ─── 🟢 Beginner ────────────────────────────────────────────
                Install CLI → TypeScript basics → Components
                Templates & data binding → Built-in directives & pipes
                Services & DI → NgModule → Standalone bootstrap

Week 5–13   ─── 🔵 Intermediate ─────────────────────────────────────────
                Router → Child routes → Named outlets → Query params
                Template forms → Reactive forms → FormArray
                HttpClient → HttpContext → RxJS operators
                Lifecycle hooks → Content projection → Environment config
                Custom pipes & directives → Error handling

Week 13–23  ─── 🟠 Advanced ─────────────────────────────────────────────
                Standalone → Signals → Signal inputs/outputs
                toSignal / toObservable / linkedSignal
                @defer → Change detection → Zoneless Angular
                Lazy loading → Route guards → Preloading strategies
                InjectionToken → APP_INITIALIZER
                NgRx classic → @ngrx/signals store → Angular Material
                CDK → a11y → i18n → Performance → Bundle analysis
                Unit tests (Jest) → E2E (Playwright) → Storybook

Ongoing     ─── 🔴 Expert ───────────────────────────────────────────────
                Angular libraries → Micro-frontends → SSR + Hydration
                SSG → Analog.js → Custom schematics
                Design systems → Security → CI/CD → Nx monorepos
                PWA → Angular DevTools → OSS contributions
```

---

*Last updated: 2025 · Angular 17/18 · Community contributions welcome*
