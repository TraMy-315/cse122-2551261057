# Bài tập ex07 – Trang khuyến mãi dầu gội Double Rich

Trang giới thiệu chương trình khuyến mãi **"Công nghệ dầu gội dưỡng tóc mới – Tỏa sáng cùng Double Rich"** trình bày bố cục hai cột trên nền thẻ nổi.

## Cấu trúc thư mục

```text
ex07/
├── README.md
├── index.html
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpg
```

## Nội dung & kỹ thuật sử dụng

- **HTML5**:
  - Sử dụng thẻ `<article class="khung-km">` và `<header>` để tổ chức khung nội dung.
  - Chia nội dung thành dải tiêu đề phụ (`.dai-phu`) và phần thân hai cột (`.cot-trai`, `.cot-phai`) với các danh sách `<ul>`/`<li>` và ảnh minh họa `images/DoubleRich.jpg`.
- **CSS3**:
  - Thiết lập `box-sizing: border-box`, khung chính rộng `860px` căn giữa kèm `box-shadow`.
  - Bố cục hai cột bằng **Flexbox** (`.than-bai` dùng `display: flex`, `.cot-trai` căn nội dung xuống cuối cột bằng `justify-content: flex-end`, `.cot-phai` ngăn cách bởi đường viền trái).
  - Tạo ô vuông đầu mục bằng pseudo-element `.muc::before` và cho ảnh sản phẩm trôi sang phải bằng `float: right`.

## Cách chạy

Mở trực tiếp `ex07/index.html` bằng trình duyệt hoặc chạy server tĩnh tại thư mục gốc `html`:

```bash
python -m http.server 5500
# Truy cập: http://localhost:5500/ex07/
```
