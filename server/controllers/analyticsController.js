 
import Analytics from '../models/Analytics.js';

export const createAnalytics = async (req, res, next) => {
  try {
    const { course, student, completionRate, aiPrediction } = req.body;

    // Kiểm tra quyền (chỉ admin có thể tạo dữ liệu phân tích)
    if (!req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền tạo dữ liệu phân tích' });
    }

    const analytics = await Analytics.create({
      course,
      student,
      completionRate,
      aiPrediction,
    });
    res.status(201).json(analytics);
  } catch (error) {
    next(error);
  }
};

export const getAnalytics = async (req, res, next) => {
  try {
    const analytics = await Analytics.find()
      .populate('course', 'title')
      .populate('student', 'name');
    res.json(analytics);
  } catch (error) {
    next(error);
  }
};

export const updateAnalytics = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { completionRate, aiPrediction, interventionLog } = req.body;

    // Kiểm tra quyền
    if (!req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền cập nhật dữ liệu phân tích' });
    }

    const analytics = await Analytics.findByIdAndUpdate(
      id,
      { completionRate, aiPrediction, interventionLog },
      { new: true, runValidators: true }
    );

    if (!analytics) {
      return res.status(404).json({ message: 'Dữ liệu phân tích không tồn tại' });
    }

    res.json(analytics);
  } catch (error) {
    next(error);
  }
};

export const deleteAnalytics = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Kiểm tra quyền
    if (!req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền xóa dữ liệu phân tích' });
    }

    const analytics = await Analytics.findByIdAndDelete(id);

    if (!analytics) {
      return res.status(404).json({ message: 'Dữ liệu phân tích không tồn tại' });
    }

    res.json({ message: 'Dữ liệu phân tích đã được xóa' });
  } catch (error) {
    next(error);
  }
};