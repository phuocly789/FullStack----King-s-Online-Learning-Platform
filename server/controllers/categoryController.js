import Category from '../models/Category.js';

export const createCategory = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    // Kiểm tra quyền (chỉ admin có thể tạo danh mục)
    if (!req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền tạo danh mục' });
    }

    const category = await Category.create({ name, description });
    res.status(201).json(category);
  } catch (error) {
    next(error);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    // Kiểm tra quyền
    if (!req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền cập nhật danh mục' });
    }

    const category = await Category.findByIdAndUpdate(
      id,
      { name, description },
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Danh mục không tồn tại' });
    }

    res.json(category);
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Kiểm tra quyền
    if (!req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền xóa danh mục' });
    }

    const category = await Category.findByIdAndDelete(id);

    if (!category) {
      return res.status(404).json({ message: 'Danh mục không tồn tại' });
    }

    res.json({ message: 'Danh mục đã được xóa' });
  } catch (error) {
    next(error);
  }
};