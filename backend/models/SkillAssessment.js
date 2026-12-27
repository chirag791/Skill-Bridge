const mongoose = require('mongoose');

const responseSchema = new mongoose.Schema({
  questionId: String,
  question: String,
  selectedOption: String,
  isCorrect: Boolean,
  category: String,
}, { _id: false });

const skillScoreSchema = new mongoose.Schema({
  category: String,
  score: Number,
  maxScore: Number,
  percentage: Number,
  level: {
    type: String,
    enum: ['Poor', 'Average', 'Good', 'Excellent'],
  },
}, { _id: false });

const skillAssessmentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  assessmentDate: {
    type: Date,
    default: Date.now,
  },
  responses: [responseSchema],
  skillScores: [skillScoreSchema],
  overallScore: Number,
  overallPercentage: Number,
  overallLevel: {
    type: String,
    enum: ['Poor', 'Average', 'Good', 'Excellent'],
  },
  recommendedRoles: [String],
  status: {
    type: String,
    enum: ['completed', 'pending'],
    default: 'completed',
  },
});

skillAssessmentSchema.index({ userId: 1, assessmentDate: -1 });

module.exports = mongoose.model('SkillAssessment', skillAssessmentSchema);
