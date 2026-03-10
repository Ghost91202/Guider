# AI Intelligence Layer Integration Guide

## Overview

The Guider platform now includes a comprehensive **AI Intelligence Layer** that powers:

- 🗺️ AI Career Roadmap Generation
- 📅 Personalized Study Plans
- 🎬 Mock Interview Simulations
- 🔍 Skill Gap Analysis
- 💬 AI Career Assistant Chat
- 🎯 Interview Question Generation

## Architecture

### System Overview

```
Frontend (React + Tailwind)
        ↓
Backend API (Node.js / Express)
        ↓
AI Service Layer (/server/modules/ai)
        ↓
LLM Provider (Groq/Ollama/Together AI)
```

### Components

#### Backend Structure

```
server/
├── modules/
│   └── ai/
│       ├── ai.service.js       # Core AI logic & LLM integration
│       ├── ai.controller.js    # Business logic & DB operations
│       └── ai.routes.js        # API endpoints
├── models/
│   ├── AIRoadmap.js
│   ├── StudyPlan.js
│   ├── MockInterviewSession.js
│   ├── AISkillGapAnalysis.js
│   ├── AIRecommendation.js
│   ├── AIChatMessage.js
│   └── InterviewQuestion.js
└── src/
    └── app.js                  # Main app file (routes mounted here)
```

#### Frontend Components

```
client/src/components/
├── AIAssistant.js              # Career chat assistant
├── RoadmapGenerator.js         # AI roadmap creation UI
├── StudyPlanGenerator.js       # Personalized study plans
├── MockInterviewUI.js          # Mock interview interface
└── SkillGapAnalyzer.js         # Skill gap analysis

client/src/pages/
└── LearningDashboard.js        # Main hub for all AI features
```

## Setup Instructions

### 1. Install Dependencies

Backend dependencies are already included:

- `axios` - HTTP requests
- `mongoose` - Database
- `express` - API framework

### 2. Configure Environment Variables

Create or update `server/.env` with these AI provider settings:

```bash
# AI Provider Configuration
AI_PROVIDER=groq  # Options: 'groq', 'ollama', 'together-ai'

# Groq API (Recommended - Free tier available)
GROQ_API_KEY=your_groq_api_key_here

# Ollama (Local runtime - Free, no API key needed)
OLLAMA_BASE_URL=http://localhost:11434

# Together AI (Alternative free tier)
TOGETHER_API_KEY=your_together_api_key_here

# MongoDB
MONGODB_URI=mongodb://localhost:27017/guider

# Server
PORT=5000
NODE_ENV=development
```

### 3. Get AI API Keys

#### ✅ Recommended: Groq (Fastest & Free)

1. Go to https://console.groq.com
2. Sign up/Login
3. Create an API key
4. Add to `.env` as `GROQ_API_KEY`

**Benefits:**

- Super fast inference
- Free tier: 30 requests/minute
- No credit card required initially
- Best for production

#### 🏠 Alternative: Ollama (Local Runtime)

1. Download from https://ollama.ai
2. Install & run: `ollama serve`
3. Pull a model: `ollama pull mistral`
4. Set `AI_PROVIDER=ollama` in `.env`

**Benefits:**

- Completely free & private
- No internet required
- No API costs
- Good for development

#### 🤝 Alternative: Together AI

1. Go to https://www.together.ai
2. Get your API key
3. Add to `.env` as `TOGETHER_API_KEY`

## API Endpoints

All endpoints require authentication (Bearer token).

### Roadmap Generation

```bash
POST /api/ai/generate-roadmap
Content-Type: application/json
Authorization: Bearer {token}

{
  "targetRole": "Backend Developer",
  "skillLevel": "Beginner",
  "timeline": "6 months",
  "context": "Optional additional context"
}

Response:
{
  "message": "Roadmap generated successfully",
  "roadmap": {
    "_id": "...",
    "learningStages": [...],
    "requiredTechnologies": [...],
    "interviewPreparationTopics": [...],
    "estimatedTotalHours": 300,
    "completionEstimate": "6 months"
  },
  "fromCache": false
}
```

### Study Plan Generation

```bash
POST /api/ai/generate-study-plan
Content-Type: application/json
Authorization: Bearer {token}

{
  "targetRole": "Frontend Developer",
  "missingSkills": ["React", "Node.js", "Docker"],
  "weeklyHours": 15,
  "learningStyle": "Mixed"
}

Response:
{
  "message": "Study plan generated successfully",
  "studyPlan": {
    "_id": "...",
    "weeklyPlan": [{ weekNumber, theme, topics, ... }],
    "totalWeeks": 12,
    "totalEstimatedHours": 180
  }
}
```

### Interview Questions

```bash
GET /api/ai/interview-questions?jobRole=Backend Developer&count=10&difficulty=Medium
Authorization: Bearer {token}

Response:
{
  "message": "Interview questions retrieved",
  "questions": [...],
  "total": 10
}
```

### Mock Interview

```bash
POST /api/ai/mock-interview/start
{
  "jobRole": "Frontend Developer",
  "interviewType": "Technical",
  "difficulty": "Hard"
}

Response:
{
  "sessionId": "...",
  "session": {
    "questions": [{ questionId, question, tips, sampleAnswer, ... }],
    "totalQuestions": 5
  }
}

---

POST /api/ai/mock-interview/submit-response
{
  "sessionId": "...",
  "questionId": 1,
  "response": "User's answer here..."
}

Response:
{
  "evaluation": {
    "technicalCorrectness": { score: 85, feedback: "..." },
    "clarity": { score: 78, feedback: "..." },
    "confidence": { score: 82, feedback: "..." },
    "overallScore": 81,
    "strengths": [...],
    "areasForImprovement": [...],
    "recommendations": [...]
  },
  "nextQuestionId": 2
}
```

### Skill Gap Analysis

```bash
POST /api/ai/skill-gap-analysis
{
  "candidateSkills": ["JavaScript", "React", "CSS"],
  "targetJobRole": "Full Stack Developer",
  "jobRequirements": ["Node.js", "TypeScript", "Docker"]
}

Response:
{
  "analysis": {
    "match": 45,
    "readinessScore": 52,
    "overallGap": 55,
    "skillGaps": [
      {
        "skill": "Node.js",
        "candidateLevel": "Beginner",
        "requiredLevel": "Advanced",
        "gap": "Large",
        "priority": "Critical"
      }
    ],
    "summary": "...",
    "strengths": [...],
    "weaknesses": [...],
    "recommendations": {
      "shortTerm": [...],
      "mediumTerm": [...],
      "longTerm": [...]
    }
  }
}
```

### Career Advice

```bash
POST /api/ai/career-advice
{
  "question": "How should I prepare for a React interview?",
  "context": {
    "targetRole": "Frontend Developer",
    "skillLevel": "Intermediate"
  }
}

Response:
{
  "advice": "Comprehensive advice text...",
  "messageId": "...",
  "sessionId": "..."
}
```

### Health Check

```bash
GET /api/ai/health
Authorization: Bearer {token}

Response:
{
  "provider": "groq",
  "model": "mixtral-8x7b-32768",
  "status": "healthy",
  "response": "OK if you can hear me."
}
```

## Frontend Integration

### Using AI Components

#### AIAssistant (Chat)

```jsx
import AIAssistant from "../components/AIAssistant";

<AIAssistant context="learning" jobId={null} topic={null} />;
```

Props:

- `context`: 'learning', 'job', or 'interview'
- `jobId`: Optional job reference
- `topic`: Optional topic context

#### RoadmapGenerator

```jsx
import RoadmapGenerator from "../components/RoadmapGenerator";

<RoadmapGenerator />;
```

#### StudyPlanGenerator

```jsx
import StudyPlanGenerator from "../components/StudyPlanGenerator";

<StudyPlanGenerator />;
```

#### MockInterviewUI

```jsx
import MockInterviewUI from "../components/MockInterviewUI";

<MockInterviewUI />;
```

#### SkillGapAnalyzer

```jsx
import SkillGapAnalyzer from "../components/SkillGapAnalyzer";

<SkillGapAnalyzer />;
```

All components are already integrated in `LearningDashboard.js` and accessible via the sidebar.

## Database Models

### AIRoadmap

Stores AI-generated career roadmaps with:

- Learning stages with skills and projects
- Required technologies
- Interview preparation topics
- User progress tracking

### StudyPlan

Personalized weekly study plans with:

- Weekly breakdown by topic
- Estimated hours per topic
- Progress tracking

### MockInterviewSession

Mock interview session data with:

- Questions and user responses
- AI evaluation and feedback
- Performance metrics

### AISkillGapAnalysis

Skill gap analysis results with:

- Skill gaps identified
- Match/readiness scores
- Learning path recommendations

### AIRecommendation

AI-generated recommendations with:

- Context and recommendation type
- User feedback and ratings
- Expiration tracking

### AIChatMessage

Chat message history for career assistant with:

- User messages and AI responses
- Intent and sentiment analysis
- Relevance scoring

## Performance Optimization

### Caching Strategy

The system implements a caching layer:

1. **Roadmaps**: Cached for same user + role + skill level + timeline
2. **Study Plans**: Cached for same user + role + weekly hours
3. **Skill Gap Analysis**: Cached for 7 days
4. **Interview Questions**: Stored in DB after generation

Benefits:

- Reduced API calls to LLM provider
- Faster response times
- Lower costs

### Rate Limiting

Default: 1000 requests/15 minutes (can be adjusted in app.js)

For production, consider:

```javascript
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100, // Limit AI calls
  keyGenerator: (req) => `${req.user._id}:ai`,
});

app.use("/api/ai", aiLimiter);
```

## Error Handling

Common errors and solutions:

### "API Error: 401 Unauthorized"

- Check `GROQ_API_KEY` in `.env`
- Verify the API key is active
- Ensure proper format in Authorization header

### "Connection failed to Ollama"

- Ensure Ollama is running: `ollama serve`
- Check `OLLAMA_BASE_URL` in `.env` (default: http://localhost:11434)

### "JSON parsing failed"

- This is logged but handled gracefully
- Raw AI response is returned
- Check AI provider model output format

### "Session not found"

- Session may have expired
- Start a new mock interview
- Check if sessionId is correct

## Advanced Configuration

### Custom Models

For Groq:

```javascript
// In ai.service.js, change:
this.model = "llama3-8b-8192"; // Fast & accurate
this.model = "mixtral-8x7b-32768"; // Most capable
this.model = "gemma-7b-it"; // Lightweight
```

For Ollama:

```bash
ollama pull llama2
ollama pull neural-chat
ollama pull mistral
```

### Prompt Customization

Edit prompt templates in `ai.service.js`:

```javascript
const systemPrompt = `You are an expert career consultant...`;
const userPrompt = `Create a roadmap for...`;
```

## Testing

### Test AI Endpoints

```bash
# Health check
curl -H "Authorization: Bearer {token}" http://localhost:5000/api/ai/health

# Generate roadmap
curl -X POST http://localhost:5000/api/ai/generate-roadmap \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "targetRole": "Backend Developer",
    "skillLevel": "Beginner",
    "timeline": "6 months"
  }'
```

### Frontend Testing

1. Start backend: `cd server && npm run dev`
2. Start frontend: `cd client && npm start`
3. Login to Learning Dashboard
4. Navigate to AI Features from sidebar
5. Test each component

## Troubleshooting

### AI responses are slow

- Check network connection
- Verify API key validity
- Consider using Ollama for local inference
- Check provider status page

### Database errors

- Ensure MongoDB is running
- Check connection string in `.env`
- Verify indexes are created

### Frontend components not loading

- Check browser console for errors
- Verify token is valid
- Ensure API routes are mounted correctly

## Production Deployment

### Pre-deployment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use environment-specific API keys
- [ ] Enable rate limiting
- [ ] Add error logging/monitoring
- [ ] Test all AI endpoints
- [ ] Verify database backups
- [ ] Set up monitoring for slow API calls
- [ ] Configure CORS properly
- [ ] Use HTTPS for API calls
- [ ] Test with production data

### Groq Production Settings

```bash
GROQ_API_KEY=your_production_key
AI_PROVIDER=groq
NODE_ENV=production
```

### Scaling Considerations

1. **Database**: Add indexes on userId, createdAt
2. **Caching**: Implement Redis for faster caching
3. **API Provider**: Consider paid tier for higher limits
4. **Load Balancing**: Scale horizontally with multiple servers
5. **Monitoring**: Track AI API response times and costs

## Cost Optimization

### Groq (Recommended)

- **Free tier**: $0 (30 req/min)
- **Paid**: ~$0.0001 per token (very cheap)
- **Recommendation**: Start free, scale as needed

### Ollama

- **Cost**: $0 (runs locally)
- **Tradeoff**: Requires GPU for fast inference
- **Recommendation**: Best for development/testing

### Together AI

- **Free tier**: $0 (limited requests)
- **Paid**: ~$0.0006 per token
- **Recommendation**: Good alternative to Groq

## Support & Resources

### Documentation

- Groq: https://console.groq.com/docs
- Ollama: https://ollama.ai
- Together AI: https://docs.together.ai

### Community

- Issue on GitHub
- Slack: #ai-features

---

**Last Updated**: March 2026
**Version**: 1.0.0
