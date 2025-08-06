import Enrollment from '../models/Enrollment.js';

export const enrollCourse = async (req, res, next) => {
  try {
    const { course } = req.body;

    // Kiểm tra quyền (chỉ sinh viên có thể ghi danh)
    if (!req.user.roles.includes('student')) {
      return res.status(403).json({ message: 'Chỉ sinh viên có thể ghi danh' });
    }

    // Kiểm tra xem khóa học đã tồn tại chưa
    const existingEnrollment = await Enrollment.findOne({ student: req.user._id, course });
    if (existingEnrollment) {
      return res.status(400).json({ message: 'Bạn đã ghi danh khóa học này' });
    }

    const enrollment = await Enrollment.create({
      student: req.user._id,
      course,
    });
    res.status(201).json(enrollment);
  } catch (error) {
    next(error);
  }
};

export const getEnrollments = async (req, res, next) => {
  try {
    // Lấy danh sách ghi danh, chỉ hiển thị của người dùng hiện tại hoặc tất cả nếu là admin
    const query = req.user.roles.includes('admin') ? {} : { student: req.user._id };
    const enrollments = await Enrollment.find(query)
      .populate('student', 'name')
      .populate('course', 'title');
    res.json(enrollments);
  } catch (error) {
    next(error);
  }
};

export const updateEnrollment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, progress } = req.body;

    // Kiểm tra quyền (chỉ admin hoặc sinh viên sở hữu enrollment)
    const enrollment = await Enrollment.findById(id);
    if (!enrollment || (enrollment.student.toString() !== req.user._id && !req.user.roles.includes('admin'))) {
      return res.status(403).json({ message: 'Không có quyền cập nhật ghi danh' });
    }

    const updatedEnrollment = await Enrollment.findByIdAndUpdate(
      id,
      { status, progress },
      { new: true, runValidators: true }
    );

    if (!updatedEnrollment) {
      return res.status(404).json({ message: 'Ghi danh không tồn tại' });
    }

    res.json(updatedEnrollment);
  } catch (error) {
    next(error);
  }
};

export const deleteEnrollment = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Kiểm tra quyền (chỉ admin hoặc sinh viên sở hữu enrollment)
    const enrollment = await Enrollment.findById(id);
    if (!enrollment || (enrollment.student.toString() !== req.user._id && !req.user.roles.includes('admin'))) {
      return res.status(403).json({ message: 'Không có quyền xóa ghi danh' });
    }

    const result = await Enrollment.findByIdAndDelete(id);

    if (!result) {
      return res.status(404).json({ message: 'Ghi danh không tồn tại' });
    }

    res.json({ message: 'Ghi danh đã được xóa' });
  } catch (error) {
    next(error);
  }
};