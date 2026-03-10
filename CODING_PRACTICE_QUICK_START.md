# Coding Practice Module - Quick Start Guide

## ⚡ 5-Minute Setup

### 1. Backend is Ready

All routes are already mounted in `/api/coding-practice`:

- Problem management endpoints
- Code execution and submission
- Progress tracking
- Leaderboard system
- Daily challenges

**Start the backend**:

```bash
cd server
npm install
npm run dev
```

### 2. Frontend Components Ready

All React components are created and styled:

- Problem library with filters
- Integrated code editor
- Test results display
- User progress dashboard
- Leaderboard view

**Start the frontend**:

```bash
cd client
npm install
npm start
```

### 3. Integrate into Main App

Add to your `client/src/App.js`:

```jsx
import CodingPractice from "./pages/CodingPractice/CodingPractice";

// In your routes section:
<Route path="/coding-practice" element={<CodingPractice />} />;
```

Add navigation link:

```jsx
<Link to="/coding-practice">💻 Coding Practice</Link>
```

### 4. Seed Sample Problems (Optional)

Create `server/seed-coding-problems.js`:

```javascript
const mongoose = require("mongoose");
const CodingProblem = require("./models/CodingProblem");

const sampleProblems = [
  {
    title: "Two Sum",
    description: "Find two numbers that add up to target",
    difficulty: "Easy",
    category: "Arrays",
    problemStatement:
      "Given an array of integers nums and an integer target...",
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9"],
    visibleTestCases: [
      {
        input: "[2, 7, 11, 15], target = 9",
        expectedOutput: "[0, 1]",
      },
    ],
    examples: [
      {
        input: "[2, 7, 11, 15], target = 9",
        output: "[0, 1]",
        explanation: "nums[0] + nums[1] == 9",
      },
    ],
  },
  // Add more problems...
];

async function seedProblems() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/guider",
    );
    await CodingProblem.insertMany(sampleProblems);
    console.log("Problems seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

seedProblems();
```

Run it:

```bash
node seed-coding-problems.js
```

## 🧪 Testing the Module

### Test 1: Fetch Problems

```bash
curl http://localhost:5000/api/coding-practice/problems
```

### Test 2: Run Code

```bash
curl -X POST http://localhost:5000/api/coding-practice/run/PROBLEM_ID \
  -H "Content-Type: application/json" \
  -d '{
    "code": "function solution(nums) { return nums; }",
    "language": "JavaScript"
  }'
```

### Test 3: Submit Solution (Authenticated)

```bash
curl -X POST http://localhost:5000/api/coding-practice/submit/PROBLEM_ID \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "function solution(nums) { return nums; }",
    "language": "JavaScript"
  }'
```

## 🎨 Customization

### Change Theme Colors

Edit CSS variables in component files:

```css
/* Primary blue */
#3b82f6

/* Success green */
#10b981

/* Warning orange */
#f59e0b

/* Error red */
#ef4444

/* Dark background */
#0f172a
```

### Add More Languages

In `server/services/CodeExecutionService.js`:

```javascript
async execute(code, language, testCases) {
  switch (language.toLowerCase()) {
    case 'rust':
      return this.executeRust(code, testCases);
    // Add cases for other languages
  }
}
```

### Customize Editor Layout

In `CodingEditor.jsx`:

```javascript
// Change default divider position
const [dividerPos, setDividerPos] = useState(50); // percentage
```

## 📊 Database Schema Quick Reference

### CodingProblem Collection

```json
{
  "title": "String",
  "difficulty": "Easy|Medium|Hard",
  "category": "Arrays|Strings|Trees|...",
  "description": "String",
  "problemStatement": "String",
  "constraints": ["String"],
  "visibleTestCases": [
    {
      "input": "String",
      "expectedOutput": "String"
    }
  ],
  "hiddenTestCases": [...],
  "examples": [
    {
      "input": "String",
      "output": "String",
      "explanation": "String"
    }
  ],
  "hints": ["String"],
  "editorial": {
    "explanation": "String",
    "code": "String",
    "timeComplexity": "String",
    "spaceComplexity": "String"
  },
  "statistics": {
    "acceptanceRate": "Number",
    "totalSubmissions": "Number",
    "totalAccepted": "Number"
  }
}
```

### CodingSubmission Collection

```json
{
  "userId": "ObjectId",
  "problemId": "ObjectId",
  "code": "String",
  "language": "String",
  "status": "Accepted|Wrong Answer|Runtime Error|...",
  "isAccepted": "Boolean",
  "testCaseResults": [
    {
      "input": "String",
      "expectedOutput": "String",
      "actualOutput": "String",
      "passed": "Boolean"
    }
  ],
  "testCasesPassed": "Number",
  "totalTestCases": "Number",
  "executionTime": "Number",
  "memoryUsed": "Number",
  "createdAt": "Date"
}
```

## 🔗 API Endpoints Summary

| Method | Endpoint                                      | Purpose                       |
| ------ | --------------------------------------------- | ----------------------------- |
| GET    | `/api/coding-practice/problems`               | Get all problems with filters |
| GET    | `/api/coding-practice/problems/:id`           | Get specific problem          |
| GET    | `/api/coding-practice/problems/:id/stats`     | Problem statistics            |
| POST   | `/api/coding-practice/run/:id`                | Run code (test)               |
| POST   | `/api/coding-practice/submit/:id`             | Submit solution               |
| GET    | `/api/coding-practice/progress`               | User progress                 |
| GET    | `/api/coding-practice/submissions`            | User submissions              |
| GET    | `/api/coding-practice/leaderboard/global`     | Global rankings               |
| GET    | `/api/coding-practice/daily-challenge`        | Today's challenge             |
| POST   | `/api/coding-practice/daily-challenge/submit` | Submit daily                  |

## 🎯 Feature Checklist

- [x] Problem library with search/filter
- [x] Code editor with syntax highlighting
- [x] Code execution engine
- [x] Test case evaluation
- [x] Submission tracking
- [x] User progress dashboard
- [x] Leaderboard system
- [x] Daily challenges
- [x] Discussion/solutions
- [x] Mobile responsive design
- [ ] Real-time contests
- [ ] AI-powered hints
- [ ] Video tutorials
- [ ] Company curated sets
- [ ] Mock interviews

## 📝 Common Tasks

### Add a New Problem

```javascript
const problem = new CodingProblem({
  title: "Problem Name",
  difficulty: "Easy",
  category: "Arrays",
  // ... other fields
});
await problem.save();
```

### Update User Progress

```javascript
const progress = await CodingPracticeProgress.findOne({ userId });
if (success) {
  progress.problemsSolved += 1;
  progress.totalPoints += points;
  await progress.save();
}
```

### Get Leaderboard

```javascript
const leaderboard = await CodingLeaderboard.find()
  .sort({ totalScore: -1 })
  .limit(100);
```

## 🚨 Troubleshooting

### Problems Not Loading

- Check backend is running
- Verify MongoDB connection
- Check `/api/coding-practice/problems` endpoint

### Code Execution Errors

- Ensure Python3/Node.js installed
- Check CodeExecutionService logs
- Verify test case format

### Submission Not Saving

- Check authentication token
- Verify userId in request
- Check database permissions

## 📞 Support

For detailed documentation, see: `CODING_PRACTICE_IMPLEMENTATION_GUIDE.md`

---

**Ready to use!** 🚀 Visit `http://localhost:3000/coding-practice`
