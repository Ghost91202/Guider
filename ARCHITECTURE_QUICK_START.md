# Quick Start: Finding Code in the New Architecture

## 🎯 TL;DR - Quick Location Guide

### I need to work on...

#### **Authentication**

```
Frontend: client/src/modules/auth/
Backend:  server/modules/auth/
```

#### **Learning Features** (courses, challenges, mock interviews, etc.)

```
Frontend: client/src/modules/learning-dashboard/
Backend:  server/modules/learning/
```

#### **Recruiter Features** (ATS, candidate search, job posting)

```
Frontend: client/src/modules/recruiter/
Backend:  server/modules/recruiter/
```

#### **Job Search & Applications**

```
Frontend: client/src/modules/job-dashboard/
Backend:  server/modules/jobs/
```

#### **User Profiles**

```
Frontend: client/src/modules/profile/
Backend:  server/modules/candidates/ (which includes profiles)
```

#### **Reusable Components** (Button, Card, Modal, etc.)

```
Frontend: client/src/shared/components/
```

#### **Utilities & Helpers** (API calls, validators, etc.)

```
Frontend: client/src/shared/utils/
Backend:  server/shared/utils/
```

---

## 📁 File Location Quick Map

### Frontend Structure

```
client/src/
│
├── modules/                  ← Feature modules
│   ├── auth/
│   ├── learning-dashboard/
│   ├── recruiter/
│   ├── job-dashboard/
│   └── profile/
│
├── shared/                   ← Reusable code
│   ├── components/
│   ├── layouts/
│   ├── hooks/
│   ├── utils/
│   └── contexts/
│
├── App.jsx                   ← Main app
└── index.js                  ← Entry point
```

### Backend Structure

```
server/
│
├── modules/                  ← Feature modules
│   ├── auth/
│   ├── learning/
│   ├── recruiter/
│   ├── jobs/
│   ├── candidates/
│   └── applications/
│
├── shared/                   ← Shared code
│   ├── middleware/
│   ├── utils/
│   └── configs/
│
├── services/                 ← Cross-cutting services
│
└── app.js                    ← Express setup
```

---

## 🔍 Finding Specific Things

### React Components

**Looking for a button component?**

```
→ client/src/shared/components/Button.jsx
import { Button } from '@components';
```

**Looking for login form?**

```
→ client/src/modules/auth/components/LoginForm.jsx
import { LoginForm } from '@auth/components/LoginForm';
```

**Looking for job card component?**

```
→ client/src/modules/job-dashboard/components/JobCard.jsx
import { JobCard } from '@jobs/components/JobCard';
```

### Pages/Full Pages

**Looking for login page?**

```
→ client/src/modules/auth/pages/LoginPage.jsx
```

**Looking for learning dashboard?**

```
→ client/src/modules/learning-dashboard/pages/LearningDashboardPage.jsx
```

**Looking for recruiter dashboard?**

```
→ client/src/modules/recruiter/pages/RecruiterDashboardPage.jsx
```

### Services/API Calls

**Looking for auth API calls?**

```
→ client/src/modules/auth/services/authService.js
import * as authService from '@auth/services/authService';
```

**Looking for job search API?**

```
→ client/src/modules/job-dashboard/services/jobApi.js
import * as jobApi from '@jobs/services/jobApi';
```

**Looking for general API utilities?**

```
→ client/src/shared/utils/api.js
import * as api from '@utils/api';
```

### Custom Hooks

**Looking for auth hook?**

```
→ client/src/modules/auth/hooks/useAuth.js
import { useAuth } from '@auth/hooks/useAuth';
```

**Looking for learning progress hook?**

```
→ client/src/modules/learning-dashboard/hooks/useLearningProgress.js
import { useLearningProgress } from '@learning/hooks/useLearningProgress';
```

**Looking for shared hooks?**

```
→ client/src/shared/hooks/
import { useToast } from '@hooks';
```

### Backend Controllers/Routes

**Looking for auth controller?**

```
→ server/modules/auth/auth.controller.js
```

**Looking for auth routes?**

```
→ server/modules/auth/auth.routes.js
```

**Looking for recruiter service?**

```
→ server/modules/recruiter/recruiter.service.js
```

**Looking for job model?**

```
→ server/modules/jobs/jobs.model.js
```

---

## 📚 Import Examples

### Component Imports

```javascript
// Good ✅
import { Button, Card, Modal } from "@components";
import { LoginPage } from "@auth/pages/LoginPage";
import { JobCard } from "@jobs/components/JobCard";

// Avoid ❌
import Button from "../../../../shared/components/Button";
import LoginPage from "../../../modules/auth/pages/LoginPage";
```

### Hook Imports

```javascript
// Good ✅
import { useAuth } from "@auth/hooks/useAuth";
import { useLearningProgress } from "@learning/hooks/useLearningProgress";
import { useToast, useRedux } from "@hooks";

// Avoid ❌
import { useAuth } from "../../../modules/auth/hooks/useAuth";
```

### Service Imports

```javascript
// Good ✅
import * as jobApi from "@jobs/services/jobApi";
import * as api from "@utils/api";
import { recruiterApi } from "@recruiter/services";

// Avoid ❌
import jobApi from "../../../modules/job-dashboard/services/jobApi";
```

---

## 🛠️ Common Tasks

### Adding a New Component to a Module

1. Create file: `client/src/modules/[module]/components/MyComponent.jsx`
2. Add to module's `index.js`:
   ```javascript
   export { default as MyComponent } from "./components/MyComponent";
   ```
3. Import where needed:
   ```javascript
   import { MyComponent } from "@learning"; // or @auth, @recruiter, etc.
   ```

### Adding a New Reusable Component

1. Create file: `client/src/shared/components/MyComponent.jsx`
2. Add to `client/src/shared/components/index.js`:
   ```javascript
   export { default as MyComponent } from "./MyComponent";
   ```
3. Import anywhere:
   ```javascript
   import { MyComponent } from "@components";
   ```

### Adding a New Service/Hook

1. Create in module: `client/src/modules/[module]/services/myService.js`
2. Export from module `index.js`
3. Use: `import * as myService from '@learning/services/myService';`

### Adding a New Backend Route

1. Add method to: `server/modules/[module]/[module].controller.js`
2. Add route to: `server/modules/[module]/[module].routes.js`
3. Mount in app.js: `app.use('/api/[module]', require('./modules/[module]/routes'));`

---

## 🧭 Navigation Tips

### Finding Frontend Code

```
1. Ask: "What feature is this?" → Go to that module
2. Ask: "Will other modules use this?" → If yes, put in shared/
3. Ask: "Is this a page or component?" → Put in pages/ or components/
4. Ask: "Is this data fetching?" → Put in services/
5. Ask: "Is this a React hook?" → Put in hooks/
```

### Example: Adding candidate search

```
1. Feature? → recruiter
2. Reusable? → No, recruiter-specific
3. Type? → Component
4. Result: client/src/modules/recruiter/components/CandidateSearch.jsx
```

### Example: Adding email validator

```
1. Feature? → Multiple features use this
2. Reusable? → Yes
3. Type? → Utility function
4. Result: client/src/shared/utils/validators.js
```

---

## 📖 Documentation Files

```
REFACTORING_GUIDE.md
     ↓
     Explains the overall architecture

ARCHITECTURE_IMPLEMENTATION_GUIDE.md
     ↓
     Shows HOW to use the architecture with examples

ARCHITECTURE_QUICK_START.md  ← YOU ARE HERE
     ↓
     Quick location guide

MIGRATION_CHECKLIST.md
     ↓
     Detailed migration tasks

PROJECT_STRUCTURE.md
     ↓
     Visual file tree

modules/*/README.md
     ↓
     Individual module documentation
```

---

## 🚀 First Time Setup

1. **Read this file** (you're doing it!)
2. **Look at project structure**: `PROJECT_STRUCTURE.md`
3. **Read module README**: When working on a feature
4. **Check examples**: In `ARCHITECTURE_IMPLEMENTATION_GUIDE.md`

---

## ❓ If You Can't Find Something

1. **Is it a component?** → Search in `modules/*/components/`
2. **Is it a hook?** → Search in `modules/*/hooks/`
3. **Is it a service?** → Search in `modules/*/services/`
4. **Is it shared?** → Look in `shared/`
5. **Is it backend?** → Follow the same pattern in `server/modules/`

**Still stuck?** → Check `MIGRATION_CHECKLIST.md` for file mappings

---

## 🎓 Learning Resources

### For Quick Questions

- This document (Quick Start)
- `PROJECT_STRUCTURE.md` (Visual structure)

### For Implementation Details

- `ARCHITECTURE_IMPLEMENTATION_GUIDE.md` (With code examples)

### For Complete Information

- `REFACTORING_GUIDE.md` (Comprehensive overview)

### For Finding Files

- `MIGRATION_CHECKLIST.md` (Complete file mapping)

---

## 🔄 Path Alias Reference

Use these in your imports:

| Alias         | Points To                          |
| ------------- | ---------------------------------- |
| `@modules/*`  | `src/modules/*`                    |
| `@shared/*`   | `src/shared/*`                     |
| `@components` | `src/shared/components/*`          |
| `@layouts`    | `src/shared/layouts/*`             |
| `@hooks`      | `src/shared/hooks/*`               |
| `@utils`      | `src/shared/utils/*`               |
| `@context`    | `src/context/*`                    |
| `@auth`       | `src/modules/auth/*`               |
| `@learning`   | `src/modules/learning-dashboard/*` |
| `@recruiter`  | `src/modules/recruiter/*`          |
| `@jobs`       | `src/modules/job-dashboard/*`      |
| `@profile`    | `src/modules/profile/*`            |

---

## Pro Tips 💡

1. **Always use path aliases** - They're a lifesaver for long paths
2. **Check module index.js** - To see what's exported
3. **Read module README** - When starting on a feature
4. **Keep modules independent** - Don't import from other modules
5. **Use shared for common code** - Not in individual modules
6. **Use services for API calls** - Not in components
7. **Keep components pure** - Logic in hooks/services

---

## Quick Checklist for New Components

- [ ] File in correct location?
- [ ] Exported from module index.js?
- [ ] Using path aliases in imports?
- [ ] Not importing from other modules?
- [ ] Logic in service/hook, not component?
- [ ] Component is reusable/pure?
- [ ] Prop types documented?

---

**Remember**: If you're ever confused about where something should go, ask:

> "What feature is this for? If it's for one feature, it goes in that module. If it's for multiple features, it goes in shared."

That one question will solve 90% of organization confusion!
