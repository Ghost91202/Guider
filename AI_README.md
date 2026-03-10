# 🤖 AI Intelligence Layer - Guider Platform

**Transform career guidance with AI-powered learning paths, study plans, mock interviews, and skill analysis.**

## ✨ Features

### 🗺️ AI Career Roadmap Generator

Create personalized learning paths for any tech role.

- **Input**: Target role, skill level, timeline
- **Output**: 3-5 learning stages, required technologies, interview topics
- **Time to learn**: 6 months - 2 years (customizable)

### 📅 Personalized Study Plans

Get week-by-week, personalized study schedules.

- **Input**: Target role, missing skills, weekly hours available
- **Output**: Detailed weekly breakdown with topics, hours, resources
- **Adaptability**: Matches your learning style

### 🎬 AI Mock Interviews

Practice interviews with instant AI feedback.

- **Features**: 5-question sessions, real-time evaluation
- **Feedback**: Technical correctness, clarity, confidence scores
- **Types**: Technical, behavioral, or mixed

### 🔍 Skill Gap Analyzer

Identify exactly what skills you need to learn.

- **Analysis**: Compares current vs required skills
- **Output**: Match %, readiness score, learning path
- **Recommendations**: Short-term, medium-term, long-term goals

### 💬 AI Career Assistant

Chat with AI for career guidance anytime.

- **Context-aware**: Understands your role and goals
- **Quick answers**: Interview prep tips, roadmap suggestions
- **Continuous**: Chat history saved for reference

### 📚 Interview Question Library

Access AI-generated interview questions by role.

- **Categories**: Technical, behavioral, system design
- **Difficulty levels**: Easy, Medium, Hard, Expert
- **Sample answers**: Included with each question

## 🚀 Quick Start (5 minutes)

### 1. Get an AI API Key

**Option A: Groq** (Recommended - Fastest)

```bash
1. Go to https://console.groq.com
2. Sign up (no credit card needed)
3. Create API key
4. Copy your key
```

**Option B: Ollama** (Local & Free)

```bash
brew install ollama
ollama serve      # Starts local AI server
ollama pull mistral  # Downloads a model
```

### 2. Configure Backend

```bash
cd server
cp example.env .env

# Edit .env:
AI_PROVIDER=groq
GROQ_API_KEY=your_key_here
MONGODB_URI=mongodb://localhost:27017/guider
```

### 3. Start Services

```bash
# Terminal 1: Backend
cd server && npm run dev

# Terminal 2: Frontend
cd client && npm start
```

### 4. Access AI Features

- Login to app
- Go to Learning Dashboard
- Look for 🤖 **AI Features** in sidebar
- Try the Roadmap Generator!

## 📖 Documentation

| Document                                                         | Purpose                | Time   |
| ---------------------------------------------------------------- | ---------------------- | ------ |
| [AI_QUICK_START.md](./AI_QUICK_START.md)                         | Fast setup guide       | 5 min  |
| [AI_INTEGRATION_GUIDE.md](./AI_INTEGRATION_GUIDE.md)             | Complete reference     | 30 min |
| [AI_IMPLEMENTATION_COMPLETE.md](./AI_IMPLEMENTATION_COMPLETE.md) | Implementation details | 15 min |
| [AI_FILE_STRUCTURE.md](./AI_FILE_STRUCTURE.md)                   | File reference         | 10 min |

## 🏗️ Architecture

```
Frontend (React Components)
    ↓
Backend API (/api/ai/*)
    ↓
AI Service Layer (Groq/Ollama/Together)
    ↓
LLM Models (Fast inference)
```

### Supported AI Providers

| Provider        | Speed  | Cost     | Setup  |
| --------------- | ------ | -------- | ------ |
| **Groq**        | ⚡⚡⚡ | Free-$50 | 2 min  |
| **Ollama**      | ⚡⚡   | $0       | 10 min |
| **Together AI** | ⚡⚡   | Free-$20 | 2 min  |

## 📊 What's Included

### Backend (850+ lines)

- `ai.service.js` - Core AI logic with multi-provider support
- `ai.controller.js` - API business logic & caching
- `ai.routes.js` - Express routes (10 endpoints)

### Database Models (5 new)

- `AIRoadmap` - Career roadmaps
- `StudyPlan` - Study schedules
- `MockInterviewSession` - Interview data
- `AISkillGapAnalysis` - Gap reports
- `AIChatMessage` - Chat history

### Frontend Components (4 new)

- `RoadmapGenerator` - Create roadmaps
- `StudyPlanGenerator` - Generate study plans
- `MockInterviewUI` - Interview simulator
- `SkillGapAnalyzer` - Analyze gaps

### Documentation (2000+ lines)

- Comprehensive guides
- API reference
- Setup instructions
- Troubleshooting

## 🎯 API Endpoints

All endpoints require authentication. Base URL: `http://localhost:5000/api/ai`

```bash
# Roadmaps
POST   /generate-roadmap           # Create roadmap
GET    /user-roadmaps              # Get user's roadmaps

# Study Plans
POST   /generate-study-plan        # Create study plan

# Interview Questions
GET    /interview-questions        # Get Q&As by role

# Mock Interviews
POST   /mock-interview/start       # Start new session
POST   /mock-interview/submit-response  # Submit answer
GET    /mock-interview/session/:id # Get session

# Skill Analysis
POST   /skill-gap-analysis         # Analyze gaps

# Career Help
POST   /career-advice              # Get advice

# Admin
GET    /health                     # Check AI provider
```

## 💾 Database Collections

```javascript
// Automatically created on first use:
db.ai_roadmaps; // Career roadmaps
db.study_plans; // Study schedules
db.mock_interview_sessions; // Interview sessions
db.ai_skill_gap_analyses; // Gap analysis
db.ai_recommendations; // Recommendations
db.ai_chat_messages; // Chat history
db.interview_questions; // Q&A library
```

## 🔧 Configuration

### Environment Variables

```bash
# AI Provider (choose one)
AI_PROVIDER=groq              # Options: groq, ollama, together-ai

# Groq Setup
GROQ_API_KEY=gsk_...         # From console.groq.com

# Ollama Setup (if using local)
OLLAMA_BASE_URL=http://localhost:11434

# Together AI Setup (if using alternative)
TOGETHER_API_KEY=...          # From together.ai

# Database
MONGODB_URI=mongodb://localhost:27017/guider

# Server
PORT=5000
NODE_ENV=development
```

## 🧪 Testing

### Test Backend

```bash
# Check health
curl -H "Authorization: Bearer {token}" \
  http://localhost:5000/api/ai/health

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

### Test Frontend

1. Login to app
2. Navigate to Learning Dashboard
3. Click "🤖 AI Features" in sidebar
4. Try each component

## ⚡ Performance

### Response Times

- Roadmap: 10-15s (Groq), 30-60s (Ollama)
- Study Plan: 5-10s (Groq), 15-30s (Ollama)
- Mock Interview: 2-5s (Groq), 10-20s (Ollama)
- Skill Gap: 8-12s (Groq), 20-40s (Ollama)

### Optimization

- Automatic caching (prevents duplicate calls)
- Database indexing (fast lookups)
- Lazy loading (faster initial load)
- Request batching (reduce API calls)

## 🔒 Security

✅ **All endpoints require authentication**
✅ **User-scoped data** (users can't see others' data)
✅ **Rate limiting** (prevents abuse)
✅ **Input validation** (prevents injection)
✅ **Error handling** (no sensitive data leaked)
✅ **CORS restricted** (only allowed domains)

## 🚀 Production Deployment

### Pre-deployment

```bash
# 1. Update environment
NODE_ENV=production
AI_PROVIDER=groq
GROQ_API_KEY=your_production_key

# 2. Run tests
npm test

# 3. Build frontend
npm run build

# 4. Verify endpoints
curl http://localhost:5000/api/ai/health
```

### Scaling

- Use managed MongoDB (Atlas, etc.)
- Configure Redis for caching
- Use paid AI tier for higher limits
- Add load balancer for multiple servers
- Set up monitoring/alerts

See [AI_INTEGRATION_GUIDE.md](./AI_INTEGRATION_GUIDE.md) for detailed deployment.

## 💡 Use Cases

### For Job Seekers

- Create a personalized learning roadmap
- Get a customized study plan
- Practice with mock interviews
- Identify skill gaps
- Chat with AI career coach

### For Career Changers

- Roadmap from current role to target role
- Understand what skills to acquire
- Practice new tech interviews
- Get encouragement & guidance

### For Students

- Bridge gap from education to industry
- Learn practical interview skills
- Build portfolio projects
- Get career advice

## 📈 Advanced Features

### Customization

Edit prompts in `ai.service.js` to customize AI responses.

### Integration

Add AI features to any page:

```jsx
import RoadmapGenerator from "./components/RoadmapGenerator";

<RoadmapGenerator />;
```

### Monitoring

Track API usage:

```javascript
// Returns stats on requests, costs, performance
GET / api / ai / stats;
```

## 🐛 Troubleshooting

### "API Error: 401 Unauthorized"

Check API key in `.env`. Verify it's active in provider console.

### "Connection failed to Ollama"

Ensure `ollama serve` is running in another terminal.

### "Cannot connect to MongoDB"

Start MongoDB or update connection string.

### Slow responses?

- Check internet connection
- Verify API provider status
- Consider upgrading to paid tier
- For Ollama: Get a GPU for faster inference

See [AI_QUICK_START.md](./AI_QUICK_START.md) for more troubleshooting.

## 📚 Learning Resources

- [Groq Documentation](https://console.groq.com/docs)
- [Ollama Docs](https://ollama.ai)
- [Together AI](https://together.ai)

## 🤝 Contributing

To extend AI features:

1. Add new method to `ai.service.js`
2. Create controller in `ai.controller.js`
3. Add route in `ai.routes.js`
4. Create component or endpoint test

## 📞 Support

Need help? Check:

1. [AI_QUICK_START.md](./AI_QUICK_START.md) - Common issues
2. [AI_INTEGRATION_GUIDE.md](./AI_INTEGRATION_GUIDE.md) - Full reference
3. Browser console for errors
4. Backend logs for details

## 📄 License

Same as Guider platform.

---

## 🎉 Next Steps

1. ✅ Choose AI provider (Groq recommended)
2. ✅ Follow [AI_QUICK_START.md](./AI_QUICK_START.md)
3. ✅ Test all features
4. ✅ Share feedback
5. ✅ Deploy to production

**Ready to transform career guidance with AI? Start now!**

---

**Version**: 1.0.0
**Status**: ✅ Production Ready
**Last Updated**: March 2026
