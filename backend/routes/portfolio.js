const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/portfolio/my
// @desc    Get current user's portfolio (create empty one if not exists)
// @access  Private (student, academician)
router.get('/my', protect, authorize('student', 'academician'), async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      portfolio = await Portfolio.create({ userId: req.user._id });
    }
    res.json({ success: true, data: portfolio });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/portfolio/:userId
// @desc    Get public portfolio of any user
// @access  Public
router.get('/:userId', async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.params.userId, isPublic: true })
      .populate('userId', 'name email department institution profilePicture role');

    if (!portfolio) {
      return res.status(404).json({ success: false, message: 'Portfolio not found or is private' });
    }

    res.json({ success: true, data: portfolio });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Helper: get or create portfolio for a user
const getOrCreatePortfolio = async (userId) => {
  let portfolio = await Portfolio.findOne({ userId });
  if (!portfolio) {
    portfolio = await Portfolio.create({ userId });
  }
  return portfolio;
};

// @route   POST /api/portfolio/project
// @desc    Add a project to portfolio
// @access  Private (student, academician)
router.post('/project', protect, authorize('student', 'academician'), async (req, res) => {
  try {
    const portfolio = await getOrCreatePortfolio(req.user._id);
    portfolio.projects.push(req.body);
    await portfolio.save();
    res.status(201).json({ success: true, data: portfolio, message: 'Project added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while adding project' });
  }
});

// @route   PUT /api/portfolio/project/:projectId
// @desc    Update a project
// @access  Private (student, academician)
router.put('/project/:projectId', protect, authorize('student', 'academician'), async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      return res.status(404).json({ success: false, message: 'Portfolio not found' });
    }

    const project = portfolio.projects.id(req.params.projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    Object.assign(project, req.body);
    await portfolio.save();

    res.json({ success: true, data: portfolio, message: 'Project updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while updating project' });
  }
});

// @route   DELETE /api/portfolio/project/:projectId
// @desc    Delete a project
// @access  Private (student, academician)
router.delete('/project/:projectId', protect, authorize('student', 'academician'), async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      return res.status(404).json({ success: false, message: 'Portfolio not found' });
    }

    const project = portfolio.projects.id(req.params.projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    project.deleteOne();
    await portfolio.save();

    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while deleting project' });
  }
});

// @route   POST /api/portfolio/certification
// @desc    Add a certification
// @access  Private (student, academician)
router.post('/certification', protect, authorize('student', 'academician'), async (req, res) => {
  try {
    const portfolio = await getOrCreatePortfolio(req.user._id);
    portfolio.certifications.push(req.body);
    await portfolio.save();
    res.status(201).json({ success: true, data: portfolio, message: 'Certification added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while adding certification' });
  }
});

// @route   PUT /api/portfolio/certification/:certId
// @desc    Update a certification
// @access  Private (student, academician)
router.put('/certification/:certId', protect, authorize('student', 'academician'), async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      return res.status(404).json({ success: false, message: 'Portfolio not found' });
    }

    const cert = portfolio.certifications.id(req.params.certId);
    if (!cert) {
      return res.status(404).json({ success: false, message: 'Certification not found' });
    }

    Object.assign(cert, req.body);
    await portfolio.save();

    res.json({ success: true, data: portfolio, message: 'Certification updated successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while updating certification' });
  }
});

// @route   DELETE /api/portfolio/certification/:certId
// @desc    Delete a certification
// @access  Private (student, academician)
router.delete('/certification/:certId', protect, authorize('student', 'academician'), async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      return res.status(404).json({ success: false, message: 'Portfolio not found' });
    }

    const cert = portfolio.certifications.id(req.params.certId);
    if (!cert) {
      return res.status(404).json({ success: false, message: 'Certification not found' });
    }

    cert.deleteOne();
    await portfolio.save();

    res.json({ success: true, message: 'Certification deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while deleting certification' });
  }
});

// @route   POST /api/portfolio/achievement
// @desc    Add an achievement
// @access  Private (student, academician)
router.post('/achievement', protect, authorize('student', 'academician'), async (req, res) => {
  try {
    const portfolio = await getOrCreatePortfolio(req.user._id);
    portfolio.achievements.push(req.body);
    await portfolio.save();
    res.status(201).json({ success: true, data: portfolio, message: 'Achievement added successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while adding achievement' });
  }
});

module.exports = router;
