# Bài tập ex09 – Hồ sơ cá nhân (CV) Nguyễn Văn An

## Description

Bài tập `ex09` thiết kế trang hồ sơ cá nhân (CV) dạng thẻ hai cột hiện đại, trình bày thông tin liên hệ, giới thiệu bản thân, kỹ năng, học vấn và liên kết cá nhân bằng HTML5 và CSS3.

Các điểm nổi bật của giao diện:
- **CSS Grid hai cột**: Khung `.the-cv` rộng tối đa `860px`, bo góc `12px`, đổ bóng `box-shadow`, chia hai cột `280px 1fr` gồm `<aside class="cot-trai">` (nền gradient xanh dương `#1565C0` → `#0d3f7a`) và `<div class="cot-phai">`.
- **Thành phần giao diện & Responsive**: Ảnh đại diện chữ cái tròn `.avatar` căn giữa bằng Flexbox, danh sách kỹ năng `.danh-sach-ky-nang` hiển thị dạng thẻ pill (`border-radius: 999px`) với `flex-wrap: wrap`, tự động chuyển về bố cục 1 cột ở màn hình `max-width: 650px`.

### Cấu trúc thư mục

```text
ex09/
├── README.md
├── index.html
├── screenshot.png
└── css/
    └── style.css
```

## Ảnh chụp minh họa giao diện

![Giao diện bài tập ex09](screenshot.png)

## Installation/Usage

Không cần cài đặt thư viện ngoài. Để chạy và kiểm tra giao diện:

1. **Mở trực tiếp**: Mở file `ex09/index.html` bằng trình duyệt web.
2. **Chạy qua server tĩnh** (từ thư mục gốc `html`):
   ```bash
   python -m http.server 5500
   ```
   Sau đó truy cập `http://localhost:5500/ex09/` trên trình duyệt.

## Author/Contact

- **Tác giả (Author)**: Trà My – Sinh viên thực hiện bài tập HTML/CSS
- **Dự án**: Bộ bài tập thực hành HTML5 & CSS3 (`ex09`)
- **Liên hệ (Contact)**: Thông qua tài khoản Git / giảng viên hướng dẫn học phần Thiết kế Web
