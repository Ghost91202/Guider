# Guider Platform - API Documentation

## New Features Overview

### 1. Learning Modules System

Dynamic, database-driven learning content management

### 2. Enhanced Candidate Profile

Comprehensive professional profile with skills, experience, projects, and education

### 3. Job Matching Engine

Intelligent algorithm matching jobs with candidate profiles based on:

- Skills match (40%)
- Experience level (20%)
- Location preference (15%)
- Salary expectations (15%)
- Job type preference (10%)

### 4. Job Recommendations

Personalized job recommendations based on match score

### 5. Auto-Apply System

Automatic job applications for high-matching jobs (≥85% match by default)

### 6. Notification System

Real-time notifications for auto-applications, interviews, and profile updates

---

## API Endpoints

### LEARNING MODULES

#### Get All Modules

```
GET /api/learning-modules/modules
Query Parameters:
  - category: string (frontend, backend, fullstack, etc.)
  - difficulty: string (beginner, intermediate, advanced, expert)
  - tags: string[] (search tags)
  - search: string (full-text search)
  - page: number (default: 1)
  - limit: number (default: 10)
```

#### Get Single Module

```
GET /api/learning-modules/modules/:id
```

#### Get Categories

```
GET /api/learning-modules/categories
```

#### Get Modules by Category

```
GET /api/learning-modules/categories/:category
```

#### Create Module (Admin only)

```
POST /api/learning-modules/modules
Body:
{
  "title": "string",
  "description": "string",
  "category": "string",
  "difficulty": "string",
  "content": "string (markdown/HTML)",
  "videoUrl": "string",
  "duration": number,
  "tags": ["string"],
  "resources": [{
    "title": "string",
    "url": "string",
    "type": "article|video|github|documentation"
  }],
  "prerequisites": ["moduleId"]
}
```

#### Update Module (Admin only)

```
PUT /api/learning-modules/modules/:id
```

#### Delete Module (Admin only)

```
DELETE /api/learning-modules/modules/:id
```

#### Add Module Review

```
POST /api/learning-modules/modules/:id/review
Body:
{
  "rating": number (1-5),
  "comment": "string"
}
```

---

### CANDIDATE PROFILE

#### Get Profile

```
GET /api/candidate-profile/
Authorization: Bearer <token>
```

#### Get Profile Completion Status

```
GET /api/candidate-profile/completion
Authorization: Bearer <token>
```

#### Update Basic Profile

```
PUT /api/candidate-profile/
Authorization: Bearer <token>
Body:
{
  "fullName": "string",
  "phone": "string",
  "currentRole": "string",
  "yearsOfExperience": number,
  "preferredJobType": ["full-time", "part-time", ...],
  "preferredLocations": ["string"],
  "expectedSalary": number,
  "linkedinUrl": "string",
  "githubUrl": "string",
  "portfolioUrl": "string"
}
```

#### Add Skill

```
POST /api/candidate-profile/skills
Authorization: Bearer <token>
Body:
{
  "skillName": "string",
  "proficiencyLevel": "beginner|intermediate|advanced|expert",
  "yearsOfExperience": number
}
```

#### Update Skill

```
PUT /api/candidate-profile/skills/:skillName
Authorization: Bearer <token>
Body: { updated fields }
```

#### Delete Skill

```
DELETE /api/candidate-profile/skills/:skillName
Authorization: Bearer <token>
```

#### Add Work Experience

```
POST /api/candidate-profile/experience
Authorization: Bearer <token>
Body:
{
  "company": "string",
  "role": "string",
  "startDate": "date",
  "endDate": "date",
  "currentlyWorking": boolean,
  "description": "string",
  "technologies": ["string"]
}
```

#### Update Experience

```
PUT /api/candidate-profile/experience/:experienceId
Authorization: Bearer <token>
```

#### Delete Experience

```
DELETE /api/candidate-profile/experience/:experienceId
Authorization: Bearer <token>
```

#### Add Education

```
POST /api/candidate-profile/education
Authorization: Bearer <token>
Body:
{
  "degree": "string",
  "institution": "string",
  "graduationYear": number,
  "fieldOfStudy": "string",
  "description": "string"
}
```

#### Add Project

```
POST /api/candidate-profile/projects
Authorization: Bearer <token>
Body:
{
  "projectName": "string",
  "description": "string",
  "technologies": ["string"],
  "startDate": "date",
  "endDate": "date",
  "githubLink": "string",
  "liveLink": "string"
}
```

#### Update Auto-Apply Settings

```
PUT /api/candidate-profile/auto-apply-settings
Authorization: Bearer <token>
Body:
{
  "autoApplyEnabled": boolean,
  "autoApplyThreshold": number (0-100),
  "autoApplyCategories": ["string"],
  "autoApplyPreferredCompanies": ["string"],
  "autoApplyBlacklist": ["string"]
}
```

---

### JOB MATCHING

#### Get Recommended Jobs

```
GET /api/job-matching/recommendations
Authorization: Bearer <token>
Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 10)
  - minScore: number (default: 0)
```

Response:

```json
{
  "recommendations": [{
    "job": {
      "id": "string",
      "title": "string",
      "description": "string",
      "company": { object },
      "location": ["string"],
      "jobType": "string",
      "salaryRange": { "min": number, "max": number }
    },
    "matchScore": number (0-100),
    "matchDetails": {
      "skillsMatch": number,
      "experienceMatch": number,
      "locationMatch": number,
      "salaryMatch": number,
      "jobTypeMatch": number,
      "matchedSkills": ["string"],
      "missingSkills": ["string"]
    }
  }],
  "pagination": { page, limit, total, pages }
}
```

#### Get Single Job Match Details

```
GET /api/job-matching/job-match/:jobId
Authorization: Bearer <token>
```

#### Get Match Statistics

```
GET /api/job-matching/stats
Authorization: Bearer <token>
```

#### Trigger Manual Matching

```
POST /api/job-matching/trigger-matching
Authorization: Bearer <token>
```

---

### AUTO-APPLY

#### Get Auto-Apply Settings

```
GET /api/auto-apply/settings
Authorization: Bearer <token>
```

#### Update Auto-Apply Settings

```
PUT /api/auto-apply/settings
Authorization: Bearer <token>
Body:
{
  "autoApplyEnabled": boolean,
  "autoApplyThreshold": number,
  "autoApplyCategories": ["string"],
  "autoApplyPreferredCompanies": ["string"],
  "autoApplyBlacklist": ["string"]
}
```

#### Trigger Auto-Apply

```
POST /api/auto-apply/trigger
Authorization: Bearer <token>
```

Response:

```json
{
  "message": "string",
  "appliedCount": number,
  "appliedJobs": [{
    "jobId": "string",
    "title": "string",
    "company": "string",
    "matchScore": number
  }]
}
```

#### Get Auto-Apply Statistics

```
GET /api/auto-apply/stats
Authorization: Bearer <token>
```

#### Get Auto-Apply History

```
GET /api/auto-apply/history
Authorization: Bearer <token>
Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 10)
```

---

### NOTIFICATIONS

#### Get All Notifications

```
GET /api/notifications/
Authorization: Bearer <token>
Query Parameters:
  - page: number (default: 1)
  - limit: number (default: 20)
  - unreadOnly: boolean (default: false)
```

#### Get Unread Count

```
GET /api/notifications/unread-count
Authorization: Bearer <token>
```

#### Get Single Notification

```
GET /api/notifications/:id
Authorization: Bearer <token>
```

#### Mark as Read

```
PUT /api/notifications/:id/read
Authorization: Bearer <token>
```

#### Mark All as Read

```
POST /api/notifications/mark-all-read
Authorization: Bearer <token>
```

#### Delete Notification

```
DELETE /api/notifications/:id
Authorization: Bearer <token>
```

#### Delete All Notifications

```
POST /api/notifications/delete-all
Authorization: Bearer <token>
```

#### Get Notification Statistics

```
GET /api/notifications/stats
Authorization: Bearer <token>
```

---

## Database Models

### LearningModule

- title, description, category, difficulty
- tags, content, videoUrl, duration
- resources, quizzes, prerequisites
- author, isPublished, enrolledCount, completedCount
- rating, reviews

### CandidateProfile

- userId, fullName, email, phone
- currentRole, yearsOfExperience
- preferredJobType, preferredLocations, expectedSalary
- skills (with proficiency and years)
- education, workExperience, projects
- resumeFile, linkedinUrl, githubUrl, portfolioUrl
- autoApplySettings, profileCompletion, stats

### JobMatchScore

- jobId, candidateId, overallScore
- skillsMatch, experienceMatch, locationMatch, salaryMatch, jobTypeMatch
- matchedSkills, missingSkills
- isAutoApplied, applicationId

### Notification

- userId, type, title, message
- jobId, applicationId, companyId
- isRead, emailSent, pushSent, smsSent
- actionUrl, data

---

## Usage Example

### Step 1: Complete Candidate Profile

```bash
PUT /api/candidate-profile/
{
  "fullName": "John Doe",
  "currentRole": "Senior Developer",
  "yearsOfExperience": 5,
  "expectedSalary": 120000
}

POST /api/candidate-profile/skills
{
  "skillName": "React",
  "proficiencyLevel": "advanced",
  "yearsOfExperience": 4
}
```

### Step 2: Enable Auto-Apply

```bash
PUT /api/auto-apply/settings
{
  "autoApplyEnabled": true,
  "autoApplyThreshold": 75,
  "autoApplyCategories": ["frontend", "fullstack"]
}
```

### Step 3: Get Recommendations

```bash
GET /api/job-matching/recommendations?minScore=70
```

### Step 4: Trigger Auto-Apply

```bash
POST /api/auto-apply/trigger
```

### Step 5: Monitor Notifications

```bash
GET /api/notifications/
GET /api/auto-apply/stats
```

---

## Matching Algorithm Details

Match scores are calculated using weighted criteria:

1. **Skills Match (40%)**
   - Matches required skills with candidate skills
   - Considers proficiency level

2. **Experience Match (20%)**
   - Compares years of experience
   - Full credit if candidate >= required
   - Partial credit if lower

3. **Location Match (15%)**
   - Remote jobs get 100% match
   - Matches preferred locations with job locations

4. **Salary Match (15%)**
   - Full match if candidate salary is within range
   - Partial match if below range
   - Reduced match if above range

5. **Job Type Match (10%)**
   - Full match if preferred job type matches
   - Partial match if different

**Example:**

- Job requires: React, Node.js, 3 years exp, $100-120k, NYC, Full-time
- Candidate has: React (adv), Node.js (adv), 4 years exp, expects $110k, prefers NYC, wants full-time
- Result: 94% match (all criteria met or exceeded)

---

## Performance Optimization

- Match scores are cached for 24 hours
- Auto-apply runs asynchronously
- Batch processing for multiple jobs
- Indexed queries for fast retrieval

---

## Error Handling

All endpoints return structured error responses:

```json
{
  "error": "Error message",
  "status": 400
}
```

Common errors:

- 400: Bad request (missing fields)
- 401: Unauthorized (invalid token)
- 403: Forbidden (insufficient permissions)
- 404: Not found
- 500: Server error
