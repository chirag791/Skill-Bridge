const express = require('express');
const router = express.Router();
const SkillAssessment = require('../models/SkillAssessment');
const Notification = require('../models/Notification');
const questions = require('../data/questions');
const { protect, authorize } = require('../middleware/auth');

// Helper: determine level from percentage
const getLevel = (percentage) => {
  if (percentage >= 85) return 'Excellent';
  if (percentage >= 65) return 'Good';
  if (percentage >= 40) return 'Average';
  return 'Poor';
};

// Helper: generate recommended roles based on skill scores
const generateRecommendedRoles = (skillScores) => {
  const roleMap = {
    Technical: [
      'Software Engineer',
      'Full Stack Developer',
      'Backend Developer',
      'DevOps Engineer',
    ],
    Aptitude: [
      'Data Analyst',
      'Business Analyst',
      'Systems Analyst',
      'Product Manager',
    ],
    Communication: [
      'Technical Writer',
      'Project Manager',
      'Business Development Associate',
      'UX Researcher',
    ],
    'Problem Solving': [
      'Algorithms Engineer',
      'AI/ML Engineer',
      'Research Scientist',
      'Software Architect',
    ],
    'Domain Knowledge': [
      'AI/ML Engineer',
      'Data Scientist',
      'Software Architect',
      'Technology Consultant',
    ],
  };

  const recommendedRoles = new Set();

  // Sort skill scores by percentage descending
  const sorted = [...skillScores].sort((a, b) => b.percentage - a.percentage);

  // Pick roles from top 2 categories
  sorted.slice(0, 2).forEach((score) => {
    const roles = roleMap[score.category] || [];
    // Add all roles from top categories
    roles.forEach((r) => recommendedRoles.add(r));
  });

  // If overall performance is high, add senior roles
  const avgPercentage = skillScores.reduce((sum, s) => sum + s.percentage, 0) / skillScores.length;
  if (avgPercentage >= 70) {
    recommendedRoles.add('Tech Lead');
    recommendedRoles.add('Senior Developer');
  }

  return Array.from(recommendedRoles).slice(0, 6);
};

// @route   GET /api/assessment/questions
// @desc    Get all assessment questions as a flat list
// @access  Private
router.get('/questions', protect, async (req, res) => {
  try {
    // Send a flat array of questions (without correctAnswer),
    // with option letter prefixes stripped for clean UI display.
    const flat = questions.map((q) => ({
      id: q.id,
      category: q.category,
      question: q.question,
      difficulty: q.difficulty,
      options: q.options.map((o) => o.replace(/^[A-D]\)\s*/, '')),
    }));

    const categories = [...new Set(questions.map((q) => q.category))];

    res.json({
      success: true,
      total: flat.length,
      categories,
      data: flat,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/assessment/submit
// @desc    Student submits assessment, scores are calculated and saved
// @access  Private (student)
router.post('/submit', protect, authorize('student'), async (req, res) => {
  try {
    const { answers, responses } = req.body;
    // Support both 'answers' and 'responses' key names from frontend
    const submittedAnswers = answers || responses;

    if (!submittedAnswers || !Array.isArray(submittedAnswers) || submittedAnswers.length === 0) {
      return res.status(400).json({ success: false, message: 'No answers provided' });
    }

    // Build a map for fast lookup
    const questionMap = {};
    questions.forEach((q) => {
      questionMap[q.id] = q;
    });

    // Evaluate each answer
    const responseRecords = [];
    const categoryScores = {};

    submittedAnswers.forEach((answer) => {
      const question = questionMap[answer.questionId];
      if (!question) return;

      const isCorrect = answer.selectedOption === question.correctAnswer;

      responseRecords.push({
        questionId: question.id,
        question: question.question,
        selectedOption: answer.selectedOption,
        isCorrect,
        category: question.category,
      });

      if (!categoryScores[question.category]) {
        categoryScores[question.category] = { score: 0, total: 0 };
      }
      categoryScores[question.category].total += 1;
      if (isCorrect) categoryScores[question.category].score += 1;
    });

    // Build skill scores array
    const skillScores = Object.keys(categoryScores).map((category) => {
      const { score, total } = categoryScores[category];
      const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
      return {
        category,
        score,
        maxScore: total,
        percentage,
        level: getLevel(percentage),
      };
    });

    // Calculate overall score
    const totalCorrect = responseRecords.filter((r) => r.isCorrect).length;
    const totalQuestions = responseRecords.length;
    const overallPercentage = totalQuestions > 0
      ? Math.round((totalCorrect / totalQuestions) * 100)
      : 0;

    const recommendedRoles = generateRecommendedRoles(skillScores);

    const assessment = await SkillAssessment.create({
      userId: req.user._id,
      assessmentDate: new Date(),
      responses: responseRecords,
      skillScores,
      overallScore: totalCorrect,
      overallPercentage,
      overallLevel: getLevel(overallPercentage),
      recommendedRoles,
      status: 'completed',
    });

    // Send notification to student
    await Notification.create({
      userId: req.user._id,
      title: 'Assessment Completed',
      message: `Your skill assessment is complete. Overall score: ${overallPercentage}% — ${getLevel(overallPercentage)}`,
      type: 'assessment_complete',
      relatedId: assessment._id,
      relatedModel: 'SkillAssessment',
    });

    res.status(201).json({
      success: true,
      message: 'Assessment submitted successfully',
      data: assessment,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error while submitting assessment' });
  }
});

// @route   GET /api/assessment/my-result
// @desc    Get the student's latest assessment result
// @access  Private (student)
router.get('/my-result', protect, authorize('student'), async (req, res) => {
  try {
    const result = await SkillAssessment.findOne({
      userId: req.user._id,
      status: 'completed',
    }).sort({ assessmentDate: -1 });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'No assessment found. Please complete the assessment first.',
      });
    }

    res.json({ success: true, data: result });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/assessment/history
// @desc    Get all assessment results for the logged-in student
// @access  Private (student)
router.get('/history', protect, authorize('student'), async (req, res) => {
  try {
    const history = await SkillAssessment.find({ userId: req.user._id })
      .sort({ assessmentDate: -1 })
      .select('assessmentDate overallScore overallPercentage overallLevel skillScores recommendedRoles status');

    res.json({
      success: true,
      count: history.length,
      data: history,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
