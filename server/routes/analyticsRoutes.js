import express from 'express';
import {
  createAnalytics,
  getAnalytics,
  updateAnalytics,
  deleteAnalytics,
} from '../controllers/analyticsController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, createAnalytics);
router.get('/', getAnalytics);
router.put('/:id', authMiddleware, updateAnalytics);
router.delete('/:id', authMiddleware, deleteAnalytics);

export default router;