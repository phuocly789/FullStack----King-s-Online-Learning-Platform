# KOLP - King’s Online Learning Platform

**Người Thực Hiện**: Lý Minh Phước  
**Link Deploy**: 

---

## 📚 Giới thiệu

KOLP là một nền tảng học trực tuyến toàn diện, hỗ trợ sinh viên đăng ký khóa học, xem video, hoàn thành bài tập, nhận chứng chỉ, và giúp giảng viên theo dõi tiến độ học tập. Hệ thống tích hợp các vai trò (Sinh viên, Giảng viên, Quản trị viên) với dashboard chi tiết để quản lý và phân tích hiệu suất. Dự án phù hợp cho nhà phát triển Full Stack, ước tính hoàn thành trong 50–60 giờ.

### 🎯 Chức năng chính
- **Quản lý người dùng & phân quyền**: Thêm, sửa, xóa tài khoản; gán vai trò.
- **Quản lý khóa học**: Phê duyệt, chỉnh sửa, xóa khóa học; quản lý danh mục.
- **Quản lý ghi danh**: Thêm/hủy sinh viên; hỗ trợ ghi danh hàng loạt.
- **Phân tích hiệu suất**: Báo cáo tổng quan, biểu đồ xu hướng đăng ký.
- **AI dự đoán**: Nhận diện rủi ro bỏ học, đề xuất can thiệp.
- **Bảo trì hệ thống**: Quản lý tài nguyên, hỗ trợ kỹ thuật.

---

## 🛠 Công nghệ sử dụng

| Thành phần              | Công nghệ            | Lý do chọn                                                                 |
|-------------------------|----------------------|---------------------------------------------------------------------------|
| **Front-end**           | ReactJS             | Component-based, dễ mở rộng, cộng đồng mạnh.                              |
| **CSS Framework**       | TailwindCSS         | Utility-first, tùy biến nhanh, giao diện đồng nhất.                      |
| **Điều hướng**          | React Router        | Tối ưu SPA, hỗ trợ nested routes.                                       |
| **Quản lý trạng thái**  | Redux Toolkit + RTK Query | Tối ưu performance, tích hợp tốt với React.                        |
| **Back-end**            | NodeJS              | Non-blocking I/O, lý tưởng cho ứng dụng thời gian thực.                  |
| **Cơ sở dữ liệu**       | MongoDB Atlas       | NoSQL linh hoạt, dễ mở rộng, tích hợp cloud.                             |
| **Xác thực**            | JWT                 | Nhẹ, không lưu trạng thái, tích hợp dễ dàng.                             |
| **Công cụ phát triển**  | Visual Studio Code  | IDE nhẹ, nhiều extension hữu ích.                                       |
| **Container hóa**       | Docker              | Đóng gói nhất quán, dễ triển khai.                                      |
| **Triển khai**          | Vercel (front-end), Render (back-end) | CI/CD tự động, tối ưu cho React/Node.                    |

---

## 📋 Yêu cầu hệ thống
- **Node.js**: Phiên bản 16.x trở lên
- **MongoDB Atlas**: Tài khoản và cluster
- **Docker**: Tùy chọn, cho container hóa
- **Vercel/Render**: Tài khoản để triển khai

---

## 🛠 Hướng dẫn cài đặt
