const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job',
    required: true,
  },
  applicantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['applied', 'shortlisted', 'interview_scheduled', 'selected', 'rejected'],
    default: 'applied',
  },
  coverLetter: {
    type: String,
    default: '',
  },
  resumeUrl: {
    type: String,
    default: '',
  },
  appliedAt: {
    type: Date,
    default: Date.now,
  },
  interviewDate: {
    type: Date,
  },
  interviewMode: {
    type: String,
    enum: ['online', 'in-person', 'phone', ''],
    default: '',
  },
  interviewLink: {
    type: String,
    default: '',
  },
  feedback: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

// Prevent duplicate applications
applicationSchema.index({ jobId: 1, applicantId: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
