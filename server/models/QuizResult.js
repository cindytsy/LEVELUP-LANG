import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema(
  {
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
    },
    selectedAnswer: String,
    correctAnswer: String,
    isCorrect: Boolean,
  },
  { _id: false }
);

const quizResultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    exam: String,
    level: String,
    category: String,
    score: Number,
    totalQuestions: Number,
    correctCount: Number,
    answers: [answerSchema],
  },
  { timestamps: true }
);

const QuizResult = mongoose.model('QuizResult', quizResultSchema);
export default QuizResult;
