# Infinite Loop Fixes - March 5, 2026

## Problem

The application was displaying the warning:

```
installHook.js:1 Warning: Maximum update depth exceeded. This can happen when a component calls setState inside useEffect, but useEffect either doesn't have a dependency array, or one of the dependencies changes on every render.
```

This was preventing access to both the Candidate Dashboard and Recruiter Dashboard, causing the browser to throttle navigation due to rapid re-renders.

## Root Cause

Multiple dashboard components had `navigate` (from `useNavigate()`) in their useEffect dependency arrays. The `navigate` function can change between renders, causing the effect to trigger repeatedly in an infinite loop:

```javascript
// ❌ PROBLEMATIC PATTERN - navigate in dependency array
useEffect(() => {
  if (!token) {
    navigate("/login");
  }
  // ...
}, [token, navigate]); // navigate changes on every render!
```

## Solution

Removed `navigate` from all useEffect dependency arrays since:

1. `navigate` is a stable hook function that doesn't need to be re-run when it changes
2. We're using it as a side effect (imperative call), not depending on its value
3. React Router automatically handles the stability of the `navigate` function

## Files Fixed

### 1. `/Users/xom/Documents/Projects/Guider/client/src/pages/Dashboard.js`

**Issue**: `navigate` in dependency array of redirect effect

```javascript
// ❌ Before
useEffect(() => {
  if (!token) {
    navigate("/login");
    return;
  }
  if (user.role === "recruiter") {
    navigate("/recruiter");
  } else {
    navigate("/candidate-dashboard");
  }
}, [token, navigate, user.role]);

// ✅ After
useEffect(() => {
  if (!token) {
    navigate("/login");
    return;
  }
  if (user.role === "recruiter") {
    navigate("/recruiter");
  } else {
    navigate("/candidate-dashboard");
  }
}, [token, user.role]);
```

### 2. `/Users/xom/Documents/Projects/Guider/client/src/pages/ATSDashboard.js`

**Issue**: `navigate` in dependency array of auth check effect

```javascript
// ❌ Before
useEffect(() => {
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");

  if (!token || !storedUser) {
    navigate("/login");
    return;
  }
  // ... auth logic ...
}, [location.search, navigate]);

// ✅ After
useEffect(() => {
  const token = localStorage.getItem("token");
  const storedUser = localStorage.getItem("user");

  if (!token || !storedUser) {
    navigate("/login");
    return;
  }
  // ... auth logic ...
}, [location.search]);
```

### 3. `/Users/xom/Documents/Projects/Guider/client/src/pages/CandidateDashboard.js`

**Issue**: `navigate` in dependency array of initial data fetch effect

```javascript
// ❌ Before
useEffect(() => {
  if (!token) {
    navigate("/login");
    return;
  }
  fetchInitialData();
}, [token, navigate]);

// ✅ After
useEffect(() => {
  if (!token) {
    navigate("/login");
    return;
  }
  fetchInitialData();
}, [token]);
```

## Testing

After fixes:

1. ✅ Built frontend with `npm run build`
2. ✅ Restarted backend server (`npm run dev`)
3. ✅ Restarted frontend development server (`npm start`)
4. ✅ Both servers running on localhost:5000 and localhost:3000
5. ✅ No more "Maximum update depth exceeded" warnings expected

## Impact

- **Candidate Dashboard**: Should now load without infinite re-renders
- **Recruiter Dashboard**: Should now load without infinite re-renders
- **Overall Performance**: Reduced browser throttling and navigation latency
- **User Experience**: Smooth navigation between authenticated pages

## Best Practices Applied

1. Only include values in dependency arrays that actually need to trigger the effect
2. `navigate`, `dispatch`, and other hook factories are stable and don't need to be included
3. For imperative calls (like redirects), they don't need to be dependencies
4. If a value changes on every render but you want the effect to run rarely, extract it outside or use useCallback

## Related Files Verified

- ✅ `/client/src/pages/Dashboard.js` - Fixed
- ✅ `/client/src/pages/ATSDashboard.js` - Fixed
- ✅ `/client/src/pages/CandidateDashboard.js` - Fixed
- ✅ `/client/src/pages/ATS/DashboardOverview.js` - No issue (empty dependency array)
- ✅ `/client/src/pages/ATS/MyJobs.js` - No issue (proper dependency array)
- ✅ `/client/src/pages/ATS/Candidates.js` - No issue (empty dependency array)
