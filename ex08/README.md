# Bài tập ex08 – Trang chuyên mục "Ai? Cái gì? Ở đâu? ..."

## Description

Bài tập `ex08` xây dựng trang tổng hợp bài viết theo nhiều chuyên mục (**Tình yêu và gia đình**, **Sức khỏe**, **Du lịch**, **Ẩm thực**, **Âm nhạc**) với thanh điều hướng neo trang và hỗ trợ hiển thị responsive trên thiết bị di động.

Các điểm nổi bật của giao diện:
- **HTML5 ngữ nghĩa & điều hướng nội bộ**: Sử dụng `<header>`, `<nav>`, `<main>`, `<section>`, liên kết neo giữa thanh chuyên mục và từng mục (`#tinh-yeu`, `#suc-khoe`, `#du-lich`, `#am-thuc`, `#am-nhac`) kèm liên kết **Về đầu trang** (`#dau-trang`).
- **Bố cục Flexbox & Responsive**: Thanh `<nav>` rộng `220px` bên trái kết hợp `<main>` co giãn bên phải; mỗi bài viết `.bai-viet` căn văn bản và ảnh (`140x100px`, `object-fit: cover`) gọn gàng. Trên màn hình nhỏ (`max-width: 650px`), bố cục tự động chuyển sang dạng cột dọc.

### Cấu trúc thư mục

```text
ex08/
├── README.md
├── index.html
├── screenshot.png
├── css/
│   └── style.css
└── images/
    ├── comtrua.webp
    ├── khoasol.jpg
    ├── mondanda.jpeg
    ├── nhacthieunhi.jpg
    ├── nosmoke.webp
    ├── raucu.jpg
    └── traucau.jpg
```

## Ảnh chụp minh họa giao diện

![Giao diện bài tập ex08](screenshot.png)

## Installation/Usage

Không cần cài đặt công cụ hoặc gói phụ thuộc. Để sử dụng:

1. **Mở trực tiếp**: Mở file `ex08/index.html` bằng trình duyệt web bất kỳ.
2. **Chạy qua server tĩnh** (từ thư mục gốc `html`):
   ```bash
   python -m http.server 5500
   ```
   Sau đó truy cập `http://localhost:5500/ex08/` và kiểm tra thêm ở chế độ mobile (`<= 650px`).

## Author/Contact

- **Tác giả (Author)**: Trà My – Sinh viên thực hiện bài tập HTML/CSS
- **Dự án**: Bộ bài tập thực hành HTML5 & CSS3 (`ex08`)
- **Liên hệ (Contact)**: Thông qua tài khoản Git / giảng viên hướng dẫn học phần Thiết kế Web
