const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Job description is required'],
  },
  company: {
    type: String,
    required: true,
    trim: true,
  },
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  type: {
    type: String,
    enum: ['internship', 'placement', 'apprenticeship', 'live_project', 'research'],
    default: 'internship',
  },
  skills: [String],
  stipend: {
    type: Number,
    default: null,
  },
  salary: {
    type: Number,
    default: null,
  },
  duration: {
    type: String,
    default: '',
  },
  location: {
    type: String,
    default: 'Remote',
  },
  mode: {
    type: String,
    enum: ['remote', 'onsite', 'hybrid'],
    default: 'remote',
  },
  eligibility: {
    minCGPA: {
      type: Number,
      default: 0,
    },
    branches: [String],
    semester: {
      type: Number,
      default: 1,
    },
  },
  applicationDeadline: {
    type: Date,
  },
  startDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['active', 'closed', 'draft'],
    default: 'active',
  },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Virtual for applicant count
jobSchema.virtual('applicants', {
  ref: 'Application',
  localField: '_id',
  foreignField: 'jobId',
  count: true,
});

module.exports = mongoose.model('Job', jobSchema);
