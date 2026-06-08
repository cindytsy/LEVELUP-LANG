import express from 'express';
import { getQuizResults, getQuizSummary, submitQuiz } from '../controllers/quizController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.post('/submit', submitQuiz);
router.get('/results', getQuizResults);
router.get('/summary', getQuizSummary);

export default router;
