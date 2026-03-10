# Troubleshooting & Support Guide

## Common Issues and Solutions

### Issue 1: CSS Syntax Error in AdvancedRoadmapBuilder.css

**Error Message:** `} expected at line 28`

**Root Causes:**

- Missing semicolon in CSS property
- Unclosed brace `{`
- Invalid property/value pair
- Comments with incorrect syntax

**Solution:**

1. **Check the specific lines (25-35):**

```bash
sed -n '25,35p' client/src/styles/AdvancedRoadmapBuilder.css
```

2. **Look for common mistakes:**
   - Missing `;` at end of property
   - Missing `}` to close rule block
   - Invalid color values
   - Missing quotes in font names

3. **Validate CSS online:**
   - Copy the CSS content
   - Paste into https://jigsaw.w3.org/css-validator/
   - Look for error line and fix it

4. **Quick fix options:**

**Option A: Remove unused styles temporarily**

```bash
# Comment out problematic sections and rebuild
```

**Option B: Re-create the CSS file**

- Backup original: `cp client/src/styles/AdvancedRoadmapBuilder.css client/src/styles/AdvancedRoadmapBuilder.css.bak`
- Delete original: `rm client/src/styles/AdvancedRoadmapBuilder.css`
- Create a new minimal version or regenerate from template

**Option C: Manual fix**

```css
/* Example fix patterns */

/* ❌ WRONG - Missing semicolon */
.class { color: red }

/* ✅ CORRECT */
.class { color: red; }

/* ❌ WRONG - Missing closing brace */
.class { color: red;

/* ✅ CORRECT */
.class { color: red; }

/* ❌ WRONG - Unclosed comment */
.class { /* color: red; }

/* ✅ CORRECT */
.class { /* color: red; */ }
```

---

### Issue 2: Components Not Rendering

**Symptoms:**

- Blank page
- Component doesn't appear
- Console shows import errors

**Solutions:**

1. **Check imports in component:**

```javascript
// ✅ CORRECT
import styles from "../styles/AdvancedRoadmapBuilder.css";

// ❌ WRONG
import "./styles/AdvancedRoadmapBuilder.css";
```

2. **Verify file paths:**

```bash
# Check that files exist
ls -la client/src/pages/AdvancedRoadmapBuilder.js
ls -la client/src/styles/AdvancedRoadmapBuilder.css

# Check that imports reference correct paths
grep -n "import" client/src/pages/AdvancedRoadmapBuilder.js
```

3. **Check routing:**

```javascript
// In App.js, verify route is defined
<Route path="/roadmaps/advanced" element={<AdvancedRoadmapBuilder />} />
```

4. **Console debugging:**

```javascript
// Add to component
useEffect(() => {
  console.log("Component mounted");
  return () => console.log("Component unmounted");
}, []);
```

---

### Issue 3: API Returns 404

**Error:** `Cannot GET /api/roadmaps`

**Causes:**

- Routes not mounted in app.js
- Wrong endpoint path
- Server not running

**Solutions:**

1. **Verify routes are mounted:**

```javascript
// In server/app.js
const roadmapRoutes = require("./routes/roadmaps");
app.use("/api", roadmapRoutes); // ← Must be added
```

2. **Check route exists in roadmaps.js:**

```javascript
// server/routes/roadmaps.js should have:
router.get("/roadmaps", async (req, res) => {
  // ... implementation
});
```

3. **Verify server is running:**

```bash
curl http://localhost:5000/api/roadmaps
# Should return data or error, not "Cannot GET"
```

4. **Check for typos in endpoint:**

```javascript
// ❌ WRONG - Missing closing quote
fetch('/api/roadmaps/

// ✅ CORRECT
fetch('/api/roadmaps')
```

---

### Issue 4: Topics Not Displaying

**Problem:** Experience selector works but topics list is empty

**Causes:**

- MongoDB doesn't have seeded data
- Wrong roadmap ID
- Filtering logic too restrictive
- API returns empty array

**Solutions:**

1. **Verify MongoDB has data:**

```bash
# Check if collection exists
node -e "
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/guider', async () => {
  const count = await mongoose.connection.db.collection('careersroadmaps').countDocuments();
  console.log('Documents:', count);
  process.exit();
});
"
```

2. **Run seed script:**

```bash
cd server
node seed-experience-roadmaps.js
```

3. **Check roadmap ID:**

```javascript
// Verify the ID being queried
console.log("Fetching roadmap ID:", roadmapId);

// Check if it matches seeded data
fetch("/api/roadmaps")
  .then((r) => r.json())
  .then((data) => {
    console.log(
      "Available IDs:",
      data.roadmaps.map((r) => r._id),
    );
  });
```

4. **Debug API response:**

```bash
# Check what topics endpoint returns
curl "http://localhost:5000/api/roadmaps/react-developer/topics?experience=beginner" | jq

# Should show array with multiple topics
```

---

### Issue 5: Styling Not Applied

**Problem:** Components look unstyled or broken layout

**Causes:**

- CSS file not imported
- Class names don't match CSS
- CSS specificity issues
- Tailwind conflicts

**Solutions:**

1. **Import CSS in component:**

```javascript
// ✅ CORRECT
import '../styles/AdvancedRoadmapBuilder.css';

// OR use CSS modules
import styles from '../styles/AdvancedRoadmapBuilder.module.css';

// Then use:
<div className={styles.container}>
```

2. **Verify class names match:**

```javascript
// In component:
<div className="experience-selector">

// In CSS:
.experience-selector { /* styles */ }
```

3. **Check CSS specificity:**

```css
/* More specific selector wins */
.experience-selector button {
  color: blue;
} /* More specific */
button {
  color: red;
} /* Less specific */
```

4. **Debug with DevTools:**

```
F12 → Elements tab → Click element → Inspect computed styles
- Look for gray-out styles (overridden by other rules)
- Check "Styles" panel for selector hierarchy
```

---

### Issue 6: Resources Filtering Not Working

**Problem:** All resources show regardless of experience level

**Causes:**

- Filtering logic not applied
- Resources don't have difficulty field
- Wrong difficulty enum values

**Solutions:**

1. **Check database schema:**

```bash
# Verify resources have difficulty field
curl http://localhost:5000/api/roadmaps/react-developer/topics?experience=beginner | jq '.topics[0].resources[0]'
```

2. **Verify difficulty values:**

```javascript
// Should be one of:
const validDifficulties = ["beginner", "intermediate", "advanced", "expert"];

// Check if resources use these exactly
resource.difficulty; // ✅ 'beginner'
resource.difficulty; // ❌ 'Beginner' (wrong case)
resource.difficulty; // ❌ 'level1' (wrong value)
```

3. **Debug filter function:**

```javascript
const filterResourcesByExperience = (resources, experience) => {
  console.log("Input resources:", resources.length);
  console.log("Experience:", experience);

  const difficultyLevels = {
    beginner: ["beginner"],
    intermediate: ["beginner", "intermediate"],
    advanced: ["beginner", "intermediate", "advanced"],
    expert: ["beginner", "intermediate", "advanced", "expert"],
  };

  const filtered = resources.filter((r) => {
    console.log(
      `Checking ${r.title}: ${r.difficulty} in ${difficultyLevels[experience]}`,
    );
    return difficultyLevels[experience].includes(r.difficulty);
  });

  console.log("Filtered resources:", filtered.length);
  return filtered;
};
```

---

### Issue 7: MongoDB Connection Error

**Error:** `MongooseError: Cannot connect to MongoDB`

**Causes:**

- MongoDB not running
- Wrong connection string
- Missing environment variable

**Solutions:**

1. **Start MongoDB:**

```bash
# macOS with Homebrew
brew services start mongodb-community

# Check if running
brew services list | grep mongodb

# Or use Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

2. **Check connection string:**

```javascript
// In server/app.js or .env
MONGODB_URI=mongodb://127.0.0.1:27017/guider

// Or for production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/guider
```

3. **Test connection:**

```bash
node -e "
const mongoose = require('mongoose');
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/guider';
console.log('Connecting to:', uri);
mongoose.connect(uri)
  .then(() => console.log('✅ Connected!'))
  .catch(err => console.log('❌ Error:', err.message));
"
```

---

### Issue 8: CORS Errors

**Error:** `Access to XMLHttpRequest blocked by CORS policy`

**Causes:**

- Frontend and backend on different ports
- CORS middleware not configured

**Solutions:**

1. **Enable CORS middleware:**

```javascript
// In server/app.js
const cors = require("cors");
app.use(cors());

// Or configure specific origins:
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  }),
);
```

2. **Install cors package:**

```bash
cd server
npm install cors
```

3. **Use same port in development:**

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Proxy requests in frontend (create-react-app):

```javascript
// In client/package.json
"proxy": "http://localhost:5000"

// Then in components:
fetch('/api/roadmaps')  // Automatically proxied to localhost:5000
```

---

### Issue 9: Interview Questions Not Showing

**Problem:** Questions section is empty

**Causes:**

- Questions not in database
- Filtering removes all questions
- Component not rendering questions

**Solutions:**

1. **Check database has questions:**

```bash
curl "http://localhost:5000/api/roadmaps/react-developer/interview-questions?experience=beginner" | jq '.questions'
```

2. **Verify question structure:**

```javascript
// Question should have:
{
  question: "What is JSX?",
  answer: "...",
  difficulty: "beginner",      // ← Case matters!
  frequency: "common"           // ← One of: common, medium, rare
}
```

3. **Debug component:**

```javascript
// In ExperienceRoadmap.js
useEffect(() => {
  console.log("Topics:", topics);
  topics.forEach((topic) => {
    console.log(
      `${topic.topicName}: ${topic.interviewQuestions?.length || 0} questions`,
    );
  });
}, [topics]);
```

---

### Issue 10: Memory/Performance Issues

**Problem:** App becomes slow, browser tab uses lots of memory

**Causes:**

- Rendering all topics at once
- Not using pagination
- Memory leaks from old API calls

**Solutions:**

1. **Implement pagination:**

```javascript
// Fetch paginated data
const [page, setPage] = useState(1);
const ITEMS_PER_PAGE = 10;

const topicsChunk = topics.slice(
  (page - 1) * ITEMS_PER_PAGE,
  page * ITEMS_PER_PAGE,
);
```

2. **Use virtualization for large lists:**

```bash
npm install react-window
```

3. **Clean up API calls:**

```javascript
useEffect(() => {
  let isMounted = true;

  fetchData().then((data) => {
    if (isMounted) setData(data); // Only set if component still mounted
  });

  return () => {
    isMounted = false; // Cleanup on unmount
  };
}, [selectedExperience]);
```

---

## Debugging Checklist

Use this checklist when troubleshooting:

### Frontend Issues

- [ ] Check browser console (F12) for errors
- [ ] Verify component imports and file paths
- [ ] Confirm routes are defined in App.js
- [ ] Test API requests with curl
- [ ] Check Network tab for failed requests

### Backend Issues

- [ ] Verify server is running: `curl http://localhost:5000/`
- [ ] Check server logs for errors
- [ ] Test MongoDB connection directly
- [ ] Verify routes are mounted in app.js
- [ ] Confirm middleware chain is correct

### Database Issues

- [ ] Check MongoDB is running
- [ ] Verify collection has data: `db.careersroadmaps.count()`
- [ ] Confirm schema matches queries
- [ ] Check for typos in field names
- [ ] Verify indexes exist for query fields

---

## Quick Test Commands

```bash
# Test MongoDB connection
node server/debug-auth.js

# Test API endpoints
curl http://localhost:5000/api/roadmaps | jq

# Test frontend component import
npm start --prefix client 2>&1 | grep -i error

# Check for syntax errors
node -c server/routes/roadmaps.js

# Validate CSS
# (copy to https://jigsaw.w3.org/css-validator/)

# Check npm packages
npm list --depth=0 --prefix server

# Monitor server logs
npm run dev --prefix server 2>&1 | tee server-log.txt
```

---

## Getting More Help

### Check documentation:

1. **EXPERIENCE_LEVEL_ROADMAPS.md** - System overview
2. **APIs_AND_INTEGRATION_GUIDE.md** - API endpoint details
3. **IMPLEMENTATION_SETUP_GUIDE.md** - Step-by-step setup
4. **Component source code** - JSDoc comments

### Enable debug logging:

```javascript
// At top of component file
const DEBUG = true;

const log = (...args) => DEBUG && console.log("[Component]", ...args);

// Use throughout component
log("Experience changed:", selectedExperience);
```

### Check git history:

```bash
# See what changed in a file
git log -p client/src/styles/AdvancedRoadmapBuilder.css

# See all changes today
git log --since="today" --oneline
```

---

## Performance Metrics

### What to measure:

1. **API Response Time** (should be < 200ms):

```javascript
const start = performance.now();
const res = await fetch("/api/roadmaps/react-developer/topics");
const time = performance.now() - start;
console.log("API call took:", time.toFixed(2), "ms");
```

2. **Component Render Time**:

```javascript
// Use React DevTools Profiler
// Chrome → DevTools → Profiler tab → Record → interact → review flame chart
```

3. **Bundle Size**:

```bash
# Check frontend bundle size
npm run build --prefix client 2>&1 | grep "gzipped"
```

---

## Success Validation

After implementing, verify with this checklist:

- [ ] API returns data for all 5 endpoints
- [ ] Frontend displays topics without errors
- [ ] Changing experience level updates results
- [ ] Resources filter correctly by difficulty
- [ ] Interview questions display with frequency badges
- [ ] Mobile layout is responsive
- [ ] No console errors or warnings
- [ ] API response time < 200ms
- [ ] Can navigate between experience levels
- [ ] Search functionality works

## Emergency Fixes

If something breaks badly:

```bash
# Reset MongoDB (start fresh)
cd server
node reset-db.js
node seed-experience-roadmaps.js

# Restart frontend (clear cache)
cd client
rm -rf node_modules package-lock.json
npm install
npm start

# Restart backend (clear cache)
cd server
rm -rf node_modules package-lock.json
npm install
npm run dev
```

Remember: Always backup important data before running reset commands!
