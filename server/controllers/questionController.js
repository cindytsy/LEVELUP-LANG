import Question from '../models/Question.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getQuestions = asyncHandler(async (req, res) => {
  const { exam, level, category, limit = 10 } = req.query;
  const filter = {};

  if (exam) filter.exam = exam;
  if (level) filter.level = level;
  if (category) filter.category = category;

  const questions = await Question.find(filter)
    .select('-correctAnswer')
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  res.json(questions);
});

export const getAdminQuestions = asyncHandler(async (req, res) => {
  const questions = await Question.find({}).sort({ createdAt: -1 }).limit(100);
  res.json(questions);
});

export const createQuestion = asyncHandler(async (req, res) => {
  const question = await Question.create(req.body);
  res.status(201).json(question);
});

export const updateQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!question) {
    res.status(404);
    throw new Error('Question not found.');
  }

  res.json(question);
});

export const deleteQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findByIdAndDelete(req.params.id);

  if (!question) {
    res.status(404);
    throw new Error('Question not found.');
  }

  res.json({ message: 'Question deleted successfully.' });
});
