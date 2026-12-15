# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap 6

## Mô tả
Trang web biểu mẫu đăng ký tham gia Câu lạc bộ Lập trình Web được xây dựng bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, CSS tùy chỉnh và JavaScript xử lý tương tác. Biểu mẫu hỗ trợ bố cục chia cột đáp ứng (`md:col-6`, `col-12`), kiểm tra dữ liệu bắt buộc và hiển thị thông báo kết quả ngay trên trang.

## Ảnh minh họa giao diện (375px & 1440px)
- Giao diện mobile (375px):
  ![Giao diện mobile 375px](/ex26/screenshot.png/screenshot-375px.png)
- Giao diện desktop (1440px):
  ![Giao diện desktop 1440px](/ex26/screenshot.png/screenshot-1440px.png)

## Cấu trúc thư mục
- `index.html`: Khung HTML biểu mẫu và liên kết Bootstrap 6 qua CDN.
- `css/style.css`: Khai báo `.club-card` (`max-width: 720px`).
- `js/script.js`: Xử lý `submit` (`preventDefault`, `checkValidity`, hiện `#ketQua`) và `reset` (ẩn `#ketQua`).