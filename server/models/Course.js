 import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Tên khóa học là bắt buộc'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Mô tả khóa học là bắt buộc'],
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Giảng viên là bắt buộc'],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Danh mục là bắt buộc'],
    },
    status: {
      type: String,
      enum: ['draft', 'pending', 'approved', 'closed'],
      default: 'draft',
    },
    enrolledStudents: {
      type: Number,
      default: 0,
    },
    content: [
      {
        type: String, // Lưu URL hoặc ID của video, tài liệu
        description: String,
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Course', courseSchema);
