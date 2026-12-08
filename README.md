# Bài tập HTML & CSS

Repo chứa các bài tập thực hành HTML/CSS. Mỗi bài là một thư mục riêng, đặt tên
theo quy ước `exNN` (`ex02`, `ex03`, … `ex09`, `ex10`, …). README này là tài liệu
chung, dùng được cho **mọi bài**, kể cả các bài thêm sau này.

## Quy ước chung của repo

```
html/
├── README.md          # Tài liệu chung (file này)
├── .gitignore         # Bỏ qua file rác khi commit
├── exNN/              # Mỗi bài một thư mục, NN là số thứ tự
│   ├── index.html     # Trang chính của bài
│   ├── css/
│   │   └── style.css  # Toàn bộ style của bài
│   ├── images/        # Ảnh dùng trong bài
│   └── screenshot.png # (tuỳ chọn) ảnh chụp màn hình bài đó
└── exNN+1/ …          # Các bài tiếp theo, cùng cấu trúc
```

Quy tắc đặt tên:

- Thư mục bài: `ex` + số thứ tự 2 chữ số (`ex02`, `ex10`, `ex11`…).
- Tên tệp và thư mục dùng tiếng Anh, không dấu, không khoảng trắng.
- Mọi tài nguyên (ảnh, css) của bài nào để trong thư mục của bài đó.

## Cách chạy

Mở trực tiếp file `exNN/index.html` bằng trình duyệt, hoặc chạy server tĩnh
tại thư mục gốc `html` rồi truy cập theo đường dẫn:

```bash
python -m http.server 5500
# ví dụ: http://localhost:5500/ex02/
```

## Thêm bài tập mới

1. Tạo thư mục `exNN` (số tiếp theo) trong thư mục gốc.
2. Bên trong tạo `index.html`, `css/style.css` và `images/`.
3. Trong `index.html` nhớ khai báo:
   - `<meta charset="UTF-8">` và `<meta name="viewport" …>`
   - `<link rel="stylesheet" href="css/style.css">`
   - Ảnh dùng đường dẫn tương đối `images/ten-anh.jpg` kèm `alt`, `width`, `height`.
4. Mở thử trong trình duyệt, kiểm tra ở các kích thước 375px / 768px / 1024px / 1440px.
5. Không cần tạo README riêng cho từng bài — README chung này đã bao quát quy ước.

## Công nghệ sử dụng

- HTML5: thẻ ngữ nghĩa (`main`, `article`, `header`, `img` có `alt`, `width`, `height`)
- CSS3: float + clearfix, CSS variables cho màu sắc, responsive bằng `@media`
- Dark mode bằng `@media (prefers-color-scheme: dark)` (áp dụng ở các bài có sử dụng)

## Ảnh chụp màn hình

Ví dụ minh hoạ từ bài ex02:

![Ảnh chụp màn hình bài ex02](ex02/screenshot.png)

## Tác giả

Sinh viên thực hiện bài tập HTML/CSS – Trà My.
