/**
 * Thư viện hình ảnh hướng dẫn (đánh số 1, 2, 3...) & video cục bộ
 * Tự động đồng bộ từ https://nvyen90.github.io/vlp-guide/ (chạy hoàn toàn offline)
 */
window.GUIDE_LIBRARY = {
  "eoms-create-single": {
    images: [
      {
        src: "media/images/eoms-create-single/01_menu_them_moi.png",
        title: "Chọn EOMS → Chọn Chuyển phát nhanh nội địa → Bấm nút Thêm mới",
        annotations: [
          { num: 1, text: "Chọn phân hệ EOMS" },
          { num: 2, text: "Chọn Chuyển phát nhanh nội địa" },
          { num: 3, text: "Bấm nút Thêm mới." }
        ]
      },
      {
        src: "media/images/eoms-create-single/02_nguoi_gui.png",
        title: "Người gửi: Chọn hình thức thu gom, nhập SĐT, CCCD, Tên người gửi → Bấm Edit để nhập địa chỉ",
        annotations: [
          { num: 1, text: "Người gửi: Chọn hình thức thu gom" },
          { num: 2, text: "Nhập SĐT & CCCD" },
          { num: 3, text: "Nhập Tên người gửi" },
          { num: 4, text: "Bấm Edit để nhập địa chỉ người gửi." }
        ]
      },
      {
        src: "media/images/eoms-create-single/03_map_nguoi_gui.png",
        title: "Địa chỉ người gửi: Nhập địa chỉ do KH cung cấp, chọn vị trí gợi ý trên bản đồ → Đồng ý",
        annotations: [
          { num: 1, text: "Địa chỉ người gửi: Nhập địa chỉ do KH cung cấp" },
          { num: 2, text: "Chọn vị trí gợi ý trên bản đồ" },
          { num: 3, text: "Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/eoms-create-single/04_nguoi_nhan.png",
        title: "Người nhận: Chọn hình thức phát, nhập SĐT, Tên người nhận → Bấm Edit để nhập địa chỉ",
        annotations: [
          { num: 1, text: "Người nhận: Chọn hình thức phát" },
          { num: 2, text: "Nhập SĐT người nhận" },
          { num: 3, text: "Nhập Tên người nhận" },
          { num: 4, text: "Bấm Edit để nhập địa chỉ người nhận." }
        ]
      },
      {
        src: "media/images/eoms-create-single/05_map_nguoi_nhan.png",
        title: "Địa chỉ người nhận: Nhập địa chỉ do KH cung cấp, chọn vị trí trên bản đồ → Đồng ý",
        annotations: [
          { num: 1, text: "Địa chỉ người nhận: Nhập địa chỉ do KH cung cấp" },
          { num: 2, text: "Chọn vị trí gợi ý trên bản đồ" },
          { num: 3, text: "Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/eoms-create-single/06a_them_kien_hang.png",
        title: "Tại mục Kiện hàng & Mặt hàng: Bấm nút Thêm kiện hàng",
        annotations: [
          { num: 1, text: "Tại mục Kiện hàng & Mặt hàng: Bấm nút Thêm kiện hàng." }
        ]
      },
      {
        src: "media/images/eoms-create-single/06_kien_hang.png",
        title: "Nhập Trọng lượng (g), Dài/Rộng/Cao (cm) và Mô tả hàng hóa",
        annotations: [
          { num: 1, text: "Nhập Trọng lượng (g)" },
          { num: 2, text: "Nhập kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa." }
        ]
      },
      {
        src: "media/images/eoms-create-single/07_chon_dich_vu.png",
        title: "Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ → Chọn Sản phẩm dịch vụ phù hợp",
        annotations: [
          { num: 1, text: "Tại mục Sản phẩm dịch vụ: Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ" },
          { num: 2, text: "Chọn sản phẩm dịch vụ phù hợp." }
        ]
      },
      {
        src: "media/images/eoms-create-single/08_dich_vu_gtgt_cod.png",
        title: "Chọn Dịch vụ GTGT (Phát hàng thu tiền COD) → Nhập 500.000 → Xác nhận",
        annotations: [
          { num: 1, text: "Dịch vụ GTGT: Chọn Dịch vụ GTGT (VD: Phát hàng thu tiền COD)" },
          { num: 2, text: "Nhập số tiền thu hộ" },
          { num: 3, text: "Bấm Xác nhận." }
        ]
      },
      {
        src: "media/images/eoms-create-single/09_luu_don.png",
        title: "Kiểm tra bảng Số tiền đơn hàng → Bấm nút Lưu để tạo đơn",
        annotations: [
          { num: 1, text: "Kiểm tra bảng Số tiền đơn hàng (Cước chính, Phụ phí, COD)" },
          { num: 2, text: "Bấm nút Lưu để tạo đơn." }
        ]
      },
      {
        src: "media/images/eoms-create-single/10_ds_bam_thanh_toan.png",
        title: "Sau khi thu tiền cước của KH thì bấm Thanh toán → Submit",
        annotations: [
          { num: 1, text: "Sau khi thu tiền cước của KH thì bấm Thanh toán tại cột Thao tác trên danh sách đơn hàng → Bấm Submit." }
        ]
      },
      {
        src: "media/images/eoms-create-single/10_thanh_toan.png",
        title: "Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Xác nhận thanh toán",
        annotations: [
          { num: 1, text: "Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Bấm Xác nhận thanh toán → Bấm Tìm kiếm để cập nhật trạng thái." }
        ]
      },
      {
        src: "media/images/eoms-create-single/11_ds_bam_van_don.png",
        title: "Trên danh sách đơn hàng: Bấm nút Vận đơn tại cột Thao tác",
        annotations: [
          { num: 1, text: "Trên danh sách đơn hàng: Bấm nút Vận đơn tại cột Thao tác của đơn hàng cần in." }
        ]
      },
      {
        src: "media/images/eoms-create-single/12_thao_tac_van_don.png",
        title: "Tích chọn đơn hàng → Bấm Xem trước vận đơn / In vận đơn",
        annotations: [
          { num: 1, text: "Trong cửa sổ Vận đơn: Tích chọn đơn hàng" },
          { num: 2, text: "Bấm Xem trước vận đơn (hoặc In vận đơn) → chọn mẫu A6 Landscape → Submit." }
        ]
      },
      {
        src: "media/images/eoms-create-single/13_xem_van_don.png",
        title: "Kiểm tra mẫu Vận đơn A6 hiển thị để in dán lên kiện hàng",
        annotations: [
          { num: 1, text: "Kiểm tra mẫu Vận đơn A6 hiển thị và in dán lên kiện hàng." }
        ]
      },
      {
        src: "media/images/eoms-create-single/14_ds_bam_in_bien_lai.png",
        title: "Trên danh sách đơn hàng: Bấm Thêm → Chọn In biên lai",
        annotations: [
          { num: 1, text: "Trên danh sách đơn hàng: Bấm Thêm" },
          { num: 2, text: "Chọn In biên lai tại cột Thao tác." }
        ]
      },
      {
        src: "media/images/eoms-create-single/15_thao_tac_bien_lai.png",
        title: "Tích chọn giao dịch (Paid) → Bấm nút In → Chọn mẫu & Xem trước",
        annotations: [
          { num: 1, text: "Trong cửa sổ In biên lai: Tích chọn giao dịch (Paid)" },
          { num: 2, text: "Bấm nút In → chọn mẫu Receipt Landscape → Xem trước / Gửi." }
        ]
      },
      {
        src: "media/images/eoms-create-single/16_xem_bien_lai.png",
        title: "Kiểm tra Phiếu xác nhận thanh toán (Biên lai) để in giao cho khách hàng",
        annotations: [
          { num: 1, text: "Kiểm tra Phiếu xác nhận thanh toán (Biên lai) hiển thị và in giao cho khách hàng." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/eoms-create-single.mp4", title: "Video hướng dẫn: Tạo đơn lẻ (1 đơn hàng chỉ có 1 kiện hàng)" }
    ]
  },
  "eoms-create-lot": {
    images: [
      {
        src: "media/images/eoms-create-lot/01_menu_them_moi.png",
        title: "Chọn EOMS → Chọn Chuyển phát nhanh nội địa → Bấm nút Thêm mới",
        annotations: [
          { num: 1, text: "Chọn phân hệ EOMS" },
          { num: 2, text: "Chọn Chuyển phát nhanh nội địa" },
          { num: 3, text: "Bấm nút Thêm mới." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/02_nguoi_gui.png",
        title: "Người gửi: Chọn hình thức thu gom, nhập SĐT, CCCD, Tên người gửi → Bấm Edit để nhập địa chỉ",
        annotations: [
          { num: 1, text: "Người gửi: Chọn hình thức thu gom" },
          { num: 2, text: "Nhập SĐT & CCCD" },
          { num: 3, text: "Nhập Tên người gửi" },
          { num: 4, text: "Bấm Edit để nhập địa chỉ người gửi." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/03_map_nguoi_gui.png",
        title: "Địa chỉ người gửi: Nhập địa chỉ do KH cung cấp, chọn vị trí gợi ý trên bản đồ → Đồng ý",
        annotations: [
          { num: 1, text: "Địa chỉ người gửi: Nhập địa chỉ do KH cung cấp" },
          { num: 2, text: "Chọn vị trí gợi ý trên bản đồ" },
          { num: 3, text: "Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/04_nguoi_nhan.png",
        title: "Người nhận: Chọn hình thức phát, nhập SĐT, Tên người nhận → Bấm Edit để nhập địa chỉ",
        annotations: [
          { num: 1, text: "Người nhận: Chọn hình thức phát" },
          { num: 2, text: "Nhập SĐT người nhận" },
          { num: 3, text: "Nhập Tên người nhận" },
          { num: 4, text: "Bấm Edit để nhập địa chỉ người nhận." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/05_map_nguoi_nhan.png",
        title: "Địa chỉ người nhận: Nhập địa chỉ do KH cung cấp, chọn vị trí trên bản đồ → Đồng ý",
        annotations: [
          { num: 1, text: "Địa chỉ người nhận: Nhập địa chỉ do KH cung cấp" },
          { num: 2, text: "Chọn vị trí gợi ý trên bản đồ" },
          { num: 3, text: "Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/06a_them_kien_1.png",
        title: "Tại mục Kiện hàng & Mặt hàng: Bấm nút Thêm kiện hàng để tạo Kiện hàng 1",
        annotations: [
          { num: 1, text: "Tại mục Kiện hàng & Mặt hàng: Bấm nút Thêm kiện hàng để tạo Kiện hàng 1." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/06b_nhap_kien_1.png",
        title: "Kiện hàng 1: Nhập Trọng lượng (g), Dài/Rộng/Cao (cm) và Mô tả hàng hóa",
        annotations: [
          { num: 1, text: "Kiện hàng 1: Nhập Trọng lượng (g)" },
          { num: 2, text: "Nhập kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/07a_them_kien_2.png",
        title: "Bấm nút Thêm kiện hàng lần nữa để thêm Kiện hàng 2 vào cùng đơn lô",
        annotations: [
          { num: 1, text: "Thêm kiện hàng thứ 2 trong cùng đơn lô: Kéo xuống cuối Kiện hàng 1 và bấm nút Thêm kiện hàng (có thể bấm nhiều lần nếu đơn lô có nhiều kiện, hoặc bấm Sao chép nếu các kiện giống nhau)." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/07b_nhap_kien_2.png",
        title: "Kiện hàng 2: Nhập Trọng lượng (g), Dài/Rộng/Cao (cm) và Mô tả hàng hóa",
        annotations: [
          { num: 1, text: "Kiện hàng 2: Nhập Trọng lượng (g)" },
          { num: 2, text: "Nhập kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/08_chon_dich_vu.png",
        title: "Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ → Chọn Sản phẩm dịch vụ phù hợp",
        annotations: [
          { num: 1, text: "Tại mục Sản phẩm dịch vụ: Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ" },
          { num: 2, text: "Chọn sản phẩm dịch vụ phù hợp." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/09_dich_vu_gtgt_cod.png",
        title: "Chọn Dịch vụ GTGT (Phát hàng thu tiền COD) → Nhập số tiền thu hộ → Xác nhận",
        annotations: [
          { num: 1, text: "Dịch vụ GTGT: Chọn Dịch vụ GTGT (VD: Phát hàng thu tiền COD)" },
          { num: 2, text: "Nhập số tiền thu hộ" },
          { num: 3, text: "Bấm Xác nhận." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/10_luu_don.png",
        title: "Kiểm tra bảng Số tiền đơn hàng → Bấm nút Lưu để tạo đơn lô",
        annotations: [
          { num: 1, text: "Kiểm tra bảng Số tiền đơn hàng (tổng cước của toàn bộ đơn lô)" },
          { num: 2, text: "Bấm nút Lưu để tạo đơn." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/11_ds_bam_thanh_toan.png",
        title: "Sau khi thu tiền cước của KH thì bấm Thanh toán → Submit",
        annotations: [
          { num: 1, text: "Sau khi thu tiền cước của KH thì bấm Thanh toán tại cột Thao tác trên danh sách đơn hàng → Bấm Submit." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/12_thanh_toan.png",
        title: "Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Xác nhận thanh toán",
        annotations: [
          { num: 1, text: "Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Bấm Xác nhận thanh toán → Bấm Tìm kiếm để cập nhật trạng thái." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/13_ds_bam_van_don.png",
        title: "Trên danh sách đơn hàng: Bấm nút Vận đơn tại cột Thao tác",
        annotations: [
          { num: 1, text: "Trên danh sách đơn hàng: Bấm nút Vận đơn tại cột Thao tác của đơn lô cần in." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/14_thao_tac_van_don.png",
        title: "Tích chọn tất cả các kiện trong đơn lô (2/2 kiện) → Bấm Xem trước vận đơn / In vận đơn",
        annotations: [
          { num: 1, text: "Trong cửa sổ Vận đơn: Tích chọn tất cả các kiện hàng trong lô (VD: 2/2 kiện)" },
          { num: 2, text: "Bấm Xem trước vận đơn (hoặc In vận đơn) → chọn mẫu A6 Landscape → Submit." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/15_xem_van_don.png",
        title: "Kiểm tra mẫu Vận đơn A6 của từng kiện (1/2, 2/2) để in dán lên từng kiện hàng",
        annotations: [
          { num: 1, text: "Kiểm tra mẫu Vận đơn A6 cho từng kiện (hiển thị Parcel No. 1/2, 2/2)" },
          { num: 2, text: "Chuyển trang kiểm tra đủ số lượng kiện và in dán lên từng kiện hàng." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/16_ds_bam_in_bien_lai.png",
        title: "Trên danh sách đơn hàng: Bấm Thêm → Chọn In biên lai",
        annotations: [
          { num: 1, text: "Trên danh sách đơn hàng: Bấm Thêm" },
          { num: 2, text: "Chọn In biên lai tại cột Thao tác." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/17_thao_tac_bien_lai.png",
        title: "Tích chọn giao dịch (Paid) → Bấm nút In → Chọn mẫu Receipt Landscape & Xem trước / Gửi",
        annotations: [
          { num: 1, text: "Trong cửa sổ In biên lai: Tích chọn giao dịch (Paid)" },
          { num: 2, text: "Bấm nút In → chọn mẫu Receipt Landscape → Xem trước / Gửi." }
        ]
      },
      {
        src: "media/images/eoms-create-lot/18_xem_bien_lai.png",
        title: "Kiểm tra Phiếu xác nhận thanh toán (Parcel Count: 2, Total Weight: 8000g) để in giao cho KH",
        annotations: [
          { num: 1, text: "Kiểm tra Phiếu xác nhận thanh toán (hiển thị tổng số kiện Parcel Count & tổng trọng lượng) và in giao cho khách hàng." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/eoms-create-lot.mp4", title: "Video hướng dẫn: Tạo đơn lô (1 đơn hàng có nhiều kiện hàng)" }
    ]
  },
  "eoms-create-partial": {
    images: [
      {
        src: "media/images/eoms-create-partial/01_menu_them_moi.png",
        title: "Chọn EOMS → Chọn Chuyển phát nhanh nội địa → Bấm nút Thêm mới",
        annotations: [
          { num: 1, text: "Chọn phân hệ EOMS" },
          { num: 2, text: "Chọn Chuyển phát nhanh nội địa" },
          { num: 3, text: "Bấm nút Thêm mới." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/02_nguoi_gui.png",
        title: "Người gửi: Chọn hình thức thu gom, nhập SĐT, CCCD, Tên người gửi → Bấm Edit để nhập địa chỉ",
        annotations: [
          { num: 1, text: "Người gửi: Chọn hình thức thu gom" },
          { num: 2, text: "Nhập SĐT & CCCD" },
          { num: 3, text: "Nhập Tên người gửi" },
          { num: 4, text: "Bấm Edit để nhập địa chỉ người gửi." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/03_map_nguoi_gui.png",
        title: "Địa chỉ người gửi: Nhập địa chỉ do KH cung cấp, chọn vị trí gợi ý trên bản đồ → Đồng ý",
        annotations: [
          { num: 1, text: "Địa chỉ người gửi: Nhập địa chỉ do KH cung cấp" },
          { num: 2, text: "Chọn vị trí gợi ý trên bản đồ" },
          { num: 3, text: "Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/04_nguoi_nhan.png",
        title: "Người nhận: Chọn hình thức phát, nhập SĐT, Tên người nhận → Bấm Edit để nhập địa chỉ",
        annotations: [
          { num: 1, text: "Người nhận: Chọn hình thức phát" },
          { num: 2, text: "Nhập SĐT người nhận" },
          { num: 3, text: "Nhập Tên người nhận" },
          { num: 4, text: "Bấm Edit để nhập địa chỉ người nhận." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/05_map_nguoi_nhan.png",
        title: "Địa chỉ người nhận: Nhập địa chỉ do KH cung cấp, chọn vị trí trên bản đồ → Đồng ý",
        annotations: [
          { num: 1, text: "Địa chỉ người nhận: Nhập địa chỉ do KH cung cấp" },
          { num: 2, text: "Chọn vị trí gợi ý trên bản đồ" },
          { num: 3, text: "Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/06a_them_kien_hang.png",
        title: "Tại mục Kiện hàng & Mặt hàng: Bấm nút Thêm kiện hàng",
        annotations: [
          { num: 1, text: "Tại mục Kiện hàng & Mặt hàng: Bấm nút Thêm kiện hàng." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/06_kien_hang.png",
        title: "Nhập Trọng lượng (g), Dài/Rộng/Cao (cm) và Mô tả hàng hóa",
        annotations: [
          { num: 1, text: "Nhập Trọng lượng (g)" },
          { num: 2, text: "Nhập kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/07_nhap_mat_hang.png",
        title: "Khai báo mặt hàng (Phát 1 phần): Bấm Thêm dòng → Chọn Mặt hàng & nhập Số lượng",
        annotations: [
          { num: 1, text: "Khai báo mặt hàng (để phát 1 phần): Bấm Thêm dòng để tạo dòng mới" },
          { num: 2, text: "Chọn loại Mặt hàng và nhập Số lượng tương ứng (có thể bấm Thêm dòng nhiều lần để khai báo nhiều mặt hàng trong cùng 1 kiện)." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/08_chon_dich_vu.png",
        title: "Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ → Chọn Sản phẩm dịch vụ phù hợp",
        annotations: [
          { num: 1, text: "Tại mục Sản phẩm dịch vụ: Bấm Tra cứu để lấy danh sách sản phẩm dịch vụ" },
          { num: 2, text: "Chọn sản phẩm dịch vụ phù hợp." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/09_dich_vu_gtgt_cod.png",
        title: "Chọn Dịch vụ GTGT (Phát hàng thu tiền COD) → Nhập số tiền thu hộ → Xác nhận",
        annotations: [
          { num: 1, text: "Dịch vụ GTGT: Chọn Dịch vụ GTGT (VD: Phát hàng thu tiền COD)" },
          { num: 2, text: "Nhập số tiền thu hộ" },
          { num: 3, text: "Bấm Xác nhận." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/10_luu_don.png",
        title: "Kiểm tra thông tin dịch vụ & Số tiền đơn hàng → Bấm nút Lưu để tạo đơn",
        annotations: [
          { num: 1, text: "Kiểm tra thông tin dịch vụ & bảng Số tiền đơn hàng" },
          { num: 2, text: "Bấm nút Lưu để tạo đơn." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/11_ds_bam_thanh_toan.png",
        title: "Sau khi thu tiền cước của KH thì bấm Thanh toán → Submit",
        annotations: [
          { num: 1, text: "Sau khi thu tiền cước của KH thì bấm Thanh toán tại cột Thao tác trên danh sách đơn hàng → Bấm Submit." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/12_thanh_toan.png",
        title: "Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Xác nhận thanh toán",
        annotations: [
          { num: 1, text: "Chọn 1 trong 2 phương thức thanh toán (VietQR hoặc Tiền mặt) → Bấm Xác nhận thanh toán → Bấm Tìm kiếm để cập nhật trạng thái." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/13_ds_bam_van_don.png",
        title: "Trên danh sách đơn hàng: Bấm nút Vận đơn tại cột Thao tác",
        annotations: [
          { num: 1, text: "Trên danh sách đơn hàng: Bấm nút Vận đơn tại cột Thao tác của đơn hàng cần in." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/14_thao_tac_van_don.png",
        title: "Tích chọn đơn hàng (có chi tiết các mặt hàng) → Bấm Xem trước vận đơn / In vận đơn",
        annotations: [
          { num: 1, text: "Trong cửa sổ Vận đơn: Tích chọn đơn hàng (hiển thị chi tiết các mặt hàng đã khai báo)" },
          { num: 2, text: "Bấm Xem trước vận đơn (hoặc In vận đơn)." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/15_xem_truoc_van_don.png",
        title: "Chọn mẫu in A6 Landscape - Vận đơn → Bấm Submit để xem và in dán lên kiện hàng",
        annotations: [
          { num: 1, text: "Trong cửa sổ Xem trước vận đơn: Chọn mẫu in (A6 Landscape - Vận đơn)" },
          { num: 2, text: "Bấm Submit để xem và in dán lên kiện hàng." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/16_ds_bam_in_bien_lai.png",
        title: "Trên danh sách đơn hàng: Bấm Thêm → Chọn In biên lai",
        annotations: [
          { num: 1, text: "Trên danh sách đơn hàng: Bấm Thêm" },
          { num: 2, text: "Chọn In biên lai tại cột Thao tác." }
        ]
      },
      {
        src: "media/images/eoms-create-partial/17_thao_tac_bien_lai.png",
        title: "Tích chọn giao dịch (Paid) → Bấm nút In → Chọn mẫu Receipt Landscape & Xem trước / Gửi",
        annotations: [
          { num: 1, text: "Trong cửa sổ In biên lai: Tích chọn giao dịch (Paid)" },
          { num: 2, text: "Bấm nút In → chọn mẫu Receipt Landscape → Xem trước / Gửi để in giao cho khách hàng." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/eoms-create-partial.mp4", title: "Video hướng dẫn: Tạo đơn phát 1 phần (trong kiện hàng có mặt hàng)" }
    ]
  },
  "tms-adhoc-dispatch": {
    images: [
      {
        src: "media/images/tms-adhoc-dispatch/01_menu_tms.png",
        title: "Chọn phân hệ TMS → Điều phối vận tải → Điều phối chuyến Bưu chính",
        annotations: [
          { num: 1, text: "Chọn phân hệ TMS" },
          { num: 2, text: "Vào menu Điều phối vận tải" },
          { num: 3, text: "Chọn Điều phối chuyến Bưu chính." }
        ]
      },
      {
        src: "media/images/tms-adhoc-dispatch/02_tao_chuyen_btn.png",
        title: "Bấm nút Tạo chuyến tăng cường trên màn hình Điều phối chuyến Bưu chính",
        annotations: [
          { num: 1, text: "Trên màn hình Điều phối chuyến Bưu chính: Bấm nút Tạo chuyến tăng cường." }
        ]
      },
      {
        src: "media/images/tms-adhoc-dispatch/03_thong_tin_chung.png",
        title: "Thông tin chung: Chọn Phương thức vận chuyển, Nhà vận chuyển và Phòng ban",
        annotations: [
          { num: 1, text: "Trong cửa sổ Tạo chuyến tăng cường — Thông tin chung: Chọn Phương thức vận chuyển" },
          { num: 2, text: "Chọn Nhà vận chuyển" },
          { num: 3, text: "Chọn Phòng ban." }
        ]
      },
      {
        src: "media/images/tms-adhoc-dispatch/04_thong_tin_xe.png",
        title: "Thông tin xe: Chọn Loại phương tiện phù hợp (VD: DLK - Xe máy)",
        annotations: [
          { num: 1, text: "Tại mục Thông tin xe: Chọn Loại phương tiện phù hợp (VD: DLK - Xe máy)." }
        ]
      },
      {
        src: "media/images/tms-adhoc-dispatch/05_tuyen_duong.png",
        title: "Tuyến đường: Tìm và chọn Tên tuyến xe cần điều động đột xuất",
        annotations: [
          { num: 1, text: "Tại mục Tuyến đường: Tìm và chọn Tên tuyến xe cần điều động đột xuất." }
        ]
      },
      {
        src: "media/images/tms-adhoc-dispatch/06_thoi_gian.png",
        title: "Thông tin thời gian: Chọn ngày/giờ dự kiến xuất phát → Bấm Đồng ý",
        annotations: [
          { num: 1, text: "Tại mục Thông tin thời gian: Chọn ngày/giờ dự kiến xuất phát" },
          { num: 2, text: "Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/tms-adhoc-dispatch/07_kiem_tra_gui.png",
        title: "Kiểm tra Điểm xuất phát / Điểm dừng / Điểm đến → Bấm Gửi → Đồng ý",
        annotations: [
          { num: 1, text: "Kiểm tra thông tin Điểm xuất phát, Danh sách điểm dừng và Điểm đến" },
          { num: 2, text: "Bấm nút Gửi → Đồng ý xác nhận." }
        ]
      },
      {
        src: "media/images/tms-adhoc-dispatch/08_ds_sua_tai_xe.png",
        title: "Tab Chờ xác nhận: Bấm Thêm → Chọn Sửa tài xế/phương tiện",
        annotations: [
          { num: 1, text: "Tại bảng Danh sách đơn vận chuyển (tab Chờ xác nhận): Bấm Thêm tại cột Thao tác" },
          { num: 2, text: "Chọn Sửa tài xế/phương tiện." }
        ]
      },
      {
        src: "media/images/tms-adhoc-dispatch/09_gan_xe_tai_xe.png",
        title: "Chọn Biển số xe → Chọn Tài xế → Bấm nút Gửi",
        annotations: [
          { num: 1, text: "Trong cửa sổ phân bổ phương tiện: Chọn Biển số xe" },
          { num: 2, text: "Chọn Tài xế (SĐT tự động điền)" },
          { num: 3, text: "Bấm nút Gửi." }
        ]
      },
      {
        src: "media/images/tms-adhoc-dispatch/10_xac_nhan_lenh.png",
        title: "Tích chọn đơn vận chuyển vừa gán xe/tài xế → Bấm nút Xác nhận để phát lệnh",
        annotations: [
          { num: 1, text: "Quay lại bảng Danh sách đơn vận chuyển (tab Chờ xác nhận): Tích chọn đơn vận chuyển vừa gán xe/tài xế" },
          { num: 2, text: "Bấm nút Xác nhận để phát lệnh điều xe." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/tms-adhoc-dispatch.mp4", title: "Video hướng dẫn: Tạo lệnh điều xe đột xuất (nếu cần)" }
    ]
  },
  "driver-vcc3-tms": {
    images: [
      {
        src: "media/images/driver-vcc3-tms/01_bat_dau.png",
        title: "Mở App TMS Lái xe → Kiểm tra chuyến hàng → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Mở App TMS Lái xe: Kiểm tra thông tin chuyến hàng (Mã chuyến, danh sách các điểm dừng)" },
          { num: 2, text: "Bấm nút Bắt đầu để nhận lệnh và khởi hành." }
        ]
      },
      {
        src: "media/images/driver-vcc3-tms/02_bo_qua_diem.png",
        title: "Nếu điểm không ghé: Bấm Bỏ qua → Nhập lý do → Xác nhận",
        annotations: [
          { num: 1, text: "Trường hợp điểm dừng không có hàng / không ghé: Bấm Bỏ qua: Nhập lý do (VD: Ko ghé)" },
          { num: 2, text: "Bấm Xác nhận." }
        ]
      },
      {
        src: "media/images/driver-vcc3-tms/03_diem_danh_vhx.png",
        title: "Đến điểm nhận hàng (VHX): Bấm ĐIỂM DANH (Check-in) & cung cấp mã Trip",
        annotations: [
          { num: 1, text: "Đến điểm nhận hàng (VD: VHX Quảng Hiệp): Chọn điểm dừng: Bấm ĐIỂM DANH (Check-in vào điểm) và cung cấp Mã chuyến cho nhân viên khai thác quét giao hàng lên xe." }
        ]
      },
      {
        src: "media/images/driver-vcc3-tms/04_xac_nhan_ban_giao.png",
        title: "Sau khi VHX chất xếp xong → Bấm Xác nhận bàn giao",
        annotations: [
          { num: 1, text: "Sau khi VHX quét chất xếp hàng lên xe xong: Bấm nút Xác nhận bàn giao." }
        ]
      },
      {
        src: "media/images/driver-vcc3-tms/05_chup_anh_ban_giao.png",
        title: "Chụp/tải ảnh niêm phong hoặc biên bản bàn giao → Bấm Xác nhận",
        annotations: [
          { num: 1, text: "Trong cửa sổ Xác nhận bàn giao: Chụp/tải ảnh niêm phong hoặc biên bản bàn giao" },
          { num: 2, text: "Bấm Xác nhận." }
        ]
      },
      {
        src: "media/images/driver-vcc3-tms/06_xuat_ben_vhx.png",
        title: "Bấm XUẤT BẾN (Check-out) để di chuyển sang điểm tiếp theo",
        annotations: [
          { num: 1, text: "Hoàn tất nhận hàng tại VHX: Bấm nút XUẤT BẾN (Check-out ra điểm) để di chuyển sang điểm tiếp theo." }
        ]
      },
      {
        src: "media/images/driver-vcc3-tms/07_diem_danh_bcvh.png",
        title: "Đến điểm giao hàng (BCVH): Bấm ĐIỂM DANH (Check-in)",
        annotations: [
          { num: 1, text: "Đến điểm giao hàng (VD: BCVH — BCP Cư Mgar): Chọn điểm dừng: Bấm ĐIỂM DANH (Check-in vào điểm)." }
        ]
      },
      {
        src: "media/images/driver-vcc3-tms/08_cua_giao_nhan.png",
        title: "Bấm chọn Cửa giao/nhận 1 trong mục Vận hành bến",
        annotations: [
          { num: 1, text: "Tại mục Vận hành bến: Bấm chọn Cửa giao/nhận 1 để thực hiện thủ tục bàn giao tại bến." }
        ]
      },
      {
        src: "media/images/driver-vcc3-tms/09_vao_ben_ky_roi.png",
        title: "Thực hiện lần lượt: Vào bến → Ký xác nhận điện tử → Rời bến",
        annotations: [
          { num: 1, text: "Trong màn hình Cửa giao/nhận 1: Ký xác nhận điện tử trên màn hình" },
          { num: 2, text: "Thực hiện lần lượt 3 bước: Vào bến → Ký → Rời bến." }
        ]
      },
      {
        src: "media/images/driver-vcc3-tms/10_xuat_ben_bcvh.png",
        title: "Quay lại màn hình điểm dừng → Bấm XUẤT BẾN để hoàn tất bàn giao",
        annotations: [
          { num: 1, text: "Quay lại màn hình Điểm dừng (đã tích xanh đủ Vào bến / Ký / Rời bến): Bấm XUẤT BẾN để hoàn tất bàn giao hàng tại BCVH." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/driver-vcc3-tms.mp4", title: "Video hướng dẫn: Đến điểm, giao nhận, rời điểm" }
    ]
  },
  "bcvh-audit-bag": {
    images: [
      {
        src: "media/images/bcvh-audit-bag/01_quet_so_bao.png",
        title: "Mở Kiểm tra túi lớn (SCS) → Quét hoặc nhập số bao (mã túi lớn)",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét (SCS) → Tồn kho → Kiểm tra túi lớn: Quét hoặc nhập số bao (mã túi lớn) cần đối kiểm." }
        ]
      },
      {
        src: "media/images/bcvh-audit-bag/02_ds_kien_trong_bao.png",
        title: "Xem danh sách Chi tiết kiện con trong bao và bắt đầu quét từng kiện",
        annotations: [
          { num: 1, text: "Quét mã kiện con trong bao" },
          { num: 2, text: "Theo dõi danh sách Chi tiết kiện con trong bao (hiển thị trạng thái Chưa quét / Xác minh đúng)." }
        ]
      },
      {
        src: "media/images/bcvh-audit-bag/03_quet_xac_minh.png",
        title: "Quét đủ kiện con chuyển trạng thái Xác minh đúng → Bấm Hoàn tất kiểm tra",
        annotations: [
          { num: 1, text: "Quét đủ các mã kiện con chuyển xanh Xác minh đúng" },
          { num: 2, text: "Bấm nút Hoàn tất kiểm tra ở góc dưới phải." }
        ]
      },
      {
        src: "media/images/bcvh-audit-bag/04_xac_nhan_hoan_tat.png",
        title: "Kiểm tra số liệu trên hộp thoại Xác nhận hoàn tất kiểm tra → Bấm Có, hoàn tất",
        annotations: [
          { num: 1, text: "Trong hộp thoại Xác nhận hoàn tất kiểm tra: Kiểm tra tổng đã quét / kiện trong danh sách" },
          { num: 2, text: "Bấm Có, hoàn tất." }
        ]
      },
      {
        src: "media/images/bcvh-audit-bag/05_hoan_tat.png",
        title: "Hệ thống báo Kiểm tra hoàn tất → Bấm Xác nhận để quét túi tiếp theo",
        annotations: [
          { num: 1, text: "Hệ thống thông báo Kiểm tra hoàn tất — bấm Xác nhận và tiếp tục quét túi lớn tiếp theo." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-audit-bag.mp4", title: "Video hướng dẫn: Đối kiểm bưu gửi trong túi" }
    ]
  },
  "bcvh-create-vcc2-trip": {
    images: [
      {
        src: "media/images/bcvh-create-vcc2-trip/01_menu_tms.png",
        title: "Chọn phân hệ TMS → Điều phối vận tải → Điều phối chuyến Bưu chính",
        annotations: [
          { num: 1, text: "Chọn phân hệ TMS" },
          { num: 2, text: "Vào menu Điều phối vận tải" },
          { num: 3, text: "Chọn Điều phối chuyến Bưu chính." }
        ]
      },
      {
        src: "media/images/bcvh-create-vcc2-trip/02_tao_chuyen_btn.png",
        title: "Bấm nút Tạo chuyến tăng cường trên màn hình Điều phối chuyến Bưu chính",
        annotations: [
          { num: 1, text: "Trên màn hình Điều phối chuyến Bưu chính: Bấm nút Tạo chuyến tăng cường." }
        ]
      },
      {
        src: "media/images/bcvh-create-vcc2-trip/03_thong_tin_chung.png",
        title: "Thông tin chung: Chọn Phương thức vận chuyển và Nhà vận chuyển",
        annotations: [
          { num: 1, text: "Mục Thông tin chung: Chọn Phương thức vận chuyển (Đường bộ - Tuyến...)" },
          { num: 2, text: "Chọn Nhà vận chuyển (VD: DLK - ĐỘI XE TẢI...)." }
        ]
      },
      {
        src: "media/images/bcvh-create-vcc2-trip/04_thong_tin_xe.png",
        title: "Thông tin xe: Chọn Loại phương tiện (VD: DLK - Xe tải 0.65 tấn)",
        annotations: [
          { num: 1, text: "Mục Thông tin xe: Chọn Loại phương tiện phù hợp (VD: DLK - Xe tải 0.65 tấn)." }
        ]
      },
      {
        src: "media/images/bcvh-create-vcc2-trip/05_tuyen_duong.png",
        title: "Tuyến đường: Tìm và chọn Tên tuyến xe VCC2 (BCVH → KTC1)",
        annotations: [
          { num: 1, text: "Mục Tuyến đường: Tìm và chọn Tên tuyến xe VCC2 (VD: DLK - Buôn Ma Thuột - Cư MGar...)." }
        ]
      },
      {
        src: "media/images/bcvh-create-vcc2-trip/06_thoi_gian_gui.png",
        title: "Chọn thời gian khởi hành, kiểm tra điểm dừng → Bấm Gửi → Đồng ý",
        annotations: [
          { num: 1, text: "Chọn thời gian khởi hành & kiểm tra Điểm xuất phát / Điểm dừng / Điểm đến" },
          { num: 2, text: "Bấm nút Gửi → Đồng ý xác nhận." }
        ]
      },
      {
        src: "media/images/bcvh-create-vcc2-trip/07_gan_xe_tai_xe.png",
        title: "Sửa tài xế/phương tiện: Chọn Biển số xe & Tài xế → Bấm Gửi",
        annotations: [
          { num: 1, text: "Tab Chờ xác nhận → Bấm Thêm → Sửa tài xế/phương tiện: Chọn Biển số xe" },
          { num: 2, text: "Chọn Tài xế" },
          { num: 3, text: "Bấm nút Gửi." }
        ]
      },
      {
        src: "media/images/bcvh-create-vcc2-trip/08_xac_nhan_lenh.png",
        title: "Tích chọn đơn vận chuyển → Bấm Xác nhận để phát lệnh điều xe VCC2",
        annotations: [
          { num: 1, text: "Quay lại bảng Danh sách đơn vận chuyển (tab Chờ xác nhận): Tích chọn đơn vận chuyển vừa gán xe/tài xế" },
          { num: 2, text: "Bấm nút Xác nhận để phát lệnh VCC2." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-create-vcc2-trip.mp4", title: "Video hướng dẫn: Tạo chuyến tăng cường VCC2" }
    ]
  },
  "ktc1-receive-vcc2": {
    images: [
      {
        src: "media/images/ktc1-receive-vcc2/01_chon_nhap_kho.png",
        title: "Trên Bàn làm việc quét (SCS) tại KTC1: Mục Nhập kho → Chọn Nhập kho",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét (SCS) tại KTC1: Tại mục Nhập kho: Chọn Nhập kho." }
        ]
      },
      {
        src: "media/images/ktc1-receive-vcc2/02_man_hinh_nhap.png",
        title: "Mở phiếu nhập kho theo số Trip VCC2 và chuẩn bị quét từng kiện/túi",
        annotations: [
          { num: 1, text: "Quét mã Kiện/Túi lớn/Container sau khi chọn số Trip VCC2" },
          { num: 2, text: "Theo dõi Số kiện kế hoạch / Số kiện đã nhận / Tiến độ nhận." }
        ]
      },
      {
        src: "media/images/ktc1-receive-vcc2/03_quet_kien_nhap.png",
        title: "Quét từng mã kiện hàng / túi lớn từ xe VCC2 và theo dõi tiến độ nhận",
        annotations: [
          { num: 1, text: "Tiếp tục quét từng mã kiện hàng / túi lớn từ xe VCC2" },
          { num: 2, text: "Tiến độ nhận tự động cập nhật (25%, 50%, 75%...)." }
        ]
      },
      {
        src: "media/images/ktc1-receive-vcc2/04_hoan_tat_nhap.png",
        title: "Khi tiến độ đạt 100% → Bấm nút Hoàn tất phiếu nhập kho",
        annotations: [
          { num: 1, text: "Khi Tiến độ nhận đạt 100% (đủ toàn bộ số kiện)" },
          { num: 2, text: "Bấm nút Hoàn tất phiếu nhập kho." }
        ]
      },
      {
        src: "media/images/ktc1-receive-vcc2/05_hoan_thanh.png",
        title: "Hệ thống thông báo Đã hoàn tất phiếu nhập kho tại KTC1",
        annotations: [
          { num: 1, text: "Hệ thống thông báo Đã hoàn tất phiếu nhập kho tại KTC1." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/ktc1-receive-vcc2.mp4", title: "Video hướng dẫn: Nhận hàng từ xe VCC2" }
    ]
  },
  "driver-vcc2-tms": {
    images: [
      {
        src: "media/images/driver-vcc2-tms/01_bat_dau.png",
        title: "Mở App TMS Lái xe → Kiểm tra chuyến VCC2 (BCVH → KTC1) → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Mở App TMS Lái xe: Kiểm tra thông tin chuyến VCC2 (Mã chuyến, điểm lấy hàng BCVH → điểm dỡ hàng KTC1)" },
          { num: 2, text: "Bấm nút Bắt đầu." }
        ]
      },
      {
        src: "media/images/driver-vcc2-tms/02_xac_nhan_ban_giao.png",
        title: "Điểm danh tại BCVH → Sau khi chất xếp xong, bấm Xác nhận bàn giao",
        annotations: [
          { num: 1, text: "Đến BCVH (VD: BCP Cư Mgar): Bấm ĐIỂM DANH (Check-in) → Sau khi BCVH chất xếp hàng lên xe xong,: bấm nút Xác nhận bàn giao." }
        ]
      },
      {
        src: "media/images/driver-vcc2-tms/03_chup_anh_niemphong.png",
        title: "Chụp/tải ảnh niêm phong xe → Bấm Xác nhận",
        annotations: [
          { num: 1, text: "Trong cửa sổ Xác nhận bàn giao: Chụp/tải ảnh niêm phong xe" },
          { num: 2, text: "Bấm Xác nhận." }
        ]
      },
      {
        src: "media/images/driver-vcc2-tms/04_xuat_ben_bcvh.png",
        title: "Bấm XUẤT BẾN tại BCVH để di chuyển đến KTC1",
        annotations: [
          { num: 1, text: "Hoàn tất nhận hàng tại BCVH: Bấm nút XUẤT BẾN để di chuyển lên KTC1." }
        ]
      },
      {
        src: "media/images/driver-vcc2-tms/05_diem_danh_ktc1.png",
        title: "Đến KTC1 → Bấm ĐIỂM DANH (Check-in)",
        annotations: [
          { num: 1, text: "Đến KTC1 (VD: KTC1 Đắk Lắk): Chọn điểm dừng: Bấm nút ĐIỂM DANH (Check-in)." }
        ]
      },
      {
        src: "media/images/driver-vcc2-tms/06_vao_ben_ky_roi.png",
        title: "Tại Cửa giao/nhận: Thực hiện lần lượt Vào bến → Ký → Rời bến",
        annotations: [
          { num: 1, text: "Tại Cửa giao/nhận của KTC1: Ký xác nhận điện tử trên màn hình" },
          { num: 2, text: "Thực hiện lần lượt 3 bước: Vào bến → Ký → Rời bến." }
        ]
      },
      {
        src: "media/images/driver-vcc2-tms/07_xuat_ben_ktc1.png",
        title: "Quay lại màn hình điểm dừng → Bấm XUẤT BẾN hoàn tất chuyến VCC2",
        annotations: [
          { num: 1, text: "Quay lại màn hình Điểm dừng (đã tích xanh đủ Vào bến / Ký / Rời bến): Bấm nút XUẤT BẾN để hoàn tất chuyến VCC2." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/driver-vcc2-tms.mp4", title: "Video hướng dẫn: Đến điểm, giao nhận, rời điểm" }
    ]
  },
  "bcvh-receive-delivery": {
    images: [
      {
        src: "media/images/bcvh-receive-delivery/01_tao_nhiem_vu.png",
        title: "Vào Nhập kho (không có mã chuyến) trên SCS → Bấm + Tạo nhiệm vụ nhập kho mới",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét (SCS) tại BCVH Phát → Nhập kho (không có mã chuyến): Bấm nút + Tạo nhiệm vụ nhập kho mới." }
        ]
      },
      {
        src: "media/images/bcvh-receive-delivery/02_quet_hoan_tat.png",
        title: "Quét mã vận đơn / kiện hàng nhận về bưu cục phát → Bấm Hoàn tất nhập kho",
        annotations: [
          { num: 1, text: "Quét mã vận đơn / kiện hàng nhận về bưu cục phát (hệ thống báo Quét thành công)" },
          { num: 2, text: "Bấm nút Hoàn tất nhập kho." }
        ]
      },
      {
        src: "media/images/bcvh-receive-delivery/03_hoan_thanh.png",
        title: "Hệ thống thông báo Hoàn tất nhập kho về bưu cục phát",
        annotations: [
          { num: 1, text: "Hệ thống thông báo Hoàn tất nhập kho — hàng đã sẵn sàng đưa lên ô kệ bưu tá." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-receive-delivery.mp4", title: "Video hướng dẫn: Nhận hàng từ xe VCC2 (Nhận hàng phát)" }
    ]
  },
  "bcvh-sort-shelf": {
    images: [
      {
        src: "media/images/bcvh-sort-shelf/01_chon_xep_ke.png",
        title: "Trên Bàn làm việc quét (SCS): Mục Tồn kho → Chọn Xếp hàng lên kệ",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét (SCS): Tại mục Tồn kho: Chọn Xếp hàng lên kệ." }
        ]
      },
      {
        src: "media/images/bcvh-sort-shelf/02_quet_chon_o.png",
        title: "Quét mã vận đơn cần chia tuyến phát → Bấm nút Chọn ô",
        annotations: [
          { num: 1, text: "Quét mã vận đơn các bưu gửi cần sắp xếp lên ô bưu tá" },
          { num: 2, text: "Bấm nút Chọn ô ở góc dưới phải." }
        ]
      },
      {
        src: "media/images/bcvh-sort-shelf/03_dua_vao_o.png",
        title: "Chọn đúng Ô / tuyến bưu tá (VD: Ô 1) → Bấm Đưa hàng vào vị trí ô này",
        annotations: [
          { num: 1, text: "Tại mục Ô khả dụng: Kiểm tra đúng ô/kệ tuyến phát (VD: Ô 1)" },
          { num: 2, text: "Bấm Đưa hàng vào vị trí ô này." }
        ]
      },
      {
        src: "media/images/bcvh-sort-shelf/04_hoan_thanh.png",
        title: "Hệ thống thông báo Đưa hàng vào vị trí thành công",
        annotations: [
          { num: 1, text: "Hệ thống thông báo Đưa hàng vào vị trí thành công (hiển thị Mã ô, Mã kệ và Số thành công)." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-sort-shelf.mp4", title: "Video hướng dẫn: Xếp hàng lên kệ (Phân hàng cho bưu tá)" }
    ]
  },
  "bcvh-handle-return": {
    images: [
      {
        src: "media/images/bcvh-handle-return/01_menu.png",
        title: "Chọn phân hệ FMLM → Menu trái Quản lý ngoại lệ",
        annotations: [
          { num: 1, text: "Chọn phân hệ FMLM" },
          { num: 2, text: "Tại menu bên trái chọn Quản lý ngoại lệ." }
        ]
      },
      {
        src: "media/images/bcvh-handle-return/02_chon_xu_ly.png",
        title: "Tìm vận đơn phát không thành công → Bấm Xử lý",
        annotations: [
          { num: 1, text: "Trong Quản lý ngoại lệ: Tìm theo Mã vận đơn (VD: CP630005060VN, TỪ CHỐI NHẬN HÀNG)" },
          { num: 2, text: "Bấm Xử lý tại cột Thao tác." }
        ]
      },
      {
        src: "media/images/bcvh-handle-return/03_phuong_an.png",
        title: "Chọn Handle Type: Process → Tạo đơn chiều về → Hoàn trả toàn bộ cho người gửi",
        annotations: [
          { num: 1, text: "Trong cửa sổ Xử lý ngoại lệ (Processing Form): Chọn Handle Type là Process" },
          { num: 2, text: "Nhóm phương án xử lý: Tạo đơn chiều về" },
          { num: 3, text: "Phương án xử lý: Hoàn trả toàn bộ cho người gửi (hoặc Hoàn trả về bưu cục gốc)." }
        ]
      },
      {
        src: "media/images/bcvh-handle-return/04_remark_submit.png",
        title: "Nhập Remark (ghi chú) → Bấm nút Submit",
        annotations: [
          { num: 1, text: "Nhập Remark (ghi chú, VD: Từ chối nhận. Chuyển hoàn cho SDR)" },
          { num: 2, text: "Bấm nút Submit." }
        ]
      },
      {
        src: "media/images/bcvh-handle-return/05_mo_don_hoan.png",
        title: "Bấm vào Mã đơn hàng liên quan (đơn hoàn mới sinh) để mở chi tiết",
        annotations: [
          { num: 1, text: "Hệ thống tự động sinh đơn chiều về: Bấm vào Mã đơn hàng liên quan (VD: VNPE26120700000115) để mở chi tiết đơn hoàn." }
        ]
      },
      {
        src: "media/images/bcvh-handle-return/06_copy_shbg_hoan.png",
        title: "Copy Mã vận đơn mới của đơn chuyển hoàn (VD: CP620004056VN)",
        annotations: [
          { num: 1, text: "Trong Chi tiết đơn hàng (mục Kiện hàng 1): Lấy/copy Mã vận đơn mới của đơn chuyển hoàn (VD: CP620004056VN)." }
        ]
      },
      {
        src: "media/images/bcvh-handle-return/07_chon_dong_tui.png",
        title: "Chuyển sang Bàn làm việc quét (SCS) → Tồn kho → Đóng túi nhiều cấp",
        annotations: [
          { num: 1, text: "Chuyển sang Bàn làm việc quét (SCS) → mục Tồn kho: Chọn Đóng túi nhiều cấp (thiết lập trạm làm việc & bấm Bắt đầu đóng bao)." }
        ]
      },
      {
        src: "media/images/bcvh-handle-return/08_quet_dong_tui.png",
        title: "Quét Mã vận đơn hoàn mới vào ô CHUTE-001 → Bấm Đóng → Xác nhận đóng",
        annotations: [
          { num: 1, text: "Quét/nhập Mã vận đơn hoàn mới (CP620004056VN)" },
          { num: 2, text: "Hệ thống chia vào ô CHUTE-001 (hướng KTC1 Đắk Lắk) → Bấm Đóng tại ô chia → Xác nhận đóng." }
        ]
      },
      {
        src: "media/images/bcvh-handle-return/09_in_nhan_ket_thuc.png",
        title: "Mở ô CHUTE-001 bấm In nhãn túi → Bấm Kết thúc tác vụ phân loại",
        annotations: [
          { num: 1, text: "Mở ô CHUTE-001 vừa đóng: Bấm In nhãn túi để dán lên túi chuyển hoàn" },
          { num: 2, text: "Bấm Kết thúc tác vụ phân loại." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-handle-return.mp4", title: "Video hướng dẫn: Xử lý chuyển hoàn" }
    ]
  },
  "scs-bagging": {
    images: [
      {
        src: "media/images/scs-bagging/01_chon_dong_tui.png",
        title: "Trên Bàn làm việc quét (SCS): Mục Tồn kho → Chọn Đóng túi nhiều cấp",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét (SCS): Tại mục Tồn kho: Chọn Đóng túi nhiều cấp." }
        ]
      },
      {
        src: "media/images/scs-bagging/02_thiet_lap_bao.png",
        title: "Chọn Trạm làm việc, Loại bao lớn (Túi lớn), Quy cách → Bấm Bắt đầu đóng bao",
        annotations: [
          { num: 1, text: "Trong màn hình Đóng túi nhiều cấp — Thiết lập: Chọn Trạm làm việc" },
          { num: 2, text: "Chọn Loại bao lớn (Túi lớn)" },
          { num: 3, text: "Chọn Quy cách túi" },
          { num: 4, text: "Bấm Bắt đầu đóng bao." }
        ]
      },
      {
        src: "media/images/scs-bagging/03_quet_kien_vao_o.png",
        title: "Quét mã bưu kiện phân vào ô hướng đi → Bấm nút Đóng tại ô chia khi đủ kiện",
        annotations: [
          { num: 1, text: "Quét từng mã bưu kiện cần đóng túi" },
          { num: 2, text: "Hệ thống tự động chia vào ô hướng đi (VD: CHUTE-001). Khi quét đủ kiện trong túi, bấm nút Đóng tại ô chia." }
        ]
      },
      {
        src: "media/images/scs-bagging/04_dong_bao.png",
        title: "Xác nhận đầy và đóng: Quét nhãn bao in sẵn (tùy chọn) → Bấm Xác nhận đóng",
        annotations: [
          { num: 1, text: "Trong cửa sổ Xác nhận đầy và đóng: Quét nhãn bao in sẵn (tùy chọn, bỏ qua sẽ dùng mã hệ thống)" },
          { num: 2, text: "Bấm Xác nhận đóng." }
        ]
      },
      {
        src: "media/images/scs-bagging/05_in_nhan_tui.png",
        title: "Mở ô CHUTE-001 xem mã túi lớn (Đã đóng gói) → Bấm In nhãn túi",
        annotations: [
          { num: 1, text: "Bấm vào ô CHUTE-001 vừa đóng: Kiểm tra Số túi lớn (trạng thái Đã đóng gói)" },
          { num: 2, text: "Bấm In nhãn túi để in dán lên túi (hoặc bấm Xem bưu kiện để đối chiếu)." }
        ]
      },
      {
        src: "media/images/scs-bagging/06_ket_thuc.png",
        title: "Bấm Kết thúc tác vụ phân loại ở góc dưới phải để hoàn tất ca đóng túi",
        annotations: [
          { num: 1, text: "Sau khi hoàn tất đóng các túi: Bấm nút Kết thúc tác vụ phân loại ở góc dưới phải." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/scs-bagging.mp4", title: "Video hướng dẫn: Đóng bưu gửi vào túi" }
    ]
  },
  "ktc1-bagging": {
    images: [
      {
        src: "media/images/ktc1-bagging/01_chon_dong_tui.png",
        title: "Trên Bàn làm việc quét (SCS) tại KTC1: Mục Tồn kho → Chọn Đóng túi nhiều cấp",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét (SCS) tại KTC1: Tại mục Tồn kho: Chọn Đóng túi nhiều cấp." }
        ]
      },
      {
        src: "media/images/ktc1-bagging/02_thiet_lap.png",
        title: "Chọn Trạm làm việc (Bàn chia túi NT), Loại bao lớn, Quy cách → Bắt đầu đóng bao",
        annotations: [
          { num: 1, text: "Trong màn hình Đóng túi nhiều cấp — Thiết lập: Chọn Trạm làm việc (VD: DLKK001-SW-001 Bàn chia túi NT)" },
          { num: 2, text: "Chọn Loại bao lớn (Túi lớn)" },
          { num: 3, text: "Chọn Quy cách" },
          { num: 4, text: "Bấm Bắt đầu đóng bao." }
        ]
      },
      {
        src: "media/images/ktc1-bagging/03_quet_chia_o.png",
        title: "Quét mã kiện phân vào các ô hướng đi (CHUTE) → Bấm Đóng tại từng ô chia",
        annotations: [
          { num: 1, text: "Quét/nhập từng mã bưu kiện — hệ thống tự động chia vào các ô hướng đi (CHUTE-004, CHUTE-005, CHUTE-006...)" },
          { num: 2, text: "Khi quét đủ kiện trong từng ô, bấm nút Đóng tại ô chia tương ứng." }
        ]
      },
      {
        src: "media/images/ktc1-bagging/04_xac_nhan_dong.png",
        title: "Xác nhận đầy và đóng: Quét nhãn bao in sẵn (tùy chọn) → Bấm Xác nhận đóng",
        annotations: [
          { num: 1, text: "Trong cửa sổ Xác nhận đầy và đóng: Quét nhãn bao in sẵn (tùy chọn, bỏ qua sẽ dùng mã hệ thống)" },
          { num: 2, text: "Bấm Xác nhận đóng." }
        ]
      },
      {
        src: "media/images/ktc1-bagging/05_in_nhan_tui.png",
        title: "Mở từng ô đã đóng kiểm tra Số túi lớn → Bấm In nhãn túi",
        annotations: [
          { num: 1, text: "Mở từng ô chia vừa đóng (VD: Ô CHUTE-006): Kiểm tra Số túi lớn (trạng thái Đã đóng gói)" },
          { num: 2, text: "Bấm In nhãn túi để in dán lên túi (lặp lại cho các ô còn lại)." }
        ]
      },
      {
        src: "media/images/ktc1-bagging/06_ket_thuc.png",
        title: "Bấm Kết thúc tác vụ phân loại → Xác nhận kết thúc",
        annotations: [
          { num: 1, text: "Sau khi đóng & in nhãn xong tất cả các túi: Bấm Kết thúc tác vụ phân loại ở góc dưới phải" },
          { num: 2, text: "Bấm Xác nhận kết thúc." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/ktc1-bagging.mp4", title: "Video hướng dẫn: Đóng bưu gửi vào túi" }
    ]
  },
  "ktc1-adhoc-trip": {
    images: [
      {
        src: "media/images/ktc1-adhoc-trip/01_menu_tao_chuyen.png",
        title: "Chọn TMS → Điều phối vận tải → Điều phối chuyến Bưu chính → Tạo chuyến tăng cường",
        annotations: [
          { num: 1, text: "Chọn phân hệ TMS" },
          { num: 2, text: "Vào menu Điều phối vận tải → Điều phối chuyến Bưu chính" },
          { num: 3, text: "Bấm nút Tạo chuyến tăng cường." }
        ]
      },
      {
        src: "media/images/ktc1-adhoc-trip/02_thong_tin_chung.png",
        title: "Thông tin chung: Chọn Phương thức vận chuyển, Nhà vận chuyển và Phòng ban",
        annotations: [
          { num: 1, text: "Mục Thông tin chung: Chọn Phương thức vận chuyển (Đường bộ - Tuyến...)" },
          { num: 2, text: "Chọn Nhà vận chuyển (DLK - ĐỘI XE TẢI...)" },
          { num: 3, text: "Chọn Phòng ban." }
        ]
      },
      {
        src: "media/images/ktc1-adhoc-trip/03_thong_tin_xe.png",
        title: "Thông tin xe: Chọn Loại phương tiện phù hợp",
        annotations: [
          { num: 1, text: "Mục Thông tin xe: Chọn Loại phương tiện phù hợp (VD: DLK - Xe tải 1.6...)." }
        ]
      },
      {
        src: "media/images/ktc1-adhoc-trip/04_tuyen_duong.png",
        title: "Tuyến đường: Tìm và chọn Tên tuyến xe cần điều phối",
        annotations: [
          { num: 1, text: "Mục Tuyến đường: Tìm và chọn Tên tuyến xe (VD: DLK - Buôn Ma Thuột - Ea Súp - Chuyến 1 - đi)." }
        ]
      },
      {
        src: "media/images/ktc1-adhoc-trip/05_thoi_gian_gui.png",
        title: "Chọn Thời gian khởi hành, kiểm tra điểm dừng → Bấm Gửi → Đồng ý",
        annotations: [
          { num: 1, text: "Chọn Thời gian khởi hành & kiểm tra Điểm xuất phát / Điểm dừng / Điểm đến" },
          { num: 2, text: "Bấm Gửi (→ hộp thoại xác nhận bấm Đồng ý)." }
        ]
      },
      {
        src: "media/images/ktc1-adhoc-trip/06_sua_xe_tai_xe.png",
        title: "Tại Danh sách đơn vận chuyển (Chờ xác nhận) → Bấm Sửa",
        annotations: [
          { num: 1, text: "Tại Danh sách đơn vận chuyển (tab Chờ xác nhận): Bấm Sửa tại cột Thao tác để gán xe và tài xế." }
        ]
      },
      {
        src: "media/images/ktc1-adhoc-trip/07_gan_xe_tai_xe.png",
        title: "Chọn Biển số xe và Tài xế → Bấm Gửi",
        annotations: [
          { num: 1, text: "Trong cửa sổ Sửa tài xế/phương tiện: Chọn Biển số xe (VD: 29C-676.98)" },
          { num: 2, text: "Chọn Tài xế" },
          { num: 3, text: "Bấm Gửi." }
        ]
      },
      {
        src: "media/images/ktc1-adhoc-trip/08_xac_nhan_lenh.png",
        title: "Tích chọn đơn vận chuyển → Bấm Xác nhận để phát lệnh điều xe",
        annotations: [
          { num: 1, text: "Quay lại bảng Danh sách đơn vận chuyển: Tích chọn đơn vận chuyển vừa gán xe/tài xế" },
          { num: 2, text: "Bấm Xác nhận để phát lệnh điều xe." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/ktc1-adhoc-trip.mp4", title: "Video hướng dẫn: Tạo chuyến VCC2 tăng cường" }
    ]
  },
  "ktc1-handover-vehicle": {
    images: [
      {
        src: "media/images/ktc1-handover-vehicle/01_chon_van_don.png",
        title: "Xuất kho → Chất xếp: Quét số Trip hoặc chọn vận đơn chuyến xe đã đăng ký",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét (SCS) → Xuất kho → Chất xếp: Quét số Trip hoặc chọn vận đơn chuyến xe đã đăng ký (trạng thái Chờ xếp hàng)." }
        ]
      },
      {
        src: "media/images/ktc1-handover-vehicle/02_quet_hang.png",
        title: "Quét mã túi lớn / kiện hàng lên xe & kiểm tra Chi tiết đã xếp hàng",
        annotations: [
          { num: 1, text: "Quét/nhập từng mã bưu kiện, túi lớn hoặc lồng xe giao lên xe" },
          { num: 2, text: "Kiểm tra danh sách Chi tiết đã xếp hàng và số lượng Túi lớn / Tổng cộng." }
        ]
      },
      {
        src: "media/images/ktc1-handover-vehicle/03_bam_xe_day.png",
        title: "Sau khi quét đủ hàng lên xe → Bấm nút Xe đầy ở góc dưới phải",
        annotations: [
          { num: 1, text: "Sau khi quét đủ toàn bộ túi/kiện lên xe: Bấm nút Xe đầy màu cam ở góc dưới phải." }
        ]
      },
      {
        src: "media/images/ktc1-handover-vehicle/04_xac_nhan_xe_day.png",
        title: "Kiểm tra thông tin chuyến → Bấm Xác nhận xe đầy, in phiếu bàn giao",
        annotations: [
          { num: 1, text: "Trong cửa sổ Xác nhận xe đầy: Kiểm tra Phiếu giao nhận, Số lệnh vận chuyển, Biển số xe, số lượng đã xếp: Bấm Xác nhận xe đầy, in phiếu bàn giao." }
        ]
      },
      {
        src: "media/images/ktc1-handover-vehicle/05_hoan_thanh.png",
        title: "Xác nhận xe đầy hoàn thành (In lại phiếu hoặc Bắt đầu nhiệm vụ mới)",
        annotations: [
          { num: 1, text: "Hệ thống thông báo Xác nhận xe đầy hoàn thành" },
          { num: 2, text: "Có thể bấm In lại phiếu hoặc Bắt đầu nhiệm vụ mới." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/ktc1-handover-vehicle.mp4", title: "Video hướng dẫn: Giao túi/kiện cho xe VCC2" }
    ]
  },
  "bttg-1": {
    images: [
      {
        src: "media/images/bt-pickup-with-order/01_bat_dau.png",
        title: "Tab Công việc → Lấy hàng → Chọn nhiệm vụ có đơn hàng → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Mở Postman App → Tab Công việc: Chọn mục Lấy hàng → Tìm nhiệm vụ thu gom có đơn hàng (VD: CP630007026VN)" },
          { num: 2, text: "Bấm Bắt đầu (chọn Có xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-pickup-with-order/02_chon_in_van_don.png",
        title: "Nếu KH chưa in vận đơn: Bấm nút ... → Chọn In hàng loạt",
        annotations: [
          { num: 1, text: "Trường hợp KH chưa in vận đơn: Bấm nút ... bên trái nút Xác nhận tất cả: Chọn In hàng loạt." }
        ]
      },
      {
        src: "media/images/bt-pickup-with-order/03_in_van_don.png",
        title: "Tích chọn mã vận đơn cần in → Bấm In vận đơn & chọn máy in",
        annotations: [
          { num: 1, text: "Trên màn hình IN HÀNG LOẠT: Tích chọn mã vận đơn cần in (hoặc tích Tất cả)" },
          { num: 2, text: "Bấm In vận đơn và chọn máy in để in nhãn dán lên bưu gửi." }
        ]
      },
      {
        src: "media/images/bt-pickup-with-order/04_quet_va_ky.png",
        title: "Chi tiết nhiệm vụ: Bấm Quét đối kiểm số hiệu → Bấm Ký",
        annotations: [
          { num: 1, text: "Mở CHI TIẾT NHIỆM VỤ: Bấm Quét để quét số hiệu mã vận đơn đối kiểm bưu gửi" },
          { num: 2, text: "Sau khi quét đối kiểm xong bấm Ký (hoặc Xác nhận tất cả) để lấy chữ ký giao nhận." }
        ]
      },
      {
        src: "media/images/bt-pickup-with-order/05_cham_de_ky.png",
        title: "Kiểm tra Thông tin người ký → Bấm Chạm để ký (Biên nhận)",
        annotations: [
          { num: 1, text: "Trên màn hình CONFIRM: Kiểm tra thông tin người ký (Người ký, Quan hệ với người gửi)" },
          { num: 2, text: "Tại mục Biên nhận bấm Chạm để ký để khách hàng ký giao hàng." }
        ]
      },
      {
        src: "media/images/bt-pickup-with-order/06_ky_xac_nhan.png",
        title: "Khách hàng ký giao trên ứng dụng → Bấm Xác nhận ở góc trên phải",
        annotations: [
          { num: 1, text: "Trên màn hình KÝ: Khách hàng ký trực tiếp trên ứng dụng: Bấm Xác nhận ở góc trên phải." }
        ]
      },
      {
        src: "media/images/bt-pickup-with-order/07_chup_anh_giao_nhan.png",
        title: "Tại mục Sender Photo bấm + Tải lên để chụp hình giao nhận",
        annotations: [
          { num: 1, text: "Quay lại màn hình CONFIRM (đã có chữ ký): Tại mục Sender Photo * bấm + Tải lên để chụp hình giao nhận bưu gửi (sau đó bấm Xác nhận & Gửi)." }
        ]
      },
      {
        src: "media/images/bt-pickup-with-order/08_xac_nhan_hoan_tat.png",
        title: "Kiểm tra đủ chữ ký và ảnh giao nhận → Bấm nút Xác nhận",
        annotations: [
          { num: 1, text: "Kiểm tra đã có đủ chữ ký Biên nhận và ảnh giao nhận (Sender Photo): Bấm nút Xác nhận ở dưới cùng." }
        ]
      },
      {
        src: "media/images/bt-pickup-with-order/09_hoan_thanh.png",
        title: "Nhiệm vụ chuyển Completed & đơn hàng chuyển Collected — Hoàn tất",
        annotations: [
          { num: 1, text: "Hoàn tất thu gom: Trạng thái nhiệm vụ chuyển sang Completed" },
          { num: 2, text: "Trạng thái đơn hàng cập nhật Collected." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-pickup-with-order.mp4", title: "Video hướng dẫn: Thu gom đối với KH nhập App" }
    ]
  },
  "bttg-4": {
    images: [
      {
        src: "media/images/bt-pickup-no-order-qty/01_bat_dau.png",
        title: "Vào Công việc → Lấy hàng → Chọn tin thu gom không có đơn hàng → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Mở Postman App → Tab Công việc: Chọn mục Lấy hàng → Tìm nhiệm vụ không có đơn hàng (VD: P26120500000044)" },
          { num: 2, text: "Bấm Bắt đầu (chọn Có xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-pickup-no-order-qty/02_xac_nhan_tat_ca.png",
        title: "Chi tiết nhiệm vụ (Không có đơn hàng) → Bấm Xác nhận tất cả",
        annotations: [
          { num: 1, text: "Tại màn hình CHI TIẾT NHIỆM VỤ (hiển thị Không có đơn hàng): Bấm nút Xác nhận tất cả ở dưới cùng." }
        ]
      },
      {
        src: "media/images/bt-pickup-no-order-qty/03_nhap_so_luong.png",
        title: "Nhập số bưu gửi thực tế, tên Người ký và Quan hệ với người gửi",
        annotations: [
          { num: 1, text: "Màn hình CONFIRM: Nhập số bưu gửi * thực tế thu gom (dùng nút - / +, VD: 6)" },
          { num: 2, text: "Nhập tên Người ký * & chọn Quan hệ với người gửi *." }
        ]
      },
      {
        src: "media/images/bt-pickup-no-order-qty/04_cham_de_ky.png",
        title: "Bấm Chạm để ký (Biên nhận) và + Tải lên (Ảnh người gửi)",
        annotations: [
          { num: 1, text: "Kéo xuống dưới: Tại mục Biên nhận bấm Chạm để ký (lấy chữ ký khách hàng)" },
          { num: 2, text: "Tại mục Ảnh người gửi * bấm + Tải lên để chụp ảnh." }
        ]
      },
      {
        src: "media/images/bt-pickup-no-order-qty/05_ky_xac_nhan.png",
        title: "Khách hàng ký trên ứng dụng → Bấm Xác nhận ở góc trên phải",
        annotations: [
          { num: 1, text: "Trên màn hình KÝ: Khách hàng ký trực tiếp trên điện thoại: Bấm Xác nhận ở góc trên phải." }
        ]
      },
      {
        src: "media/images/bt-pickup-no-order-qty/06_chup_anh.png",
        title: "Chụp ảnh bưu gửi/người gửi → Bấm Xác nhận & Gửi",
        annotations: [
          { num: 1, text: "Trên màn hình CHỤP ẢNH: Chụp ảnh bưu gửi/người gửi: Bấm Xác nhận & Gửi." }
        ]
      },
      {
        src: "media/images/bt-pickup-no-order-qty/07_xac_nhan.png",
        title: "Kiểm tra đủ chữ ký và ảnh người gửi → Bấm nút Xác nhận",
        annotations: [
          { num: 1, text: "Quay lại màn hình CONFIRM (đã có đủ chữ ký và ảnh người gửi): Bấm nút Xác nhận ở dưới cùng." }
        ]
      },
      {
        src: "media/images/bt-pickup-no-order-qty/08_hoan_thanh.png",
        title: "Trạng thái nhiệm vụ chuyển sang Completed",
        annotations: [
          { num: 1, text: "Hệ thống lưu thành công: Trạng thái nhiệm vụ chuyển sang Completed." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-pickup-no-order-qty.mp4", title: "Video hướng dẫn: Thu gom đối với KH không nhập App (nhập số lượng)" }
    ]
  },
  "bttg-self-create": {
    images: [
      {
        src: "media/images/bt-pickup-self-create/01_bam_them.png",
        title: "Mở nhiệm vụ thu gom không có đơn hàng → Bấm nút Thêm ở góc trên phải",
        annotations: [
          { num: 1, text: "Mở nhiệm vụ thu gom không có đơn hàng (In Progress): Bấm nút Thêm ở góc trên phải để tạo đơn hàng mới." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/02_tao_don_nguoi_nhan.png",
        title: "Màn hình Tạo đơn hàng → Bấm mục Người nhận để điền thông tin",
        annotations: [
          { num: 1, text: "Trên màn hình Tạo đơn hàng (thông tin Người gửi tự động điền sẵn): Bấm vào mục Người nhận để nhập thông tin người nhận." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/03_nhap_nguoi_nhan.png",
        title: "Chọn Phương thức giao hàng, nhập Tên, SĐT & Địa chỉ người nhận → Bấm Xác nhận",
        annotations: [
          { num: 1, text: "Trong màn hình Người nhận: Chọn Phương thức giao hàng (Door Delivery), nhập Tên, Số điện thoại di động, Tỉnh/Phường(Xã) và Địa chỉ chi tiết (chọn trên bản đồ)" },
          { num: 2, text: "Bấm Xác nhận." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/04_them_buu_kien.png",
        title: "Bấm mục BƯU KIỆN & HÀNG HÓA (→ + Thêm bưu kiện)",
        annotations: [
          { num: 1, text: "Quay lại màn hình Tạo đơn hàng: Bấm vào mục BƯU KIỆN & HÀNG HÓA (sau đó bấm + Thêm bưu kiện)." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/05_nhap_buu_kien.png",
        title: "Nhập Trọng lượng (g), kích thước Dài/Rộng/Cao (cm) & Mô tả hàng hóa → Bấm Xác nhận",
        annotations: [
          { num: 1, text: "Trong màn hình Bưu kiện & Hàng hóa: Nhập Trọng lượng (g), kích thước Dài / Rộng / Cao (cm) và Mô tả hàng hóa" },
          { num: 2, text: "Bấm Xác nhận." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/06_chon_san_pham.png",
        title: "Chọn Sản phẩm chuyển phát phù hợp → Bấm Dịch vụ giá trị gia tăng (nếu có)",
        annotations: [
          { num: 1, text: "Tại mục SẢN PHẨM CHUYỂN PHÁT: Chọn sản phẩm chuyển phát phù hợp (VD: Chuyển phát Tiêu chuẩn TMĐT)" },
          { num: 2, text: "Bấm DỊCH VỤ GIÁ TRỊ GIA TĂNG (nếu đơn có COD hoặc dịch vụ GTGT khác)." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/07_dich_vu_gtgt.png",
        title: "Chọn dịch vụ GTGT (VD: Phát hàng thu tiền COD) & nhập số tiền → Xác nhận",
        annotations: [
          { num: 1, text: "Trong màn hình DỊCH VỤ GIÁ TRỊ GIA TĂNG: Bấm Thêm dịch vụ: Chọn dịch vụ GTGT (VD: Phát hàng thu tiền COD) và nhập số tiền COD → Bấm Xong → Xác nhận." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/08_gui_tao_don.png",
        title: "Kiểm tra Phí ước tính → Bấm nút Gửi để tạo đơn hàng",
        annotations: [
          { num: 1, text: "Kiểm tra lại thông tin đơn hàng và Phí ước tính: Bấm nút Gửi ở góc dưới phải để tạo đơn." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/09_thanh_toan_ky.png",
        title: "Đơn hàng mới tạo hiển thị → Bấm Thanh toán thu cước → Bấm Ký",
        annotations: [
          { num: 1, text: "Đơn hàng mới tạo hiển thị trên CHI TIẾT NHIỆM VỤ: Bấm Thanh toán để thu cước của khách hàng" },
          { num: 2, text: "Sau khi thanh toán thành công, bấm Ký để lấy chữ ký giao nhận." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/10_chon_pttt.png",
        title: "Chọn phương thức thanh toán VietQR hoặc Tiền mặt → Xác nhận thanh toán",
        annotations: [
          { num: 1, text: "Trên màn hình THANH TOÁN ONLINE: Chọn QR Ebanking (VietQR) hoặc" },
          { num: 2, text: "chọn Tiền mặt → Bấm Xác nhận thanh toán → Chọn Có." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/11_ky_va_chup_anh.png",
        title: "Lấy chữ ký Biên nhận & chụp ảnh giao nhận (Sender Photo) → Bấm Xác nhận",
        annotations: [
          { num: 1, text: "Trên màn hình CONFIRM: Cho khách hàng ký Biên nhận (Chạm để ký → Xác nhận) và chụp/tải ảnh giao nhận tại Sender Photo *: Kiểm tra đủ chữ ký & ảnh rồi bấm Xác nhận." }
        ]
      },
      {
        src: "media/images/bt-pickup-self-create/12_hoan_thanh.png",
        title: "Nhiệm vụ chuyển Completed & đơn hàng chuyển Collected — Hoàn tất",
        annotations: [
          { num: 1, text: "Hoàn tất lên đơn & thu gom: Trạng thái nhiệm vụ chuyển sang Completed" },
          { num: 2, text: "Trạng thái đơn hàng cập nhật Collected." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-pickup-self-create.mp4", title: "Video hướng dẫn: Lên đơn đối với tin thu gom KH không nhập App" }
    ]
  },
  "bcvh-dispatch-pickup": {
    images: [
      {
        src: "media/images/bcvh-dispatch-pickup/01_menu.png",
        title: "Chọn phân hệ FMLM → Menu trái Quản lý nhiệm vụ",
        annotations: [
          { num: 1, text: "Chọn phân hệ FMLM" },
          { num: 2, text: "Tại menu bên trái chọn Quản lý nhiệm vụ." }
        ]
      },
      {
        src: "media/images/bcvh-dispatch-pickup/02_filter.png",
        title: "Lọc Trạng thái nhiệm vụ: Chưa phân công → Bấm Tìm kiếm",
        annotations: [
          { num: 1, text: "Lọc Trạng thái nhiệm vụ chọn Chưa phân công" },
          { num: 2, text: "Bấm Tìm kiếm để hiển thị các nhiệm vụ thu gom chưa được phân công." }
        ]
      },
      {
        src: "media/images/bcvh-dispatch-pickup/03_reassign_btn.png",
        title: "Kiểm tra trạng thái Chưa được phân công → Bấm Phân công lại",
        annotations: [
          { num: 1, text: "Kéo bảng kiểm tra dòng nhiệm vụ: Trạng thái Chưa được phân công" },
          { num: 2, text: "Bấm Phân công lại tại cột Thao tác." }
        ]
      },
      {
        src: "media/images/bcvh-dispatch-pickup/04_select_bt.png",
        title: "Chọn Nhân viên giao hàng mới (Bưu tá thu gom) phụ trách",
        annotations: [
          { num: 1, text: "Trong cửa sổ Phân công lại nhiệm vụ: Chọn Nhân viên giao hàng mới phụ trách thu gom (VD: DLKV00GBTA01)." }
        ]
      },
      {
        src: "media/images/bcvh-dispatch-pickup/05_time_reason.png",
        title: "Chọn Thời gian bắt đầu dự kiến, nhập Lý do phân công lại → Bấm Xác nhận phân công lại",
        annotations: [
          { num: 1, text: "Chọn Thời gian bắt đầu dự kiến" },
          { num: 2, text: "Nhập Lý do phân công lại" },
          { num: 3, text: "Bấm nút Xác nhận phân công lại." }
        ]
      },
      {
        src: "media/images/bcvh-dispatch-pickup/06_confirm_ok.png",
        title: "Hộp thoại Xác nhận → Bấm Đồng ý để hoàn tất điều tin",
        annotations: [
          { num: 1, text: "Trong hộp thoại Xác nhận (Bạn có chắc chắn muốn gửi không?): Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/bcvh-dispatch-pickup/07_done.png",
        title: "Nhiệm vụ cập nhật Tên bưu tá phụ trách thành công",
        annotations: [
          { num: 1, text: "Hệ thống lưu thành công: Danh sách nhiệm vụ cập nhật Tên bưu tá & Tài khoản nhân viên giao hàng phụ trách (DLKV00GBTA01)." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-dispatch-pickup.mp4", title: "Video hướng dẫn: Điều tin thu gom đối với KH nhập App" }
    ]
  },
  "bcvh-pickup-no-order": {
    images: [
      {
        src: "media/images/bcvh-pickup-no-order/01_menu.png",
        title: "Vào FMLM → Quản lý nhiệm vụ → Bấm nút + Thêm mới",
        annotations: [
          { num: 1, text: "Chọn phân hệ FMLM" },
          { num: 2, text: "Vào tab Quản lý nhiệm vụ" },
          { num: 3, text: "Bấm nút + Thêm mới." }
        ]
      },
      {
        src: "media/images/bcvh-pickup-no-order/02_task_type.png",
        title: "Chọn Loại nghiệp vụ Pickup Task → Loại nhiệm vụ No Waybill",
        annotations: [
          { num: 1, text: "Trong cửa sổ Tạo nhiệm vụ mới (Thông tin cơ bản): Chọn Loại nghiệp vụ là Pickup Task" },
          { num: 2, text: "Tại Loại nhiệm vụ chọn No Waybill (không có vận đơn)." }
        ]
      },
      {
        src: "media/images/bcvh-pickup-no-order/03_customer.png",
        title: "Nhập Tên khách hàng, Số di động, Đơn vị hành chính → Bấm Edit nhập Địa chỉ",
        annotations: [
          { num: 1, text: "Nhập thông tin khách hàng: Tên khách hàng" },
          { num: 2, text: "Số di động khách hàng" },
          { num: 3, text: "Chọn Đơn vị hành chính" },
          { num: 4, text: "Bấm nút Edit để chọn Địa chỉ khách hàng." }
        ]
      },
      {
        src: "media/images/bcvh-pickup-no-order/04_address.png",
        title: "Tìm địa chỉ trên bản đồ Pick a location → Chọn vị trí gợi ý → Bấm Đồng ý",
        annotations: [
          { num: 1, text: "Trong cửa sổ Pick a location: Nhập địa chỉ cần tìm" },
          { num: 2, text: "Chọn vị trí gợi ý chính xác" },
          { num: 3, text: "Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/bcvh-pickup-no-order/05_assign_submit.png",
        title: "Chọn Nhân viên bưu tá & Thời gian hoàn thành theo kế hoạch → Bấm Submit",
        annotations: [
          { num: 1, text: "Kéo xuống mục Phân công và lịch trình: Chọn Nhân viên bưu tá phụ trách (VD: DLKV00GBTA01)" },
          { num: 2, text: "Chọn Thời gian hoàn thành theo kế hoạch (bấm Đồng ý)" },
          { num: 3, text: "Bấm nút Submit." }
        ]
      },
      {
        src: "media/images/bcvh-pickup-no-order/06_done.png",
        title: "Nhiệm vụ thu gom không có đơn hàng mới tạo hiển thị trên danh sách",
        annotations: [
          { num: 1, text: "Quay lại danh sách Quản lý nhiệm vụ: Nhiệm vụ thu gom không có đơn hàng mới tạo hiển thị trên đầu bảng (Số vận đơn: -, Loại: Nhiệm vụ thu gom)." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-pickup-no-order.mp4", title: "Video hướng dẫn: Điều tin thu gom đối với KH không nhập App" }
    ]
  },
  "bcvh-pickup-scheduled": {
    images: [
      {
        src: "media/images/bcvh-pickup-scheduled/01_menu.png",
        title: "Chọn phân hệ FMLM → Menu trái Quản lý tần suất bưu tá",
        annotations: [
          { num: 1, text: "Chọn phân hệ FMLM" },
          { num: 2, text: "Tại menu bên trái chọn Quản lý tần suất bưu tá." }
        ]
      },
      {
        src: "media/images/bcvh-pickup-scheduled/02_add_btn.png",
        title: "Bấm nút + Thêm mới trên màn hình Quản lý tần suất bưu tá",
        annotations: [
          { num: 1, text: "Trên màn hình Quản lý tần suất bưu tá: Bấm nút + Thêm mới để mở cửa sổ Thêm quy tắc." }
        ]
      },
      {
        src: "media/images/bcvh-pickup-scheduled/03_basic_info.png",
        title: "Thông tin cơ bản: Nhập Tên quy tắc, Loại chu kỳ (Recurring) và chọn Khách hàng",
        annotations: [
          { num: 1, text: "Mục Thông tin cơ bản: Nhập Tên quy tắc (VD: Thu gom theo lịch KHL)" },
          { num: 2, text: "Chọn Loại chu kỳ (Recurring)" },
          { num: 3, text: "Tìm và chọn Khách hàng áp dụng lịch thu gom." }
        ]
      },
      {
        src: "media/images/bcvh-pickup-scheduled/04_schedule_save.png",
        title: "Cấu hình Xử lý ngày lễ, Trạng thái quy tắc, Lịch tuần & khung giờ → Bấm Gửi",
        annotations: [
          { num: 1, text: "Mục Cấu hình lịch trình: Chọn Xử lý ngày lễ & Trạng thái quy tắc (Enable)" },
          { num: 2, text: "Thiết lập Lịch tuần & khung giờ (chọn các thứ trong tuần và khung giờ thu gom)" },
          { num: 3, text: "Bấm nút Gửi để lưu quy tắc." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-pickup-scheduled.mp4", title: "Video hướng dẫn: Lập lịch thu gom đối với KH không nhập App" }
    ]
  },
  "bcvh-3": {
    images: [
      {
        src: "media/images/bcvh-receive-pickup/01_menu.png",
        title: "Trên Bàn làm việc quét: Mục Nhập kho → Chọn Bàn giao sau thu gom",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét: Tại mục Nhập kho: Chọn Bàn giao sau thu gom." }
        ]
      },
      {
        src: "media/images/bcvh-receive-pickup/02_scan_ui.png",
        title: "Quét/nhập mã vận đơn bưu tá bàn giao (hoặc bấm Chọn bưu tá ở góc trên phải)",
        annotations: [
          { num: 1, text: "Hệ thống tự tạo phiếu nhập kho thu gom: Quét/nhập số vận đơn các bưu gửi bưu tá mang về" },
          { num: 2, text: "Chọn bưu tá ở góc trên phải nếu cần lọc theo bưu tá)." }
        ]
      },
      {
        src: "media/images/bcvh-receive-pickup/03_scanned.png",
        title: "Kiểm tra danh sách kiện hàng đã quét → Bấm nút Hoàn tất nhập kho",
        annotations: [
          { num: 1, text: "Kiểm tra danh sách kiện hàng đã quét (VD: CP630004055VN, trạng thái Chờ nhập kho)" },
          { num: 2, text: "Bấm nút Hoàn tất nhập kho." }
        ]
      },
      {
        src: "media/images/bcvh-receive-pickup/04_done.png",
        title: "Hệ thống thông báo Hoàn tất nhập kho hàng thu gom thành công",
        annotations: [
          { num: 1, text: "Hệ thống hiển thị thông báo Hoàn tất nhập kho — hàng thu gom đã nhập kho bưu cục thành công." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-receive-pickup.mp4", title: "Video hướng dẫn: Nhập kho đơn hàng đã thu gom từ bưu tá" }
    ]
  },
  "bcvh-confirm-no-order-qty": {
    images: [
      {
        src: "media/images/bcvh-confirm-no-order-qty/01_menu.png",
        title: "Chọn phân hệ FMLM → Tồn kho bưu cục → Bưu tá hoàn trả",
        annotations: [
          { num: 1, text: "Chọn phân hệ FMLM" },
          { num: 2, text: "Vào menu Tồn kho bưu cục" },
          { num: 3, text: "Chọn Bưu tá hoàn trả." }
        ]
      },
      {
        src: "media/images/bcvh-confirm-no-order-qty/02_open_edit.png",
        title: "Tìm nhiệm vụ thu gom không có đơn hàng → Bấm vào cột Số lượng bưu cục thực nhận",
        annotations: [
          { num: 1, text: "Tại danh sách Bưu tá hoàn trả: Tìm nhiệm vụ thu gom không có vận đơn (Loại: Lấy hàng, Số lượng đã nhập: 6)" },
          { num: 2, text: "Bấm vào ô cột Số lượng bưu cục thực nhận." }
        ]
      },
      {
        src: "media/images/bcvh-confirm-no-order-qty/03_edit_modal.png",
        title: "Nhập số lượng thực tế bưu cục nhận được → Bấm Đồng ý",
        annotations: [
          { num: 1, text: "Trong cửa sổ Sửa số lượng bưu cục thực nhận: Nhập số lượng thực tế bưu cục nhận từ bưu tá (VD: 6)" },
          { num: 2, text: "Bấm Đồng ý." }
        ]
      },
      {
        src: "media/images/bcvh-confirm-no-order-qty/04_done.png",
        title: "Hệ thống cập nhật Số lượng bưu cục thực nhận & Người chỉnh sửa cuối",
        annotations: [
          { num: 1, text: "Hệ thống lưu thành công: Cột Số lượng bưu cục thực nhận cập nhật số thực nhận (6) và Người chỉnh sửa cuối." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-confirm-no-order-qty.mp4", title: "Video hướng dẫn: Xác nhận số lượng đối với tin thu gom KH không nhập App" }
    ]
  },
  "bcvh-5": {
    images: [
      {
        src: "media/images/bcvh-receive-vcc3/01_chon_nhap_kho.png",
        title: "Trên Bàn làm việc quét (SCS): Mục Nhập kho → Chọn Nhập kho",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét (SCS): Tại mục Nhập kho: Chọn Nhập kho." }
        ]
      },
      {
        src: "media/images/bcvh-receive-vcc3/02_chon_phieu_trip.png",
        title: "Quét số Trip hoặc chọn phiếu Chờ nhận hàng trên danh sách",
        annotations: [
          { num: 1, text: "Quét số Trip / Mã phiếu nhập" },
          { num: 2, text: "bấm chọn trực tiếp phiếu Chờ nhận hàng trên danh sách Chuyến tải nhận hàng bình thường)." }
        ]
      },
      {
        src: "media/images/bcvh-receive-vcc3/03_quet_tui_nhap.png",
        title: "Quét từng mã túi lớn / kiện hàng và theo dõi tiến độ nhận hàng",
        annotations: [
          { num: 1, text: "Quét từng mã túi lớn / kiện hàng nhận từ xe VCC3" },
          { num: 2, text: "Theo dõi Số kiện kế hoạch / Số kiện đã nhận / Tiến độ nhận." }
        ]
      },
      {
        src: "media/images/bcvh-receive-vcc3/04_hoan_tat_nhap.png",
        title: "Khi tiến độ đạt 100% → Bấm nút Hoàn tất phiếu nhập kho",
        annotations: [
          { num: 1, text: "Khi Tiến độ nhận đạt 100% (đủ tất cả các túi/kiện)" },
          { num: 2, text: "Bấm nút Hoàn tất phiếu nhập kho." }
        ]
      },
      {
        src: "media/images/bcvh-receive-vcc3/05_hoan_thanh.png",
        title: "Hệ thống thông báo Đã hoàn tất phiếu nhập kho",
        annotations: [
          { num: 1, text: "Hệ thống thông báo Đã hoàn tất phiếu nhập kho — kết thúc quy trình nhập kho từ xe VCC3." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-receive-vcc3.mp4", title: "Video hướng dẫn: Nhận hàng từ xe VCC3" }
    ]
  },
  "bcvh-7": {
    images: [
      {
        src: "media/images/bcvh-handover-vcc2/01_chon_chat_xep.png",
        title: "Trên Bàn làm việc quét (SCS): Mục Xuất kho → Chọn Chất xếp",
        annotations: [
          { num: 1, text: "Trên Bàn làm việc quét (SCS): Kéo xuống mục Xuất kho: Chọn Chất xếp." }
        ]
      },
      {
        src: "media/images/bcvh-handover-vcc2/02_chon_trip.png",
        title: "Quét hoặc chọn số Trip xe VCC2 đi KTC1",
        annotations: [
          { num: 1, text: "Quét hoặc nhập số Trip xe VCC2" },
          { num: 2, text: "chọn Trip đã đăng ký đi KTC1)." }
        ]
      },
      {
        src: "media/images/bcvh-handover-vcc2/03_quet_kien_len_xe.png",
        title: "Quét từng mã kiện hàng / túi lớn lên xe VCC2",
        annotations: [
          { num: 1, text: "Quét từng mã kiện hàng / túi lớn giao lên xe VCC2" },
          { num: 2, text: "Kiểm tra tổng số kiện và Chi tiết đã xếp hàng." }
        ]
      },
      {
        src: "media/images/bcvh-handover-vcc2/04_bam_xe_day.png",
        title: "Sau khi quét đủ kiện/túi → Bấm nút Xe đầy ở góc dưới phải",
        annotations: [
          { num: 1, text: "Kiểm tra đã quét đủ toàn bộ kiện/túi lên xe" },
          { num: 2, text: "Bấm nút Xe đầy ở góc dưới phải." }
        ]
      },
      {
        src: "media/images/bcvh-handover-vcc2/05_xac_nhan_xe_day.png",
        title: "Kiểm tra thông tin chuyến → Bấm Xác nhận xe đầy, in phiếu bàn giao",
        annotations: [
          { num: 1, text: "Trong cửa sổ Xác nhận xe đầy: Kiểm tra Phiếu giao nhận, Số lệnh vận chuyển, Biển số xe và tổng số kiện" },
          { num: 2, text: "Bấm Xác nhận xe đầy, in phiếu bàn giao." }
        ]
      },
      {
        src: "media/images/bcvh-handover-vcc2/06_hoan_thanh.png",
        title: "Xác nhận xe đầy hoàn thành (In lại phiếu hoặc Bắt đầu nhiệm vụ mới)",
        annotations: [
          { num: 1, text: "Hệ thống thông báo Xác nhận xe đầy hoàn thành" },
          { num: 2, text: "Bấm In lại phiếu hoặc Bắt đầu nhiệm vụ mới." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bcvh-handover-vcc2.mp4", title: "Video hướng dẫn: Giao túi/kiện cho xe VCC2" }
    ]
  },
  "driver-vcc2-ktc1-bcvh": {
    images: [
      {
        src: "media/images/driver-vcc2-ktc1-bcvh/01_bat_dau.png",
        title: "Mở App TMS Lái xe → Kiểm tra lộ trình KTC1 Đắk Lắk → BCVH → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Mở App TMS Lái xe: Kiểm tra thông tin chuyến (VD: TRE261207001020: KTC1 Đắk Lắk → BCP Buôn Đôn → BCP Easup)" },
          { num: 2, text: "Bấm nút Bắt đầu." }
        ]
      },
      {
        src: "media/images/driver-vcc2-ktc1-bcvh/02_diem_danh_ktc1.png",
        title: "Tại điểm lấy hàng KTC1 Đắk Lắk → Bấm ĐIỂM DANH",
        annotations: [
          { num: 1, text: "Tại điểm lấy hàng KTC1 Đắk Lắk: Bấm nút ĐIỂM DANH (Check-in)." }
        ]
      },
      {
        src: "media/images/driver-vcc2-ktc1-bcvh/03_xac_nhan_bg_ktc1.png",
        title: "Sau khi KTC1 chất xếp xong → Bấm Xác nhận bàn giao",
        annotations: [
          { num: 1, text: "Sau khi KTC1 chất xếp hàng lên xe xong: Bấm nút Xác nhận bàn giao." }
        ]
      },
      {
        src: "media/images/driver-vcc2-ktc1-bcvh/04_anh_niem_phong.png",
        title: "Bấm + Tải lên ảnh niêm phong → Bấm Xác nhận (rồi XUẤT BẾN)",
        annotations: [
          { num: 1, text: "Trong cửa sổ Xác nhận bàn giao: Bấm + Tải lên chụp/chọn Ảnh niêm phong *" },
          { num: 2, text: "Bấm Xác nhận (sau đó bấm XUẤT BẾN rời KTC1)." }
        ]
      },
      {
        src: "media/images/driver-vcc2-ktc1-bcvh/05_diem_dung_bcvh.png",
        title: "Chọn điểm dừng tiếp theo trên tuyến (VD: BCP Buôn Đôn)",
        annotations: [
          { num: 1, text: "Di chuyển đến điểm dừng trung gian trên tuyến: Chọn điểm dừng tiếp theo (VD: BCP Buôn Đôn — Lấy hàng và dỡ hàng)." }
        ]
      },
      {
        src: "media/images/driver-vcc2-ktc1-bcvh/06_xuat_ben_trung_gian.png",
        title: "Hoàn tất giao nhận tại điểm dừng trung gian → Bấm XUẤT BẾN",
        annotations: [
          { num: 1, text: "Tại điểm dừng trung gian (sau khi Điểm danh & Xác nhận bàn giao / tải ảnh niêm phong): Bấm XUẤT BẾN đi tiếp." }
        ]
      },
      {
        src: "media/images/driver-vcc2-ktc1-bcvh/07_diem_danh_dich.png",
        title: "Đến BCVH điểm đích (VD: BCP Easup) → Bấm ĐIỂM DANH",
        annotations: [
          { num: 1, text: "Đến BCVH điểm đích (VD: BCP Easup — Dỡ hàng): Bấm nút ĐIỂM DANH (Check-in)." }
        ]
      },
      {
        src: "media/images/driver-vcc2-ktc1-bcvh/08_xuat_ben_hoan_tat.png",
        title: "Sau khi dỡ hàng xong tại BCVH đích → Bấm XUẤT BẾN hoàn tất chuyến",
        annotations: [
          { num: 1, text: "Sau khi bàn giao dỡ hàng xong tại BCVH đích: Bấm nút XUẤT BẾN để hoàn tất toàn bộ chuyến xe." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/driver-vcc2-ktc1-bcvh.mp4", title: "Video hướng dẫn: Đến điểm, giao nhận, rời điểm" }
    ]
  },
  "btp-success": {
    images: [
      {
        src: "media/images/bt-deliver-success/01_quet_nhan.png",
        title: "Quét mã vận đơn nhận hàng đi phát → Bấm Xác nhận → Có",
        annotations: [
          { num: 1, text: "Mở Postman App → Quét mã vận đơn nhận hàng đi phát: Bấm Xác nhận (chọn Có trong hộp thoại Hoàn tất quét)." }
        ]
      },
      {
        src: "media/images/bt-deliver-success/02_bat_dau.png",
        title: "Tab Công việc → Giao hàng → Chọn đơn hàng → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Vào tab Công việc: Chọn mục Giao hàng → Tìm đơn hàng" },
          { num: 2, text: "Bấm Bắt đầu (chọn Có xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-deliver-success/03_chon_ky.png",
        title: "Chi tiết nhiệm vụ → Bấm Ký → Chọn Self Sign",
        annotations: [
          { num: 1, text: "Trong CHI TIẾT NHIỆM VỤ: Bấm nút Ký → Tại mục CHỌN LOẠI CHỮ KÝ: chọn Self Sign." }
        ]
      },
      {
        src: "media/images/bt-deliver-success/04_cham_de_ky.png",
        title: "Kiểm tra thông tin người ký → Bấm Chạm để ký (lấy chữ ký điện tử)",
        annotations: [
          { num: 1, text: "Trên màn hình KÝ TRỰC TIẾP: Kiểm tra Người ký & Quan hệ với người nhận" },
          { num: 2, text: "Bấm Chạm để ký (khách hàng ký xong bấm Xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-deliver-success/05_anh_xac_nhan.png",
        title: "Tải/chụp ảnh giao hàng (Receiver Photo) → Bấm Xác nhận",
        annotations: [
          { num: 1, text: "Tại mục Receiver Photo * chụp/tải ảnh giao hàng thành công" },
          { num: 2, text: "Bấm nút Xác nhận ở dưới cùng." }
        ]
      },
      {
        src: "media/images/bt-deliver-success/06_hoan_thanh.png",
        title: "Trạng thái chuyển Completed / Signed — Hoàn thành phát thành công",
        annotations: [
          { num: 1, text: "Hoàn tất phát thành công: Trạng thái nhiệm vụ chuyển sang Completed / Signed (Hoàn thành)." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-deliver-success.mp4", title: "Video hướng dẫn: Phát thành công" }
    ]
  },
  "btp-cod": {
    images: [
      {
        src: "media/images/bt-deliver-cod/01_bat_dau.png",
        title: "Tab Công việc → Giao hàng → Chọn đơn hàng COD → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Tab Công việc: Chọn mục Giao hàng → Tìm đơn hàng COD (VD: CP630005039VN)" },
          { num: 2, text: "Bấm Bắt đầu (chọn Có xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-deliver-cod/02_chi_tiet_cod.png",
        title: "Kiểm tra Yêu cầu VAS (COD) & Số tiền thu hộ → Bấm Thanh toán",
        annotations: [
          { num: 1, text: "Trong CHI TIẾT NHIỆM VỤ: Kiểm tra Yêu cầu VAS (Phát hàng thu tiền COD) và Số tiền phí (VD: 500.000 đ)" },
          { num: 2, text: "Bấm nút Thanh toán." }
        ]
      },
      {
        src: "media/images/bt-deliver-cod/03_chon_pttt.png",
        title: "Chọn phương thức thu tiền COD: QR Ebanking (VietQR) hoặc Tiền mặt",
        annotations: [
          { num: 1, text: "Màn hình THANH TOÁN ONLINE: Chọn phương thức thu tiền COD: QR Ebanking (VietQR) hoặc" },
          { num: 2, text: "Tiền mặt." }
        ]
      },
      {
        src: "media/images/bt-deliver-cod/04_xac_nhan_gd.png",
        title: "Kiểm tra thông tin giao dịch → Bấm Xác nhận thanh toán",
        annotations: [
          { num: 1, text: "Màn hình XÁC NHẬN GIAO DỊCH: Kiểm tra Mã đơn hàng & Số tiền thanh toán: Bấm Xác nhận thanh toán (sau đó tiến hành ký nhận & chụp ảnh giao hàng)." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-deliver-cod.mp4", title: "Video hướng dẫn: Phát thành công COD" }
    ]
  },
  "btp-partial": {
    images: [
      {
        src: "media/images/bt-deliver-partial/01_bat_dau.png",
        title: "Tab Công việc → Giao hàng → Chọn đơn hàng phát 1 phần → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Tab Công việc: Chọn Giao hàng → Tìm đơn hàng phát 1 phần (VD: CP620004039VN)" },
          { num: 2, text: "Bấm Bắt đầu (chọn Có)." }
        ]
      },
      {
        src: "media/images/bt-deliver-partial/02_chi_tiet_kien.png",
        title: "Kiểm tra danh sách kiện hàng → Bấm nút ... → Chọn Hoàn trả",
        annotations: [
          { num: 1, text: "Trong CHI TIẾT NHIỆM VỤ: Kiểm tra danh sách từng kiện hàng (Kiện 1, Kiện 2, Kiện 3...)" },
          { num: 2, text: "Bấm nút ... → Chọn Hoàn trả." }
        ]
      },
      {
        src: "media/images/bt-deliver-partial/03_chon_kien_hoan.png",
        title: "Tích chọn các kiện hàng cần hoàn trả → Bấm Xác nhận → Có",
        annotations: [
          { num: 1, text: "Trên màn hình HOÀN TRẢ: Tích chọn các kiện hàng người nhận từ chối nhận (hoàn trả)" },
          { num: 2, text: "Bấm Xác nhận (chọn Có xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-deliver-partial/04_ly_do.png",
        title: "Báo cáo ngoại lệ: Chọn Lý do phù hợp (VD: Lý do khác)",
        annotations: [
          { num: 1, text: "Màn hình BÁO CÁO NGOẠI LỆ (Order Sign Failed): Chọn Lý do * phù hợp (VD: Lý do khác)." }
        ]
      },
      {
        src: "media/images/bt-deliver-partial/05_mo_ta_anh_gui.png",
        title: "Nhập Mô tả (Nhận 1 phần), chụp ảnh bằng chứng → Bấm Gửi",
        annotations: [
          { num: 1, text: "Nhập Mô tả (VD: Nhận 1 phần)" },
          { num: 2, text: "Chụp/tải ảnh bằng chứng" },
          { num: 3, text: "Bấm nút Gửi." }
        ]
      },
      {
        src: "media/images/bt-deliver-partial/06_hoan_thanh.png",
        title: "Hệ thống cập nhật hoàn tất phát 1 phần (Completed)",
        annotations: [
          { num: 1, text: "Hệ thống lưu kết quả phát 1 phần: Trạng thái nhiệm vụ chuyển sang Completed." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-deliver-partial.mp4", title: "Video hướng dẫn: Phát thành công 1 phần" }
    ]
  },
  "btp-inspect": {
    images: [
      {
        src: "media/images/bt-deliver-inspect/01_bat_dau.png",
        title: "Tab Công việc → Giao hàng → Chọn đơn hàng đồng kiểm → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Mở Postman App → Tab Công việc: Chọn mục Giao hàng → Tìm đơn hàng đồng kiểm (VD: CP630007012VN)" },
          { num: 2, text: "Bấm Bắt đầu (chọn Có xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-deliver-inspect/02_chi_tiet.png",
        title: "Kiểm tra Yêu cầu VAS (Đồng kiểm) & danh sách kiện → Bấm Ký → Self Sign",
        annotations: [
          { num: 1, text: "Trong màn hình CHI TIẾT NHIỆM VỤ: Kiểm tra Yêu cầu VAS (Đồng kiểm số lượng bưu gửi) & danh sách kiện hàng (có thể bấm vào Mã đơn hàng để xem chi tiết số lượng từng mặt hàng)" },
          { num: 2, text: "Bấm nút Ký (chọn Self Sign)." }
        ]
      },
      {
        src: "media/images/bt-deliver-inspect/03_xem_hang_hoa.png",
        title: "Đối chiếu chi tiết các mặt hàng cần đồng kiểm trong mục Bưu kiện & Hàng hóa",
        annotations: [
          { num: 1, text: "Khi xem chi tiết đơn hàng → Bưu kiện & Hàng hóa: Đối chiếu danh sách mặt hàng cần đồng kiểm (VD: Hàng hóa 1: Sách, Hàng hóa 2: Tạp chí — bấm từng dòng để kiểm tra số lượng cụ thể)." }
        ]
      },
      {
        src: "media/images/bt-deliver-inspect/04_xac_nhan_ky_pdf.png",
        title: "Bấm Xác nhận đồng kiểm → Bấm Ký tên mở Biên bản giao nhận PDF",
        annotations: [
          { num: 1, text: "Trên màn hình KÝ TRỰC TIẾP (mục Đồng kiểm số lượng bưu gửi): Bấm Xác nhận tại mục Required confirmation during delivery" },
          { num: 2, text: "Bấm Ký tên để mở Biên bản giao nhận PDF." }
        ]
      },
      {
        src: "media/images/bt-deliver-inspect/05_ky_bien_ban_pdf.png",
        title: "Kiểm tra Biên bản giao nhận đồng kiểm → Bấm Ký tên ở dưới cùng",
        annotations: [
          { num: 1, text: "Trên màn hình KÝ PDF (BIÊN BẢN GIAO NHẬN): Kiểm tra bảng số lượng hàng hóa đồng kiểm: Bấm Ký tên ở dưới cùng (cho khách hàng ký và bấm Xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-deliver-inspect/06_xac_nhan_pdf.png",
        title: "Kiểm tra chữ ký trên Biên bản giao nhận PDF → Bấm Xác nhận",
        annotations: [
          { num: 1, text: "Xem lại chữ ký đã gắn lên BIÊN BẢN GIAO NHẬN: Bấm Xác nhận (mục Đồng kiểm chuyển sang Đã xử lý)." }
        ]
      },
      {
        src: "media/images/bt-deliver-inspect/07_ky_bien_nhan_anh.png",
        title: "Bấm Chạm để ký (Biên nhận) và + Tải lên (Ảnh giao hàng)",
        annotations: [
          { num: 1, text: "Kéo xuống dưới: Tại mục Biên nhận bấm Chạm để ký (lấy chữ ký nhận hàng trên app)" },
          { num: 2, text: "Tại mục Receiver Photo * bấm + Tải lên chụp/chọn ảnh giao hàng." }
        ]
      },
      {
        src: "media/images/bt-deliver-inspect/08_xac_nhan_hoan_tat.png",
        title: "Kiểm tra đủ chữ ký & ảnh giao hàng → Bấm nút Xác nhận",
        annotations: [
          { num: 1, text: "Kiểm tra đã đủ chữ ký Biên bản đồng kiểm, chữ ký Biên nhận và ảnh giao hàng: Bấm nút Xác nhận ở dưới cùng." }
        ]
      },
      {
        src: "media/images/bt-deliver-inspect/09_hoan_thanh.png",
        title: "Trạng thái chuyển Completed / Signed — Hoàn tất phát đồng kiểm",
        annotations: [
          { num: 1, text: "Hoàn tất phát đồng kiểm: Trạng thái nhiệm vụ chuyển sang Completed" },
          { num: 2, text: "Đơn hàng cập nhật Signed và các kiện đồng kiểm đều tích xanh." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-deliver-inspect.mp4", title: "Video hướng dẫn: Phát đồng kiểm" }
    ]
  },
  "btp-fail-redeliver": {
    images: [
      {
        src: "media/images/bt-deliver-failed/01_chon_that_bai.png",
        title: "Chi tiết nhiệm vụ → Bấm nút ... → Chọn Thất bại",
        annotations: [
          { num: 1, text: "Trong màn hình CHI TIẾT NHIỆM VỤ: Bấm nút ... ở góc dưới trái: Chọn Thất bại." }
        ]
      },
      {
        src: "media/images/bt-deliver-failed/02_chon_ly_do.png",
        title: "Chọn Lý do phát không thành công và Giải pháp Phát lại",
        annotations: [
          { num: 1, text: "Màn hình BÁO CÁO NGOẠI LỆ: Chọn Lý do * (VD: KHÔNG LIÊN LẠC ĐƯỢC VỚI NGƯỜI NHẬN)" },
          { num: 2, text: "Chọn Giải pháp (Phát lại trong chuyến phát tiếp theo hoặc Phát lại vào ngày làm việc tiếp theo)." }
        ]
      },
      {
        src: "media/images/bt-deliver-failed/03_mo_ta_anh.png",
        title: "Nhập Mô tả đăng ký → Bấm + Tải lên chụp ảnh bằng chứng",
        annotations: [
          { num: 1, text: "Nhập Mô tả đăng ký" },
          { num: 2, text: "Tại mục Hình ảnh bấm + Tải lên chụp ảnh bằng chứng." }
        ]
      },
      {
        src: "media/images/bt-deliver-failed/04_gui_bao_cao.png",
        title: "Kiểm tra đầy đủ thông tin và hình ảnh → Bấm Gửi",
        annotations: [
          { num: 1, text: "Kiểm tra ảnh đã tải lên đầy đủ: Bấm nút Gửi." }
        ]
      },
      {
        src: "media/images/bt-deliver-failed/05_hoan_thanh.png",
        title: "Trạng thái chuyển Completed / Sign Failed",
        annotations: [
          { num: 1, text: "Hệ thống lưu báo cáo thành công: Trạng thái nhiệm vụ chuyển sang Completed / Sign Failed." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-deliver-failed.mp4", title: "Video hướng dẫn: Phát không thành công (Phát lại)" }
    ]
  },
  "btp-fail-return": {
    images: [
      {
        src: "media/images/bt-deliver-return/01_bat_dau.png",
        title: "Tab Công việc → Giao hàng → Chọn đơn hàng → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Tab Công việc: Chọn mục Giao hàng → Tìm đơn hàng (VD: CP630005060VN)" },
          { num: 2, text: "Bấm Bắt đầu (chọn Có xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-deliver-return/02_chon_that_bai.png",
        title: "Chi tiết nhiệm vụ → Bấm nút ... → Chọn Thất bại",
        annotations: [
          { num: 1, text: "Trong màn hình CHI TIẾT NHIỆM VỤ: Bấm nút ... ở góc dưới trái: Chọn Thất bại." }
        ]
      },
      {
        src: "media/images/bt-deliver-return/03_ly_do_giai_phap.png",
        title: "Chọn Lý do (Từ chối nhận hàng) và Giải pháp Chuyển hoàn cho người gửi",
        annotations: [
          { num: 1, text: "Màn hình BÁO CÁO NGOẠI LỆ: Chọn Lý do * (VD: TỪ CHỐI NHẬN HÀNG)" },
          { num: 2, text: "Chọn Giải pháp là Chuyển hoàn cho người gửi." }
        ]
      },
      {
        src: "media/images/bt-deliver-return/04_mo_ta_gui.png",
        title: "Nhập Mô tả đăng ký, tải hình ảnh (nếu cần) → Bấm Gửi",
        annotations: [
          { num: 1, text: "Nhập Mô tả đăng ký (VD: Từ chối nhận, CH)" },
          { num: 2, text: "Tải lên Hình ảnh bằng chứng (nếu cần) → Bấm nút Gửi." }
        ]
      },
      {
        src: "media/images/bt-deliver-return/05_hoan_thanh.png",
        title: "Trạng thái chuyển Completed / Sign Failed (Chuyển hoàn)",
        annotations: [
          { num: 1, text: "Hệ thống lưu báo cáo chuyển hoàn thành công: Trạng thái nhiệm vụ chuyển sang Completed / Sign Failed." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-deliver-return.mp4", title: "Video hướng dẫn: Phát không thành công (Chuyển hoàn)" }
    ]
  },
  "btp-fail-redirect": {
    images: [
      {
        src: "media/images/bt-deliver-redirect/01_bat_dau.png",
        title: "Tab Công việc → Giao hàng → Chọn đơn hàng → Bấm Bắt đầu",
        annotations: [
          { num: 1, text: "Tab Công việc: Chọn mục Giao hàng → Tìm đơn hàng (VD: CP630005073VN)" },
          { num: 2, text: "Bấm Bắt đầu (chọn Có xác nhận)." }
        ]
      },
      {
        src: "media/images/bt-deliver-redirect/02_chon_that_bai.png",
        title: "Chi tiết nhiệm vụ → Bấm nút ... → Chọn Thất bại",
        annotations: [
          { num: 1, text: "Trong màn hình CHI TIẾT NHIỆM VỤ: Bấm nút ... ở góc dưới trái: Chọn Thất bại." }
        ]
      },
      {
        src: "media/images/bt-deliver-redirect/03_ly_do_giai_phap.png",
        title: "Chọn Lý do (Thay đổi địa chỉ phát) & Giải pháp Chuyển tiếp sang địa chỉ mới",
        annotations: [
          { num: 1, text: "Màn hình BÁO CÁO NGOẠI LỆ: Chọn Lý do * (KHÁCH HÀNG YÊU CẦU THAY ĐỔI ĐỊA CHỈ PHÁT)" },
          { num: 2, text: "Chọn Giải pháp là Chuyển tiếp sang địa chỉ mới." }
        ]
      },
      {
        src: "media/images/bt-deliver-redirect/04_mo_ta_gui.png",
        title: "Nhập Mô tả địa chỉ/hướng chuyển tiếp mới → Bấm Gửi",
        annotations: [
          { num: 1, text: "Nhập Mô tả đăng ký (ghi rõ địa chỉ/hướng chuyển tiếp mới, VD: Fs ea kar)" },
          { num: 2, text: "Bấm nút Gửi." }
        ]
      },
      {
        src: "media/images/bt-deliver-redirect/05_hoan_thanh.png",
        title: "Trạng thái chuyển Completed / Sign Failed (Chuyển tiếp)",
        annotations: [
          { num: 1, text: "Hệ thống lưu báo cáo chuyển tiếp thành công: Trạng thái nhiệm vụ chuyển sang Completed / Sign Failed." }
        ]
      }
    ],
    videos: [
      { src: "media/videos/bt-deliver-redirect.mp4", title: "Video hướng dẫn: Phát không thành công (Chuyển tiếp)" }
    ]
  }
};
