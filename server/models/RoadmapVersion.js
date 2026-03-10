const mongoose = require('mongoose');

const RoadmapVersionSchema = new mongoose.Schema(
  {
    roadmapId: { type: mongoose.Schema.Types.ObjectId, ref: 'CareerRoadmap', required: true, index: true },
    versionNumber: { type: Number, required: true },

    // Version metadata
    title: String,
    description: String,
    changesSummary: String,

    // Snapshot of nodes and connections
    nodes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'RoadmapNode' }],
    connections: [{ type: mongoose.Schema.Types.ObjectId, ref: 'RoadmapConnection' }],

    // Full snapshot for restoration
    snapshot: mongoose.Schema.Types.Mixed,

    // Version control
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    changeType: { type: String, enum: ['initial', 'edit', 'publish', 'ai_update', 'user_customization'] },

    // Comparison
    previousVersionId: { type: mongoose.Schema.Types.ObjectId, ref: 'RoadmapVersion' },
    nodesAdded: [String],
    nodesRemoved: [String],
    nodesModified: [String],
    connectionsAdded: [String],
    connectionsRemoved: [String],

    // Status
    isPublished: { type: Boolean, default: false },
    isCurrent: { type: Boolean, default: false }
  },
  { timestamps: true }
);

RoadmapVersionSchema.index({ roadmapId: 1, versionNumber: 1 });
RoadmapVersionSchema.index({ roadmapId: 1 });

module.exports = mongoose.model('RoadmapVersion', RoadmapVersionSchema);
