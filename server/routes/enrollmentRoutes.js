import express from 'express';
import {
  enrollCourse,
  getEnrollments,
  updateEnrollment,
  deleteEnrollment,
} from '../controllers/enrollmentController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, enrollCourse);
router.get('/', authMiddleware, getEnrollments);
router.put('/:id', authMiddleware, updateEnrollment);
router.delete('/:id', authMiddleware, deleteEnrollment);

export default router;