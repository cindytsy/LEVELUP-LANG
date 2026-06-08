import express from 'express';
import {
  createQuestion,
  deleteQuestion,
  getAdminQuestions,
  getQuestions,
  updateQuestion,
} from '../controllers/questionController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, getQuestions);
router.get('/admin', protect, adminOnly, getAdminQuestions);
router.post('/', protect, adminOnly, createQuestion);
router.put('/:id', protect, adminOnly, updateQuestion);
router.delete('/:id', protect, adminOnly, deleteQuestion);

export default router;
