import mongoose from 'mongoose';

const attendanceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    checkInTime: {
      type: Date,
      default: null,
    },
    checkOutTime: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ['present', 'absent', 'leave', 'late'],
      default: 'absent',
    },
    date: {
      type: Date,
      required: true,
    },
    workingHours: {
      type: Number,
      default: 0,
    },
    notes: {
      type: String,
      default: '',
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
    },
  },
  { timestamps: true }
);

// Index for efficient querying
attendanceSchema.index({ user: 1, date: 1 });

export default mongoose.model('Attendance', attendanceSchema);
