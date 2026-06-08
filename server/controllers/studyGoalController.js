import StudyGoal from '../models/StudyGoal.js';
import asyncHandler from '../utils/asyncHandler.js';
import { generateStudyPlan } from '../utils/planGenerator.js';

export const createStudyGoal = asyncHandler(async (req, res) => {
  const { exam, level, deadline, weeklyHours } = req.body;

  if (!exam || !level || !deadline || !weeklyHours) {
    res.status(400);
    throw new Error('Exam, level, deadline, and weekly hours are required.');
  }

  await StudyGoal.updateMany({ user: req.user._id, status: 'active' }, { status: 'archived' });

  const plan = generateStudyPlan({ level, deadline, weeklyHours: Number(weeklyHours) });

  const goal = await StudyGoal.create({
    user: req.user._id,
    exam,
    level,
    deadline,
    weeklyHours,
    plan,
  });

  res.status(201).json(goal);
});

export const getCurrentStudyGoal = asyncHandler(async (req, res) => {
  const goal = await StudyGoal.findOne({ user: req.user._id, status: 'active' }).sort({ createdAt: -1 });
  res.json(goal);
});

export const getStudyGoalHistory = asyncHandler(async (req, res) => {
  const goals = await StudyGoal.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(goals);
});

export const updateStudyGoalStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const goal = await StudyGoal.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { status },
    { new: true, runValidators: true }
  );

  if (!goal) {
    res.status(404);
    throw new Error('Study goal not found.');
  }

  res.json(goal);
});
