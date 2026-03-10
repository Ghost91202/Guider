# Auth Module

## Overview

The Auth module handles all authentication-related functionality including login, registration, profile setup, and protected routes.

## Directory Structure

```
auth/
├── components/     # Reusable auth components
├── pages/          # Auth page components
├── services/       # API calls for auth
├── hooks/          # Custom hooks for auth
└── index.js        # Module exports
```

## Key Features

- User authentication (login/logout)
- User registration
- Profile setup and management
- Protected route handling
- JWT token management
- Role-based access control

## Usage

### Import Components

```javascript
import { LoginPage, RegisterPage, ProtectedRoute } from "@auth";
```

### Use Hooks

```javascript
import { useAuth } from "@auth/hooks/useAuth";

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  // ...
}
```

### Protected Routes

```javascript
import { ProtectedRoute } from "@auth/components/ProtectedRoute";

<Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<Dashboard />} />
</Route>;
```

## Services

- `authService.login()` - Login user
- `authService.register()` - Register new user
- `authService.logout()` - Logout user
- `authService.updateProfile()` - Update user profile
- `authService.getUser()` - Get current user info

## Related Files

- Main auth context: `src/context/AuthContext.js`
- Redux auth state: `src/redux/auth.js`
