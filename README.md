# Angular Auth App

A modern Angular 18 application demonstrating authentication with cookies, route guards, and state management using NgRx Signal Store.

## Live Demo Credentials

- **Email**: `test@example.com`
- **Password**: `password123`

## Features Implemented

| Feature | Status | Description |
|---------|--------|-------------|
| Login Page | ✅ | Email/password form with validation |
| Cookie Authentication | ✅ | Secure token storage using ngx-cookie-service |
| Route Guards | ✅ | Auth guard & Guest guard for protected routes |
| Dashboard Page | ✅ | Welcome message with user email, navigation |
| List Page | ✅ | Items fetched from API with state management |
| Signal Store | ✅ | NgRx Signal Store for state management |
| Loading States | ✅ | Spinner components during API calls |
| Error Handling | ✅ | Error states with retry functionality |
| Lazy Loading | ✅ | All feature routes are lazy-loaded |
| Unit Tests | ✅ | Tests for services, guards, and components |
| Angular Material | ✅ | Material Design UI components |

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Angular | 18.x | Frontend framework |
| Angular Material | 18.x | UI component library |
| NgRx Signal Store | 18.x | State management |
| ngx-cookie-service | 18.x | Cookie handling |
| RxJS | 7.8.x | Reactive programming |
| TypeScript | 5.4.x | Type-safe JavaScript |
| SCSS | - | Styling |
| Jasmine/Karma | - | Unit testing |

## Project Structure

```
src/
├── app/
│   ├── core/                           # Core module (singleton services)
│   │   ├── guards/
│   │   │   ├── auth.guard.ts           # Protects authenticated routes
│   │   │   └── guest.guard.ts          # Redirects authenticated users to dashboard
│   │   ├── interceptors/
│   │   │   └── mock-api.interceptor.ts # Mock API responses for development
│   │   ├── models/
│   │   │   └── user.model.ts           # TypeScript interfaces (User, Item, etc.)
│   │   └── services/
│   │       ├── auth.service.ts         # Authentication logic & cookie management
│   │       └── items.service.ts        # Items API service
│   ├── features/                       # Feature modules (lazy-loaded)
│   │   ├── auth/
│   │   │   └── login/
│   │   │       ├── login.component.ts
│   │   │       ├── login.component.html
│   │   │       └── login.component.scss
│   │   ├── dashboard/
│   │   │   ├── dashboard.component.ts
│   │   │   ├── dashboard.component.html
│   │   │   └── dashboard.component.scss
│   │   └── list/
│   │       ├── store/
│   │       │   └── items.store.ts      # NgRx Signal Store
│   │       ├── list.component.ts
│   │       ├── list.component.html
│   │       └── list.component.scss
│   ├── shared/                         # Shared components
│   │   └── components/
│   │       └── loading-spinner/
│   │           └── loading-spinner.component.ts
│   ├── app.component.ts
│   └── app.routes.ts                   # Application routes with lazy loading
├── styles.scss                         # Global styles
├── main.ts                             # Bootstrap with providers
└── index.html
```

## Architecture & Design Decisions

### 1. Standalone Components
- Used Angular 18's standalone components for better tree-shaking and simpler module structure
- Each component explicitly declares its dependencies

### 2. Authentication Flow
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Login Form │────>│ AuthService │────>│  Mock API   │
└─────────────┘     └─────────────┘     └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │   Cookies   │
                    │ (token +    │
                    │  user email)│
                    └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  Dashboard  │
                    └─────────────┘
```

### 3. State Management (NgRx Signal Store)
```typescript
// Items Store State
interface ItemsState {
  items: Item[];        // List of items from API
  isLoading: boolean;   // Loading indicator
  error: string | null; // Error message
}

// Computed Signals
- itemsCount: number of items
- hasError: boolean flag for error state
- isEmpty: boolean flag for empty state
```

### 4. Cookie Configuration
| Property | Value | Reason |
|----------|-------|--------|
| Expiry | 24 hours | Session persistence |
| Secure | true | HTTPS only (production) |
| SameSite | Strict | CSRF protection |
| Path | / | Available across all routes |

### 5. Route Protection
- **AuthGuard**: Protects `/dashboard` and `/list` - redirects to `/login` if not authenticated
- **GuestGuard**: Protects `/login` - redirects to `/dashboard` if already authenticated

## Prerequisites

- Node.js >= 18.19.1 or >= 20.11.1 or >= 22.0.0
- npm >= 8.0.0

## Installation & Setup

1. **Clone the repository:**
```bash
git clone <repository-url>
cd angular-auth-app
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm start
```

4. **Open your browser:**
```
http://localhost:4200
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server on port 4200 |
| `npm run build` | Build for production |
| `npm test` | Run unit tests with Karma |
| `npm run watch` | Build in watch mode |

## API Endpoints (Mock)

The application uses HTTP interceptors to mock API responses:

### Login API
```
POST /api/login

Request:
{
  "email": "test@example.com",
  "password": "password123"
}

Response (200 OK):
{
  "token": "mock-jwt-token-xxx",
  "user": {
    "email": "test@example.com"
  }
}

Response (401 Unauthorized):
{
  "message": "Invalid email or password"
}
```

### Items API
```
GET /api/items

Response (200 OK):
[
  { "id": 1, "name": "Item 1", "description": "Description for item 1" },
  { "id": 2, "name": "Item 2", "description": "Description for item 2" },
  ...
]
```

## Testing

Run unit tests:
```bash
npm test
```

### Test Coverage

| Module | Tests |
|--------|-------|
| AuthService | login, logout, isAuthenticated, getToken |
| ItemsService | getItems API call |
| AuthGuard | allows/denies access based on auth state |
| GuestGuard | redirects authenticated users |
| LoginComponent | form validation, submit, error handling |
| DashboardComponent | displays user, logout functionality |
| ListComponent | loads items, retry, logout |

## Bonus Features Implemented

- ✅ **Unit Tests**: Comprehensive tests for services, guards, and components
- ✅ **Lazy Loading**: All feature routes use lazy loading for better performance
- ✅ **Loading Spinner**: Material spinner displayed during API calls
- ✅ **Error Retry**: Retry button on API failures
- ✅ **Form Validation**: Email format, password length validation
- ✅ **Password Toggle**: Show/hide password visibility
- ✅ **Responsive Design**: Works on mobile and desktop

## Key Implementation Highlights

### 1. Functional Guards (Angular 18)
```typescript
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }
  router.navigate(['/login']);
  return false;
};
```

### 2. Signal Store with RxJS
```typescript
loadItems: rxMethod<void>(
  pipe(
    tap(() => patchState(store, { isLoading: true })),
    switchMap(() => itemsService.getItems().pipe(
      tap((items) => patchState(store, { items, isLoading: false })),
      catchError((error) => {
        patchState(store, { error: error.message, isLoading: false });
        return of(null);
      })
    ))
  )
)
```

### 3. Modern Angular Control Flow
```html
@if (isLoading()) {
  <app-loading-spinner></app-loading-spinner>
}

@for (item of items(); track item.id) {
  <mat-list-item>{{ item.name }}</mat-list-item>
}
```

## Future Improvements

- Add refresh token mechanism
- Implement remember me functionality
- Add pagination to list page
- Implement search/filter for items
- Add E2E tests with Cypress/Playwright

## Author

Created as a demonstration of Angular 18 best practices for authentication and state management.

## License

MIT License
