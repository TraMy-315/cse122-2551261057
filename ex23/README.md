# Bài tập HTML và CSS - Bài 23: Thư viện ảnh — Hiệu ứng Hover

## Mô tả

Trang thư viện ảnh các địa danh nổi tiếng Việt Nam với các hiệu ứng khi di chuột (hover) bằng CSS.

## Minh họa

![Ảnh minh họa](images/screenshot.png)

## Kỹ thuật đã dùng

- **HTML5 (`<figure>`, `<figcaption>`)**: Nhóm ảnh và chú thích ngữ nghĩa cho từng địa danh, kết hợp `loading="lazy"` cho ảnh phía dưới.
- **CSS Grid (`repeat(3, 1fr)`)**: Sắp xếp lưới thư viện ảnh 3 cột đều nhau.
- **CSS Variables (`:root`)**: Quản lý màu sắc, kích thước ảnh, bo góc và thời gian chuyển động (`--transition`).
- **Hiệu ứng Hover & Focus**: Phóng to ảnh (`transform: scale(1.12)`) kết hợp `overflow: hidden`, `object-fit: cover` và lớp phủ `linear-gradient` hiển thị chú thích mượt mà bằng `transition`.

## Cài đặt

Không cần cài đặt thư viện hay công cụ build. Để chạy trang và tự động tải lại khi chỉnh sửa:

1. Mở thư mục bài tập bằng Visual Studio Code.
2. Cài đặt extension **Live Server** (tác giả: *Ritwick Dey*) từ mục Extensions (`Ctrl + Shift + X`).

## Cách sử dụng

- **Chạy bằng Live Server (khuyên dùng):** Mở `index.html`, nhấn **Go Live** ở góc dưới bên phải VS Code hoặc chuột phải vào file và chọn **Open with Live Server**.
- **Chạy nhanh bằng dòng lệnh:**
  ```bash
  cd ex23
  npx live-server
  ```
  *(Nếu dùng PowerShell trên Windows bị chặn script, chạy `npx.cmd live-server` hoặc dùng Git Bash / Command Prompt).*
  Hoặc dùng Python:
  ```bash
  python -m http.server 5500
  ```
- **Mở trực tiếp:** Mở `index.html` bằng trình duyệt để xem thư viện ảnh.

## Tệp chính

- `index.html`: cấu trúc thư viện ảnh.
- `css/style.css`: bố cục lưới ảnh và hiệu ứng hover CSS.
- `images/`: bộ ảnh các địa danh Việt Nam (`1-vinh-ha-long.jpg` đến `6-phong-nha.jpg`).


## Tác giả và liên hệ

Repository: [TraMy-315/cse122-2551261057](https://github.com/TraMy-315/cse122-2551261057.git)
