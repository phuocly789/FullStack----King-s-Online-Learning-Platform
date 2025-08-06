import Course from '../models/Course.js';

export const createCourse = async (req, res, next) => {
  try {
    const { title, description, category, content } = req.body;

    // Kiểm tra quyền (chỉ instructor hoặc admin có thể tạo khóa học)
    if (!req.user.roles.includes('instructor') && !req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền tạo khóa học' });
    }

    const course = await Course.create({
      title,
      description,
      instructor: req.user._id, // Sử dụng _id của người dùng hiện tại làm giảng viên
      category,
      content,
      status: 'draft',
    });
    res.status(201).json(course);
  } catch (error) {
    next(error);
  }
};

export const getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find()
      .populate('instructor', 'name')
      .populate('category', 'name');
    res.json(courses);
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, category, content, status } = req.body;

    // Kiểm tra quyền (chỉ instructor hoặc admin có thể cập nhật)
    const course = await Course.findById(id);
    if (!course || (course.instructor.toString() !== req.user._id && !req.user.roles.includes('admin'))) {
      return res.status(403).json({ message: 'Không có quyền cập nhật khóa học này' });
    }

    const updatedCourse = await Course.findByIdAndUpdate(
      id,
      { title, description, category, content, status },
      { new: true, runValidators: true }
    );

    if (!updatedCourse) {
      return res.status(404).json({ message: 'Khóa học không tồn tại' });
    }

    res.json(updatedCourse);
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Kiểm tra quyền (chỉ instructor hoặc admin có thể xóa)
    const course = await Course.findById(id);
    if (!course || (course.instructor.toString() !== req.user._id && !req.user.roles.includes('admin'))) {
      return res.status(403).json({ message: 'Không có quyền xóa khóa học này' });
    }

    const result = await Course.findByIdAndDelete(id);

    if (!result) {
      return res.status(404).json({ message: 'Khóa học không tồn tại' });
    }

    res.json({ message: 'Khóa học đã được xóa' });
  } catch (error) {
    next(error);
  }
};