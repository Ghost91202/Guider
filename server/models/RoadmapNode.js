const mongoose = require('mongoose');

const RoadmapNodeSchema = new mongoose.Schema(
  {
    nodeId: { type: String, required: true, index: true },
    roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'CareerRoadmap', required: true, index: true },

    // Node core data
    title: { type: String, required: true },
    description: { type: String, required: true },

    // Skills and learning
    skillsCovered: [String],
    technologies: [String],
    frameworks: [String],

    // Resources
    learningResources: [{
      title: String,
      type: { type: String, enum: ['video', 'article', 'documentation', 'course', 'book'] },
      url: String,
      provider: String,
      estimatedHours: Number,
      difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced'] }
    }],

    // Projects
    projects: [{
      title: String,
      description: String,
      difficulty: String,
      technologies: [String],
      estimatedHours: Number,
      repositoryUrl: String,
      features: [String]
    }],

    // Practice tasks
    practiceTasks: [{
      title: String,
      description: String,
      difficulty: String,
      estimatedMinutes: Number,
      category: String
    }],

    // Difficulty and timing
    difficulty: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'expert'], default: 'beginner' },
    estimatedHours: { type: Number, default: 10 },

    // Interview preparation
    interviewTopics: [String],
    commonQuestions: [{
      question: String,
      answer: String,
      difficulty: String
    }],

    // Certifications
    certifications: [{
      name: String,
      provider: String,
      url: String,
      cost: Number,
      duration: String
    }],

    // Industry tools
    industryTools: [{
      name: String,
      category: String,
      description: String,
      url: String
    }],

    // Canvas positioning
    positionX: { type: Number, default: 0 },
    positionY: { type: Number, default: 0 },
    width: { type: Number, default: 200 },
    height: { type: Number, default: 120 },

    // Node metadata
    nodeType: { type: String, enum: ['skill', 'stage', 'project', 'milestone', 'review'], default: 'skill' },
    stage: Number, // Which stage in the roadmap (1, 2, 3, etc.)
    prerequisites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'RoadmapNode' }],

    // Visual properties
    color: { type: String, default: '#ffffff' },
    borderColor: { type: String, default: '#000000' },
    icon: String,

    // Content and notes
    notes: String,
    learningTips: [String],
    commonMistakes: [String],

    // Connections metadata
    connectionCount: { type: Number, default: 0 },

    // Publishing
    isPublished: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

RoadmapNodeSchema.index({ roadmapId: 1, nodeId: 1 });
RoadmapNodeSchema.index({ roadmapId: 1, stage: 1 });
RoadmapNodeSchema.index({ roadmapId: 1, nodeType: 1 });
RoadmapNodeSchema.index({ 'skillsCovered': 1 });

module.exports = mongoose.model('RoadmapNode', RoadmapNodeSchema);
