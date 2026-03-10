const mongoose = require('mongoose');

// AI Chat Message Schema for Career Assistant
const aichatmessageSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },

  sessionId: {
    type: String,
    required: true,
    index: true
  },

  // Message Content
  userMessage: {
    text: String,
    sentiment: String, // 'positive', 'neutral', 'negative', 'question'
    intent: String, // 'ask_for_advice', 'ask_for_clarification', 'request_roadmap', etc.
    entities: [String] // skill names, job roles, etc.
  },

  aiResponse: {
    text: String,
    type: {
      type: String,
      enum: ['direct_answer', 'recommendation', 'suggestion', 'explanation', 'roadmap_suggestion']
    },
    confidence: {
      type: Number,
      min: 0,
      max: 100
    },
    sources: [String], // URLs or references
    relatedTopics: [String]
  },

  // Context
  context: {
    currentJobRole: String,
    targetJobRole: String,
    skillLevel: String,
    previousMessages: [{ type: mongoose.Schema.Types.ObjectId, ref: 'AIChatMessage' }]
  },

  // Metadata
  aiProvider: {
    type: String,
    enum: ['groq', 'ollama', 'together-ai'],
    default: 'groq'
  },

  responseTime: Number, // milliseconds

  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  },

  // User Feedback
  userRating: {
    type: Number,
    min: 1,
    max: 5
  },

  isHelpful: Boolean,

  feedback: String
});

aichatmessageSchema.index({ userId: 1, sessionId: 1, createdAt: -1 });

module.exports = mongoose.models.AIChatMessage || mongoose.model('AIChatMessage', aichatmessageSchema);
