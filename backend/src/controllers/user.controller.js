import User from '../models/User.model.js';
import { sendResponse, sendError } from '../utils/response.js';

export const getAllUsers = async (req, res) => {
  try {
    const { role, department, search } = req.query;
    const query = { isActive: true };

    if (role) query.role = role;
    if (department) query.department = department;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(query)
      .populate('department')
      .select('-password -faceData');

    sendResponse(res, 200, true, 'Users retrieved successfully', { users });
  } catch (error) {
    sendError(res, 500, 'Failed to retrieve users', error.message);
  }
};

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate('department')
      .select('-password -faceData');

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    sendResponse(res, 200, true, 'User retrieved successfully', { user });
  } catch (error) {
    sendError(res, 500, 'Failed to retrieve user', error.message);
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, avatar, department } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (phone) updateData.phone = phone;
    if (avatar) updateData.avatar = avatar;
    if (department) updateData.department = department;

    const user = await User.findByIdAndUpdate(id, updateData, { new: true })
      .populate('department')
      .select('-password -faceData');

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    sendResponse(res, 200, true, 'User updated successfully', { user });
  } catch (error) {
    sendError(res, 500, 'Failed to update user', error.message);
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    sendResponse(res, 200, true, 'User deleted successfully');
  } catch (error) {
    sendError(res, 500, 'Failed to delete user', error.message);
  }
};
