# AI Intelligence Layer - Quick Start Guide

Get AI-powered career guidance running in 5 minutes! 🚀

## Prerequisites

- Node.js 14+ and npm
- MongoDB running locally or connection string
- One of: Groq API key, or Ollama installed, or Together AI key

## Step 1: Set Up AI Provider (Choose One)

### Option A: Groq (FASTEST & RECOMMENDED) ✅

1. **Get API Key** (1 minute)
   - Go to https://console.groq.com
   - Sign up (no credit card needed for free tier!)
   - Create API key
   - Copy your key

2. **Add to Backend**

   ```bash
   cd server
   cp example.env .env
   ```

   Edit `.env`:

   ```bash
   AI_PROVIDER=groq
   GROQ_API_KEY=paste_your_key_here
   MONGODB_URI=mongodb://localhost:27017/guider
   ```

3. **Done!** ✅ Groq is 10-50x faster than alternatives!

### Option B: Ollama (LOCAL & FREE)

1. **Install Ollama**

   ```bash
   # macOS
   brew install ollama

   # or download from https://ollama.ai
   ```

2. **Start Ollama**

   ```bash
   ollama serve
   ```

3. **Download a Model**

   ```bash
   ollama pull mistral  # ~4GB, fast & good
   # or: ollama pull llama2, neura-chat, etc.
   ```

4. **Configure**
   ```bash
   # In .env:
   AI_PROVIDER=ollama
   OLLAMA_BASE_URL=http://localhost:11434
   ```

### Option C: Together AI (ALTERNATIVE)

1. **Get API Key**
   - Go to https://www.together.ai
   - Sign up
   - Get API key

2. **Configure**
   ```bash
   # In .env:
   AI_PROVIDER=together-ai
   TOGETHER_API_KEY=paste_your_key_here
   ```

## Step 2: Start the Backend

```bash
cd server
npm install
npm run dev
```

Should see: ✅ `Server running on http://localhost:5000`

## Step 3: Start the Frontend

```bash
cd client
npm start
```

Should see: ✅ Application opens at `http://localhost:3000`

## Step 4: Access AI Features

1. **Login** to the app
2. **Go to Learning Dashboard**
3. **Look for 🤖 AI Features** in the sidebar:
   - 🗺️ AI Roadmap Generator
   - 📅 AI Study Plan
   - 🎬 AI Mock Interview
   - 🔍 Skill Gap Analyzer
   - 💬 AI Assistant (bottom right chat)

## Test It Out!

### Try Roadmap Generator

1. Click **"AI Roadmap Generator"** from sidebar
2. Select target role: "Backend Developer"
3. Skill Level: "Beginner"
4. Timeline: "6 months"
5. Click **"Generate Roadmap"**
6. AI creates personalized roadmap in ~10 seconds!

### Try Study Plan

1. Click **"AI Study Plan"** from sidebar
2. Select role: "Frontend Developer"
3. Missing Skills: "React, TypeScript, CSS"
4. Study Time: 15 hours/week
5. Click **"Generate Study Plan"**
6. Get week-by-week breakdown!

### Try Mock Interview

1. Click **"AI Mock Interview"** from sidebar
2. Job Role: "Full Stack Developer"
3. Interview Type: "Technical"
4. Difficulty: "Medium"
5. Click **"Start Interview"**
6. Answer AI-generated questions
7. Get instant AI feedback with score!

### Try Skill Gap Analyzer

1. Click **"Skill Gap Analyzer"** from sidebar
2. Your Skills: "JavaScript, React, HTML/CSS"
3. Target Role: "Full Stack Developer"
4. Click **"Analyze"**
5. See exactly what skills you need!

### Try AI Assistant

1. Look for 🤖 icon at bottom-right
2. Click to open chat
3. Ask: "How should I prepare for React interviews?"
4. Get detailed AI advice!

## Common Issues & Solutions

### "API Error: 401 Unauthorized"

**Problem**: Groq API key is invalid

```bash
# Solution:
1. Check your API key in https://console.groq.com
2. Verify it's copied correctly in .env
3. Restart the server: npm run dev
```

### "Connection failed to Ollama"

**Problem**: Ollama not running

```bash
# Solution:
# In a new terminal:
ollama serve

# Also verify in .env:
OLLAMA_BASE_URL=http://localhost:11434
```

### "Cannot connect to MongoDB"

**Problem**: MongoDB not running

```bash
# Solution:
# Start MongoDB:
mongod

# Or use cloud:
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/guider
```

### "Components not showing in sidebar"

**Problem**: Old local cache

```bash
# Solution:
# Clear browser cache:
1. Open DevTools (F12)
2. Settings → Storage → Clear everything
3. Refresh page
```

## Performance Tips

### For Optimal Speed

**Groq** (Recommended)

- Fastest responses: 5-15 seconds
- Most reliable
- Best for production

**Ollama** (Local)

- Good for development
- If slow, get a GPU:
  - NVIDIA GPU (CUDA)
  - Mac with M1/M2/M3 (Metal)
  - AMD GPU (ROCm)

**Together AI**

```bash
# For GPU acceleration:
export CUDA_VISIBLE_DEVICES=0
```

### Database Optimization

Add these indexes for faster queries:

```javascript
// In MongoDB:
db.ai_roadmaps.createIndex({ userId: 1, createdAt: -1 });
db.study_plans.createIndex({ userId: 1, targetRole: 1 });
db.mock_interview_sessions.createIndex({ userId: 1, createdAt: -1 });
```

## Check Everything Works

Run this quick test:

```bash
# Terminal 1: Start backend
cd server && npm run dev

# Terminal 2: Check API
curl http://localhost:5000/api/health

# Should see:
# {"status":"ok","server":"running",...}

# Terminal 3: Check AI health
curl -H "Authorization: Bearer {your_token}" \
  http://localhost:5000/api/ai/health

# Should see:
# {"provider":"groq","status":"healthy",...}
```

## Next Steps

1. ✅ **Test all AI features** in Learning Dashboard
2. ✅ **Generate a roadmap** for your target role
3. ✅ **Create a study plan**
4. ✅ **Take a mock interview**, get instant feedback
5. ✅ **Analyze your skills**, see gaps
6. ✅ **Chat with AI assistant**

## Useful Commands

```bash
# Watch logs in real-time
npm run dev

# Reset database
npm run reset-db

# See all available scripts
cat package.json | grep scripts

# Test specific endpoint
curl -X POST http://localhost:5000/api/ai/health
```

## Troubleshooting More

See full documentation:

- Backend setup: `AI_INTEGRATION_GUIDE.md`
- API reference: `API_ENDPOINTS.md`
- Deployment: `DEPLOYMENT.md`

## Cost Breakdown

| Provider     | Monthly Cost | Speed      | Quality   |
| ------------ | ------------ | ---------- | --------- |
| **Groq**     | $0-50        | ⚡ Fastest | Excellent |
| **Ollama**   | $0           | Medium     | Good      |
| **Together** | $0-20        | Good       | Good      |

**Recommendation**: Start with free Groq tier, upgrade as needed!

## Questions? Need Help?

Check the detailed guide:

```bash
cat AI_INTEGRATION_GUIDE.md
```

Or start from scratch:

```bash
# Full setup walk-through
cat QUICK_START.md
```

---

🎉 **Congratulations!** Your AI career guidance system is live!

**Next**: Train your first AI model or customize prompts in `ai.service.js`
