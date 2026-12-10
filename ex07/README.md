# Bài tập ex07 – Trang khuyến mãi dầu gội Double Rich

## Description

Bài tập `ex07` xây dựng trang giới thiệu chương trình khuyến mãi **"Công nghệ dầu gội dưỡng tóc mới – Tỏa sáng cùng Double Rich"** bằng HTML5 và CSS3 thuần.

Các điểm nổi bật của giao diện:
- **Bố cục hai cột (Flexbox)**: Phần thân `.than-bai` chia thành `.cot-trai` (căn đáy bằng `justify-content: flex-end`) hiển thị *Cách thức nhận giải* và `.cot-phai` (có đường kẻ phân cách trái) hiển thị *Sản phẩm khuyến mãi* và *Đối tượng tham gia*.
- **Trang trí & điểm nhấn**: Header nền đỏ `#C8102E`, dải phụ hồng nhạt `#FBE3E8`, khung nội dung rộng `860px` đổ bóng `box-shadow`, ô vuông đầu mục tạo bằng pseudo-element `.muc::before`, và ảnh sản phẩm `images/DoubleRich.jpg` căn phải bằng `float: right`.

### Cấu trúc thư mục

```text
ex07/
├── README.md
├── index.html
├── screenshot.png
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpg
```

## Ảnh chụp minh họa giao diện

![Giao diện bài tập ex07](screenshot.png)

## Installation/Usage

Không cần cài đặt thư viện ngoài. Để chạy và xem trang:

1. **Mở trực tiếp**: Mở file `ex07/index.html` bằng trình duyệt web (Chrome, Edge, Firefox...).
2. **Chạy qua server tĩnh** (từ thư mục gốc `html`):
   ```bash
   python -m http.server 5500
   ```
   Sau đó truy cập `http://localhost:5500/ex07/` trên trình duyệt.

## Author/Contact

- **Tác giả (Author)**: Trà My – Sinh viên thực hiện bài tập HTML/CSS
- **Dự án**: Bộ bài tập thực hành HTML5 & CSS3 (`ex07`)
- **Liên hệ (Contact)**: Thông qua tài khoản Git / giảng viên hướng dẫn học phần Thiết kế Web
