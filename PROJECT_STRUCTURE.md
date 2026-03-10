# New Project Structure Overview

## Complete New Directory Tree

```
Guider/
├── client/
│   ├── src/
│   │   ├── modules/                          # Feature-based modules
│   │   │   ├── auth/                         # Authentication & Authorization
│   │   │   │   ├── components/
│   │   │   │   ├── pages/
│   │   │   │   ├── services/
│   │   │   │   ├── hooks/
│   │   │   │   ├── index.js
│   │   │   │   └── README.md
│   │   │   │
│   │   │   ├── learning-dashboard/          # Learning & Training
│   │   │   │   ├── components/
│   │   │   │   ├── pages/
│   │   │   │   ├── services/
│   │   │   │   ├── hooks/
│   │   │   │   ├── index.js
│   │   │   │   └── README.md
│   │   │   │
│   │   │   ├── recruiter/                   # ATS & Recruiter Features
│   │   │   │   ├── components/
│   │   │   │   ├── pages/
│   │   │   │   ├── services/
│   │   │   │   ├── hooks/
│   │   │   │   ├── index.js
│   │   │   │   └── README.md
│   │   │   │
│   │   │   ├── job-dashboard/               # Job Search & Applications
│   │   │   │   ├── components/
│   │   │   │   ├── pages/
│   │   │   │   ├── services/
│   │   │   │   ├── hooks/
│   │   │   │   ├── index.js
│   │   │   │   └── README.md
│   │   │   │
│   │   │   └── profile/                     # User Profiles
│   │   │       ├── components/
│   │   │       ├── pages/
│   │   │       ├── services/
│   │   │       ├── hooks/
│   │   │       ├── index.js
│   │   │       └── README.md
│   │   │
│   │   ├── shared/                          # Shared across all modules
│   │   │   ├── components/                  # Reusable UI components
│   │   │   ├── layouts/                     # Page layout components
│   │   │   ├── hooks/                       # Custom hooks
│   │   │   ├── utils/                       # Utility functions
│   │   │   ├── contexts/                    # Global state contexts
│   │   │   ├── styles/                      # Global CSS
│   │   │   ├── index.js
│   │   │   └── README.md
│   │   │
│   │   ├── context/                         # Global contexts (if needed)
│   │   ├── redux/                           # Redux store (if using)
│   │   ├── pages/                           # Root pages (public pages)
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── styles/
│   │
│   ├── public/
│   ├── jsconfig.json                        # Path alias configuration ✅ NEW
│   ├── package.json
│   ├── tailwind.config.js
│   └── README.md
│
├── server/
│   ├── modules/                             # Feature-based modules ✅ NEW
│   │   ├── auth/                            # Authentication
│   │   │   ├── auth.controller.js
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.service.js
│   │   │   ├── auth.model.js
│   │   │   ├── auth.validator.js
│   │   │   └── README.md
│   │   │
│   │   ├── learning/                        # Learning features
│   │   │   ├── learning.controller.js
│   │   │   ├── learning.routes.js
│   │   │   ├── learning.service.js
│   │   │   ├── learning.model.js
│   │   │   ├── learning.validator.js
│   │   │   └── README.md
│   │   │
│   │   ├── recruiter/                       # Recruiter/ATS
│   │   │   ├── recruiter.controller.js
│   │   │   ├── recruiter.routes.js
│   │   │   ├── recruiter.service.js
│   │   │   ├── recruiter.model.js
│   │   │   ├── recruiter.validator.js
│   │   │   └── README.md
│   │   │
│   │   ├── jobs/                            # Job management
│   │   │   ├── jobs.controller.js
│   │   │   ├── jobs.routes.js
│   │   │   ├── jobs.service.js
│   │   │   ├── jobs.model.js
│   │   │   ├── jobs.validator.js
│   │   │   └── README.md
│   │   │
│   │   ├── candidates/                      # Candidate profiles
│   │   │   ├── candidates.controller.js
│   │   │   ├── candidates.routes.js
│   │   │   ├── candidates.service.js
│   │   │   ├── candidates.model.js
│   │   │   ├── candidates.validator.js
│   │   │   └── README.md
│   │   │
│   │   ├── applications/                    # Job applications
│   │   │   ├── applications.controller.js
│   │   │   ├── applications.routes.js
│   │   │   ├── applications.service.js
│   │   │   ├── applications.model.js
│   │   │   ├── applications.validator.js
│   │   │   └── README.md
│   │   │
│   │   └── README.md
│   │
│   ├── shared/                              # Shared across modules ✅ NEW
│   │   ├── utils/                           # Common utilities
│   │   │   ├── logger.js
│   │   │   ├── validators.js
│   │   │   ├── helpers.js
│   │   │   └── constants.js
│   │   ├── middleware/                      # Shared middleware
│   │   │   ├── auth.middleware.js
│   │   │   ├── errorHandler.middleware.js
│   │   │   ├── validation.middleware.js
│   │   │   └── corsHandler.middleware.js
│   │   └── configs/
│   │       ├── database.js
│   │       └── env.js
│   │
│   ├── services/                            # Cross-cutting services ✅ NEW
│   │   ├── email.service.js
│   │   ├── file.service.js
│   │   ├── notification.service.js
│   │   ├── search.service.js
│   │   └── recommendation.service.js
│   │
│   ├── models/                              # [DEPRECATED] for backward compatibility
│   ├── routes/                              # [DEPRECATED] for backward compatibility
│   ├── middleware/                          # [DEPRECATED] for backward compatibility
│   │
│   ├── src/
│   │   ├── app.js                           # Main Express app
│   │   └── server.js                        # Server startup
│   │
│   ├── tests/
│   ├── app.js
│   ├── index.js
│   ├── server.js
│   ├── package.json
│   └── README.md
│
├── REFACTORING_GUIDE.md                     # ✅ NEW - Architecture overview
├── ARCHITECTURE_IMPLEMENTATION_GUIDE.md     # ✅ NEW - How to use the architecture
├── MIGRATION_CHECKLIST.md                   # ✅ NEW - Tracking migration progress
├── PROJECT_STRUCTURE.md                     # ✅ NEW - This file
├── jsconfig.json                            # ✅ NEW - Path aliases
└── package.json
```

---

## Key Improvements

### Client Structure Changes

**Before:**

```
src/
├── pages/                    # Mixed everything
├── components/               # Mixed everything
├── services/                 # Few services
├── hooks/                    # Few hooks
└── utils/
```

**After:**

```
src/
├── modules/                  # Feature-organized
│   ├── auth/
│   ├── learning-dashboard/
│   ├── recruiter/
│   ├── job-dashboard/
│   └── profile/
└── shared/                   # Reusable across features
    ├── components/
    ├── layouts/
    ├── hooks/
    └── utils/
```

### Server Structure Changes

**Before:**

```
server/
├── routes/                   # All routes mixed
├── models/                   # All models mixed
├── middleware/               # All middleware mixed
└── utils/
```

**After:**

```
server/
├── modules/                  # Feature-organized
│   ├── auth/
│   ├── learning/
│   ├── recruiter/
│   ├── jobs/
│   ├── candidates/
│   └── applications/
├── shared/                   # Reusable across modules
│   ├── middleware/
│   ├── utils/
│   └── configs/
└── services/                 # Cross-cutting services
```

---

## Benefits Achieved

### 1. **Easier Navigation**

```javascript
// Finding recruiter features
// OLD: Scattered in pages/, components/, routes/
// NEW: All in modules/recruiter/
```

### 2. **Better Organization**

```
Multiple developers can work independently:
- Developer 1: modules/auth/
- Developer 2: modules/learning-dashboard/
- Developer 3: modules/recruiter/
- And so on...
```

### 3. **Reduced Coupling**

- Modules don't depend on each other
- All share code goes to `shared/`
- Services layer handles cross-module calls

### 4. **Scalability**

```javascript
// Easy to add new features
- Add modules/new-feature/
  - components/
  - pages/
  - services/
  - hooks/
```

### 5. **Better Testing**

```javascript
// Each module is self-contained
// Easy to test independently
// Clear boundaries
```

### 6. **Cleaner Imports**

```javascript
// OLD
import Button from "../../../../shared/components/Button";
import { useAuth } from "../../../hooks/useAuth";

// NEW
import { Button } from "@components";
import { useAuth } from "@hooks";
```

---

## Index File System

### Module Exports

Each module has an `index.js` that exports its public API:

```javascript
// modules/auth/index.js
export { LoginPage, RegisterPage } from "./pages";
export { useAuth } from "./hooks";
export * as authService from "./services";
```

### Shared Exports

```javascript
// shared/components/index.js
export { Button } from "./Button";
export { Card } from "./Card";
// ... etc
```

---

## Path Aliases

Configured in `client/jsconfig.json`:

```json
{
  "@modules/*": "src/modules/*",
  "@shared/*": "src/shared/*",
  "@components/*": "src/shared/components/*",
  "@layouts/*": "src/shared/layouts/*",
  "@hooks/*": "src/shared/hooks/*",
  "@utils/*": "src/shared/utils/*",
  "@auth/*": "src/modules/auth/*",
  "@learning/*": "src/modules/learning-dashboard/*",
  "@recruiter/*": "src/modules/recruiter/*",
  "@jobs/*": "src/modules/job-dashboard/*",
  "@profile/*": "src/modules/profile/*"
}
```

---

## How to Navigate

### I need authentication code

→ `client/src/modules/auth/`
→ `server/modules/auth/`

### I need a reusable button

→ `client/src/shared/components/Button.jsx`

### I need to add learning feature

→ `client/src/modules/learning-dashboard/`
→ `server/modules/learning/`

### I need API utilities

→ `client/src/shared/utils/api.js`
→ `server/shared/utils/`

### I need shared layouts

→ `client/src/shared/layouts/`

---

## File Count Reduction

With proper organization:

- Easier to find files (less scrolling through long lists)
- Clear module boundaries
- Reduced cognitive load
- Faster onboarding for new developers

---

## Next Steps

1. **Follow REFACTORING_GUIDE.md** for detailed architecture
2. **Follow ARCHITECTURE_IMPLEMENTATION_GUIDE.md** for how to use it
3. **Follow MIGRATION_CHECKLIST.md** to track progress
4. **Read module README.md** files as you work with them

---

## FAQ

**Q: Where do I put a new component?**

- Reusable? → `shared/components/`
- For a specific module? → `modules/[module]/components/`

**Q: Where do I put API calls?**

- → `modules/[module]/services/`

**Q: Where do I put utilities?**

- Used by multiple modules? → `shared/utils/`
- Module-specific? → `modules/[module]/utils/` (create as needed)

**Q: Can modules import from other modules?**

- No, use `shared/` for shared code

**Q: How do I share state between modules?**

- Use contexts in `shared/contexts/`
- Or Redux store

---

**Note:** This structure is designed to be scalable, maintainable, and developer-friendly. As the project grows, this organization will make it easier to manage complexity.
