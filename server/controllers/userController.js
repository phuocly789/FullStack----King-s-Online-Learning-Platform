import User from '../models/User.js';

export const getUsers = async (req, res, next) => {
  try {
    // Kiểm tra quyền (chỉ admin có thể xem danh sách người dùng)
    if (!req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền xem danh sách người dùng' });
    }

    const users = await User.find().select('-password'); // Loại bỏ mật khẩu khỏi kết quả
    res.json(users);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Người dùng không tồn tại' });
    }

    // Kiểm tra quyền (chỉ admin hoặc chính người dùng đó có thể xem chi tiết)
    if (user._id.toString() !== req.user._id && !req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền xem thông tin người dùng này' });
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, email, roles, password } = req.body;

    // Kiểm tra quyền (chỉ admin hoặc chính người dùng đó có thể cập nhật)
    const user = await User.findById(id);
    if (!user || (user._id.toString() !== req.user._id && !req.user.roles.includes('admin'))) {
      return res.status(403).json({ message: 'Không có quyền cập nhật người dùng này' });
    }

    const updates = { name, email, roles };
    if (password) {
      updates.password = password; // Mật khẩu sẽ được mã hóa trong pre-save hook
    }

    const updatedUser = await User.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ message: 'Người dùng không tồn tại' });
    }

    res.json(updatedUser);
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Kiểm tra quyền (chỉ admin có thể xóa)
    if (!req.user.roles.includes('admin')) {
      return res.status(403).json({ message: 'Không có quyền xóa người dùng' });
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: 'Người dùng không tồn tại' });
    }

    res.json({ message: 'Người dùng đã được xóa' });
  } catch (error) {
    next(error);
  }
};