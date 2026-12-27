const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Job = require('../models/Job');
const Notification = require('../models/Notification');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/applications
// @desc    Student applies to a job
// @access  Private (student)
router.post('/', protect, authorize('student'), async (req, res) => {
  try {
    const { jobId, coverLetter, resumeUrl } = req.body;

    if (!jobId) {
      return res.status(400).json({ success: false, message: 'Job ID is required' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.status !== 'active') {
      return res.status(400).json({ success: false, message: 'This job is no longer accepting applications' });
    }

    // Check deadline
    if (job.applicationDeadline && new Date() > new Date(job.applicationDeadline)) {
      return res.status(400).json({ success: false, message: 'Application deadline has passed' });
    }

    // Check if already applied
    const existing = await Application.findOne({ jobId, applicantId: req.user._id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already applied to this job' });
    }

    const application = await Application.create({
      jobId,
      applicantId: req.user._id,
      coverLetter: coverLetter || '',
      resumeUrl: resumeUrl || '',
    });

    // Notify the industry partner
    await Notification.create({
      userId: job.postedBy,
      title: 'New Application Received',
      message: `${req.user.name} applied for ${job.title}`,
      type: 'application_update',
      relatedId: application._id,
      relatedModel: 'Application',
    });

    res.status(201).json({ success: true, data: application, message: 'Application submitted successfully' });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'You have already applied to this job' });
    }
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while submitting application' });
  }
});

// @route   GET /api/applications/my
// @desc    Get all applications by the logged-in student
// @access  Private (student)
router.get('/my', protect, authorize('student'), async (req, res) => {
  try {
    const applications = await Application.find({ applicantId: req.user._id })
      .populate('jobId', 'title company type location mode stipend salary applicationDeadline status')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: applications.length, data: applications });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/applications/job/:jobId
// @desc    Get all applications for a specific job
// @access  Private (industry)
router.get('/job/:jobId', protect, authorize('industry', 'admin'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    // Industry can only view applications for their own jobs
    if (req.user.role === 'industry' && job.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to view applications for this job' });
    }

    const applications = await Application.find({ jobId: req.params.jobId })
      .populate('applicantId', 'name email phone rollNumber semester cgpa department institution skills bio profilePicture')
      .sort({ createdAt: -1 });

    res.json({ success: true, count: applications.length, data: applications });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/applications/:id/status
// @desc    Update application status (shortlist, schedule interview, select, reject)
// @access  Private (industry)
router.put('/:id/status', protect, authorize('industry', 'admin'), async (req, res) => {
  try {
    const { status, feedback, interviewDate, interviewMode, interviewLink } = req.body;

    const allowedStatuses = ['applied', 'shortlisted', 'interview_scheduled', 'selected', 'rejected'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id).populate('jobId');
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    if (
      req.user.role === 'industry' &&
      application.jobId.postedBy.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this application' });
    }

    application.status = status;
    if (feedback) application.feedback = feedback;
    if (interviewDate) application.interviewDate = interviewDate;
    if (interviewMode) application.interviewMode = interviewMode;
    if (interviewLink) application.interviewLink = interviewLink;

    await application.save();

    // Notify the applicant
    const statusMessages = {
      shortlisted: 'You have been shortlisted!',
      interview_scheduled: `Interview scheduled for ${application.jobId.title}`,
      selected: `Congratulations! You have been selected for ${application.jobId.title}`,
      rejected: `Your application for ${application.jobId.title} was not selected`,
    };

    if (statusMessages[status]) {
      await Notification.create({
        userId: application.applicantId,
        title: 'Application Update',
        message: statusMessages[status],
        type: status === 'interview_scheduled' ? 'interview_scheduled' : 'application_update',
        relatedId: application._id,
        relatedModel: 'Application',
      });
    }

    res.json({ success: true, data: application, message: 'Application status updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while updating status' });
  }
});

// @route   DELETE /api/applications/:id
// @desc    Student withdraws an application
// @access  Private (student)
router.delete('/:id', protect, authorize('student'), async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    if (application.applicantId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to withdraw this application' });
    }

    if (['selected', 'rejected'].includes(application.status)) {
      return res.status(400).json({ success: false, message: 'Cannot withdraw application after final decision' });
    }

    await Application.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: 'Application withdrawn successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while withdrawing application' });
  }
});

module.exports = router;
