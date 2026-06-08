import mongoose from 'mongoose';

const weeklyTaskSchema = new mongoose.Schema(
  {
    week: Number,
    vocabulary: Number,
    grammar: Number,
    reading: Number,
    listening: Number,
    quizzes: Number,
    mockTests: Number,
    focus: String,
  },
  { _id: false }
);

const studyGoalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    exam: {
      type: String,
      required: true,
      trim: true,
    },
    level: {
      type: String,
      required: true,
      trim: true,
    },
    deadline: {
      type: Date,
      required: true,
    },
    weeklyHours: {
      type: Number,
      required: true,
      min: 1,
      max: 40,
    },
    plan: [weeklyTaskSchema],
    status: {
      type: String,
      enum: ['active', 'completed', 'archived'],
      default: 'active',
    },
  },
  { timestamps: true }
);

const StudyGoal = mongoose.model('StudyGoal', studyGoalSchema);
export default StudyGoal;
