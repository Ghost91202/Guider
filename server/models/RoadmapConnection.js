const mongoose = require('mongoose');

const RoadmapConnectionSchema = new mongoose.Schema(
  {
    connectionId: { type: String, required: true, index: true },
    roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'CareerRoadmap', required: true, index: true },

    // Connection nodes
    fromNodeId: { type: mongoose.Schema.Types.ObjectId, ref: 'RoadmapNode', required: true },
    toNodeId: { type: mongoose.Schema.Types.ObjectId, ref: 'RoadmapNode', required: true },

    // Connection type
    connectionType: {
      type: String,
      enum: ['prerequisite', 'related', 'suggests', 'reinforces', 'related_skill', 'sequential'],
      default: 'prerequisite'
    },

    // Connection metadata
    description: String,
    strength: { type: Number, min: 1, max: 5, default: 3 }, // How strong is the connection

    // Visual
    curveType: { type: String, enum: ['straight', 'curved', 'bezier'], default: 'curved' },
    color: { type: String, default: '#999999' },
    strokeWidth: { type: Number, default: 2 },

    // Label for connection
    label: String,

    // Analytics
    traversalCount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

RoadmapConnectionSchema.index({ roadmapId: 1, fromNodeId: 1 });
RoadmapConnectionSchema.index({ roadmapId: 1, toNodeId: 1 });
RoadmapConnectionSchema.index({ roadmapId: 1 });

module.exports = mongoose.model('RoadmapConnection', RoadmapConnectionSchema);
