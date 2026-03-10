# Implementation Setup Guide: Experience-Level Roadmaps

## Quick Start Checklist

- [ ] Understanding the system architecture
- [ ] Check current component files
- [ ] Fix CSS syntax error blocking component import
- [ ] Create API routes file
- [ ] Implement all endpoint handlers
- [ ] Update main app.js to mount roadmap routes
- [ ] Run seed data to populate MongoDB
- [ ] Test API endpoints
- [ ] Update frontend to use real API calls
- [ ] Integrate components into navigation
- [ ] End-to-end testing

## System Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│              Frontend (React)                        │
│                                                     │
│  AdvancedRoadmapBuilder.js ──┐                      │
│  ExperienceRoadmap.js ────────┼─► API Calls         │
│  Navigation Routes ───────────┘                     │
└─────────────┬───────────────────────────────────────┘
              │
        HTTP GET/POST
              │
┌─────────────▼───────────────────────────────────────┐
│          Backend (Express)                          │
│                                                     │
│  server/routes/roadmaps.js ──────┐                 │
│  ├── GET /api/roadmaps             │                |
│  ├── GET /api/roadmaps/:id         │                |
│  ├── GET /api/roadmaps/:id/topics   │ ──────►       │
│  ├── GET /api/roadmaps/:id/topics/:topicId │       │
│  ├── GET /api/roadmaps/:id/experience-levels │     │
│  └── GET /api/roadmaps/:id/interview-questions │   │
└─────────────┬───────────────────────────────────────┘
              │
        MongoDB Queries
              │
┌─────────────▼───────────────────────────────────────┐
│              MongoDB                                │
│                                                     │
│  CareerRoadmap Collection                          │
│  ├── experienceLevels: {...}                       │
│  ├── topics: [...]                                  │
│  └── experienceWiseResources: {...}                │
└─────────────────────────────────────────────────────┘
```

## Step 1: Verify Component Files

Check that these files exist in your workspace:

```bash
# Frontend components
ls -la client/src/pages/AdvancedRoadmapBuilder.js
ls -la client/src/components/ExperienceRoadmap.js

# Styling
ls -la client/src/styles/AdvancedRoadmapBuilder.css
ls -la client/src/styles/ExperienceRoadmap.css

# Seed data
ls -la server/seed-experience-roadmaps.js

# Updated models
ls -la server/models/CareerRoadmap.js
```

Expected output: All files should exist (created in previous phase).

## Step 2: Fix CSS Syntax Error

**Current Issue:** `AdvancedRoadmapBuilder.css` has error at line 28

### Check the error:

```bash
# Look at the problematic CSS around line 28
sed -n '20,35p' client/src/styles/AdvancedRoadmapBuilder.css
```

### Solution approaches:

1. **Re-create the file with corrected CSS** (recommended)
2. **Manually edit the CSS** if error is minor

The CSS error blocks the entire component from working. This needs to be fixed before moving forward.

## Step 3: Create Backend Routes File

Create `server/routes/roadmaps.js`:

```bash
# If file doesn't exist, create it
touch server/routes/roadmaps.js
```

This file will contain all API endpoint implementations from the API Integration Guide.

## Step 4: Update Server app.js

Add roadmap routes to `server/app.js`:

```javascript
// Add this line with other route imports (around line 30-50)
const roadmapRoutes = require("./routes/roadmaps");

// Add this line with other app.use() calls (around line 100-120)
app.use("/api", roadmapRoutes);
```

## Step 5: Seed MongoDB with Data

Run the seed script to populate example roadmaps:

```bash
# Navigate to server directory
cd server

# Run seed script
node seed-experience-roadmaps.js

# Expected output:
# Connected to MongoDB
# Seeded or found roadmap: React Developer
# Success!
```

### Verify data was seeded:

```bash
# Using MongoDB CLI (if installed)
mongo
> use guider
> db.carerroadmaps.findOne()

# Or using Node.js
cd server
node -e "
const mongoose = require('mongoose');
const CareerRoadmap = require('./models/CareerRoadmap');
mongoose.connect('mongodb://localhost:27017/guider', () => {
  CareerRoadmap.findOne().then(r => {
    console.log('Roadmap:', r.name);
    console.log('Topics:', r.topics.length);
    console.log('Experience levels:', Object.keys(r.experienceLevels));
    process.exit();
  });
});
"
```

## Step 6: Test API Endpoints

### Start the server in one terminal:

```bash
cd server
npm run dev
# Should output: Server running on port 5000
```

### Test endpoints in another terminal:

```bash
# Test 1: Get all roadmaps
curl http://localhost:5000/api/roadmaps | jq

# Expected response:
# {
#   "roadmaps": [
#     {
#       "name": "React Developer Roadmap",
#       "id": "...",
#       ...
#     }
#   ],
#   "total": 1
# }

# Test 2: Get roadmap by ID (replace ID with actual ID from Test 1)
ROADMAP_ID="..."
curl http://localhost:5000/api/roadmaps/$ROADMAP_ID | jq

# Test 3: Get topics for beginner experience
curl "http://localhost:5000/api/roadmaps/$ROADMAP_ID/topics?experience=beginner" | jq

# Test 4: Get interview questions
curl "http://localhost:5000/api/roadmaps/$ROADMAP_ID/interview-questions?experience=intermediate" | jq

# Test 5: Get experience level details
curl "http://localhost:5000/api/roadmaps/$ROADMAP_ID/experience-levels/intermediate" | jq
```

## Step 7: Update Frontend Components

### Update AdvancedRoadmapBuilder.js

Replace mock data with API calls:

```javascript
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const AdvancedRoadmapBuilder = () => {
  const { roadmapId = "react-developer" } = useParams();
  const [roadmap, setRoadmap] = useState(null);
  const [topics, setTopics] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState("beginner");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoadmapData();
  }, [roadmapId, selectedExperience]);

  const fetchRoadmapData = async () => {
    try {
      setLoading(true);

      // Fetch roadmap
      const roadmapRes = await fetch(`/api/roadmaps/${roadmapId}`);
      if (!roadmapRes.ok) throw new Error("Roadmap not found");
      const roadmapData = await roadmapRes.json();
      setRoadmap(roadmapData.roadmap);

      // Fetch topics for experience level
      const topicsRes = await fetch(
        `/api/roadmaps/${roadmapId}/topics?experience=${selectedExperience}`,
      );
      const topicsData = await topicsRes.json();
      setTopics(topicsData.topics);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;
  if (!roadmap) return <div>Roadmap not found</div>;

  return (
    <div className="advanced-roadmap-builder">
      {/* Experience selector */}
      <div className="experience-selector">
        {["beginner", "intermediate", "advanced", "expert"].map((level) => (
          <button
            key={level}
            className={`experience-btn ${selectedExperience === level ? "active" : ""}`}
            onClick={() => setSelectedExperience(level)}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>

      {/* Topics display */}
      <div className="topics-container">
        {topics.map((topic) => (
          <div key={topic.topicId} className="topic-card">
            <h3>{topic.topicName}</h3>
            <p>{topic.description}</p>
            <div className="resources-count">
              {topic.resources.length} resources • {topic.estimatedDays} days
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvancedRoadmapBuilder;
```

## Step 8: Add Routes to App.js

Update `client/src/App.js` or your main routing file:

```javascript
import AdvancedRoadmapBuilder from './pages/AdvancedRoadmapBuilder';
import ExperienceRoadmap from './components/ExperienceRoadmap';

// Add these routes
<Route path="/roadmaps/advanced" element={<AdvancedRoadmapBuilder />} />
<Route path="/roadmaps/experience/:experience" element={<ExperienceRoadmap />} />
```

## Step 9: Add Navigation Links

Update your navigation component to include links to the new roadmap views:

```javascript
// In your navigation/header component
<Link to="/roadmaps/advanced">Advanced Roadmaps</Link>
<Link to="/roadmaps/experience/beginner">Beginner Roadmap</Link>
```

## Step 10: Test End-to-End

### Start both frontend and backend:

```bash
# Terminal 1: Backend
cd server
npm run dev

# Terminal 2: Frontend
cd client
npm start
```

### Manual testing:

1. Open http://localhost:3000
2. Navigate to Advanced Roadmaps page
3. Click different experience levels (Beginner, Intermediate, Advanced, Expert)
4. Topics should update based on selection
5. Click on a topic to view details
6. Check that resources are filtered appropriately

## Step 11: Verify Data Flow

### Check what data is returned:

1. Open browser DevTools (F12)
2. Go to Network tab
3. Navigate to roadmap page
4. Look for requests to `/api/roadmaps/...`
5. Verify response contains:
   - For topics endpoint: topics array with filtered resources
   - For experience endpoint: experience level details
   - For interview-questions: question list suitable for level

### Common issues and fixes:

| Issue                   | Likely Cause                 | Fix                                                             |
| ----------------------- | ---------------------------- | --------------------------------------------------------------- |
| 404 Not Found           | Routes not mounted in app.js | Check roadmap routes are imported and use'd in app.js           |
| Empty topics list       | Wrong roadmap ID             | Check ROADMAP_ID in seed file matches URL                       |
| Resources not filtering | Query params not working     | Verify ?experience=beginner in URL and filter logic in endpoint |
| Styling looks broken    | CSS file not imported        | Check import statement in component, verify CSS file path       |
| Component not rendering | CSS syntax error             | Fix AdvancedRoadmapBuilder.css line 28 error                    |

## Database Verification

### Check MongoDB for seeded data:

```bash
# Using mongoose connection
node -e "
const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider';
mongoose.connect(uri, {useNewUrlParser: true, useUnifiedTopology: true}, async () => {
  try {
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    console.log('Collections:', collections.map(c => c.name));

    const count = await db.collection('carerroadmaps').countDocuments();
    console.log('Roadmaps in database:', count);

    const sample = await db.collection('carerroadmaps').findOne();
    if (sample) {
      console.log('Sample roadmap:', {
        name: sample.name,
        topicsCount: sample.topics?.length,
        experienceLevels: Object.keys(sample.experienceLevels || {})
      });
    }
  } finally {
    mongoose.disconnect();
  }
});
"
```

## Performance Considerations

### Optimization checklist:

- [ ] Add pagination to topic lists (limit 10 per page)
- [ ] Cache experience-level data (rarely changes)
- [ ] Use MongoDB indexes on frequently filtered fields
- [ ] Implement lazy loading for resource lists
- [ ] Minimize API calls on component updates

### Add pagination to API:

```javascript
// Get topics with pagination
fetch(`/api/roadmaps/${id}/topics?experience=beginner&page=1&limit=10`);
```

## Debugging Tips

### Enable detailed logging:

```javascript
// In AdvancedRoadmapBuilder.js
useEffect(() => {
  console.log("Fetching roadmap:", roadmapId);
  console.log("Experience level:", selectedExperience);
  fetchRoadmapData();
}, [roadmapId, selectedExperience]);

const fetchRoadmapData = async () => {
  try {
    console.log("API call: /api/roadmaps/" + roadmapId);
    const res = await fetch(`/api/roadmaps/${roadmapId}`);
    console.log("Response status:", res.status);
    const data = await res.json();
    console.log("Roadmap data:", data);
    setRoadmap(data.roadmap);
  } catch (error) {
    console.error("Fetch error:", error);
  }
};
```

### Monitor API in backend:

```javascript
// In server/routes/roadmaps.js
router.get("/api/roadmaps/:roadmapId/topics", async (req, res) => {
  console.log("Request params:", req.params);
  console.log("Query params:", req.query);
  try {
    // ... logic
  } catch (error) {
    console.error("Error in topics endpoint:", error);
    res.status(500).json({ error: error.message });
  }
});
```

## Success Criteria

You'll know everything is working when:

✅ API endpoints return data without 404 or 500 errors
✅ Frontend displays roadmap with experience selector
✅ Changing experience level updates topics list
✅ Resources are filtered appropriately for each level
✅ Interview questions appear for each topic
✅ Mobile layout is responsive
✅ No console errors in browser

## Next Steps After Setup

1. **Add User Progress Tracking**: Track which topics user has completed
2. **Implement Recommendations**: Suggest next topics based on progress
3. **Add Assessments**: Create quizzes to test knowledge
4. **Enable Bookmarking**: Let users save favorite resources
5. **Create Certificates**: Issue completion certificates per experience level

## File Structure Reference

```
Guider/
├── server/
│   ├── routes/
│   │   ├── roadmaps.js ← CREATE THIS FILE with all endpoints
│   │   ├── ats.js
│   │   └── candidateSearch.js
│   ├── models/
│   │   ├── CareerRoadmap.js ← UPDATED with experience levels
│   │   └── ...
│   ├── seed-experience-roadmaps.js ← RUN THIS
│   ├── app.js ← UPDATE (add roadmap routes)
│   └── ...
├── client/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── AdvancedRoadmapBuilder.js ← UPDATE (use API)
│   │   │   └── ...
│   │   ├── components/
│   │   │   ├── ExperienceRoadmap.js ← Component ready
│   │   │   └── ...
│   │   ├── styles/
│   │   │   ├── AdvancedRoadmapBuilder.css ← FIX ERROR
│   │   │   ├── ExperienceRoadmap.css
│   │   │   └── ...
│   │   ├── App.js ← UPDATE (add routes)
│   │   └── ...
│   └── ...
└── DOCUMENTATION FILES ← YOU ARE HERE
```

## Support Resources

- **Experience Level Roadmaps Docs**: `EXPERIENCE_LEVEL_ROADMAPS.md`
- **API Integration Guide**: `APIs_AND_INTEGRATION_GUIDE.md`
- **Component Details**: Check JSDoc comments in component files
- **Schema Reference**: See `server/models/CareerRoadmap.js`
- **Seed Data Example**: See `server/seed-experience-roadmaps.js`
