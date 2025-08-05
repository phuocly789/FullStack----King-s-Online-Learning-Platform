# Hệ thống KOLP (King’s Online Learning Platform)

## Giới thiệu

KOLP là một nền tảng học trực tuyến toàn diện, cho phép sinh viên đăng ký khóa học, xem video, hoàn thành bài tập, nhận chứng chỉ, và giúp giảng viên theo dõi tiến độ học tập của học viên. Hệ thống hỗ trợ nhiều vai trò (Sinh viên, Giảng viên, Quản trị viên) và cung cấp dashboard chi tiết để theo dõi hoạt động học tập. Dự án được thiết kế dành cho các nhà phát triển Full Stack, với thời gian hoàn thành ước tính khoảng 50–60 giờ.

### Các chức năng chính
- **Quản lý người dùng và phân quyền**: Thêm, sửa, xóa tài khoản; gán vai trò Sinh viên, Giảng viên, Quản trị viên.
- **Quản lý khóa học**: Giám sát, phê duyệt, chỉnh sửa hoặc xóa khóa học; quản lý danh mục khóa học.
- **Quản lý ghi danh sinh viên**: Thêm/hủy sinh viên vào khóa học; hỗ trợ ghi danh hàng loạt.
- **Theo dõi và phân tích hiệu suất**: Hiển thị báo cáo tổng quan về hoạt động học tập, tỷ lệ hoàn thành khóa học.
- **Phân tích dự đoán (AI)**: Dự đoán rủi ro bỏ học, đề xuất can thiệp sớm.
- **Cấu hình và bảo trì hệ thống**: Quản lý tài nguyên, hỗ trợ kỹ thuật.

## Công nghệ sử dụng

| Thành phần         | Công nghệ đề xuất         | Lý do chọn                                                                 |
|--------------------|--------------------------|---------------------------------------------------------------------------|
| **Front-end**      | ReactJS                  | Thư viện phổ biến, component-based, dễ mở rộng, cộng đồng mạnh.            |
| **CSS Framework**  | TailwindCSS              | Tùy biến nhanh, utility-first, phát triển giao diện đồng nhất.            |
| **Điều hướng**     | React Router             | Tối ưu điều hướng SPA, dễ cấu hình, hỗ trợ nested routes.                 |
| **Quản lý trạng thái** | Redux Toolkit + RTK Query | Dễ dùng, tối ưu performance, tích hợp tốt với React, hỗ trợ fetch API.     |
| **Back-end**       | NodeJS                   | Non-blocking I/O, phù hợp ứng dụng thời gian thực, cộng đồng lớn.         |
| **Cơ sở dữ liệu**  | MongoDB Atlas            | NoSQL linh hoạt, dễ mở rộng, tích hợp tốt với NodeJS, quản lý trên cloud. |
| **Xác thực**       | JWT                      | Nhẹ, không lưu trạng thái, dễ tích hợp với front-end và back-end.         |
| **Công cụ phát triển** | Visual Studio Code   | IDE nhẹ, mạnh mẽ, nhiều extension hữu ích cho JS/React/Node.              |
| **Container hóa**  | Docker                   | Đóng gói ứng dụng nhất quán, dễ triển khai và mở rộng.                    |
| **Triển khai**     | Vercel (front-end), Render (back-end) | Tự động hóa CI/CD, tối ưu cho React/Node, dễ sử dụng.                     |

## Yêu cầu hệ thống
- **Node.js**: Phiên bản 16.x trở lên
- **MongoDB Atlas**: Đăng ký tài khoản và tạo cluster
- **Docker**: Tùy chọn, dùng cho container hóa
- **Vercel/Render**: Tài khoản để triển khai front-end và back-end

## Hướng dẫn cài đặt
