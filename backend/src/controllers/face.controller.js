import User from '../models/User.model.js';
import { sendResponse, sendError } from '../utils/response.js';

export const registerFace = async (req, res) => {
  try {
    const { userId } = req.body;

    if (!req.file) {
      return sendError(res, 400, 'No file uploaded');
    }

    // In a real application, you would use face-api or similar to process the face
    // For now, we'll just store the buffer
    const user = await User.findByIdAndUpdate(
      userId,
      {
        faceData: req.file.buffer,
        avatar: req.file.path,
      },
      { new: true }
    ).select('-password -faceData');

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    sendResponse(res, 200, true, 'Face registered successfully', { user });
  } catch (error) {
    sendError(res, 500, 'Failed to register face', error.message);
  }
};

export const recognizeFace = async (req, res) => {
  try {
    if (!req.file) {
      return sendError(res, 400, 'No file uploaded');
    }

    // In a real application, you would compare faces using face-api
    // For now, this is a placeholder
    const users = await User.find({ faceData: { $exists: true, $ne: null } });

    if (users.length === 0) {
      return sendError(res, 404, 'No faces found in database');
    }

    sendResponse(res, 200, true, 'Face recognition completed', { users });
  } catch (error) {
    sendError(res, 500, 'Face recognition failed', error.message);
  }
};

export const checkFaceExists = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select('faceData');

    if (!user || !user.faceData) {
      return sendResponse(res, 200, true, 'Face not registered', { exists: false });
    }

    sendResponse(res, 200, true, 'Face exists', { exists: true });
  } catch (error) {
    sendError(res, 500, 'Failed to check face', error.message);
  }
};
