const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: String,
  techStack: [String],
  githubLink: String,
  liveLink: String,
  imageUrl: String,
  startDate: Date,
  endDate: Date,
}, { _id: true });

const certificationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  issuer: String,
  issueDate: Date,
  expiryDate: Date,
  credentialId: String,
  credentialUrl: String,
  imageUrl: String,
}, { _id: true });

const achievementSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: String,
  date: Date,
  category: String,
}, { _id: true });

const publicationSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  journal: String,
  year: Number,
  link: String,
}, { _id: true });

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  projects: [projectSchema],
  certifications: [certificationSchema],
  achievements: [achievementSchema],
  publications: [publicationSchema],
  isPublic: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
