# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Mô tả
Trang hiển thị **Bảng kết quả học tập** (Học kỳ 2 - 2026) với **Bootstrap 6 (`6.0.0-alpha.2`)**, gồm thanh tiêu đề + huy hiệu học kỳ, bảng đáp ứng (`.table-responsive`, `<thead data-bs-theme="dark">`, huy hiệu trạng thái `theme-success` / `theme-warning`), thanh phân trang và script chuyển trạng thái `.active`.

## Ảnh minh họa giao diện (375px & 1440px)
- Giao diện mobile (375px):
  ![Giao diện mobile 375px](/ex29/screenshot.png/screenshot-375px.png)
- Giao diện desktop (1440px):
  ![Giao diện desktop 1440px](/ex29/screenshot.png/screenshot-1440px.png)

## Hướng dẫn chạy & Tác giả

Để chạy bài này, bạn mở terminal tại thư mục gốc của repository rồi khởi động local server bằng lệnh `python -m http.server 5500`, sau đó truy cập `http://localhost:5500/ex29/` trên trình duyệt (hoặc mở `ex29/index.html` trực tiếp bằng Live Server trong VS Code).

Bài thực hành do Nguyễn Thị Trà My thực hiện, sinh viên ngành Trí tuệ nhân tạo và Khoa học dữ liệu tại Đại học Thủy lợi (175 Tây Sơn, Đống Đa, Hà Nội). Mọi trao đổi hoặc cập nhật có thể liên hệ qua tài khoản GitHub cá nhân của tác giả.

## Cấu trúc
```text
ex29/
├── README.md
├── index.html
└── css/
    └── style.css