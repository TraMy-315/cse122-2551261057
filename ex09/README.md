# Bài tập ex09 – Hồ sơ cá nhân (CV) Nguyễn Văn An

Trang hồ sơ cá nhân dạng thẻ CV hai cột gồm thông tin liên hệ bên trái và giới thiệu, kỹ năng, học vấn, liên kết bên phải.

## Cấu trúc thư mục

```text
ex09/
├── README.md
├── index.html
└── css/
    └── style.css
```

## Nội dung & kỹ thuật sử dụng

- **HTML5**:
  - Sử dụng thẻ `<article class="the-cv">`, `<aside class="cot-trai">` cho thông tin cá nhân/liên hệ (`mailto:`, `tel:`, liên kết GitHub) và `<div class="cot-phai">` chứa các `<section class="muc">`.
- **CSS3**:
  - Bố cục hai cột bằng **CSS Grid** (`grid-template-columns: 280px 1fr` trên khung `.the-cv` rộng tối đa `860px`, bo góc `12px`, đổ bóng `box-shadow`).
  - Cột trái dùng nền chuyển sắc `linear-gradient(180deg, #1565C0, #0d3f7a)` kết hợp ảnh đại diện chữ cái tròn (`.avatar`) căn giữa bằng Flexbox.
  - Danh sách kỹ năng (`.danh-sach-ky-nang`) hiển thị dạng thẻ pill (`border-radius: 999px`) với `flex-wrap: wrap`.
  - Hỗ trợ **Responsive** với `@media screen and (max-width: 650px)`: chuyển lưới CV về 1 cột (`grid-template-columns: 1fr`).

## Cách chạy

Mở trực tiếp `ex09/index.html` bằng trình duyệt hoặc chạy server tĩnh tại thư mục gốc `html`:

```bash
python -m http.server 5500
# Truy cập: http://localhost:5500/ex09/
```
