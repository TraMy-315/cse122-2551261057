# Bài 13: Đồng hồ số điện tử thời gian thực

## Mô tả
Ứng dụng web hiển thị đồng hồ số điện tử theo thời gian thực (`hh:mm:ss`) bằng bộ ảnh chữ số LED dạng GIF (`00.gif`–`09.gif`, `haicham.gif`), kèm theo khối lời chào thay đổi tự động theo buổi trong ngày.
## Ảnh minh họa giao diện (375px & 1440px)
- Giao diện mobile (375px):
  ![Giao diện mobile 375px](/ex13/screenshot.png/screenshot-375px.png)
- Giao diện desktop (1440px):
  ![Giao diện desktop 1440px](/ex13/screenshot.png/screenshot-1440px.png)

## Tính năng
Hiển thị giờ, phút, giây cập nhật mỗi 1 giây (setInterval).

Tách chữ số hàng chục (Math.floor(n / 10)) và hàng đơn vị (n % 10) để ánh xạ tới đúng ảnh GIF tương ứng.

Hiển thị lời chào theo giờ hệ thống:

Trước 12h: Chào buổi sáng

12h – trước 18h: Chào buổi chiều

Từ 18h trở đi: Chào buổi tối

## cônghệ sử dụng
HTML5: Xây dựng cấu trúc hiển thị đồng hồ và lời chào.

CSS3: Thiết kế khung đồng hồ nền đen, khối lời chào nền trắng bo góc với font serif.

JavaScript (ES6): Xử lý thời gian thực với Date, setInterval và cập nhật DOM.

## cáchạy
Clone repository về máy:

Bash
git clone <link-repo-cua-ban>
cd <ten-thu-muc-repo>/ex13
Khởi chạy local server bằng Python:

Bash
python -m http.server 5500
Mở trình duyệt và truy cập:

Plaintext
http://localhost:5500

## Cấu trúc thư mục
```text
ex13/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif .. 09.gif
    └── haicham.gif


Tác giả
Họ và tên: Nguyễn Thị Trà My

Mã sinh viên: 2551261057

Lớp: 67TTNT2

Trường: Đại học Thủy lợi

Ngành: Trí tuệ nhân tạo và Khoa học dữ liệu

Email: nttmy310507@gmail.com

GitHub: https://github.com/TraMy-315/cse122-2551261057.git