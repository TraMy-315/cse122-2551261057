# Bài tập ex08 – Trang chuyên mục "Ai? Cái gì? Ở đâu? ..."

Trang tổng hợp các bài viết theo nhiều chuyên mục (**Tình yêu và gia đình**, **Sức khỏe**, **Du lịch**, **Ẩm thực**, **Âm nhạc**) có thanh điều hướng neo trang và hỗ trợ giao diện di động.

## Cấu trúc thư mục

```text
ex08/
├── README.md
├── index.html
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

## Nội dung & kỹ thuật sử dụng

- **HTML5**:
  - Sử dụng các thẻ ngữ nghĩa `<header>`, `<nav>`, `<main>`, `<section>`.
  - Liên kết điều hướng nội bộ (`#tinh-yeu`, `#suc-khoe`, `#du-lich`, `#am-thuc`, `#am-nhac`) và nút **Về đầu trang** (`#dau-trang`).
  - Mỗi bài viết (`.bai-viet`) gồm phần mô tả (`.mo-ta`) và ảnh minh họa tương ứng trong thư mục `images/`.
- **CSS3**:
  - Bố cục tổng thể dùng **Flexbox** (`.content` chia thanh `<nav>` cố định `220px` bên trái và `<main>` co giãn bên phải; `.bai-viet` căn văn bản và ảnh ngang hàng).
  - Định dạng ảnh đồng nhất (`width: 140px; height: 100px; object-fit: cover; border-radius: 5px`).
  - Hỗ trợ **Responsive** với `@media screen and (max-width: 650px)`: chuyển bố cục sang dạng cột dọc, đưa menu `<nav>` lên trên theo hàng ngang và thu gọn kích thước ảnh.

## Cách chạy

Mở trực tiếp `ex08/index.html` bằng trình duyệt hoặc chạy server tĩnh tại thư mục gốc `html`:

```bash
python -m http.server 5500
# Truy cập: http://localhost:5500/ex08/
```
