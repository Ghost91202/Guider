# 🧪 Advanced Candidate Search - Testing Checklist

## Pre-Testing Setup

### 1. Ensure Backend is Running

```bash
cd server
npm install  # if needed
npm start
# Should see: "Backend running on http://localhost:5000"
```

### 2. Ensure Frontend is Running

```bash
cd client
npm install  # if needed
npm start
# Should open http://localhost:3000 automatically
```

### 3. Reset Database (First Time)

```bash
cd server
node reset-db.js
```

---

## Test Scenarios

### ✅ Test 1: User Registration (Prerequisite)

**Steps:**

1. Navigate to `http://localhost:3000`
2. Click "Sign Up"
3. Fill form:
   - Email: `recruiter1@guider.test`
   - Password: `SecurePass123`
   - Phone: `9876543210`
   - Role: Select **"Recruiter"** ⚠️ Important!
4. Click "Register"

**Expected Result:**

- ✅ Redirects to `/profile-setup`
- ✅ Can skip or fill profile details
- ✅ After completing, should see Dashboard

---

### ✅ Test 2: Verify Sidebar Navigation

**Steps:**

1. Complete Test 1
2. Look at left sidebar (should be visible on every page)

**Expected Result:**

- ✅ Sidebar shows icons for navigation
- ✅ "Find Candidates" link appears with FiSearch icon
- ✅ Link is clickable (changes page color/highlight when on `/search-candidates`)

---

### ✅ Test 3: Access Advanced Search Page

**Steps:**

1. Click "Find Candidates" in sidebar
   - OR navigate directly to `http://localhost:3000/search-candidates`

**Expected Result:**

- ✅ Page loads without errors
- ✅ Left sidebar with 5 filter tabs visible: Basic, Skills, Education, Availability, Preferences
- ✅ Main area shows result cards (may be empty initially)
- ✅ "Search", "Reset Filters", "Save Search" buttons visible
- ✅ Sorting dropdown shows: Relevance, Experience, Salary, Recent Activity

---

### ✅ Test 4: Filter Metadata Loading

**Steps:**

1. On Advanced Search page, open browser DevTools (F12)
2. Go to Network tab
3. Refresh page or wait for automatic API calls
4. Look for request: `GET /api/search/search-filters`

**Expected Result:**

- ✅ API call succeeds (Status 200)
- ✅ Response contains: `{ skills: [...], languages: [...], degrees: [...], locations: [...], industries: [...] }`
- ✅ Dropdown controls populate with values

---

### ✅ Test 5: Basic Search

**Steps:**

1. In Basic tab:
   - Enter keyword: `"JavaScript"`
   - Leave Boolean search toggle OFF
2. Click "Search"
3. Watch Network tab for `POST /api/search/advanced-search`

**Expected Result:**

- ✅ API call succeeds (Status 200)
- ✅ Response has `results: []`, `totalCount: 0` (expected if no JS-skilled candidates exist)
- ✅ Page shows "No results" or result cards if matches found
- ✅ No errors in console

---

### ✅ Test 6: Create Test Candidates (For Result Testing)

**Steps:**

1. In a new browser tab, register as a Job Seeker:
   - Email: `jobseeker1@guider.test`
   - Password: `SecurePass123`
   - Phone: `5554443333`
   - Role: **"Job Seeker"**
2. Go to `/profile-setup`
3. Fill details:
   - Professional Title: "Senior React Developer"
   - Bio: "Experienced in React, Node.js, MongoDB"
   - Location: "San Francisco, CA"
   - Add skill: "React" (5 years experience)
   - Add skill: "Node.js" (4 years)
   - Add skill: "JavaScript" (6 years)
4. Save
5. Repeat 2-3 times with different profiles

**Expected Result:**

- ✅ Candidates created and saved
- ✅ Now searchable from recruiter account

---

### ✅ Test 7: Search with Results

**Prerequisites:** Complete Test 6 first

**Steps:**

1. Switch back to recruiter tab (or re-login as recruiter)
2. Go to `/search-candidates`
3. In Basic tab, enter keyword: `React`
4. Click "Search"

**Expected Result:**

- ✅ Result cards appear showing candidates
- ✅ Each card shows: name, position, experience, salary (if filled), location, skills
- ✅ Count shows results found (e.g., "2 results" or "Page 1 of 1")

---

### ✅ Test 8: Filter by Skills Tab

**Steps:**

1. Click **Skills** tab
2. Check checkbox: "JavaScript"
3. Check checkbox: "React"
4. Click "Search"

**Expected Result:**

- ✅ Results filtered to only candidates with BOTH skills
- ✅ Result count may decrease

---

### ✅ Test 9: Filter by Education Tab

**Steps:**

1. Click **Education** tab
2. Degree dropdown: Select "Bachelor's" (or whatever is available)
3. Click "Search"

**Expected Result:**

- ✅ Results show only candidates with Bachelor's degree
- ✅ Or "No results" if none match

---

### ✅ Test 10: Filter by Availability Tab

**Steps:**

1. Click **Availability** tab
2. Salary range: Drag slider to $80k-$120k
3. Toggle: Check "Actively Looking"
4. Click "Search"

**Expected Result:**

- ✅ Results filtered by salary AND actively looking status
- ✅ Cards show salary info if filled

---

### ✅ Test 11: Filter by Preferences Tab

**Steps:**

1. Click **Preferences** tab
2. Work Mode: Select "Remote"
3. Willing to Relocate: Check/Uncheck
4. Click "Search"

**Expected Result:**

- ✅ Results filtered to remote workers
- ✅ Relocation preference applied if candidates have that data

---

### ✅ Test 12: Pagination

**Prerequisites:** Need many candidates (10+)

**Steps:**

1. Search without filters (click "Reset Filters" then "Search")
2. Look at results pagination controls
3. Click "Next >" button if available

**Expected Result:**

- ✅ Shows next page of results
- ✅ Page indicator updates (e.g., "Page 2 of 5")
- ✅ "Previous <" button enabled on page 2+
- ✅ Results are consistent (same results on same page)

---

### ✅ Test 13: Sorting

**Prerequisites:** Results displayed

**Steps:**

1. Search to get results
2. Click Sorting dropdown (top right)
3. Select "Experience (Highest)"
4. Observe result order changes

**Expected Result:**

- ✅ Results re-sort by experience (descending)
- ✅ Try other sort options: "Salary (Highest)", "Recently Active", "Relevance"
- ✅ Order changes appropriately

---

### ✅ Test 14: Reset Filters

**Steps:**

1. Set multiple filters (any combination)
2. Click "Reset All Filters" button

**Expected Result:**

- ✅ All filter controls return to default/empty state
- ✅ All tabs show cleared values
- ✅ Results clear (need to search again)

---

### ✅ Test 15: Boolean Search

**Prerequisites:** Job seeker candidate with "JavaScript" and "React" in profile

**Steps:**

1. Basic tab: Enable "Boolean Search" toggle
2. Enter query: `(React AND JavaScript) OR Python`
3. Click "Search"

**Expected Result:**

- ✅ Results show candidates matching: (React AND JavaScript) OR Python
- ✅ If candidate has both React+JS, they appear
- ✅ Or if candidate has Python, they appear
- ✅ Pure React-only candidates excluded

---

### ✅ Test 16: Save Search

**Steps:**

1. Configure filters (e.g., React skill + Remote + $100k+)
2. Click "Save Search" button
3. Modal appears with text input
4. Enter name: "Senior React Remote"
5. Click "Save"

**Expected Result:**

- ✅ Modal closes
- ✅ "Saved Searches" section below filters now shows saved search
- ✅ No errors in console

---

### ✅ Test 17: Load Saved Search

**Steps:**

1. Change filters to something different
2. In "Saved Searches" section, click on saved search name
3. Observe filters

**Expected Result:**

- ✅ All previous filters auto-populate
- ✅ Click "Search" to re-execute with same filters
- ✅ Results load instantly

---

### ✅ Test 18: Filter Toggle (Collapse/Expand)

**Steps:**

1. Click toggle button (arrow icon) to hide filter sidebar
2. Observe main results area expands
3. Click toggle again to show filters

**Expected Result:**

- ✅ Sidebar smoothly collapses/expands
- ✅ Results area adjusts responsively
- ✅ No layout breaking

---

### ✅ Test 19: Authentication Check

**Steps:**

1. Open DevTools Network tab
2. Perform a search
3. Look at `POST /api/search/advanced-search` request
4. Check Headers → Authorization

**Expected Result:**

- ✅ Header shows: `Authorization: Bearer <jwt_token>`
- ✅ JWT token is long alphanumeric string
- ✅ API succeeds (200 status)

---

### ✅ Test 20: Error Handling - Logout Check

**Steps:**

1. Clear localStorage: `localStorage.clear()`
2. Try to navigate to `/search-candidates`
3. Or refresh page while on search page without token

**Expected Result:**

- ✅ Redirected to login page
- ✅ Error message shown (if applicable)
- ✅ No API calls made without token

---

## 📱 Responsive Design Tests

### Mobile View (375px width)

- [ ] Filters stack vertically
- [ ] Result cards are single column
- [ ] All buttons remain clickable
- [ ] Pagination controls visible

### Tablet View (768px width)

- [ ] Filters on left, results on right
- [ ] Result cards in 2-column grid
- [ ] All controls responsive

### Desktop View (1920px width)

- [ ] Optimal 4-column grid for results
- [ ] Filters clearly visible in sidebar
- [ ] All functionality accessible

---

## 🔧 Edge Cases & Error Testing

### Test: Search with No Matches

- [ ] Enter keyword no candidate has
- [ ] "No results" message shows
- [ ] Pagination disabled
- [ ] No console errors

### Test: Save Search with Same Name

- [ ] Save search as "Test"
- [ ] Try to save another as "Test"
- [ ] System either prevents or overwrites (verify behavior)

### Test: Very Long Boolean Query

- [ ] Complex query: `(A AND B AND C AND D) OR (E AND F) OR G NOT H`
- [ ] Should parse without errors
- [ ] Returns appropriate results

### Test: Special Characters in Search

- [ ] Search for: `C++, C#, React.js, Node.js`
- [ ] Should handle gracefully
- [ ] No SQL/NoSQL injection vulnerabilities

---

## ✅ Final Checklist

- [ ] All 20 core tests pass
- [ ] Responsive design works on 3 viewport sizes
- [ ] No console errors
- [ ] No network errors (all API responses 200/201)
- [ ] Database queries complete in < 2 seconds
- [ ] No security warnings (valid JWT, role checking)
- [ ] Save/load search works persistently
- [ ] Pagination doesn't duplicate results
- [ ] Sorting changes result order appropriately
- [ ] Boolean search evaluates correctly

---

## 🐛 Debugging Commands

If issues arise, use these in browser console:

```javascript
// Check JWT token
localStorage.getItem("token");

// Check user info
JSON.parse(localStorage.getItem("user"));

// Check if recruiter
JSON.parse(localStorage.getItem("user")).role === "recruiter";

// Clear all data
localStorage.clear();
```

---

## 📊 Performance Benchmarks

Expected metrics:

- Page load: < 2 seconds
- Search API response: < 500ms (with 1000 candidates)
- Pagination switch: < 300ms
- Filter metadata load: < 200ms

---

**Ready to test! 🚀**

Report any failures to developer along with:

1. Test # that failed
2. Browser console error messages
3. Network tab API responses
4. Steps to reproduce
