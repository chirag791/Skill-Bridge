const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Job = require('../models/Job');
const Application = require('../models/Application');
const SkillAssessment = require('../models/SkillAssessment');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/analytics/admin/overview
// @desc    System-wide stats for admin dashboard
// @access  Private (admin)
router.get('/admin/overview', protect, authorize('admin'), async (req, res) => {
  try {
    const [
      totalStudents,
      totalAcademicians,
      totalIndustry,
      totalAdmins,
      totalJobs,
      activeJobs,
      totalApplications,
      assessments,
    ] = await Promise.all([
      User.countDocuments({ role: 'student' }),
      User.countDocuments({ role: 'academician' }),
      User.countDocuments({ role: 'industry' }),
      User.countDocuments({ role: 'admin' }),
      Job.countDocuments(),
      Job.countDocuments({ status: 'active' }),
      Application.countDocuments(),
      SkillAssessment.find({ status: 'completed' }).select('overallPercentage'),
    ]);

    const avgAssessmentScore =
      assessments.length > 0
        ? (assessments.reduce((sum, a) => sum + (a.overallPercentage || 0), 0) / assessments.length).toFixed(2)
        : 0;

    const applicationsByStatus = await Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    const statusMap = {};
    applicationsByStatus.forEach((item) => {
      statusMap[item._id] = item.count;
    });

    res.json({
      success: true,
      data: {
        users: {
          total: totalStudents + totalAcademicians + totalIndustry + totalAdmins,
          students: totalStudents,
          academicians: totalAcademicians,
          industry: totalIndustry,
          admins: totalAdmins,
        },
        jobs: { total: totalJobs, active: activeJobs },
        applications: { total: totalApplications, byStatus: statusMap },
        assessments: {
          total: assessments.length,
          averageScore: Number(avgAssessmentScore),
        },
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/analytics/admin/placement-stats
// @desc    Placement rates, top companies
// @access  Private (admin)
router.get('/admin/placement-stats', protect, authorize('admin'), async (req, res) => {
  try {
    const selectedCount = await Application.countDocuments({ status: 'selected' });
    const totalApplications = await Application.countDocuments();
    const placementRate = totalApplications > 0
      ? ((selectedCount / totalApplications) * 100).toFixed(2)
      : 0;

    // Top companies by number of selections
    const topCompanies = await Application.aggregate([
      { $match: { status: 'selected' } },
      {
        $lookup: {
          from: 'jobs',
          localField: 'jobId',
          foreignField: '_id',
          as: 'job',
        },
      },
      { $unwind: '$job' },
      { $group: { _id: '$job.company', selections: { $sum: 1 } } },
      { $sort: { selections: -1 } },
      { $limit: 10 },
    ]);

    // Job type distribution
    const jobTypeDistribution = await Job.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // Monthly applications trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyTrend = await Application.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.json({
      success: true,
      data: {
        placementRate: Number(placementRate),
        totalSelected: selectedCount,
        topCompanies,
        jobTypeDistribution,
        monthlyApplicationTrend: monthlyTrend,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/analytics/admin/skill-gaps
// @desc    Most common skill gaps from assessments
// @access  Private (admin)
router.get('/admin/skill-gaps', protect, authorize('admin'), async (req, res) => {
  try {
    // Categories with average score below 60% are considered skill gaps
    const assessments = await SkillAssessment.find({ status: 'completed' })
      .select('skillScores');

    const categoryTotals = {};
    const categoryCounts = {};

    assessments.forEach((assessment) => {
      assessment.skillScores.forEach((score) => {
        if (!categoryTotals[score.category]) {
          categoryTotals[score.category] = 0;
          categoryCounts[score.category] = 0;
        }
        categoryTotals[score.category] += score.percentage || 0;
        categoryCounts[score.category] += 1;
      });
    });

    const skillGaps = Object.keys(categoryTotals).map((category) => ({
      category,
      averageScore: (categoryTotals[category] / categoryCounts[category]).toFixed(2),
      isGap: (categoryTotals[category] / categoryCounts[category]) < 60,
      studentCount: categoryCounts[category],
    }));

    skillGaps.sort((a, b) => a.averageScore - b.averageScore);

    // Top required skills from job postings
    const topRequiredSkills = await Job.aggregate([
      { $match: { status: 'active' } },
      { $unwind: '$skills' },
      { $group: { _id: '$skills', demand: { $sum: 1 } } },
      { $sort: { demand: -1 } },
      { $limit: 15 },
    ]);

    res.json({
      success: true,
      data: {
        skillGapAnalysis: skillGaps,
        topRequiredSkillsByIndustry: topRequiredSkills,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/analytics/industry/my-stats
// @desc    Industry partner's own job posting and application stats
// @access  Private (industry)
router.get('/industry/my-stats', protect, authorize('industry'), async (req, res) => {
  try {
    const myJobs = await Job.find({ postedBy: req.user._id });
    const jobIds = myJobs.map((j) => j._id);

    const [
      totalApplications,
      shortlisted,
      interviewScheduled,
      selected,
      rejected,
    ] = await Promise.all([
      Application.countDocuments({ jobId: { $in: jobIds } }),
      Application.countDocuments({ jobId: { $in: jobIds }, status: 'shortlisted' }),
      Application.countDocuments({ jobId: { $in: jobIds }, status: 'interview_scheduled' }),
      Application.countDocuments({ jobId: { $in: jobIds }, status: 'selected' }),
      Application.countDocuments({ jobId: { $in: jobIds }, status: 'rejected' }),
    ]);

    // Per-job breakdown
    const jobBreakdown = await Promise.all(
      myJobs.map(async (job) => {
        const appCount = await Application.countDocuments({ jobId: job._id });
        const selectedCount = await Application.countDocuments({ jobId: job._id, status: 'selected' });
        return {
          jobId: job._id,
          title: job.title,
          type: job.type,
          status: job.status,
          totalApplications: appCount,
          selected: selectedCount,
        };
      })
    );

    res.json({
      success: true,
      data: {
        totalJobsPosted: myJobs.length,
        activeJobs: myJobs.filter((j) => j.status === 'active').length,
        applicationFunnel: {
          total: totalApplications,
          shortlisted,
          interviewScheduled,
          selected,
          rejected,
          conversionRate: totalApplications > 0 ? ((selected / totalApplications) * 100).toFixed(2) : 0,
        },
        jobBreakdown,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/analytics/student/my-stats
// @desc    Student's own profile completeness and application stats
// @access  Private (student)
router.get('/student/my-stats', protect, authorize('student'), async (req, res) => {
  try {
    const user = req.user;

    // Calculate profile completeness
    const fields = ['name', 'email', 'phone', 'institution', 'department', 'rollNumber', 'semester', 'cgpa', 'bio', 'profilePicture'];
    const filled = fields.filter((f) => user[f] && user[f] !== '').length;
    const skillScore = user.skills && user.skills.length > 0 ? 1 : 0;
    const profileCompleteness = Math.round(((filled + skillScore) / (fields.length + 1)) * 100);

    const [
      totalApplications,
      appliedCount,
      shortlistedCount,
      interviewCount,
      selectedCount,
      rejectedCount,
    ] = await Promise.all([
      Application.countDocuments({ applicantId: user._id }),
      Application.countDocuments({ applicantId: user._id, status: 'applied' }),
      Application.countDocuments({ applicantId: user._id, status: 'shortlisted' }),
      Application.countDocuments({ applicantId: user._id, status: 'interview_scheduled' }),
      Application.countDocuments({ applicantId: user._id, status: 'selected' }),
      Application.countDocuments({ applicantId: user._id, status: 'rejected' }),
    ]);

    const latestAssessment = await SkillAssessment.findOne({ userId: user._id, status: 'completed' })
      .sort({ assessmentDate: -1 })
      .select('overallPercentage overallLevel skillScores recommendedRoles assessmentDate');

    res.json({
      success: true,
      data: {
        profileCompleteness,
        applicationStats: {
          total: totalApplications,
          applied: appliedCount,
          shortlisted: shortlistedCount,
          interviewScheduled: interviewCount,
          selected: selectedCount,
          rejected: rejectedCount,
        },
        latestAssessment,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
