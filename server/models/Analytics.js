 import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
    },
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    completionRate: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    aiPrediction: {
      type: String, // Dự đoán AI (ví dụ: "high risk", "likely to complete")
    },
    interventionLog: [
      {
        action: String,
        timestamp: { type: Date, default: Date.now },
        result: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Analytics', analyticsSchema);
