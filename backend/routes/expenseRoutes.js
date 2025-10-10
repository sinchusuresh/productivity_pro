import express from 'express';
import {
  getExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  getExpenseStats
} from '../controllers/expenseController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(protect, getExpenses).post(protect, createExpense);
router.get('/stats', protect, getExpenseStats);
router.route('/:id').get(protect, getExpenseById).put(protect, updateExpense).delete(protect, deleteExpense);

export default router;

