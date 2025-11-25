import express from 'express';
import {
  checkIn,
  checkOut,
  getAttendance,
  getAttendanceById,
  updateAttendance,
  getDailyReport,
} from '../controllers/attendance.controller.js';
import { verifyToken, authorizeRoles } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/check-in', verifyToken, checkIn);
router.post('/check-out', verifyToken, checkOut);
router.get('/report/daily', verifyToken, authorizeRoles('admin', 'manager'), getDailyReport);
router.get('/', verifyToken, getAttendance);
router.get('/:id', verifyToken, getAttendanceById);
router.put('/:id', verifyToken, authorizeRoles('admin', 'manager'), updateAttendance);

export default router;
