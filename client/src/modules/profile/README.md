# Profile Module

## Overview

The Profile module handles user profile management and viewing for both candidates and recruiters.

## Directory Structure

```
profile/
├── components/      # Profile UI components
├── pages/           # Page-level components
├── services/        # API calls for profile
├── hooks/           # Custom hooks for profile
└── index.js         # Module exports
```

## Key Features

- User profile view and edit
- Profile information management
- Resume upload and management
- Profile completeness indicator
- Candidate profile viewing by recruiters
- Profile settings
- Profile photo management

## Usage

### Import Components

```javascript
import {
  ProfileCard,
  ProfileForm,
  ProfileSettings,
  CandidateProfile,
} from "@profile";
```

### Import Pages

```javascript
import { ProfilePage } from "@profile/pages/ProfilePage";
import { CandidateProfilePage } from "@profile/pages/CandidateProfilePage";
```

### Use Services

```javascript
import * as profileService from "@profile/services/profileService";

const profile = await profileService.getUserProfile();
await profileService.updateProfile(data);
await profileService.uploadResume(file);
```

### Use Hooks

```javascript
import { useProfile } from "@profile/hooks/useProfile";

const { profile, loading, error, updateProfile } = useProfile();
```

## Services

- `profileService.getUserProfile()` - Get current user's profile
- `profileService.updateProfile()` - Update profile information
- `profileService.uploadResume()` - Upload resume file
- `profileService.getCandidateProfile()` - Get other candidate's profile (for recruiters)
- `profileService.getProfileCompleteness()` - Get profile completion percentage

## Related Files

- Auth Module: Used for authentication context
- Redux store: `src/redux/profile.js` (if using)
