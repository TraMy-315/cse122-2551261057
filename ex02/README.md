# Bài tập 02 – Hành trình Trung Hoa

Trang giới thiệu tour du lịch Trung Hoa (Vạn Lý Trường Thành, Thập Tam Lăng,
Cung Điện Mùa Hè, Cố Cung, Thượng Hải, Hàng Châu) xây dựng bằng HTML và CSS thuần,
bố cục banner với ảnh float bên phải.

## Cấu trúc thư mục

```
ex02/
├── index.html        # Trang chính
├── css/
│   └── style.css     # Toàn bộ style của trang
├── images/
│   └── greatwall.jpg # Ảnh Vạn Lý Trường Thành
├── screenshot.png    # Ảnh chụp màn hình trang
├── README.md
└── .gitignore
```

## Cách chạy

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy server tĩnh:

```bash
python -m http.server 5500
# sau đó mở http://localhost:5500/ex02/
```

## Công nghệ sử dụng

- HTML5 (thẻ ngữ nghĩa: `main`, `article`, `header`)
- CSS3: float + clearfix (`display: flow-root`), CSS variables cho màu sắc
- Responsive, đã kiểm tra ở các kích thước 375px / 768px / 1024px / 1440px
- Hỗ trợ dark mode qua `@media (prefers-color-scheme: dark)`

## Tính năng

- Ảnh khai báo đầy đủ `alt`, `width`, `height` để hạn chế layout shift (CLS)
- Màu sắc tập trung trong CSS variables, dễ đổi theme
- Ảnh tự co giãn và chuyển sang căn giữa trên màn hình nhỏ

## Ảnh chụp màn hình

![Ảnh chụp màn hình trang Hành trình Trung Hoa](screenshot.png)

## Tác giả

Sinh viên thực hiện bài tập HTML/CSS – Trà My.
