import express from 'express';
import {
  createStudyGoal,
  getCurrentStudyGoal,
  getStudyGoalHistory,
  updateStudyGoalStatus,
} from '../controllers/studyGoalController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);
router.post('/', createStudyGoal);
router.get('/current', getCurrentStudyGoal);
router.get('/history', getStudyGoalHistory);
router.patch('/:id/status', updateStudyGoalStatus);

export default router;
