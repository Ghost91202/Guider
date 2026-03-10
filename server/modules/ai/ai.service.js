// AI Service - Central module for all AI operations
// Supports Groq, Ollama, and Together AI

const axios = require('axios');

class AIService {
  constructor() {
    // Initialize AI providers
    this.groqApiKey = process.env.GROQ_API_KEY;
    this.groqBaseUrl = 'https://api.groq.com/openai/v1';

    this.ollamaBaseUrl = process.env.OLLAMA_BASE_URL || 'http://localhost:11434';

    this.togetherApiKey = process.env.TOGETHER_API_KEY;
    this.togetherBaseUrl = 'https://api.together.xyz/v1';

    this.provider = process.env.AI_PROVIDER || 'groq';
    this.model = this.getModel();
  }

  /**
   * Get the appropriate model based on provider
   */
  getModel() {
    switch (this.provider) {
      case 'groq':
        return 'mixtral-8x7b-32768'; // or 'llama3-8b-8192'
      case 'ollama':
        return 'mistral'; // or 'llama2', 'neural-chat'
      case 'together-ai':
        return 'mistralai/Mistral-7B-Instruct-v0.1';
      default:
        return 'mixtral-8x7b-32768';
    }
  }

  /**
   * Make a request to the AI provider
   */
  async callAI(systemPrompt, userPrompt, temperature = 0.7, maxTokens = 2000) {
    try {
      let response;

      switch (this.provider) {
        case 'groq':
          response = await this.callGroq(systemPrompt, userPrompt, temperature, maxTokens);
          break;
        case 'ollama':
          response = await this.callOllama(systemPrompt, userPrompt, temperature, maxTokens);
          break;
        case 'together-ai':
          response = await this.callTogether(systemPrompt, userPrompt, temperature, maxTokens);
          break;
        default:
          throw new Error(`Unknown AI provider: ${this.provider}`);
      }

      return response;
    } catch (error) {
      console.error('[AIService] Error calling AI:', error.message);
      console.log('[AIService] Falling back to mock data for development');
      // Fallback to mock data for development
      return this.mockAIResponse(userPrompt);
    }
  }

  /**
   * Generate mock AI response for development
   */
  mockAIResponse(userPrompt) {
    // Parse the prompt to determine what kind of mock data to return
    if (userPrompt.includes('roadmap') || userPrompt.includes('career')) {
      return {
        learningStages: [
          {
            stageNumber: 1,
            stageName: 'Fundamentals',
            duration: '4 weeks',
            focus: 'Core Concepts and Basics',
            topics: ['Core Concepts', 'Basics', 'Fundamentals'],
            skills: [
              { skill: 'Problem Solving', importance: 'Critical', resourceLinks: ['https://example.com'] },
              { skill: 'Logic', importance: 'Critical', resourceLinks: ['https://example.com'] }
            ],
            projects: [
              {
                projectName: 'Simple Projects',
                description: 'Build basic projects to understand fundamentals',
                difficulty: 'Beginner',
                estimatedHours: 20,
                learningOutcomes: ['Understand basics']
              }
            ],
            milestones: ['Complete basics'],
            estimatedHours: 40
          },
          {
            stageNumber: 2,
            stageName: 'Intermediate',
            duration: '6 weeks',
            focus: 'Advanced Concepts',
            topics: ['Advanced Concepts', 'Best Practices'],
            skills: [
              { skill: 'System Design', importance: 'Important', resourceLinks: ['https://example.com'] },
              { skill: 'Optimization', importance: 'Important', resourceLinks: ['https://example.com'] }
            ],
            projects: [
              {
                projectName: 'Medium Complexity Projects',
                description: 'Build medium complexity projects',
                difficulty: 'Intermediate',
                estimatedHours: 40,
                learningOutcomes: ['Apply intermediate concepts']
              }
            ],
            milestones: ['Complete intermediate'],
            estimatedHours: 60
          },
          {
            stageNumber: 3,
            stageName: 'Advanced',
            duration: '5 weeks',
            focus: 'Expert Techniques',
            topics: ['Expert Techniques', 'Industry Standards'],
            skills: [
              { skill: 'Architecture', importance: 'Critical', resourceLinks: ['https://example.com'] },
              { skill: 'Leadership', importance: 'Important', resourceLinks: ['https://example.com'] }
            ],
            projects: [
              {
                projectName: 'Complex Production Projects',
                description: 'Build production-ready applications',
                difficulty: 'Advanced',
                estimatedHours: 80,
                learningOutcomes: ['Ready for interviews']
              }
            ],
            milestones: ['Ready for interviews'],
            estimatedHours: 100
          }
        ],
        requiredTechnologies: [
          { tech: 'JavaScript', skillLevel: 'Advanced', priority: 'Critical', learningResource: 'https://example.com' },
          { tech: 'React', skillLevel: 'Advanced', priority: 'Critical', learningResource: 'https://example.com' },
          { tech: 'Node.js', skillLevel: 'Intermediate', priority: 'Important', learningResource: 'https://example.com' },
          { tech: 'SQL', skillLevel: 'Intermediate', priority: 'Important', learningResource: 'https://example.com' },
          { tech: 'Git', skillLevel: 'Intermediate', priority: 'Important', learningResource: 'https://example.com' }
        ],
        interviewPreparationTopics: [
          { topic: 'Data Structures', subtopics: ['Arrays', 'Linked Lists', 'Trees'], difficulty: 'Intermediate' },
          { topic: 'Algorithms', subtopics: ['Sorting', 'Searching', 'DP'], difficulty: 'Intermediate' },
          { topic: 'System Design', subtopics: ['Scalability', 'Database Design'], difficulty: 'Advanced' },
          { topic: 'Behavioral', subtopics: ['Communication', 'Problem Solving'], difficulty: 'Beginner' }
        ],
        estimatedTotalHours: 400,
        completionEstimate: '3-4 months at 20-30 hours/week'
      };
    } else if (userPrompt.includes('study') || userPrompt.includes('plan')) {
      return {
        weeklyPlan: [
          {
            weekNumber: 1,
            theme: 'Introduction',
            topics: [
              {
                topic: 'Topic 1',
                description: 'Learn Topic 1',
                estimatedHours: 4,
                resources: ['https://example.com'],
                projects: [],
                keyLearnings: ['Understand Topic 1']
              },
              {
                topic: 'Topic 2',
                description: 'Learn Topic 2',
                estimatedHours: 4,
                resources: ['https://example.com'],
                projects: [],
                keyLearnings: ['Understand Topic 2']
              }
            ],
            weeklyGoal: 'Complete Week 1',
            assessments: ['Quiz 1']
          },
          {
            weekNumber: 2,
            theme: 'Fundamentals',
            topics: [
              {
                topic: 'Topic 3',
                description: 'Learn Topic 3',
                estimatedHours: 5,
                resources: ['https://example.com'],
                projects: ['Project 1'],
                keyLearnings: ['Understand Topic 3']
              },
              {
                topic: 'Topic 4',
                description: 'Learn Topic 4',
                estimatedHours: 5,
                resources: ['https://example.com'],
                projects: [],
                keyLearnings: ['Understand Topic 4']
              }
            ],
            weeklyGoal: 'Complete Week 2',
            assessments: ['Quiz 2']
          }
        ],
        totalWeeks: 12,
        totalEstimatedHours: 120,
        priority: 'Balanced',
        learningStyle: 'Mixed',
        preferredPlatforms: ['Udemy', 'YouTube', 'Coursera'],
        completionDate: new Date(Date.now() + 84 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      };
    } else if (userPrompt.includes('interview') || userPrompt.includes('question')) {
      return {
        questions: [
          { question: 'Tell me about yourself', difficulty: 'easy', category: 'behavioral' },
          { question: 'What are your strengths?', difficulty: 'easy', category: 'behavioral' },
          { question: 'Describe a challenging project', difficulty: 'medium', category: 'technical' }
        ],
        totalQuestions: 50
      };
    } else if (userPrompt.includes('skill gap') || userPrompt.includes('gap analysis')) {
      return {
        skillGaps: [
          { skill: 'Advanced JavaScript', proficiency: 30, importance: 9, resources: ['https://example.com'] },
          { skill: 'System Design', proficiency: 20, importance: 8, resources: ['https://example.com'] },
          { skill: 'Database Optimization', proficiency: 40, importance: 7, resources: ['https://example.com'] }
        ],
        overallGap: 65,
        readinessScore: 35,
        summary: 'You need to focus on system design and advanced JavaScript',
        strengths: ['Problem Solving', 'Communication'],
        weaknesses: ['System Design', 'Advanced JavaScript'],
        recommendations: {
          shortTerm: ['Focus on system design patterns', 'Complete advanced JavaScript course'],
          mediumTerm: ['Build production projects', 'Practice optimization techniques'],
          longTerm: ['Work on complex architecture designs']
        },
        learningPath: ['System Design Basics', 'Advanced JavaScript', 'Database Optimization']
      };
    }

    // Default mock response
    return {
      mockData: true,
      message: 'Generated mock response for development',
      data: []
    };
  }

  /**
   * Call Groq API (fast, free tier available)
   */
  async callGroq(systemPrompt, userPrompt, temperature, maxTokens) {
    const response = await axios.post(
      `${this.groqBaseUrl}/chat/completions`,
      {
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature,
        max_tokens: maxTokens
      },
      {
        headers: {
          'Authorization': `Bearer ${this.groqApiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  }

  /**
   * Call Ollama API (local runtime)
   */
  async callOllama(systemPrompt, userPrompt, temperature, maxTokens) {
    const response = await axios.post(
      `${this.ollamaBaseUrl}/api/generate`,
      {
        model: this.model,
        prompt: `${systemPrompt}\n\nUser: ${userPrompt}`,
        temperature,
        num_predict: maxTokens,
        stream: false
      }
    );

    return response.data.response;
  }

  /**
   * Call Together AI
   */
  async callTogether(systemPrompt, userPrompt, temperature, maxTokens) {
    const response = await axios.post(
      `${this.togetherBaseUrl}/chat/completions`,
      {
        model: this.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature,
        max_tokens: maxTokens
      },
      {
        headers: {
          'Authorization': `Bearer ${this.togetherApiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content;
  }

  /**
   * Generate Career Roadmap using AI
   */
  async generateCareerRoadmap(targetRole, skillLevel, timeline, additionalContext = '') {
    const systemPrompt = `You are an expert career consultant and learning path designer.
Generate comprehensive, actionable career roadmaps with detailed learning stages, technologies, projects, and interview preparation.
Return structured JSON with the following format:
{
  "learningStages": [...],
  "requiredTechnologies": [...],
  "interviewPreparationTopics": [...],
  "estimatedTotalHours": number,
  "completionEstimate": "string"
}`;

    const userPrompt = `Create a detailed career roadmap to become a ${targetRole} with the following parameters:
- Current Skill Level: ${skillLevel}
- Preferred Timeline: ${timeline}
${additionalContext ? `- Additional Context: ${additionalContext}` : ''}

The roadmap should include:
1. Learning stages (3-5 stages with duration, topics, skills, projects, milestones)
2. Required technologies and their importance levels
3. Interview preparation topics by difficulty
4. Estimated total hours and completion timeline
5. Project recommendations with descriptions

Format the response as valid JSON.`;

    const response = await this.callAI(systemPrompt, userPrompt, 0.7, 3000);

    try {
      const parsed = typeof response === 'string' ? JSON.parse(response) : response;
      return parsed;
    } catch (e) {
      console.error('[AIService] Failed to parse roadmap JSON:', e);
      return { raw: response, error: 'JSON parsing failed' };
    }
  }

  /**
   * Generate Study Plan using AI
   */
  async generateStudyPlan(targetRole, missingSkills, weeklyHours, learningStyle = 'Mixed') {
    const systemPrompt = `You are an expert learning designer. Create personalized, weekly study plans.
Return structured JSON with the following format:
{
  "weeklyPlan": [...],
  "totalWeeks": number,
  "totalEstimatedHours": number
}`;

    const userPrompt = `Generate a personalized ${weeklyHours} hours/week study plan for ${targetRole}:
- Missing Skills: ${missingSkills.join(', ')}
- Learning Style: ${learningStyle}

Include:
1. Weekly themes and topics
2. Specific resources and projects for each week
3. Key learnings and assessments
4. Total weeks needed

Format as valid JSON with weeklyPlan array.`;

    const response = await this.callAI(systemPrompt, userPrompt, 0.7, 2500);

    try {
      const parsed = typeof response === 'string' ? JSON.parse(response) : response;
      return parsed;
    } catch (e) {
      console.error('[AIService] Failed to parse study plan JSON:', e);
      return { raw: response, error: 'JSON parsing failed' };
    }
  }

  /**
   * Generate Interview Questions using AI
   */
  async generateInterviewQuestions(jobRole, count = 10, difficulty = 'Medium', questionType = 'Mixed') {
    const systemPrompt = `You are a senior technical interviewer. Generate ${count} interview questions.
Return structured JSON array with the following format for each question:
{
  "question": "string",
  "questionType": "Technical|Behavioral|System Design",
  "category": "string",
  "difficulty": "${difficulty}",
  "sampleAnswer": "string",
  "keyPoints": ["string"],
  "tips": ["string"],
  "commonMistakes": ["string"]
}`;

    const typeFilter = questionType === 'Mixed'
      ? 'Mix of technical, behavioral, and system design questions'
      : questionType;

    const userPrompt = `Generate ${count} ${difficulty} interview questions for a ${jobRole} position.
Question types: ${typeFilter}

Each question should have a sample answer, key points to cover, tips for answering, and common mistakes to avoid.
Return as valid JSON array.`;

    const response = await this.callAI(systemPrompt, userPrompt, 0.6, 3000);

    try {
      const parsed = typeof response === 'string' ? JSON.parse(response) : response;
      return Array.isArray(parsed) ? parsed : parsed.questions || [];
    } catch (e) {
      console.error('[AIService] Failed to parse interview questions JSON:', e);
      return { raw: response, error: 'JSON parsing failed' };
    }
  }

  /**
   * Mock Interview - Generate a single question and evaluate response
   */
  async generateMockInterviewQuestion(jobRole, interviewType = 'Mixed', difficulty = 'Medium', previousQuestions = []) {
    const systemPrompt = `You are a senior interviewer conducting a ${interviewType} interview for a ${jobRole}.
Generate a single interview question that hasn't been asked yet.
Return structured JSON:
{
  "question": "string",
  "category": "string",
  "tips": ["string"],
  "sampleAnswer": "string",
  "keyPoints": ["string"]
}`;

    const previousContext = previousQuestions.length > 0
      ? `\nPreviously asked questions: ${previousQuestions.join(', ')}\nMake this question different.`
      : '';

    const userPrompt = `Generate a ${difficulty} ${interviewType} interview question for ${jobRole}.${previousContext}`;

    const response = await this.callAI(systemPrompt, userPrompt, 0.7, 1500);

    try {
      const parsed = typeof response === 'string' ? JSON.parse(response) : response;
      return parsed;
    } catch (e) {
      console.error('[AIService] Failed to parse mock interview question JSON:', e);
      return { raw: response, error: 'JSON parsing failed' };
    }
  }

  /**
   * Evaluate Mock Interview Response
   */
  async evaluateMockInterviewResponse(question, userResponse, correctAnswer, jobRole, category) {
    const systemPrompt = `You are an experienced interviewer evaluating candidate responses.
Return structured JSON evaluation:
{
  "technicalCorrectness": { "score": 0-100, "feedback": "string" },
  "clarity": { "score": 0-100, "feedback": "string" },
  "confidence": { "score": 0-100, "feedback": "string" },
  "overallScore": 0-100,
  "strengths": ["string"],
  "areasForImprovement": ["string"],
  "recommendations": ["string"]
}`;

    const userPrompt = `Evaluate this interview response:
Question: ${question}
Category: ${category}
Job Role: ${jobRole}

Candidate's Response: "${userResponse}"

Reference Answer: "${correctAnswer}"

Provide detailed feedback on technical correctness, clarity, and confidence. Return as valid JSON.`;

    const response = await this.callAI(systemPrompt, userPrompt, 0.6, 1500);

    try {
      const parsed = typeof response === 'string' ? JSON.parse(response) : response;
      return parsed;
    } catch (e) {
      console.error('[AIService] Failed to parse evaluation JSON:', e);
      return { raw: response, error: 'JSON parsing failed', overallScore: 0 };
    }
  }

  /**
   * Skill Gap Analysis using AI
   */
  async analyzeSkillGaps(candidateSkills, targetJobRole, jobRequirements = null) {
    const systemPrompt = `You are an expert career advisor analyzing skill gaps.
Return structured JSON:
{
  "skillGaps": [...],
  "overallGap": 0-100,
  "readinessScore": 0-100,
  "summary": "string",
  "strengths": ["string"],
  "weaknesses": ["string"],
  "recommendations": { "shortTerm": [...], "mediumTerm": [...], "longTerm": [...] },
  "learningPath": [...]
}`;

    const requirementsText = jobRequirements
      ? `Required Skills: ${jobRequirements.join(', ')}`
      : '';

    const userPrompt = `Analyze skill gaps for a candidate applying to ${targetJobRole}:
Candidate's Skills: ${candidateSkills.join(', ')}
${requirementsText}

Identify:
1. Skill gaps and their severity
2. Overall match percentage and readiness
3. Strengths and weaknesses
4. Short-term (0-3 months), medium-term (3-6 months), and long-term (6+ months) recommendations
5. Suggested learning path with resources

Return as valid JSON.`;

    const response = await this.callAI(systemPrompt, userPrompt, 0.7, 2500);

    try {
      const parsed = typeof response === 'string' ? JSON.parse(response) : response;
      return parsed;
    } catch (e) {
      console.error('[AIService] Failed to parse skill gap analysis JSON:', e);
      return { raw: response, error: 'JSON parsing failed' };
    }
  }

  /**
   * Career Assistant Chat - General Career Advice
   */
  async getCareerAdvice(question, userContext = {}) {
    const systemPrompt = `You are an expert career counsel providing actionable career advice.
Be specific, practical, and encouraging. If the user asks for a roadmap, structure it clearly.
Provide well-organized, detailed responses.`;

    const contextText = Object.entries(userContext)
      .map(([key, value]) => `${key}: ${value}`)
      .join('\n');

    const userPrompt = `${contextText ? `User Context:\n${contextText}\n\n` : ''}Career Question: ${question}`;

    const response = await this.callAI(systemPrompt, userPrompt, 0.7, 2000);
    return response;
  }

  /**
   * Parse JSON from AI response (handles incomplete JSON)
   */
  parseJSONResponse(response) {
    try {
      // If already an object, return it
      if (typeof response === 'object' && response !== null) {
        return response;
      }
      // Try direct parsing first
      return JSON.parse(response);
    } catch (e) {
      // Try to extract JSON from response
      if (typeof response === 'string') {
        const jsonMatch = response.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
        if (jsonMatch) {
          try {
            return JSON.parse(jsonMatch[0]);
          } catch (e2) {
            console.error('[AIService] Failed to parse extracted JSON');
            return null;
          }
        }
      }
      return null;
    }
  }

  /**
   * Health check for AI service
   */
  async healthCheck() {
    try {
      const response = await this.callAI(
        'You are a helpful assistant.',
        'Say "OK" if you can hear me.',
        0.3,
        100
      );
      return {
        provider: this.provider,
        model: this.model,
        status: 'healthy',
        response: response.substring(0, 50)
      };
    } catch (error) {
      return {
        provider: this.provider,
        model: this.model,
        status: 'unhealthy',
        error: error.message
      };
    }
  }
}

module.exports = new AIService();
