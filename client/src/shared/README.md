# Shared Folder

## Overview

The Shared folder contains reusable components, layouts, hooks, utilities, and contexts that are used across the entire application.

## Directory Structure

```
shared/
├── components/      # Reusable UI components
├── layouts/         # Layout wrapper components
├── hooks/           # Custom React hooks
├── utils/           # Utility functions and helpers
├── contexts/        # Global state contexts
└── styles/          # Global stylesheets
```

## Components

Reusable UI components that can be imported from any module:

- **Button** - Standard button component
- **Card** - Card container component
- **Modal** - Modal dialog component
- **Input** - Form input component
- **Badge** - Badge component for labels/tags
- **Navbar** - Navigation bar component
- **Sidebar** - Sidebar navigation component
- **Footer** - Footer component
- **ErrorBoundary** - Error boundary for error handling
- **ConnectionStatus** - Connection status indicator
- **Toast** - Toast notification component
- **Loader** - Loading spinner component
- **NotFound** - 404 page component

### Usage

```javascript
import { Button, Card, Modal, Input } from '@components';

<Button onClick={handleClick}>Click me</Button>
<Card>Content here</Card>
```

## Layouts

Layout wrapper components that define page structure:

- **MainLayout** - Main application layout with navbar and sidebar
- **DashboardLayout** - Dashboard-specific layout
- **AuthLayout** - Authentication layout (no navbar)
- **BlankLayout** - Blank layout with minimal styling
- **LearningDashboardLayout** - Learning-specific layout
- **RecruiterLayout** - Recruiter/ATS layout

### Usage

```javascript
import { MainLayout } from "@layouts";

<MainLayout>
  <YourPageContent />
</MainLayout>;
```

## Hooks

Custom React hooks for common functionality:

- **useAuth** - Get authentication state and methods
- **useToast** - Show toast notifications
- **useRedux** - Redux integration hook
- **useAPI** - API call management hook
- **useTrialNotifications** - Trial status notifications

### Usage

```javascript
import { useAuth, useToast } from "@hooks";

const { user, isAuthenticated } = useAuth();
const { showSuccess, showError } = useToast();
```

## Utils

Utility functions and helpers:

- **api** - API client and request helpers
- **validators** - Form validation functions
- **helpers** - Common helper functions
- **constants** - Application constants
- **logger** - Logging utility

### Usage

```javascript
import { api, validators, helpers } from "@utils";

const result = await api.get("/api/users");
const isValid = validators.validateEmail(email);
```

## Contexts

Global state management contexts:

- **AuthContext** - Authentication state and methods
- **ToastContext** - Toast notifications state
- **ThemeContext** - Application theme state

### Usage

```javascript
import { useAuth } from "@context/AuthContext";

const { user, login, logout } = useAuth();
```

## Styles

Global CSS files:

- **global.css** - Global styles
- **variables.css** - CSS variables (colors, fonts, etc.)
- **tailwind.css** - Tailwind CSS output

## Import Paths

Use absolute imports with path aliases defined in `jsconfig.json`:

```javascript
// Instead of:
import Button from "../../../../shared/components/Button";

// Use:
import { Button } from "@components";
import * as api from "@utils/api";
import { useAuth } from "@hooks";
```

## Guidelines

1. **No Module-Specific Logic**: Shared code should not depend on specific modules
2. **Reusability First**: Components should be generic and reusable
3. **Proper Documentation**: Document component props and usage
4. **Consistent Naming**: Follow naming conventions (PascalCase for components, camelCase for functions)
5. **Minimal Dependencies**: Keep dependencies minimal to avoid circular imports
6. **Styling**: Use Tailwind CSS classes for consistency

## Importing from Shared

### From Components

```javascript
import { Button, Card, Modal } from "@components";
// or
import Button from "@components/Button";
```

### From Hooks

```javascript
import { useAuth, useToast } from "@hooks";
// or
import { useAuth } from "@hooks/useAuth";
```

### From Utils

```javascript
import * as api from "@utils/api";
import { validateEmail } from "@utils/validators";
```

### From Layouts

```javascript
import { MainLayout, DashboardLayout } from "@layouts";
```
