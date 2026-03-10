# Candidate Dashboard & Interview Management Enhancements

## Overview

This document outlines the comprehensive enhancements made to the Guider job portal, focusing on:

1. **Interview Cancellation Feature** - Both recruiter and candidate sides
2. **Enhanced Candidate Dashboard** - Modern, feature-rich experience comparable to LinkedIn Jobs, Naukri, and Indeed

## Changes Made

### 1. Interview Cancellation Feature

#### Backend Changes

**File**: `server/routes/ats.js`

- **Added**: `DELETE /api/ats/recruiter/interview/:interviewId/cancel`
  - Allows recruiters to cancel scheduled interviews
  - Requires cancellation reason
  - Updates interview status to 'cancelled'
  - Notifies candidate and updates application pipeline
  - Moves application back to 'shortlisted' stage if appropriate

**File**: `server/models/Interview.js`

- **Added Fields**:
  - `cancellationReason`: String - Reason for cancellation
  - `cancelledAt`: Date - Timestamp of cancellation

**File**: `server/routes/applications.js`

- **Added**: `POST /api/applications/application/:applicationId/cancel-interview`
  - Allows candidates to cancel scheduled interviews
  - Requires cancellation reason
  - Updates application interview status
  - Tracks cancellation in activity log

**File**: `server/models/Application.js`

- **Added Fields**:
  - `interviewCancelledByCandidate`: Boolean
  - `interviewCancellationReason`: String

#### Frontend Changes

**File**: `client/src/pages/ATS/Interviews.js` (Recruiter View)

- **Added**: Cancel Interview button on interview cards (visible only for scheduled interviews)
- **Added**: `handleCancelInterview()` function with prompt for cancellation reason
- **UI**: Red cancel button with trash icon, appears only for scheduled status

**File**: `client/src/pages/JobTrackerPage.js` (Candidate View)

- **Added**: Cancel Interview button in interview scheduled section
- **Added**: `handleCancelInterview()` function
- **UI**: Cancel button appears on the interview details card with reason prompt

### 2. Enhanced Candidate Dashboard

**File**: `client/src/pages/CandidateDashboard.js` (NEW)

#### Features Implemented:

##### A. Dashboard Overview

- **Profile Completion Bar**: Shows completion percentage (0-100%)
- **Quick Stats Cards**:
  - Jobs Applied count
  - Profile Views (last 30 days)
  - Saved Jobs count
  - Interview Stage Breakdown

- **Recommended Jobs Section**:
  - Shows matching job recommendations
  - One-click save and apply functionality
  - Quick view with salary, location, work mode

- **Activity Timeline**:
  - Shows recent profile updates, applications, interviews
  - Chronological order with emoji icons
  - Quick overview of candidate activity

- **Recent Applications**:
  - List of last 5 applications
  - Status badges with color coding
  - Company and job title info

##### B. Profile Management

- **Profile Photo Upload**: Drag and drop image upload
- **Professional Headline**: Career-focused headline section
- **About Me/Summary**: Detailed professional summary (textarea)
- **Experience Section**:
  - Total years of experience
  - Current job title
  - Current company
  - Work location
- **Work Mode Preference**: Remote, Hybrid, On-site, or Flexible
- **Save Profile Button**: One-click save with success confirmation

##### C. Skills Management

- **Add Skills Section**:
  - Autocomplete/suggestions for popular skills (React, Node.js, Python, Java, SQL, AWS, etc.)
  - Years of experience input
  - Add skill button

- **Skills Display**:
  - Card-based layout for each skill
  - Shows skill name and experience years
  - Individual delete buttons
  - Empty state message

##### D. Resume Management

- **Upload Resume**:
  - Drag and drop interface
  - Accepts PDF, DOC, DOCX formats
  - File size display

- **Resume List**:
  - Multiple resume support
  - Resume score/quality indicator
  - Actions: Preview, Download, Delete, Set as Default
  - Upload date and file size info

##### E. Job Search & Recommendations

- **Advanced Filters**:
  - Keyword search (job title, company)
  - Location filter
  - Work mode selector
  - Salary range input

- **Job Listings**:
  - Company name and location
  - Salary information
  - Save job (bookmark) functionality
  - Quick apply button

##### F. Job Alerts

- **Create New Alert**:
  - Keywords/skills input
  - Location specification
  - Frequency selection (Daily, Weekly)

- **Manage Alerts**:
  - View active job alerts
  - See matching job count per alert
  - Delete alerts easily
  - Frequency settings

##### G. Saved Jobs

- **Save for Later**:
  - View all bookmarked jobs
  - Quick apply button
  - Remove from saved list
  - Empty state when no jobs saved

##### H. Notifications Center

- **Notification Types**:
  - Interview scheduled notifications
  - New recruiter messages
  - Job recommendations
  - Profile view notifications
  - Application status updates

- **Notification Features**:
  - Timestamp display (relative time)
  - Notification type icons
  - Dismiss functionality
  - Organized by type

##### I. Settings & Preferences

- **Profile Visibility**:
  - Visible to recruiters toggle
  - Allow messages toggle
  - Hide from current employer option
  - Private mode toggle

- **Job Preferences**:
  - Availability status (Immediately, 2 weeks, 1 month, 3 months notice)
  - Willing to relocate checkbox

- **Notification Preferences**:
  - Job recommendations email toggle
  - Interview invitations email toggle
  - Recruiter messages email toggle
  - Weekly digest email toggle

#### UI/UX Design

**Navigation**:

- Fixed dark sidebar with collapsible menu
- Icon-based navigation for space efficiency
- Active section highlighting
- Smooth transitions

**Layout**:

- Responsive grid system
- Mobile-first design
- Max-width constraint for readability
- Consistent spacing and padding

**Cards & Components**:

- White cards with subtle borders
- Hover effects for interactivity
- Status badges with color coding
- Icons from react-icons/fi library

**Color Scheme**:

- Blue (#0066FF) for primary actions
- Red (#DC2626) for destructive actions
- Orange (#D97706) for pending items
- Green (#10B981) for completed items
- Purple (#8B5CF6) for metrics
- Gray (#F3F4F6) for backgrounds

**Typography**:

- Clear hierarchy with font-bold and font-semibold
- Text color variation for secondary info
- Readable font sizes

#### Responsive Design

- Mobile optimized (stacks sidebar, removes when narrow)
- Tablet optimized with adjusted grid columns
- Desktop full layout
- Touch-friendly button sizes

### 3. Route Added

**File**: `client/src/App.js`

- **New Route**: `/candidate-dashboard`
- Points to `CandidateDashboard` component
- No layout wrapper (uses internal sidebar)

## Technical Implementation

### State Management

- Uses React hooks (useState, useEffect)
- Local component state for dashboard data
- Fetches applications via API

### API Integration

- Fetch applications: `GET /api/applications/me`
- Future integrations:
  - Resume upload: `POST /api/resume/upload`
  - Profile update: `PUT /api/profile/update`
  - Job save: `POST /api/jobs/:id/save`

### Icons

- All icons from `react-icons/fi` package
- Consistent icon sizing (16, 18, 20, 24, 40px)
- Semantic icon usage

## Usage Instructions

### For Recruiters (Interview Cancellation)

1. Navigate to ATS Dashboard > Interviews
2. Find the interview you want to cancel
3. Click the red "Cancel Interview" button
4. Enter a cancellation reason in the prompt
5. Confirm the cancellation
6. System will:
   - Update interview status to 'cancelled'
   - Move application back to shortlisted
   - Notify the candidate
   - Log the action

### For Candidates

#### Access the Dashboard

1. Login to candidate account
2. Navigate to `/candidate-dashboard` or click "Candidate Dashboard" link
3. Dashboard opens with sidebar navigation

#### Complete Profile

1. Click "Profile" in sidebar
2. Fill in professional details
3. Click "Save Profile"
4. Profile completion percentage increases

#### Manage Skills

1. Click "Skills" in sidebar
2. Type skill name (see suggestions)
3. Enter years of experience
4. Click "Add Skill"
5. Manage skills with delete buttons

#### Upload Resume

1. Click "Resume" in sidebar
2. Drag and drop or click to browse
3. View resume score
4. Set default resume
5. Preview, download, or delete resumes

#### Search Jobs

1. Click "Jobs" in sidebar
2. Use filters (keyword, location, work mode, salary)
3. View recommended jobs
4. Save jobs with star icon
5. Apply directly with button

#### Create Job Alerts

1. Click "Job Alerts" in sidebar
2. Enter keywords (e.g., "React, JavaScript")
3. Set location
4. Create alert
5. Manage active alerts with delete option

#### Cancel Interview

1. Click on application in "My Applications"
2. Scroll to interview scheduled section
3. Click "Cancel Interview" button
4. Provide cancellation reason
5. Confirm cancellation
6. Status updates automatically

#### View Notifications

1. Click "Notifications" in sidebar
2. See timestamped notifications
3. Dismiss notifications with X button
4. Check notification type icons

#### Adjust Settings

1. Click "Settings" in sidebar
2. Toggle profile visibility options
3. Set job preferences and availability
4. Configure notification preferences
5. Save settings

## Database Schema Updates

### Interview Model

```javascript
{
  // ... existing fields ...
  status: ['scheduled', 'in-progress', 'completed', 'cancelled', 'no-show'],
  cancellationReason: String,
  cancelledAt: Date
}
```

### Application Model

```javascript
{
  // ... existing fields ...
  interviewCancelledByCandidate: Boolean,
  interviewCancellationReason: String
}
```

## Testing Recommendations

### Interview Cancellation

1. Test recruiter cancel on scheduled interview
2. Test candidate cancel on scheduled interview
3. Verify application pipeline updates
4. Check cancellation notifications sent
5. Verify cancellation reason is logged

### Candidate Dashboard

1. Test all sidebar navigation links
2. Verify profile completion calculation
3. Test skill add/remove
4. Test resume upload/delete
5. Test job save/unsave
6. Test alert creation/deletion
7. Test settings save
8. Verify responsive design on mobile
9. Test logout functionality

## Future Enhancements

1. **Resume Parsing**: Auto-fill profile fields from resume
2. **AI Recommendations**: ML-based job recommendations
3. **Real-time Notifications**: WebSocket integration
4. **Interview Scheduling**: Calendar integration
5. **Messaging**: Direct recruiter-candidate chat
6. **Analytics**: Application success rate analytics
7. **Premium Features**: Featured profile, priority support
8. **Mobile App**: Native iOS/Android applications

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Considerations

- Lazy load job recommendations
- Pagination for large application lists
- Optimize images (profile photos)
- Cache resume metadata
- Debounce search filters

## Security Notes

- All endpoints require authentication
- Role-based access control (candidate vs recruiter)
- Validate file uploads (resume)
- Sanitize user inputs
- HTTPS only in production

## Support & Maintenance

For issues or features requests related to:

- **Interview Management**: Check `server/routes/ats.js` and `server/models/Interview.js`
- **Candidate Dashboard**: Check `client/src/pages/CandidateDashboard.js`
- **Application Status**: Check `server/routes/applications.js` and `server/models/Application.js`

## License & Credits

Part of the Guider Job Portal project.
Built with React, Node.js/Express, and MongoDB.
