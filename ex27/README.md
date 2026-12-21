# CSE122 — Bài tập thực hành Web Frontend

Repository lưu trữ các bài tập thực hành lập trình web của môn **CSE122**, bao gồm bài mới nhất **Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion** (sử dụng **Bootstrap 6 (`6.0.0-alpha.2`)**, CSS tùy chỉnh và JavaScript thuần).

## Giới thiệu
- Tập hợp các bài thực hành theo từng thư mục `ex26/`, `ex27/`, ...
- Trong `ex27/`, trang web giới thiệu 3 danh lam thắng cảnh Việt Nam (Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha) với lưới thẻ đáp ứng (`sm:col-6 lg:col-4`), Accordion (`<details>` / `<summary>`) và Dialog (`<dialog>`) hiển thị chi tiết động.
- Lịch sử commit được tách nhỏ theo từng phần và chuẩn hóa theo Conventional Commits (`feat:`, `style:`, `docs:`, ...).

## Ảnh minh họa giao diện (375px & 1440px)
- Giao diện mobile (375px):
  ![Giao diện mobile 375px](/ex27/screenshot.png/screenshot-375px.png)
- Giao diện desktop (1440px):
  ![Giao diện desktop 1440px](/ex27/screenshot.png/screenshot-1440px.png)

## Cấu trúc
```text
cse122-<2551251057>/
├── README.md
├── ex26/
│   └── README.md
└── ex27/
    ├── README.md
    ├── index.html
    ├── css/
    │   └── style.css
    └── images/
        ├── 2-son-doong.jpg
        ├── 5-mekong.jpg
        └── 6-phong-nha.jpg