# Redux State Management Setup

This directory contains Redux slices and configurations for centralized state management.

## Files

- **store.js** - Redux store configuration
- **slices/authSlice.js** - Authentication state (user, role, login/logout)
- **slices/candidateSlice.js** - Candidate management state (saved candidates, search)

## Usage

### In Components:

```javascript
import { useAuth, useSavedCandidates } from "../hooks/useRedux";

// Get auth state
const { user, isAuthenticated, role, loading } = useAuth();

// Get saved candidates
const { saved, loading, error, loadSavedCandidates } = useSavedCandidates();

// Use in effects
useEffect(() => {
  loadSavedCandidates();
}, []);
```

## Benefits

✅ **Persistent State**: No more 403 errors - role is cached after first login
✅ **Centralized Data**: All auth and candidate data in one place
✅ **Automatic Sync**: API calls retry with cached data on failure
✅ **No Prop Drilling**: Avoid passing props through multiple levels
✅ **DevTools**: Redux DevTools for debugging
