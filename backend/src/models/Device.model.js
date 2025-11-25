import mongoose from 'mongoose';

const deviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a device name'],
      trim: true,
    },
    deviceType: {
      type: String,
      enum: ['fingerprint', 'face_recognition', 'rfid', 'mobile'],
      default: 'mobile',
    },
    location: {
      type: String,
      required: true,
    },
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Department',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastSync: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Device', deviceSchema);
