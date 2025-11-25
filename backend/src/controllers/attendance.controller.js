import Attendance from '../models/Attendance.model.js';
import User from '../models/User.model.js';
import { sendResponse, sendError } from '../utils/response.js';

export const checkIn = async (req, res) => {
  try {
    const userId = req.userId; // Get from token middleware
    const today = new Date().setHours(0, 0, 0, 0);

    // Check if already checked in
    let attendance = await Attendance.findOne({
      user: userId,
      date: { $gte: today },
    });

    if (attendance && attendance.checkInTime) {
      return sendError(res, 400, 'Already checked in today');
    }

    if (!attendance) {
      attendance = new Attendance({
        user: userId,
        date: new Date(today),
        status: 'present',
      });
    }

    attendance.checkInTime = new Date();
    attendance.status = 'present';

    await attendance.save();
    await attendance.populate('user', 'name email');

    sendResponse(res, 200, true, 'Check-in successful', { attendance });
  } catch (error) {
    sendError(res, 500, 'Check-in failed', error.message);
  }
};

export const checkOut = async (req, res) => {
  try {
    const userId = req.userId; // Get from token middleware
    const today = new Date().setHours(0, 0, 0, 0);

    const attendance = await Attendance.findOne({
      user: userId,
      date: { $gte: today },
    });

    if (!attendance) {
      return sendError(res, 400, 'No check-in found for today');
    }

    if (attendance.checkOutTime) {
      return sendError(res, 400, 'Already checked out today');
    }

    attendance.checkOutTime = new Date();

    // Calculate working hours
    if (attendance.checkInTime) {
      const workingMs =
        attendance.checkOutTime - attendance.checkInTime;
      attendance.workingHours = Math.round(workingMs / (1000 * 60 * 60) * 10) / 10; // Round to 1 decimal place
    }

    await attendance.save();
    await attendance.populate('user', 'name email');

    sendResponse(res, 200, true, 'Check-out successful', { attendance });
  } catch (error) {
    sendError(res, 500, 'Check-out failed', error.message);
  }
};

export const getAttendance = async (req, res) => {
  try {
    const { userId, startDate, endDate, status } = req.query;
    const currentUserId = req.userId; // Get current user from token

    const query = {};
    // If no userId specified, get current user's attendance
    query.user = userId || currentUserId;
    
    if (status) query.status = status;

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const attendance = await Attendance.find(query)
      .populate('user', 'name email')
      .populate('department')
      .sort({ date: -1 });

    sendResponse(res, 200, true, 'Attendance records retrieved', { attendance });
  } catch (error) {
    sendError(res, 500, 'Failed to retrieve attendance', error.message);
  }
};

export const getAttendanceById = async (req, res) => {
  try {
    const attendance = await Attendance.findById(req.params.id)
      .populate('user')
      .populate('department');

    if (!attendance) {
      return sendError(res, 404, 'Attendance record not found');
    }

    sendResponse(res, 200, true, 'Attendance retrieved successfully', { attendance });
  } catch (error) {
    sendError(res, 500, 'Failed to retrieve attendance', error.message);
  }
};

export const updateAttendance = async (req, res) => {
  try {
    const { status, notes, workingHours } = req.body;

    const updateData = {};
    if (status) updateData.status = status;
    if (notes) updateData.notes = notes;
    if (workingHours) updateData.workingHours = workingHours;

    const attendance = await Attendance.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )
      .populate('user')
      .populate('department');

    if (!attendance) {
      return sendError(res, 404, 'Attendance record not found');
    }

    sendResponse(res, 200, true, 'Attendance updated successfully', { attendance });
  } catch (error) {
    sendError(res, 500, 'Failed to update attendance', error.message);
  }
};

export const getDailyReport = async (req, res) => {
  try {
    const { date, departmentId } = req.query;
    const selectedDate = date ? new Date(date) : new Date();
    selectedDate.setHours(0, 0, 0, 0);

    const query = { date: { $gte: selectedDate, $lt: new Date(selectedDate.getTime() + 86400000) } };
    if (departmentId) query.department = departmentId;

    const records = await Attendance.find(query)
      .populate('user', 'name email')
      .populate('department');

    const summary = {
      totalPresent: records.filter((r) => r.status === 'present').length,
      totalAbsent: records.filter((r) => r.status === 'absent').length,
      totalLate: records.filter((r) => r.status === 'late').length,
      totalLeave: records.filter((r) => r.status === 'leave').length,
    };

    sendResponse(res, 200, true, 'Daily report retrieved', { records, summary });
  } catch (error) {
    sendError(res, 500, 'Failed to retrieve daily report', error.message);
  }
};
