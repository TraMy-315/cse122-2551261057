# Bài 30: Bảng điều khiển quản trị Admin Dashboard

## Mô tả
Giao diện **CSE.TLU Admin** toàn màn hình xây dựng với **Bootstrap 6 (`6.0.0-alpha.2`)** và CSS tùy chỉnh, gồm thanh điều hướng bên trái (Sidebar), hàng 4 thẻ thống kê (Sinh viên, Đã nộp, Chưa nộp, Điểm TB) và danh sách tiến độ theo chương kèm thanh `progress`.

## Ảnh minh họa giao diện (375px & 1440px)
- Giao diện mobile (375px):
  ![Giao diện mobile 375px](/ex30/screenshot.png/screenshot-375px.png)
- Giao diện desktop (1440px):
  ![Giao diện desktop 1440px](/ex30/screenshot.png/screenshot-1440px.png)
  ## Hướng dẫn chạy & Tác giả

Để chạy bài này, bạn mở terminal tại thư mục gốc của repository rồi khởi động local server bằng lệnh `python -m http.server 5500`, sau đó truy cập `http://localhost:5500/ex29/` trên trình duyệt (hoặc mở `ex29/index.html` trực tiếp bằng Live Server trong VS Code).

## Cấu trúc
```text
ex30/
├── README.md
├── index.html
└── css/
    └── style.css