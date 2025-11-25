import Department from '../models/Department.model.js';
import { sendResponse, sendError } from '../utils/response.js';

export const createDepartment = async (req, res) => {
  try {
    const { name, description, manager } = req.body;

    const department = new Department({
      name,
      description,
      manager,
    });

    await department.save();
    await department.populate('manager', 'name email');

    sendResponse(res, 201, true, 'Department created successfully', { department });
  } catch (error) {
    sendError(res, 500, 'Failed to create department', error.message);
  }
};

export const getAllDepartments = async (req, res) => {
  try {
    const departments = await Department.find({ isActive: true })
      .populate('manager', 'name email')
      .populate('employees', 'name email role');

    sendResponse(res, 200, true, 'Departments retrieved successfully', { departments });
  } catch (error) {
    sendError(res, 500, 'Failed to retrieve departments', error.message);
  }
};

export const getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id)
      .populate('manager', 'name email')
      .populate('employees', 'name email role');

    if (!department) {
      return sendError(res, 404, 'Department not found');
    }

    sendResponse(res, 200, true, 'Department retrieved successfully', { department });
  } catch (error) {
    sendError(res, 500, 'Failed to retrieve department', error.message);
  }
};

export const updateDepartment = async (req, res) => {
  try {
    const { name, description, manager } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (manager) updateData.manager = manager;

    const department = await Department.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )
      .populate('manager', 'name email')
      .populate('employees', 'name email role');

    if (!department) {
      return sendError(res, 404, 'Department not found');
    }

    sendResponse(res, 200, true, 'Department updated successfully', { department });
  } catch (error) {
    sendError(res, 500, 'Failed to update department', error.message);
  }
};

export const deleteDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!department) {
      return sendError(res, 404, 'Department not found');
    }

    sendResponse(res, 200, true, 'Department deleted successfully');
  } catch (error) {
    sendError(res, 500, 'Failed to delete department', error.message);
  }
};

export const addEmployeeToDepartment = async (req, res) => {
  try {
    const { departmentId, employeeId } = req.body;

    const department = await Department.findByIdAndUpdate(
      departmentId,
      { $addToSet: { employees: employeeId } },
      { new: true }
    )
      .populate('manager', 'name email')
      .populate('employees', 'name email role');

    if (!department) {
      return sendError(res, 404, 'Department not found');
    }

    sendResponse(res, 200, true, 'Employee added to department', { department });
  } catch (error) {
    sendError(res, 500, 'Failed to add employee', error.message);
  }
};
