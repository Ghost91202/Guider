# API Integration Guide for Experience-Level Roadmaps

## Endpoint Implementation Guide

### 1. Get All Roadmaps with Experience Levels

**Endpoint:** `GET /api/roadmaps`

**Response:**

```json
{
  "roadmaps": [
    {
      "id": "react-developer",
      "name": "React Developer Roadmap",
      "description": "Complete path from beginner to expert React developer",
      "experienceLevels": {
        "beginner": {
          "title": "React Beginner",
          "description": "Starting journey with React",
          "duration": 12,
          "focusAreas": ["JSX", "Components", "Props", "Basic State"],
          "prevalentSkills": ["HTML", "CSS", "JavaScript Basics"]
        },
        "intermediate": {...},
        "advanced": {...},
        "expert": {...}
      },
      "topics": [
        {
          "topicId": "react-fundamentals",
          "topicName": "React Fundamentals",
          "description": "Core React concepts",
          "skills": ["JSX", "Components", "Props"],
          "estimatedDays": 14
        }
      ]
    }
  ],
  "total": 5
}
```

**Implementation:**

```javascript
// server/routes/roadmaps.js
router.get("/api/roadmaps", async (req, res) => {
  try {
    const roadmaps = await CareerRoadmap.find({}).select(
      "name description experienceLevels topics",
    );

    res.json({
      roadmaps,
      total: roadmaps.length,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### 2. Get Specific Roadmap with All Topics

**Endpoint:** `GET /api/roadmaps/:roadmapId`

**Response:**

```json
{
  "roadmap": {
    "id": "react-developer",
    "name": "React Developer Roadmap",
    "experienceLevels": {...},
    "topics": [
      {
        "topicId": "react-fundamentals",
        "topicName": "React Fundamentals",
        "description": "Core React concepts and component architecture",
        "skills": ["JSX", "Components", "Props", "State"],
        "estimatedDays": 14,
        "resources": [
          {
            "title": "React Official Documentation",
            "type": "documentation",
            "url": "https://react.dev",
            "provider": "Meta",
            "duration": 8,
            "difficulty": "beginner"
          }
        ],
        "interviewQuestions": [
          {
            "question": "What is JSX?",
            "answer": "JSX is syntactic sugar for React.createElement()...",
            "difficulty": "beginner",
            "frequency": "common"
          }
        ]
      }
    ]
  }
}
```

**Implementation:**

```javascript
router.get("/api/roadmaps/:roadmapId", async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);

    if (!roadmap) {
      return res.status(404).json({ error: "Roadmap not found" });
    }

    res.json({ roadmap });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### 3. Get Topics Filtered by Experience Level

**Endpoint:** `GET /api/roadmaps/:roadmapId/topics?experience=intermediate`

**Query Parameters:**

- `experience`: 'beginner' | 'intermediate' | 'advanced' | 'expert'
- `search` (optional): Search topic names

**Response:**

```json
{
  "experience": "intermediate",
  "topics": [
    {
      "topicId": "react-fundamentals",
      "topicName": "React Fundamentals",
      "description": "Core React concepts",
      "skills": ["JSX", "Components", "Props"],
      "estimatedDays": 14,
      "resources": [
        {
          "title": "React Official Documentation",
          "type": "documentation",
          "difficulty": "beginner"
        },
        {
          "title": "Advanced React Patterns",
          "type": "article",
          "difficulty": "intermediate"
        }
      ]
    }
  ],
  "totalTopics": 5,
  "estimatedWeeks": 8
}
```

**Implementation:**

```javascript
router.get("/api/roadmaps/:roadmapId/topics", async (req, res) => {
  try {
    const { experience = "beginner", search } = req.query;

    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: "Roadmap not found" });
    }

    let topics = roadmap.topics;

    // Filter by search if provided
    if (search) {
      topics = topics.filter((t) =>
        t.topicName.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // Filter resources by experience level
    const filteredTopics = topics.map((topic) => ({
      ...topic.toObject(),
      resources: filterResourcesByExperience(topic.resources, experience),
      interviewQuestions: filterQuestionsByExperience(
        topic.interviewQuestions,
        experience,
      ),
    }));

    const totalDays = filteredTopics.reduce(
      (sum, t) => sum + t.estimatedDays,
      0,
    );

    res.json({
      experience,
      topics: filteredTopics,
      totalTopics: filteredTopics.length,
      estimatedWeeks: Math.ceil(totalDays / 7),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Helper function to filter resources by experience
function filterResourcesByExperience(resources, experience) {
  const difficultyLevels = {
    beginner: ["beginner"],
    intermediate: ["beginner", "intermediate"],
    advanced: ["beginner", "intermediate", "advanced"],
    expert: ["beginner", "intermediate", "advanced", "expert"],
  };

  return resources.filter((r) =>
    difficultyLevels[experience].includes(r.difficulty),
  );
}

function filterQuestionsByExperience(questions, experience) {
  const difficultyLevels = {
    beginner: ["beginner"],
    intermediate: ["beginner", "intermediate"],
    advanced: ["intermediate", "advanced"],
    expert: ["advanced", "expert"],
  };

  return questions.filter((q) =>
    difficultyLevels[experience].includes(q.difficulty),
  );
}
```

### 4. Get Specific Topic with Full Details

**Endpoint:** `GET /api/roadmaps/:roadmapId/topics/:topicId`

**Response:**

```json
{
  "topic": {
    "topicId": "react-fundamentals",
    "topicName": "React Fundamentals",
    "description": "Core React concepts and component architecture",
    "skills": ["JSX", "Components", "Props", "State", "Hooks"],
    "estimatedDays": 14,
    "resources": [{...}],
    "interviewQuestions": [{...}],
    "practiceProblems": [{...}],
    "projectIdeas": [{...}]
  }
}
```

**Implementation:**

```javascript
router.get("/api/roadmaps/:roadmapId/topics/:topicId", async (req, res) => {
  try {
    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: "Roadmap not found" });
    }

    const topic = roadmap.topics.find((t) => t.topicId === req.params.topicId);
    if (!topic) {
      return res.status(404).json({ error: "Topic not found" });
    }

    res.json({ topic });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### 5. Get Experience Level Details

**Endpoint:** `GET /api/roadmaps/:roadmapId/experience-levels/:level`

**Response:**

```json
{
  "level": "intermediate",
  "details": {
    "title": "React Intermediate Developer",
    "description": "Building real applications with React",
    "duration": 8,
    "focusAreas": ["State Management", "API Integration", "Performance"],
    "prevalentSkills": ["Redux", "Custom Hooks", "Testing"],
    "estimatedHoursPerWeek": 15,
    "prerequisites": ["React Fundamentals"]
  }
}
```

**Implementation:**

```javascript
router.get(
  "/api/roadmaps/:roadmapId/experience-levels/:level",
  async (req, res) => {
    try {
      const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
      if (!roadmap) {
        return res.status(404).json({ error: "Roadmap not found" });
      }

      const { level } = req.params;
      const experienceData = roadmap.experienceLevels[level];

      if (!experienceData) {
        return res.status(404).json({ error: "Experience level not found" });
      }

      res.json({
        level,
        details: experienceData,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);
```

### 6. Get Interview Questions by Experience and Topic

**Endpoint:** `GET /api/roadmaps/:roadmapId/interview-questions`

**Query Parameters:**

- `experience`: 'beginner' | 'intermediate' | 'advanced' | 'expert'
- `topicId` (optional): Filter by topic
- `frequency` (optional): 'common', 'medium', 'rare'

**Response:**

```json
{
  "questions": [
    {
      "topicId": "react-fundamentals",
      "topicName": "React Fundamentals",
      "question": "What is JSX?",
      "answer": "JSX is syntactic sugar for React.createElement()...",
      "difficulty": "beginner",
      "frequency": "common",
      "tags": ["jsx", "basics"]
    }
  ],
  "total": 45,
  "experience": "intermediate",
  "page": 1,
  "limit": 10
}
```

**Implementation:**

```javascript
router.get("/api/roadmaps/:roadmapId/interview-questions", async (req, res) => {
  try {
    const {
      experience = "beginner",
      topicId,
      frequency,
      page = 1,
      limit = 10,
    } = req.query;

    const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
    if (!roadmap) {
      return res.status(404).json({ error: "Roadmap not found" });
    }

    let allQuestions = [];

    // Collect questions from all relevant topics
    roadmap.topics.forEach((topic) => {
      if (topicId && topic.topicId !== topicId) return;

      topic.interviewQuestions.forEach((q) => {
        allQuestions.push({
          topicId: topic.topicId,
          topicName: topic.topicName,
          ...q.toObject(),
        });
      });
    });

    // Filter by difficulty based on experience
    const difficultyLevels = {
      beginner: ["beginner"],
      intermediate: ["beginner", "intermediate"],
      advanced: ["intermediate", "advanced"],
      expert: ["advanced", "expert"],
    };

    allQuestions = allQuestions.filter((q) =>
      difficultyLevels[experience].includes(q.difficulty),
    );

    // Filter by frequency if provided
    if (frequency) {
      allQuestions = allQuestions.filter((q) => q.frequency === frequency);
    }

    // Paginate
    const start = (page - 1) * limit;
    const paginatedQuestions = allQuestions.slice(
      start,
      start + parseInt(limit),
    );

    res.json({
      questions: paginatedQuestions,
      total: allQuestions.length,
      experience,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(allQuestions.length / limit),
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### 7. Get Recommended Resources

**Endpoint:** `GET /api/roadmaps/:roadmapId/recommended-resources`

**Query Parameters:**

- `experience`: User's experience level
- `type` (optional): 'video', 'article', 'course', etc.

**Response:**

```json
{
  "resources": [
    {
      "title": "React Official Documentation",
      "type": "documentation",
      "url": "https://react.dev",
      "duration": 8,
      "relevanceScore": 10,
      "reason": "Official source for React fundamentals"
    }
  ],
  "totalHours": 45,
  "resourceTypes": {
    "documentation": 5,
    "video": 8,
    "article": 12,
    "course": 4
  }
}
```

**Implementation:**

```javascript
router.get(
  "/api/roadmaps/:roadmapId/recommended-resources",
  async (req, res) => {
    try {
      const { experience = "beginner", type } = req.query;

      const roadmap = await CareerRoadmap.findById(req.params.roadmapId);
      if (!roadmap) {
        return res.status(404).json({ error: "Roadmap not found" });
      }

      // Collect all resources from all topics
      let allResources = [];
      roadmap.topics.forEach((topic) => {
        topic.resources.forEach((resource) => {
          allResources.push(resource);
        });
      });

      // Filter by experience
      const difficultyLevels = {
        beginner: ["beginner"],
        intermediate: ["beginner", "intermediate"],
        advanced: ["beginner", "intermediate", "advanced"],
        expert: ["beginner", "intermediate", "advanced", "expert"],
      };

      allResources = allResources.filter((r) =>
        difficultyLevels[experience].includes(r.difficulty),
      );

      // Filter by type if provided
      if (type) {
        allResources = allResources.filter((r) => r.type === type);
      }

      // Sort by relevance score
      allResources.sort(
        (a, b) => (b.relevanceScore || 5) - (a.relevanceScore || 5),
      );

      // Calculate stats
      const totalHours = allResources.reduce(
        (sum, r) => sum + (r.duration || 0),
        0,
      );
      const resourceTypes = {};
      allResources.forEach((r) => {
        resourceTypes[r.type] = (resourceTypes[r.type] || 0) + 1;
      });

      res.json({
        resources: allResources,
        totalHours,
        resourceTypes,
        experience,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },
);
```

## Frontend Integration

### Update AdvancedRoadmapBuilder.js

Replace mock data with API calls:

```javascript
import React, { useState, useEffect } from "react";

const AdvancedRoadmapBuilder = ({ roadmapId }) => {
  const [roadmap, setRoadmap] = useState(null);
  const [topics, setTopics] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState("beginner");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRoadmapData();
  }, [roadmapId, selectedExperience]);

  const fetchRoadmapData = async () => {
    try {
      setLoading(true);

      // Fetch roadmap details
      const roadmapRes = await fetch(`/api/roadmaps/${roadmapId}`);
      const roadmapData = await roadmapRes.json();
      setRoadmap(roadmapData.roadmap);

      // Fetch topics for selected experience level
      const topicsRes = await fetch(
        `/api/roadmaps/${roadmapId}/topics?experience=${selectedExperience}`,
      );
      const topicsData = await topicsRes.json();
      setTopics(topicsData.topics);

      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Error fetching roadmap:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTopicDetails = async (topicId) => {
    try {
      const res = await fetch(`/api/roadmaps/${roadmapId}/topics/${topicId}`);
      const data = await res.json();
      return data.topic;
    } catch (err) {
      console.error("Error fetching topic:", err);
      return null;
    }
  };

  if (loading) return <div>Loading roadmap...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="roadmap-container">
      {/* Experience level selector */}
      <div className="experience-selector">
        {["beginner", "intermediate", "advanced", "expert"].map((level) => (
          <button
            key={level}
            className={selectedExperience === level ? "active" : ""}
            onClick={() => setSelectedExperience(level)}
          >
            {level.charAt(0).toUpperCase() + level.slice(1)}
          </button>
        ))}
      </div>

      {/* Topics list */}
      <div className="topics-grid">
        {topics.map((topic) => (
          <div key={topic.topicId} className="topic-card">
            <h3>{topic.topicName}</h3>
            <p>{topic.description}</p>
            <div className="resources-count">
              Resources: {topic.resources.length}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdvancedRoadmapBuilder;
```

## Server Routes Configuration

Add to `server/app.js`:

```javascript
const roadmapRoutes = require("./routes/roadmaps");
app.use("/api", roadmapRoutes);
```

Create `server/routes/roadmaps.js` with all endpoints from this guide.

## Testing the Endpoints

### Using cURL

```bash
# Get all roadmaps
curl http://localhost:5000/api/roadmaps

# Get specific roadmap
curl http://localhost:5000/api/roadmaps/react-developer

# Get topics by experience
curl "http://localhost:5000/api/roadmaps/react-developer/topics?experience=intermediate"

# Get interview questions
curl "http://localhost:5000/api/roadmaps/react-developer/interview-questions?experience=beginner"

# Get recommended resources
curl "http://localhost:5000/api/roadmaps/react-developer/recommended-resources?experience=advanced&type=course"
```

### Using Postman

1. Create collection "Roadmap APIs"
2. Add requests for each endpoint
3. Set variables: `{{roadmapId}}`, `{{experience}}`
4. Test all query parameter combinations

## Response Codes

| Code | Meaning                          |
| ---- | -------------------------------- |
| 200  | Success                          |
| 400  | Bad request (invalid parameters) |
| 404  | Resource not found               |
| 500  | Server error                     |

## Caching Strategy

For performance optimization:

```javascript
// Cache experience-level data (1 hour)
router.get(
  "/api/roadmaps/:roadmapId/experience-levels/:level",
  cacheMiddleware(3600),
  async (req, res) => {
    // ... endpoint logic
  },
);
```

## Error Handling

All endpoints should include:

```javascript
try {
  // Logic here
} catch (error) {
  console.error("API Error:", error);
  res.status(500).json({
    error: error.message,
    statusCode: 500,
  });
}
```

## Rate Limiting

Add to sensitive endpoints:

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

router.get('/api/roadmaps/:roadmapId/interview-questions', limiter, ...);
```
