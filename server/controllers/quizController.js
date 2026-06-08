import Question from '../models/Question.js';
import QuizResult from '../models/QuizResult.js';
import asyncHandler from '../utils/asyncHandler.js';
import { scoreQuiz } from '../utils/scoreQuiz.js';

export const submitQuiz = asyncHandler(async (req, res) => {
  const { exam, level, category, answers } = req.body;

  if (!exam || !level || !category || !Array.isArray(answers)) {
    res.status(400);
    throw new Error('Exam, level, category, and answers are required.');
  }

  const questionIds = answers.map((answer) => answer.questionId);
  const questions = await Question.find({ _id: { $in: questionIds } });

  if (questions.length === 0) {
    res.status(400);
    throw new Error('No valid questions found for this quiz.');
  }

  const resultData = scoreQuiz(questions, answers);

  const result = await QuizResult.create({
    user: req.user._id,
    exam,
    level,
    category,
    ...resultData,
  });

  res.status(201).json(result);
});

export const getQuizResults = asyncHandler(async (req, res) => {
  const results = await QuizResult.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(20);

  res.json(results);
});

export const getQuizSummary = asyncHandler(async (req, res) => {
  const results = await QuizResult.find({ user: req.user._id }).sort({ createdAt: -1 });

  if (results.length === 0) {
    return res.json({
      totalQuizzes: 0,
      averageScore: 0,
      progressPercent: 0,
      weakestCategory: 'Not enough data',
      strongestCategory: 'Not enough data',
      recentResults: [],
    });
  }

  const totalScore = results.reduce((sum, result) => sum + result.score, 0);
  const averageScore = Math.round(totalScore / results.length);
  const progressPercent = Math.min(100, Math.round((results.length / 20) * 100));

  const categoryStats = results.reduce((stats, result) => {
    if (!stats[result.category]) stats[result.category] = { total: 0, count: 0 };
    stats[result.category].total += result.score;
    stats[result.category].count += 1;
    return stats;
  }, {});

  const rankedCategories = Object.entries(categoryStats)
    .map(([category, stat]) => ({ category, average: Math.round(stat.total / stat.count) }))
    .sort((a, b) => a.average - b.average);

  res.json({
    totalQuizzes: results.length,
    averageScore,
    progressPercent,
    weakestCategory: rankedCategories[0]?.category || 'Not enough data',
    strongestCategory: rankedCategories[rankedCategories.length - 1]?.category || 'Not enough data',
    recentResults: results.slice(0, 5),
  });
});
