# Learning Dashboard Module

## Overview

The Learning Dashboard module contains all learning, training, and skill development features including coding practice, interview preparation, job roadmaps, and performance tracking.

## Directory Structure

```
learning-dashboard/
├── components/     # Learning components (CodingPractice, MockInterviews, etc.)
├── pages/          # Page-level components
├── services/       # API calls for learning features
├── hooks/          # Custom hooks for learning
└── index.js        # Module exports
```

## Key Features

- Learning home dashboard
- Coding practice with challenges
- Interview question library
- Mock interview simulator
- Job roadmaps and career paths
- Leaderboard and rankings
- Performance tracker and analytics
- Study plan builder
- Daily coding challenges
- Skill gap analysis
- Experience-based roadmaps

## Usage

### Import Components

```javascript
import {
  LearningHome,
  CodingPractice,
  MockInterviews,
  JobRoadmaps,
} from "@learning";
```

### Import Pages

```javascript
import { LearningDashboardPage } from "@learning/pages/LearningDashboardPage";
```

### Use Services

```javascript
import * as learningApi from "@learning/services/learningApi";

const roadmaps = await learningApi.getRoadmaps();
const challenges = await learningApi.getCodingChallenges();
```

### Use Hooks

```javascript
import { useLearningProgress } from "@learning/hooks/useLearningProgress";

const { progress, level, completedChallenges } = useLearningProgress();
```

## Services

- `learningApi.getRoadmaps()` - Fetch available roadmaps
- `learningApi.getCodingChallenges()` - Get coding challenges
- `learningApi.getInterviewQuestions()` - Get interview questions
- `learningApi.submitCodingChallenge()` - Submit challenge solution
- `learningApi.getPerformanceData()` - Get user performance metrics

## Architecture Pattern

- **Pages**: Wrapper pages that combine multiple components
- **Components**: Reusable UI components for each feature
- **Services**: API client layer
- **Hooks**: Custom React hooks for state management

## Related Files

- Context: `src/context/LearningContext.js`
- Redux store: `src/redux/learning.js` (if using)
