const mongoose = require('mongoose');

const salaryInsightSchema = new mongoose.Schema({
  jobTitle: { type: String, required: true },
  location: { type: String, required: true },
  industry: String,
  currency: { type: String, default: 'USD' },
  minSalary: { type: Number, required: true },
  maxSalary: { type: Number, required: true },
  averageSalary: { type: Number, required: true },
  medianSalary: { type: Number },
  dataPoints: { type: Number }, // number of salary data points
  experience: {
    junior: { min: Number, max: Number, avg: Number },
    midLevel: { min: Number, max: Number, avg: Number },
    senior: { min: Number, max: Number, avg: Number },
    lead: { min: Number, max: Number, avg: Number }
  },
  trend: { type: String, enum: ['increasing', 'stable', 'decreasing'] },
  lastUpdated: { type: Date, default: Date.now },
  source: String // where salary data came from
});

salaryInsightSchema.index({ jobTitle: 1, location: 1 });
salaryInsightSchema.index({ jobTitle: 1 });
salaryInsightSchema.index({ location: 1 });

module.exports = mongoose.model('SalaryInsight', salaryInsightSchema);
