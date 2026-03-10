# Architecture Implementation Guide

## Quick Start: Working with the New Architecture

### 1. Finding Code Locations

#### I need to modify user authentication

→ `client/src/modules/auth/` (frontend)
→ `server/modules/auth/` (backend)

#### I need to add a learning feature

→ `client/src/modules/learning-dashboard/` (frontend)
→ `server/modules/learning/` (backend)

#### I need to add a recruiter feature

→ `client/src/modules/recruiter/` (frontend)
→ `server/modules/recruiter/` (backend)

#### I need a reusable button or component

→ `client/src/shared/components/`

#### I need API/data helpers

→ `client/src/shared/utils/`
→ `server/shared/utils/`

### 2. Import Patterns

#### Importing from Modules

```javascript
// Frontend
import { LoginPage, useAuth } from "@auth";
import { CodingPractice, learningApi } from "@learning";
import { RecruiterDashboard, recruiterApi } from "@recruiter";
import { JobList, jobApi } from "@jobs";

// Or specific imports
import { LoginPage } from "@auth/pages/LoginPage";
import { useAuth } from "@auth/hooks/useAuth";
```

#### Importing Shared Code

```javascript
import { Button, Card, Modal } from "@components";
import { MainLayout, DashboardLayout } from "@layouts";
import { useAuth, useToast } from "@hooks";
import * as api from "@utils/api";
```

#### Backend Imports

```javascript
// Controllers
const userService = require("../services/user.service");

// Models
const User = require("../models/User");

// Utils
const { validateEmail } = require("../../shared/utils/validators");
```

### 3. Creating a New Component

#### Frontend: In a Module

```javascript
// modules/learning-dashboard/components/NewFeature.jsx
import React from "react";
import { Button, Card } from "@components";
import { useAuth } from "@hooks";
import * as learningApi from "../services/learningApi";

export default function NewFeature() {
  const { user } = useAuth();

  return (
    <Card>
      <h2>New Feature</h2>
      <Button>Click me</Button>
    </Card>
  );
}
```

#### Frontend: In Shared

```javascript
// shared/components/NewSharedComponent.jsx
import React from "react";

export default function NewSharedComponent({ children, className }) {
  return <div className={`shared-component ${className}`}>{children}</div>;
}

// Then export from shared/components/index.js
export { default as NewSharedComponent } from "./NewSharedComponent";
```

### 4. Creating a New Route (Backend)

#### Step 1: Create Model

```javascript
// modules/feature/feature.model.js
const mongoose = require("mongoose");

const featureSchema = new mongoose.Schema({
  title: String,
  // ... fields
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Feature", featureSchema);
```

#### Step 2: Create Service

```javascript
// modules/feature/feature.service.js
const Feature = require("./feature.model");

class FeatureService {
  async getAll() {
    return Feature.find();
  }

  async create(data) {
    const feature = new Feature(data);
    return feature.save();
  }

  async update(id, data) {
    return Feature.findByIdAndUpdate(id, data, { new: true });
  }
}

module.exports = new FeatureService();
```

#### Step 3: Create Controller

```javascript
// modules/feature/feature.controller.js
const featureService = require("./feature.service");

class FeatureController {
  async getAll(req, res) {
    try {
      const features = await featureService.getAll();
      res.json({ success: true, data: features });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }

  async create(req, res) {
    try {
      const feature = await featureService.create(req.body);
      res.status(201).json({ success: true, data: feature });
    } catch (error) {
      res.status(400).json({ success: false, error: error.message });
    }
  }
}

module.exports = new FeatureController();
```

#### Step 4: Create Routes

```javascript
// modules/feature/feature.routes.js
const express = require("express");
const controller = require("./feature.controller");
const { verifyToken } = require("../../shared/middleware/auth.middleware");

const router = express.Router();

router.get("/", controller.getAll);
router.post("/", verifyToken, controller.create);

module.exports = router;
```

#### Step 5: Mount Routes

```javascript
// In app.js
const featureRoutes = require("./modules/feature/feature.routes");
app.use("/api/features", featureRoutes);
```

### 5. Creating a Hook

```javascript
// modules/learning-dashboard/hooks/useLearningProgress.js
import { useState, useEffect } from "react";
import * as learningApi from "../services/learningApi";

export function useLearningProgress() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const data = await learningApi.getProgress();
      setProgress(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return { progress, loading, refetch: fetchProgress };
}
```

### 6. Creating a Service

```javascript
// modules/recruiter/services/recruiterApi.js
import * as api from "@utils/api";

export async function searchCandidates(filters) {
  return api.post("/api/recruiter/candidates/search", filters);
}

export async function saveCandidates(candidateIds) {
  return api.post("/api/recruiter/candidates/save", { candidateIds });
}

export async function getRecruiterJobs() {
  return api.get("/api/recruiter/jobs");
}
```

### 7. Common Patterns

#### Protected Routes

```javascript
import { ProtectedRoute } from "@auth/components/ProtectedRoute";

<Routes>
  <Route element={<ProtectedRoute requiredRole="candidate" />}>
    <Route path="/jobs" element={<JobDashboard />} />
    <Route path="/learn" element={<LearningDashboard />} />
  </Route>

  <Route element={<ProtectedRoute requiredRole="recruiter" />}>
    <Route path="/recruiter" element={<RecruiterDashboard />} />
  </Route>
</Routes>;
```

#### API Calls with Loading

```javascript
import { useState, useEffect } from "react";
import { useToast } from "@hooks";

export function useJobList(filters) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showError } = useToast();

  useEffect(() => {
    loadJobs();
  }, [filters]);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const data = await jobApi.searchJobs(filters);
      setJobs(data);
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return { jobs, loading, reload: loadJobs };
}
```

#### Form Submission

```javascript
import { useState } from "react";
import { useToast } from "@hooks";

export function JobPostForm() {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const { showSuccess, showError } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await recruitrApi.postJob(formData);
      showSuccess("Job posted successfully!");
      // reset form
    } catch (error) {
      showError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return <form onSubmit={handleSubmit}>{/* form fields */}</form>;
}
```

### 8. Module Dependencies

```
shared/
  ↑
  ├─ auth/
  │   ├─ learning-dashboard/
  │   ├─ recruiter/
  │   ├─ job-dashboard/
  │   └─ profile/
  └─ All modules depend on shared
```

**Rule:** Modules should NOT depend on other modules. Use shared utilities for cross-module concerns.

### 9. File Naming Conventions

**Frontend:**

- Components: `PascalCase.jsx` → `UserProfile.jsx`
- Pages: `PascalCase.jsx` → `ProfilePage.jsx`
- Hooks: `camelCase.js` → `useUserProfile.js`
- Services: `camelCase.js` → `userApi.js`
- Utilities: `camelCase.js` → `validators.js`

**Backend:**

- Controllers: `snake_case.controller.js` → `user.controller.js`
- Services: `snake_case.service.js` → `user.service.js`
- Models: `PascalCase.js` → `User.js`
- Routes: `snake_case.routes.js` → `user.routes.js`

### 10. Testing Module Code

```javascript
// Test for service
describe("UserService", () => {
  it("should create user", async () => {
    const user = await userService.create({
      email: "test@test.com",
      password: "pass123",
    });
    expect(user).toBeDefined();
  });
});

// Test for component
describe("UserProfile", () => {
  it("should render profile", () => {
    const { getByText } = render(<UserProfile />);
    expect(getByText("Profile")).toBeInTheDocument();
  });
});
```

---

## FAQ

**Q: Where should I put a utility function?**
A: If used by multiple modules → `shared/utils/`. If module-specific → in that module's folder.

**Q: Can modules import from other modules?**
A: No, keep modules independent. Share code through the `shared/` folder.

**Q: How do I handle cross-module state?**
A: Use global contexts or Redux in the shared folder, not in modules.

**Q: What if a service needs to work with multiple modules?**
A: Put it in `server/services/` (backend) or `shared/utils/` (frontend).

**Q: How do I use environment variables?**
A: Backend: `process.env.VAR_NAME`
Frontend: `process.env.REACT_APP_VAR_NAME` (via `.env`)

---

## Checklist for Migration

- [ ] Understand module structure
- [ ] Know where to find code (auth, learning, recruiter, jobs, profile)
- [ ] Use absolute imports with aliases (@auth, @learning, etc.)
- [ ] Follow naming conventions
- [ ] Keep modules independent
- [ ] Use shared/ for reusable code
- [ ] Create proper service layer
- [ ] Document new components/features
- [ ] Write tests for new code
