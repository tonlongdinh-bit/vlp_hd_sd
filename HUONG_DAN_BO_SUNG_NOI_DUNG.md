# Hướng dẫn sử dụng & bổ sung Hình ảnh / Video

## 1. Cách mở trang hướng dẫn
- Mở trực tiếp file `index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Firefox) — **không cần cài đặt server**.

## 2. Cấu trúc thư mục
```text
D:\VLP\VLP-TUT\
├── index.html                    # Giao diện chính (mở file này để xem)
├── styles.css                    # Giao diện & màu sắc
├── app.js                        # Xử lý tương tác sơ đồ, popup, tìm kiếm, lightbox
├── data.js                       # Toàn bộ dữ liệu node, công việc & đường dẫn ảnh/video
├── HUONG_DAN_BO_SUNG_NOI_DUNG.md # File hướng dẫn này
└── media/
    ├── images/                   # Chép hình ảnh hướng dẫn vào đây (.png, .jpg, .webp)
    └── videos/                   # Chép video hướng dẫn vào đây (.mp4, .webm)
```

## 3. Cách bổ sung hình ảnh & video cho từng công việc
1. **Chép file** ảnh vào `media/images/` và file video `.mp4` vào `media/videos/`.
   - *Mẹo đặt tên file:* không dấu, không khoảng trắng, dùng dấu gạch ngang (ví dụ: `vhx-dong-tui-b1.png`, `bcvh-nhap-kho.mp4`).
2. **Lấy mã ID công việc:** Mở `index.html` → bấm vào node → bấm vào công việc cần bổ sung → bấm nút **Copy ID** ở góc trên bên phải popup.
3. **Mở file `data.js`** (bằng Notepad, VS Code...) → bấm `Ctrl + F` và dán mã ID vừa copy để nhảy tới đúng công việc đó.
4. **Điền vào `images`, `videos` (và tùy chọn `steps`)** theo mẫu sau:

```js
{
  id: "vhx-dong-tui",
  title: "Tác nghiệp đóng túi với các bưu gửi đi trong túi (đóng túi nhiều cấp)",
  system: "SCS",
  summary: "Sử dụng chức năng đóng túi nhiều cấp trên SCS...",
  steps: [
    "Bước 1: Đăng nhập SCS, chọn phân hệ Khai thác → Đóng túi.",
    "Bước 2: Quét mã vận đơn các bưu gửi cần đóng vào túi.",
    "Bước 3: Bấm Xác nhận đóng túi và in nhãn túi."
  ],
  images: [
    {
      src: "media/images/vhx-dong-tui-b1.png",
      title: "Tiêu đề bước 1 (trên ảnh đánh số 1, 2, 3...)",
      annotations: [
        { num: 1, text: "Hướng dẫn chi tiết cho vị trí số 1 trên ảnh." },
        { num: 2, text: "Hướng dẫn chi tiết cho vị trí số 2 trên ảnh." }
      ]
    }
  ],
  videos: [
    {
      src: "media/videos/vhx-dong-tui.mp4",
      title: "Video hướng dẫn đóng túi nhiều cấp trên SCS",
      poster: "media/images/vhx-dong-tui-b1.png" // ảnh bìa (tùy chọn)
    }
  ]
}
```

### Hỗ trợ nhúng link YouTube & Google Drive
Thay vì lưu file `.mp4` cục bộ, bạn có thể dán trực tiếp link **YouTube** hoặc **Google Drive** (đã bật quyền xem) vào `src`:

```js
videos: [
  {
    src: "https://www.youtube.com/watch?v=VIDEO_ID",
    title: "Video hướng dẫn trên YouTube"
  },
  {
    src: "https://drive.google.com/file/d/FILE_ID/view",
    title: "Video hướng dẫn trên Google Drive"
  }
]
```

5. Lưu `data.js` (`Ctrl + S`) và tải lại `index.html` (`F5`) để xem kết quả. Bộ đếm ở góc trên phải sẽ tự động cập nhật số công việc đã có ảnh/video.
