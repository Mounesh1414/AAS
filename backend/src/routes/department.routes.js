import express from 'express';
import {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
  addEmployeeToDepartment,
} from '../controllers/department.controller.js';
import { verifyToken, authorizeRoles } from '../middleware/auth.middleware.js';

const router = express.Router();

router.post('/', verifyToken, authorizeRoles('admin'), createDepartment);
router.get('/', verifyToken, getAllDepartments);
router.get('/:id', verifyToken, getDepartmentById);
router.put('/:id', verifyToken, authorizeRoles('admin'), updateDepartment);
router.delete('/:id', verifyToken, authorizeRoles('admin'), deleteDepartment);
router.post('/add-employee', verifyToken, authorizeRoles('admin'), addEmployeeToDepartment);

export default router;
