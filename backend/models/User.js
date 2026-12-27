const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const skillSchema = new mongoose.Schema({
  skillName: {
    type: String,
    trim: true,
  },
  level: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced', 'expert'],
    default: 'beginner',
  },
});

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+$/, 'Email must contain an @ symbol'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [1, 'Password is required'],
    select: false,
  },
  role: {
    type: String,
    enum: ['student', 'academician', 'industry', 'admin'],
    default: 'student',
  },
  institution: {
    type: String,
    trim: true,
  },
  department: {
    type: String,
    trim: true,
  },
  phone: {
    type: String,
    trim: true,
  },
  // Student-specific fields
  rollNumber: {
    type: String,
    trim: true,
  },
  semester: {
    type: Number,
    min: 1,
    max: 10,
  },
  cgpa: {
    type: Number,
    min: 0,
    max: 10,
  },
  skills: [skillSchema],
  bio: {
    type: String,
    maxlength: 1000,
  },
  // Industry-specific fields
  companyName: {
    type: String,
    trim: true,
  },
  companyWebsite: {
    type: String,
    trim: true,
  },
  designation: {
    type: String,
    trim: true,
  },
  profilePicture: {
    type: String,
    default: '',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Hash password before saving
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
