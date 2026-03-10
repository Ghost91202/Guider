# Server Modules Architecture

## Overview

The server code is organized into feature-based modules, each containing:

- **controller** - Request handlers and business logic
- **routes** - API endpoints
- **service** - Business logic and data operations
- **model** - Database schema (Mongoose)
- **validator** - Input validation schemas

## Module Structure

Each module follows this pattern:

```
modules/
└── [module-name]/
    ├── [module].controller.js    # Endpoint handlers
    ├── [module].routes.js         # Route definitions
    ├── [module].service.js        # Business logic
    ├── [module].model.js          # Mongoose models
    ├── [module].validator.js      # Input validation
    └── README.md                  # Module documentation
```

## Architecture Pattern

### Controller → Service → Model

```
Client Request
    ↓
Route Handler (in routes.js)
    ↓
Controller (validates input, calls service)
    ↓
Service (business logic layer)
    ↓
Model (database operations)
    ↓
Database
```

## Modules

### 1. Auth Module

Handles authentication, user registration, login, and token management.

**Endpoints:**

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `POST /auth/refresh` - Refresh tokens
- `GET /auth/me` - Get current user

**Files:**

- `auth.controller.js`
- `auth.routes.js`
- `auth.service.js`
- `auth.model.js`

### 2. Learning Module

Handles learning features: coding challenges, interview prep, roadmaps, etc.

**Endpoints:**

- `GET /learning/roadmaps` - Get all roadmaps
- `POST /learning/challenges` - Get coding challenges
- `POST /learning/submit` - Submit solution
- `GET /learning/progress` - Get user progress

**Files:**

- `learning.controller.js`
- `learning.routes.js`
- `learning.service.js`
- `learning.model.js`

### 3. Recruiter Module

Handles recruiter-specific features: job posting, candidate management, etc.

**Endpoints:**

- `GET /recruiter/jobs` - Get recruiter's jobs
- `POST /recruiter/jobs` - Create job
- `GET /recruiter/candidates` - Search candidates
- `POST /recruiter/candidates/save` - Save candidate

**Files:**

- `recruiter.controller.js`
- `recruiter.routes.js`
- `recruiter.service.js`
- `recruiter.model.js`

### 4. Jobs Module

Handles job search and job-related features for candidates.

**Endpoints:**

- `GET /jobs` - Search jobs
- `GET /jobs/:id` - Get job details
- `POST /jobs/:id/apply` - Apply for job
- `GET /jobs/saved` - Get saved jobs

**Files:**

- `jobs.controller.js`
- `jobs.routes.js`
- `jobs.service.js`
- `jobs.model.js`

### 5. Candidates Module

Handles candidate profile, resume, and preference management.

**Endpoints:**

- `GET /candidates/profile` - Get candidate profile
- `PUT /candidates/profile` - Update profile
- `POST /candidates/resume` - Upload resume
- `GET /candidates/preferences` - Get preferences

**Files:**

- `candidates.controller.js`
- `candidates.routes.js`
- `candidates.service.js`
- `candidates.model.js`

### 6. Applications Module

Handles job applications and application tracking.

**Endpoints:**

- `GET /applications` - Get user's applications
- `GET /applications/:id` - Get application details
- `PUT /applications/:id` - Update application status
- `DELETE /applications/:id` - Withdraw application

**Files:**

- `applications.controller.js`
- `applications.routes.js`
- `applications.service.js`
- `applications.model.js`

## Shared Services

Cross-cutting services that support multiple modules:

```
services/
├── email.service.js           # Email sending
├── file.service.js            # File upload/management
├── notification.service.js    # Notifications
├── search.service.js          # Advanced search
└── recommendation.service.js  # Job recommendations
```

## Shared Utilities

Common utilities used across modules:

```
shared/
├── utils/
│   ├── logger.js              # Logging
│   ├── validators.js          # Data validation
│   ├── helpers.js             # Helper functions
│   └── constants.js           # App constants
├── middleware/
│   ├── auth.middleware.js     # JWT verification
│   ├── errorHandler.js        # Error handling
│   ├── validation.js          # Request validation
│   └── corsHandler.js         # CORS configuration
└── configs/
    ├── database.js            # Database connection
    ├── redis.js               # Redis configuration
    └── env.js                 # Environment setup
```

## Best Practices

### 1. Service Layer

All business logic should go in the service layer, not controllers.

```javascript
// ✓ Good
// Controller
async create(req, res) {
  const user = await userService.createUser(req.body);
  res.json(user);
}

// ✗ Avoid
// Putting logic in controller
async create(req, res) {
  const { name, email } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  res.json(user);
}
```

### 2. Error Handling

Use consistent error responses across modules.

```javascript
try {
  const result = await service.doSomething();
  res.json({ success: true, data: result });
} catch (error) {
  res.status(400).json({
    success: false,
    error: error.message,
  });
}
```

### 3. Validation

Validate input at route level using validators.

```javascript
// routes.js
router.post("/", validateRequest(createUserValidator), controller.create);
```

### 4. Authorization

Check permissions in middleware and controller.

```javascript
async getUsers(req, res) {
  // Check if user is authorized
  if (req.user.role !== 'admin') {
    return res.status(403).json({ error: 'Unauthorized' });
  }
  // ... rest of logic
}
```

## Setting Up New Module

1. **Create module folder**: `modules/[feature-name]/`
2. **Create files**: controller, routes, service, model, validator
3. **Implement model** first (database schema)
4. **Implement service** (business logic)
5. **Implement controller** (request handlers)
6. **Implement routes** (endpoint definitions)
7. **Add validation** in validator file
8. **Mount routes** in main `app.js`

Example:

```javascript
// In server/src/app.js or main app file
const featureRoutes = require("./modules/feature/feature.routes");
app.use("/api/feature", featureRoutes);
```

## Related Documentation

- See individual module README.md files for details
- See `/REFACTORING_GUIDE.md` for overall architecture
