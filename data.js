/**
 * ============================================================================
 * DỮ LIỆU MÔ HÌNH QUY TRÌNH & HƯỚNG DẪN TÁC NGHIỆP (THEO kich ban_v2.docx)
 * ============================================================================
 *
 * Bố cục sơ đồ gồm 2 nhánh song song tương đương từ sau BCVH chiều đi:
 *   - Nhánh 1: VCC2 → KTC1 Quảng Ngãi → VCC2 → BCVH phát (Quảng Ngãi) → Bưu tá phát (Quảng Ngãi)
 *   - Nhánh 2: VCC2 → KTC1 Kon Tum    → VCC2 → BCVH phát (Kon Tum)    → Bưu tá phát (Kon Tum)
 *
 * HƯỚNG DẪN BỔ SUNG / CHỈNH SỬA HÌNH ẢNH & VIDEO SAU NÀY:
 * 1. Chép file ảnh (.png, .jpg, .webp) vào thư mục:  media/images/
 * 2. Chép file video (.mp4, .webm) vào thư mục:      media/videos/
 * 3. Tìm đúng công việc theo mã "id" (bấm "Copy ID" trên popup hướng dẫn).
 * 4. Thay thế hoặc điền mảng "images" và "videos" trực tiếp tại công việc đó.
 * ============================================================================
 */

(function () {
  const LIB = window.GUIDE_LIBRARY || {};

  function useGuide(key, imgSlice) {
    const g = LIB[key];
    if (!g) return { images: [], videos: [] };
    const images = Array.isArray(imgSlice)
      ? g.images.slice(imgSlice[0], imgSlice[1])
      : g.images;
    return {
      images: images,
      videos: g.videos
    };
  }

  /**
   * Tạo trọn bộ 5 node cho 1 nhánh tương đương từ sau BCVH chiều đi:
   * VCC2 đi -> KTC1 -> VCC2 phát -> BCVH nhận hàng phát -> Bưu tá phát hàng
   */
  function buildBranchNodes(cfg) {
    const p = cfg.prefix;       // "qng" | "kt"
    const reg = cfg.regionName; // "Quảng Ngãi" | "Kon Tum"
    const sp = cfg.stepPrefix;  // "NHÁNH 1" | "NHÁNH 2"
    const yc = cfg.yCenter;     // 175 | 450

    return [
      // 1. VCC2 chiều đi (BCVH -> KTC1)
      {
        id: `vcc2-di-${p}`,
        stepLabel: `${sp} • VẬN CHUYỂN`,
        title: "VCC2",
        subtitle: `Xe vận chuyển cấp 2 (BCVH → KTC1 ${reg})`,
        kind: "transport",
        icon: "truck",
        accent: "#d97706",
        systems: ["TMS"],
        pos: { x: 572, y: yc - 26, w: 122, h: 52 },
        description: `Lái xe vận chuyển cấp 2 chặng BCVH → KTC1 ${reg} thao tác trên ứng dụng TMS.`,
        groups: [
          {
            id: `vcc2-di-${p}-tms`,
            title: `Tác nghiệp lái xe VCC2 trên App TMS (BCVH → KTC1 ${reg})`,
            systems: ["TMS"],
            tasks: [
              {
                id: `vcc2-di-${p}-toan-trinh`,
                title: `Toàn trình lái xe VCC2 (BCVH → KTC1 ${reg}): Nhận lệnh, Check-in, Bàn giao & Check-out`,
                system: "TMS",
                summary: `Nhận lệnh trên app → Điểm danh tại BCVH & cung cấp mã Trip → Xác nhận bàn giao, chụp ảnh niêm phong → Xuất bến → Điểm danh & bàn giao tại KTC1 ${reg}.`,
                steps: [],
                ...useGuide("driver-vcc2-tms")
              }
            ]
          }
        ]
      },

      // 2. KTC1 (Trung tâm khai thác cấp 1)
      {
        id: `ktc1-${p}`,
        stepLabel: `${sp} • TRUNG TÂM`,
        title: `KTC1 ${reg}`,
        subtitle: "Khai thác cấp 1 (Nhận • Khai thác • Giao)",
        kind: "hub-major",
        icon: "warehouse",
        accent: cfg.ktcAccent,
        systems: ["SCS", "TMS"],
        pos: { x: 712, y: yc - 74, w: 218, h: 148 },
        description: `Trung tâm Khai thác cấp 1 ${reg} tiếp nhận hàng từ xe VCC3/VCC2, thực hiện khai thác đóng túi đi tiếp điểm tiếp theo và bàn giao lên xe VCC3/VCC2.`,
        groups: [
          {
            id: `ktc1-${p}-nhan-hang`,
            title: "1. Nhận hàng từ xe VCC3/VCC2",
            systems: ["SCS"],
            tasks: [
              {
                id: `ktc1-${p}-mo-niem-phong`,
                title: "Tác nghiệp mở niêm phong (nếu có)",
                system: "SCS",
                summary: `Kiểm tra và thực hiện tác nghiệp mở niêm phong xe VCC3/VCC2 tại KTC1 ${reg} trên SCS (nếu có).`,
                steps: [],
                images: [],
                videos: []
              },
              {
                id: `ktc1-${p}-nhan-hang-vcc2`,
                title: `Quét mã Trip & quét mã túi/vận đơn để nhập kho KTC1 ${reg}`,
                system: "SCS",
                summary: "Quét mã chuyến Trip (QRCode) do lái xe cung cấp, sau đó quét mã túi lớn và mã vận đơn (đối với kiện đi ngoài) trên SCS đến 100% và hoàn tất phiếu nhập kho.",
                steps: [],
                ...useGuide("ktc1-receive-vcc2")
              }
            ]
          },
          {
            id: `ktc1-${p}-khai-thac-di`,
            title: "2. Khai thác hàng đi tiếp điểm tiếp theo",
            systems: ["SCS", "TMS"],
            tasks: [
              {
                id: `ktc1-${p}-dong-tui`,
                title: "Tác nghiệp đóng túi với các bưu gửi đi trong túi (đóng túi nhiều cấp)",
                system: "SCS",
                summary: `Sử dụng chức năng đóng túi nhiều cấp trên hệ thống SCS đối với các bưu gửi đi trong túi tại KTC1 ${reg}.`,
                note: "Đối với kiện đi ngoài không cần tác nghiệp đóng chuyến thư.",
                steps: [],
                ...useGuide("ktc1-bagging")
              },
              {
                id: `ktc1-${p}-xep-hang`,
                title: "Tác nghiệp xếp hàng vào vị trí chờ giao",
                system: "SCS",
                summary: "Đối với túi thì quét mã túi, đối với kiện đi ngoài thì quét mã vận đơn để xếp vào khu vực chờ giao.",
                steps: [],
                images: [],
                videos: []
              },
              {
                id: `ktc1-${p}-dieu-xe`,
                title: "Tác nghiệp tạo lệnh điều xe (chuyến VCC2 tăng cường)",
                system: "TMS",
                summary: `Dùng cho chuyến đột xuất/tăng cường trên TMS tại KTC1 ${reg}; mặc định các chuyến đã lập lịch sẵn.`,
                steps: [],
                ...useGuide("ktc1-adhoc-trip")
              }
            ]
          },
          {
            id: `ktc1-${p}-giao-xe`,
            title: "3. Giao túi/kiện cho VCC3/VCC2",
            systems: ["SCS"],
            tasks: [
              {
                id: `ktc1-${p}-giao-hang-vcc2`,
                title: "Quét mã TRIP & quét mã túi/vận đơn giao hàng lên xe",
                system: "SCS",
                summary: "Quét mã chuyến (TRIP) trên app TMS của lái xe VCC3/VCC2, quét mã túi và mã vận đơn (kiện đi ngoài) giao lên xe và xác nhận xe đầy.",
                steps: [],
                ...useGuide("ktc1-handover-vehicle")
              },
              {
                id: `ktc1-${p}-niem-phong`,
                title: "Tác nghiệp niêm phong xe (tùy chọn)",
                system: "SCS",
                summary: "Thực hiện niêm phong xe và ghi nhận thông tin niêm phong trên SCS (tùy chọn).",
                steps: [],
                images: [],
                videos: []
              }
            ]
          }
        ]
      },

      // 3. VCC2 chiều phát (KTC1 -> BCVH phát)
      {
        id: `vcc2-ve-${p}`,
        stepLabel: `${sp} • VẬN CHUYỂN`,
        title: "VCC2",
        subtitle: `Xe vận chuyển cấp 2 (KTC1 ${reg} → BCVH phát)`,
        kind: "transport",
        icon: "truck",
        accent: "#d97706",
        systems: ["TMS"],
        pos: { x: 952, y: yc - 26, w: 122, h: 52 },
        description: `Lái xe vận chuyển cấp 2 chặng KTC1 ${reg} → BCVH chiều phát thao tác trên ứng dụng TMS.`,
        groups: [
          {
            id: `vcc2-ve-${p}-tms`,
            title: `Tác nghiệp lái xe VCC2 trên App TMS (KTC1 ${reg} → BCVH phát)`,
            systems: ["TMS"],
            tasks: [
              {
                id: `vcc2-ve-${p}-toan-trinh`,
                title: `Toàn trình lái xe VCC2 (KTC1 ${reg} → BCVH phát): Nhận lệnh, Check-in, Bàn giao & Check-out`,
                system: "TMS",
                summary: `Bắt đầu chuyến tại KTC1 ${reg} → Điểm danh, xác nhận bàn giao & tải ảnh niêm phong → Xuất bến qua các điểm dừng trung gian đến BCVH đích và hoàn tất chuyến.`,
                steps: [],
                ...useGuide("driver-vcc2-ktc1-bcvh")
              }
            ]
          }
        ]
      },

      // 4. BCVH nhận hàng phát
      {
        id: `bcvh-phat-${p}`,
        stepLabel: `${sp} • PHÁT`,
        title: `BCVH phát (${reg})`,
        subtitle: "Nhập kho • Chia ô kệ • Xử lý FMLM",
        kind: "hub",
        icon: "building-check",
        accent: "#059669",
        systems: ["SCS", "FMLM"],
        pos: { x: 1094, y: yc - 70, w: 212, h: 140 },
        description: `Bưu cục Vận hành chiều phát khu vực ${reg} tiếp nhận hàng từ xe VCC3/VCC2 vào kho SCS, phân chia hàng lên các ô kệ theo tuyến phát và xử lý ngoại lệ / chuyển hoàn trên FMLM.`,
        groups: [
          {
            id: `bcvh-phat-${p}-nhan-hang`,
            title: "1. Nhận hàng từ xe VCC3/VCC2",
            systems: ["SCS"],
            tasks: [
              {
                id: `bcvh-phat-${p}-mo-niem-phong`,
                title: "Tác nghiệp mở niêm phong (nếu có)",
                system: "SCS",
                summary: "Kiểm tra và mở niêm phong xe VCC3/VCC2 (nếu chuyến xe có niêm phong).",
                steps: [],
                images: [],
                videos: []
              },
              {
                id: `bcvh-phat-${p}-nhap-kho`,
                title: "Quét mã Trip & quét mã túi/vận đơn để nhập kho phát",
                system: "SCS",
                summary: `Tiếp nhận hàng từ xe VCC3/VCC2 vào kho BCVH chiều phát (${reg}) trên Bàn làm việc quét (SCS) và hoàn tất nhập kho.`,
                steps: [],
                ...useGuide("bcvh-receive-delivery")
              }
            ]
          },
          {
            id: `bcvh-phat-${p}-chia-tuyen`,
            title: "2. Chia hàng lên ô kệ tuyến phát",
            systems: ["SCS"],
            tasks: [
              {
                id: `bcvh-phat-${p}-chia-o-ke`,
                title: "Tác nghiệp chia hàng lên ô kệ (phân hàng vào các tuyến phát)",
                system: "SCS",
                summary: "Quét mã vận đơn và phân chia bưu gửi lên đúng ô/kệ tương ứng với từng tuyến phát của bưu tá.",
                steps: [],
                ...useGuide("bcvh-sort-shelf")
              }
            ]
          },
          {
            id: `bcvh-phat-${p}-fmlm`,
            title: "3. Xử lý ngoại lệ & Chuyển hoàn (FMLM)",
            systems: ["FMLM"],
            tasks: [
              {
                id: `bcvh-phat-${p}-chuyen-hoan`,
                title: "Xử lý chuyển hoàn (Quản lý ngoại lệ FMLM & đóng túi hoàn)",
                system: "FMLM",
                summary: "Trên FMLM: vào Quản lý ngoại lệ tạo đơn chiều về, lấy số hiệu vận đơn chuyển trả mới, sau đó đóng túi nhiều cấp chiều hoàn trên SCS và in nhãn túi.",
                steps: [],
                ...useGuide("bcvh-handle-return")
              }
            ]
          }
        ]
      },

      // 5. Bưu tá phát hàng
      {
        id: `buu-ta-phat-${p}`,
        stepLabel: `${sp} • GIAO`,
        title: "Bưu tá phát",
        subtitle: "Nhận tuyến & Phát cho người nhận",
        kind: "role",
        icon: "delivery",
        accent: "#0d9488",
        systems: ["Postman App"],
        pos: { x: 1384, y: yc - 66, w: 212, h: 132 },
        description: `Bưu tá khu vực ${reg} nhận bưu gửi đi phát, xác nhận bắt đầu tuyến và cập nhật kết quả phát thành công (ký nhận, COD, đồng kiểm, phát 1 phần) hoặc phát không thành công trên Postman App.`,
        groups: [
          {
            id: `btp-${p}-nhan-va-bat-dau`,
            title: "1. Nhận hàng & Bắt đầu đi phát",
            systems: ["Postman App"],
            tasks: [
              {
                id: `btp-${p}-quet-nhan-hang`,
                title: "Tác nghiệp quét mã vận đơn để nhận bưu gửi đi phát",
                system: "Postman App",
                summary: "Bưu tá quét mã vận đơn trên Postman App để xác nhận nhận bưu gửi từ BCVH mang đi phát.",
                steps: [],
                ...useGuide("btp-success", [0, 1])
              },
              {
                id: `btp-${p}-bat-dau`,
                title: "Tác nghiệp “bắt đầu” để xác nhận thời gian bắt đầu đi phát",
                system: "Postman App",
                summary: "Chọn đơn hàng trong mục Giao hàng trên Postman App và bấm nút “Bắt đầu” để hệ thống ghi nhận mốc thời gian bắt đầu hành trình phát.",
                steps: [],
                ...useGuide("btp-success", [1, 2])
              }
            ]
          },
          {
            id: `btp-${p}-phat-thanh-cong`,
            title: "2. Tác nghiệp phát thành công",
            systems: ["Postman App"],
            tasks: [
              {
                id: `btp-${p}-ky-nhan-chup-hinh`,
                title: "Tác nghiệp ký nhận, chụp hình",
                system: "Postman App",
                summary: "Lấy chữ ký điện tử (Self Sign) của người nhận, chụp ảnh giao hàng (Receiver Photo) và xác nhận hoàn thành trên Postman App.",
                steps: [],
                ...useGuide("btp-success")
              },
              {
                id: `btp-${p}-thu-cod`,
                title: "Tác nghiệp thu tiền COD",
                system: "Postman App",
                summary: "Kiểm tra số tiền thu hộ COD, chọn phương thức thanh toán (VietQR hoặc Tiền mặt) và xác nhận thanh toán trên Postman App.",
                steps: [],
                ...useGuide("btp-cod")
              },
              {
                id: `btp-${p}-dong-kiem`,
                title: "Tác nghiệp đồng kiểm",
                system: "Postman App",
                summary: "Đối chiếu số lượng mặt hàng đồng kiểm, ký Biên bản giao nhận PDF, ký Biên nhận và chụp ảnh giao hàng trên Postman App.",
                steps: [],
                ...useGuide("btp-inspect")
              },
              {
                id: `btp-${p}-phat-1-phan`,
                title: "Tác nghiệp phát thành công 1 phần",
                system: "Postman App",
                summary: "Chọn hoàn trả các kiện/mặt hàng người nhận từ chối nhận, nhập lý do, chụp ảnh bằng chứng và gửi kết quả phát 1 phần trên Postman App.",
                steps: [],
                ...useGuide("btp-partial")
              }
            ]
          },
          {
            id: `btp-${p}-phat-khong-thanh-cong`,
            title: "3. Tác nghiệp phát không thành công",
            systems: ["Postman App"],
            tasks: [
              {
                id: `btp-${p}-ktc-phat-lai`,
                title: "Chọn lý do & hướng xử lý: Phát lại",
                system: "Postman App",
                summary: "Báo cáo ngoại lệ phát không thành công trên Postman App, chọn lý do (VD: Không liên lạc được) và hướng xử lý Phát lại.",
                steps: [],
                ...useGuide("btp-fail-redeliver")
              },
              {
                id: `btp-${p}-ktc-chuyen-hoan`,
                title: "Chọn lý do & hướng xử lý: Chuyển hoàn",
                system: "Postman App",
                summary: "Báo cáo ngoại lệ phát không thành công trên Postman App, chọn lý do (VD: Từ chối nhận hàng) và hướng xử lý Chuyển hoàn cho người gửi.",
                steps: [],
                ...useGuide("btp-fail-return")
              },
              {
                id: `btp-${p}-ktc-chuyen-tiep`,
                title: "Chọn lý do & hướng xử lý: Chuyển tiếp",
                system: "Postman App",
                summary: "Báo cáo ngoại lệ phát không thành công trên Postman App, chọn lý do (Thay đổi địa chỉ phát) và hướng xử lý Chuyển tiếp sang địa chỉ mới.",
                steps: [],
                ...useGuide("btp-fail-redirect")
              }
            ]
          }
        ]
      }
    ];
  }

  window.WORKFLOW_DATA = {
    meta: {
      title: "Sơ đồ Mô hình Quy trình & Hướng dẫn Tác nghiệp",
      subtitle: "Theo tài liệu kich ban_v2.docx (2 nhánh KTC1 Quảng Ngãi & KTC1 Kon Tum) — Bấm vào từng node hoặc chặng vận chuyển để xem hướng dẫn",
      canvasWidth: 1628,
      canvasHeight: 626
    },

    systems: {
      "Customer Portal": { label: "Customer Portal", color: "#0284c7", bg: "#e0f2fe" },
      "EOMS":            { label: "EOMS",            color: "#2563eb", bg: "#dbeafe" },
      "FMLM":            { label: "FMLM",            color: "#059669", bg: "#d1fae5" },
      "Postman App":     { label: "Postman App",     color: "#0d9488", bg: "#ccfbf1" },
      "SCS":             { label: "SCS",             color: "#7c3aed", bg: "#ede9fe" },
      "TMS":             { label: "TMS",             color: "#d97706", bg: "#fef3c7" }
    },

    zones: [
      {
        id: "zone-first-mile",
        label: "1. CHẤP NHẬN & THU GOM (FIRST MILE)",
        x: 16, y: 12, w: 524, h: 602,
        tint: "rgba(37, 99, 235, 0.035)",
        border: "rgba(37, 99, 235, 0.16)"
      },
      {
        id: "zone-mid-mile",
        label: "2. KHAI THÁC TRUNG TÂM (KTC1)",
        x: 702, y: 12, w: 238, h: 602,
        tint: "rgba(124, 58, 237, 0.035)",
        border: "rgba(124, 58, 237, 0.16)"
      },
      {
        id: "zone-last-mile",
        label: "3. NHẬN HÀNG & PHÁT (LAST MILE — 2 NHÁNH TƯƠNG ĐƯƠNG)",
        x: 1082, y: 12, w: 530, h: 602,
        tint: "rgba(5, 150, 105, 0.035)",
        border: "rgba(5, 150, 105, 0.16)"
      }
    ],

    edges: [
      // VHX -> BCVH chiều đi (qua VCC3)
      {
        id: "edge-vhx-bcvh",
        from: { x: 185, y: 174 },
        to:   { x: 316, y: 278 },
        type: "main",
        animated: true
      },
      // Lên đơn -> Bưu tá thu gom
      {
        id: "edge-kh-bttg",
        from: { x: 252, y: 528 },
        to:   { x: 316, y: 528 },
        type: "branch",
        label: "Thu gom",
        labelPos: { x: 284, y: 512 },
        animated: true
      },
      // Bưu tá thu gom -> BCVH chiều đi
      {
        id: "edge-bttg-bcvh",
        from: { x: 394, y: 462 },
        to:   { x: 394, y: 386 },
        type: "branch",
        label: "Đưa hàng về",
        labelPos: { x: 344, y: 424 },
        animated: true
      },
      // BCVH chiều đi -> Bưu tá thu gom (Điều tin)
      {
        id: "edge-bcvh-bttg-dieutin",
        from: { x: 450, y: 386 },
        to:   { x: 450, y: 462 },
        type: "dashed",
        label: "Điều tin",
        labelPos: { x: 488, y: 424 },
        animated: false
      },

      // === NHÁNH 1: BCVH chiều đi -> KTC1 Quảng Ngãi -> BCVH phát QNg -> Bưu tá phát QNg ===
      {
        id: "edge-bcvh-ktc1-qng",
        path: "M 526 313 L 544 313 Q 556 313 556 301 L 556 187 Q 556 175 568 175 L 710 175",
        type: "main",
        animated: true
      },
      {
        id: "edge-ktc1-qng-bcvhphat",
        from: { x: 930, y: 175 },
        to:   { x: 1092, y: 175 },
        type: "main",
        animated: true
      },
      {
        id: "edge-bcvhphat-btp-qng",
        from: { x: 1306, y: 175 },
        to:   { x: 1382, y: 175 },
        type: "main",
        label: "Đi phát",
        labelPos: { x: 1344, y: 159 },
        animated: true
      },

      // === NHÁNH 2: BCVH chiều đi -> KTC1 Kon Tum -> BCVH phát KT -> Bưu tá phát KT ===
      {
        id: "edge-bcvh-ktc1-kt",
        path: "M 526 313 L 544 313 Q 556 313 556 325 L 556 438 Q 556 450 568 450 L 710 450",
        type: "main",
        animated: true
      },
      {
        id: "edge-ktc1-kt-bcvhphat",
        from: { x: 930, y: 450 },
        to:   { x: 1092, y: 450 },
        type: "main",
        animated: true
      },
      {
        id: "edge-bcvhphat-btp-kt",
        from: { x: 1306, y: 450 },
        to:   { x: 1382, y: 450 },
        type: "main",
        label: "Đi phát",
        labelPos: { x: 1344, y: 434 },
        animated: true
      }
    ],

    nodes: [
      // =======================================================================
      // 1. BCGD (Bưu cục Giao dịch)
      // =======================================================================
      {
        id: "bcgd",
        stepLabel: "ĐIỂM 1",
        title: "BCGD",
        subtitle: "Bưu cục Giao dịch (Nhận hàng & Khai thác)",
        kind: "hub",
        icon: "store",
        accent: "#0284c7",
        systems: ["EOMS", "SCS"],
        pos: { x: 34, y: 48, w: 218, h: 126 },
        description: "Tiếp nhận hàng gửi tại quầy hoặc nhập lô từ KHL, sau đó thực hiện đóng túi, xếp hàng chờ giao và bàn giao lên xe VCC3.",
        groups: [
          {
            id: "bcgd-nhan-hang",
            title: "BCGD nhận hàng",
            systems: ["EOMS"],
            tasks: [
              {
                id: "bcgd-len-don-quay",
                title: "Lên đơn cho KH gửi tại quầy",
                system: "EOMS",
                summary: "Tạo vận đơn trực tiếp trên hệ thống EOMS khi khách hàng mang bưu gửi đến quầy BCGD (thanh toán, in vận đơn A6 và biên lai).",
                steps: [],
                ...useGuide("eoms-create-single")
              },
              {
                id: "bcgd-import-file",
                title: "Nhập số lượng lớn (import file) cho KHL không nhập app",
                system: "EOMS",
                summary: "Thực hiện import file danh sách đơn hàng số lượng lớn cho Khách hàng lớn (KHL) không sử dụng app.",
                steps: [],
                images: [],
                videos: []
              }
            ]
          },
          {
            id: "bcgd-khai-thac",
            title: "BCGD khai thác",
            systems: ["SCS"],
            tasks: [
              {
                id: "bcgd-dong-tui",
                title: "Tác nghiệp đóng túi với các bưu gửi đi trong túi (đóng túi nhiều cấp)",
                system: "SCS",
                summary: "Sử dụng chức năng đóng túi nhiều cấp trên hệ thống SCS đối với các bưu gửi đi trong túi.",
                note: "Đối với kiện đi ngoài không cần tác nghiệp đóng chuyến thư.",
                steps: [],
                ...useGuide("scs-bagging")
              },
              {
                id: "bcgd-xep-hang",
                title: "Tác nghiệp xếp hàng vào vị trí chờ giao",
                system: "SCS",
                summary: "Đối với túi thì quét mã túi; đối với kiện đi ngoài thì quét mã vận đơn để xếp vào vị trí chờ giao.",
                steps: [],
                images: [],
                videos: []
              },
              {
                id: "bcgd-giao-vcc3",
                title: "Giao túi/kiện cho VCC3 (Quét mã TRIP & quét túi/vận đơn lên xe)",
                system: "SCS",
                summary: "Quét mã chuyến (TRIP) trên app TMS của lái xe VCC3, sau đó quét mã túi lớn và mã vận đơn (đối với kiện đi ngoài) để giao hàng lên xe và xác nhận xe đầy.",
                steps: [],
                images: [
                  {
                    src: "media/images/vhx-giao-vcc3-b1.png",
                    title: "Truy cập Bàn làm việc quét",
                    annotations: [
                      { num: 1, text: "Tại giao diện chính sau khi đăng nhập tài khoản BCGD, bấm chọn mục \"Bàn làm việc quét\" trên thanh menu phía trên." }
                    ]
                  },
                  {
                    src: "media/images/vhx-giao-vcc3-b2.png",
                    title: "Chọn chức năng Chất xếp (Xuất kho)",
                    annotations: [
                      { num: 1, text: "Kéo xuống nhóm chức năng \"Xuất kho\" ở phía dưới bên phải, bấm chọn \"Chất xếp\" để mở màn hình giao hàng lên xe." }
                    ]
                  },
                  {
                    src: "media/images/vhx-giao-vcc3-b3.png",
                    title: "Quét hoặc chọn mã chuyến (Trip) của lái xe VCC3",
                    annotations: [
                      { num: 1, text: "Đặt con trỏ vào ô \"Vui lòng quét/nhập số Trip\" để quét mã QR chuyến Trip trên app TMS của lái xe VCC3 (hoặc nhập mã số Trip rồi nhấn Enter)." },
                      { num: 2, text: "Hoặc bấm vào ô \"Hoặc chọn Trip đã đăng ký\" để chọn thủ công chuyến xe đang ở trạng thái Chờ xếp hàng." }
                    ]
                  },
                  {
                    src: "media/images/vhx-giao-vcc3-b4.png",
                    title: "Quét mã túi / mã vận đơn lên xe và hoàn tất xếp hàng",
                    annotations: [
                      { num: 1, text: "Quét lần lượt mã túi lớn và mã vận đơn (đối với kiện đi ngoài) vào ô \"Vui lòng quét/nhập mã bưu kiện, bao lớn hoặc lồng xe\" để xếp hàng lên xe." },
                      { num: 2, text: "Kiểm tra danh sách túi lớn, kiện hàng đã xếp trong bảng \"Chi tiết đã xếp hàng\" và số liệu tổng hợp phía trên (có thể bấm \"Xóa\" nếu quét nhầm)." },
                      { num: 3, text: "Đối chiếu điểm đích tại khung \"Lộ trình xe\" bên phải đảm bảo hiển thị trạng thái \"Khớp\"." },
                      { num: 4, text: "Sau khi quét đủ toàn bộ túi/kiện lên xe, bấm nút \"Xe đầy\" (màu cam) ở góc dưới bên phải." }
                    ]
                  },
                  {
                    src: "media/images/vhx-giao-vcc3-b5.png",
                    title: "Xác nhận xe đầy và in phiếu bàn giao",
                    annotations: [
                      { num: 1, text: "Kiểm tra lại thông tin trên hộp thoại \"Xác nhận xe đầy\": mã phiếu xuất kho, số lệnh vận chuyển (Trip), biển số xe và tổng số kiện hàng/túi lớn đã xếp." },
                      { num: 2, text: "Bấm nút \"Xác nhận xe đầy, in phiếu bàn giao\" để hoàn tất bàn giao hàng cho xe VCC3." }
                    ]
                  }
                ],
                videos: [
                  {
                    src: "media/videos/vhx-giao-hang-cho-vcc3.mp4",
                    title: "Video thao tác thực tế: BCGD giao hàng cho xe VCC3 (SCS)"
                  }
                ]
              },
              {
                id: "bcgd-niem-phong",
                title: "Tác nghiệp niêm phong xe (tùy chọn)",
                system: "SCS",
                summary: "Thực hiện niêm phong thùng xe và ghi nhận mã niêm phong (nếu có yêu cầu).",
                steps: [],
                images: [],
                videos: []
              }
            ]
          }
        ]
      },

      // =======================================================================
      // 2. VCC3 (BCGD -> BCVH)
      // =======================================================================
      {
        id: "vcc3",
        stepLabel: "VẬN CHUYỂN",
        title: "VCC3",
        subtitle: "Xe vận chuyển cấp 3 (BCGD → BCVH)",
        kind: "transport",
        icon: "truck",
        accent: "#d97706",
        systems: ["TMS"],
        pos: { x: 188, y: 198, w: 122, h: 52 },
        description: "Lái xe vận chuyển cấp 3 thao tác trên ứng dụng TMS: nhận lệnh, check-in tại BCGD, cung cấp mã Trip, chụp ảnh biên bản/niêm phong, xác nhận bàn giao, check-out và bàn giao hàng tại BCVH.",
        groups: [
          {
            id: "vcc3-tms",
            title: "Tác nghiệp lái xe VCC3 trên App TMS",
            systems: ["TMS"],
            tasks: [
              {
                id: "vcc3-toan-trinh",
                title: "Toàn trình lái xe VCC3: Nhận lệnh, Check-in, Bàn giao & Check-out",
                system: "TMS",
                summary: "Nhận lệnh trên app → Vào điểm (check-in) & cung cấp mã chuyến Trip (QRCode) → Chụp hình Biên bản bàn giao / niêm phong & xác nhận bàn giao → Ra điểm (check-out) → Thực hiện tương tự cho các điểm nhận/giao hàng tiếp theo.",
                steps: [],
                ...useGuide("driver-vcc3-tms")
              }
            ]
          }
        ]
      },

      // =======================================================================
      // 3. KHÁCH HÀNG / LÊN ĐƠN
      // =======================================================================
      {
        id: "khach-hang",
        stepLabel: "KHỞI TẠO",
        title: "Lên đơn",
        subtitle: "Customer Portal (tạm làm trên EOMS)",
        kind: "role",
        icon: "laptop",
        accent: "#0284c7",
        systems: ["Customer Portal", "EOMS"],
        pos: { x: 34, y: 462, w: 218, h: 134 },
        description: "Khởi tạo đơn hàng thu gom tại nhà qua Customer Portal (giai đoạn hiện tại dùng tài khoản BCVH tạo đơn trên EOMS thay cho API).",
        groups: [
          {
            id: "kh-len-don-eoms",
            title: "Dùng tài khoản BCVH tạo đơn trên EOMS hình thức thu gom tại nhà",
            systems: ["Customer Portal", "EOMS"],
            tasks: [
              {
                id: "kh-don-1-kien",
                title: "Tạo đơn 1 kiện (lẻ)",
                system: "EOMS",
                summary: "Tạo mới đơn hàng lẻ gồm 1 kiện duy nhất trên EOMS, chọn dịch vụ GTGT (COD), thanh toán, in vận đơn A6 và biên lai.",
                steps: [],
                ...useGuide("eoms-create-single")
              },
              {
                id: "kh-don-nhieu-kien",
                title: "Tạo đơn nhiều kiện (lô)",
                system: "EOMS",
                summary: "Tạo đơn hàng theo lô gồm nhiều kiện (mỗi kiện có trọng lượng, kích thước và mã vận đơn riêng) trên EOMS.",
                steps: [],
                ...useGuide("eoms-create-lot")
              },
              {
                id: "kh-don-phat-1-phan",
                title: "Tạo đơn có thể phát 1 phần (Kiện lẻ có nhiều mặt hàng)",
                system: "EOMS",
                summary: "Tạo đơn kiện lẻ có khai báo chi tiết nhiều mặt hàng bên trong và cho phép phát thành công 1 phần.",
                steps: [],
                ...useGuide("eoms-create-partial")
              }
            ]
          }
        ]
      },

      // =======================================================================
      // 4. BƯU TÁ THU GOM
      // =======================================================================
      {
        id: "buu-ta-thu-gom",
        stepLabel: "THU GOM",
        title: "Bưu tá thu gom",
        subtitle: "Thực hiện thu gom tại địa chỉ KH",
        kind: "role",
        icon: "scooter",
        accent: "#0d9488",
        systems: ["Postman App"],
        pos: { x: 318, y: 462, w: 208, h: 134 },
        description: "Bưu tá nhận tin điều phối trên ứng dụng Postman App và thực hiện thu gom đơn có số hiệu hoặc đơn chưa có số hiệu tại địa chỉ khách hàng.",
        groups: [
          {
            id: "bttg-co-so-hieu",
            title: "Gom đơn có số hiệu",
            systems: ["Postman App"],
            tasks: [
              {
                id: "bttg-gom-thanh-cong",
                title: "Gom đơn thành công (KH nhập App)",
                system: "Postman App",
                summary: "Quét mã vận đơn / xác nhận thu gom thành công các đơn hàng đã có số hiệu trên Postman App.",
                steps: [],
                ...useGuide("bttg-1")
              },
              {
                id: "bttg-ktc-chua-chuan-bi",
                title: "Gom đơn không thành công — Hàng chưa chuẩn bị xong",
                system: "Postman App",
                summary: "Cập nhật trạng thái thu gom không thành công trên Postman App với lý do khách hàng chưa chuẩn bị xong hàng.",
                steps: [],
                images: [],
                videos: []
              },
              {
                id: "bttg-ktc-huy-don",
                title: "Gom đơn không thành công — Hủy đơn",
                system: "Postman App",
                summary: "Cập nhật trạng thái thu gom không thành công trên Postman App và chọn lý do Hủy đơn theo yêu cầu khách hàng.",
                steps: [],
                images: [],
                videos: []
              }
            ]
          },
          {
            id: "bttg-khong-so-hieu",
            title: "Gom đơn không có số hiệu",
            systems: ["Postman App"],
            tasks: [
              {
                id: "bttg-tu-nhap-in",
                title: "Tự nhập và in vận đơn",
                system: "Postman App",
                summary: "Bưu tá tự nhập thông tin lên đơn trên Postman App đối với tin thu gom KH không nhập App và in vận đơn dán lên bưu gửi.",
                steps: [],
                ...useGuide("bttg-self-create")
              },
              {
                id: "bttg-chi-nhap-sl",
                title: "Chỉ nhập số lượng",
                system: "Postman App",
                summary: "Ghi nhận tổng số lượng bưu gửi thu gom thực tế trên Postman App (khi KH không nhập app) để bàn giao về BCVH xác nhận & lên đơn.",
                steps: [],
                ...useGuide("bttg-4")
              }
            ]
          }
        ]
      },

      // =======================================================================
      // 5. BCVH
      // =======================================================================
      {
        id: "bcvh-di",
        stepLabel: "ĐIỂM 2",
        title: "BCVH",
        subtitle: "Điều tin • Nhận hàng • Khai thác & Điều xe",
        kind: "hub",
        icon: "building",
        accent: "#2563eb",
        systems: ["FMLM", "EOMS", "SCS", "TMS"],
        pos: { x: 315, y: 238, w: 214, h: 148 },
        description: "Bưu cục Vận hành: điều phối tin thu gom (FMLM), nhận hàng (EOMS/FMLM/SCS), khai thác đối kiểm & đóng túi (SCS), tạo lệnh điều xe tăng cường/đột xuất (TMS) và bàn giao lên xe VCC2 đi KTC1 Quảng Ngãi hoặc KTC1 Kon Tum.",
        groups: [
          {
            id: "bcvh-dieu-tin",
            title: "1. BCVH điều tin",
            systems: ["FMLM"],
            tasks: [
              {
                id: "bcvh-dieu-tin-thu-gom",
                title: "Điều tin thu gom (KH nhập App)",
                system: "FMLM",
                summary: "Phân công lại nhiệm vụ thu gom cho nhân viên thu gom (NVTG) nếu tin thu gom không tự gắn hoặc gắn sai NVTG.",
                steps: [],
                ...useGuide("bcvh-dispatch-pickup")
              },
              {
                id: "bcvh-tao-tin-chua-don",
                title: "Tạo tin thu gom “chưa có đơn cụ thể” (KH không nhập app)",
                system: "FMLM",
                summary: "Khởi tạo nhiệm vụ thu gom không có vận đơn (No Waybill) trên FMLM và phân công bưu tá thu gom.",
                steps: [],
                ...useGuide("bcvh-pickup-no-order")
              },
              {
                id: "bcvh-lap-lich-thu-gom",
                title: "Lập lịch thu gom đối với KH không nhập app",
                system: "FMLM",
                summary: "Thiết lập lịch thu gom định kỳ (Recurring) theo tuần & khung giờ trên FMLM cho khách hàng không nhập app.",
                steps: [],
                ...useGuide("bcvh-pickup-scheduled")
              }
            ]
          },
          {
            id: "bcvh-nhan-hang",
            title: "2. BCVH nhận hàng",
            systems: ["SCS", "EOMS", "FMLM"],
            tasks: [
              {
                id: "bcvh-bt-co-don-in-vd",
                title: "Đơn bưu tá thu gom (có đơn) — In vận đơn, dán bổ sung trên EOMS",
                system: "EOMS",
                summary: "Đối với tin có đơn hàng (KH nhập app hoặc bưu tá tự nhập): tác nghiệp trên EOMS để in vận đơn và dán bổ sung cho các đơn chưa dán vận đơn.",
                steps: [],
                images: [],
                videos: []
              },
              {
                id: "bcvh-bt-co-don-nhap-kho",
                title: "Đơn bưu tá thu gom (có đơn) — Tác nghiệp nhập kho (Bàn giao sau thu gom)",
                system: "FMLM",
                summary: "Quét nhập kho các bưu gửi đã có đơn hàng do bưu tá thu gom mang về bưu cục trên Bàn làm việc quét.",
                steps: [],
                ...useGuide("bcvh-3")
              },
              {
                id: "bcvh-bt-khong-don-xac-nhan-sl",
                title: "Đơn bưu tá thu gom (chưa có đơn) — Xác nhận số lượng trên FMLM",
                system: "FMLM",
                summary: "Đối với tin không có đơn hàng (KH không nhập app): đối soát và nhập số lượng bưu cục thực nhận trên FMLM.",
                steps: [],
                ...useGuide("bcvh-confirm-no-order-qty")
              },
              {
                id: "bcvh-bt-khong-don-len-don",
                title: "Đơn bưu tá thu gom (chưa có đơn) — Lên đơn SLL trên EOMS & gắn mã tin thu gom",
                system: "EOMS",
                summary: "Lên đơn số lượng lớn trên EOMS và nhập mã tin thu gom vào đơn hàng để liên kết dữ liệu.",
                steps: [],
                images: [],
                videos: []
              },
              {
                id: "bcvh-kh-gui-tai-quay",
                title: "Đơn KH mang ra gửi — Lên đơn tại quầy BCVH trên EOMS",
                system: "EOMS",
                summary: "Tiếp nhận và lên vận đơn trực tiếp tại quầy BCVH trên hệ thống EOMS cho khách hàng mang hàng tới gửi.",
                steps: [],
                ...useGuide("eoms-create-single")
              },
              {
                id: "bcvh-bcgd-mo-niem-phong",
                title: "Hàng BCGD về theo xe VCC3 — Tác nghiệp mở niêm phong (nếu có)",
                system: "SCS",
                summary: "Kiểm tra tình trạng và xác nhận mở niêm phong xe VCC3 từ BCGD về (nếu chuyến xe có niêm phong).",
                steps: [],
                images: [],
                videos: []
              },
              {
                id: "bcvh-bcgd-nhap-kho",
                title: "Hàng BCGD về theo xe VCC3 — Quét mã Trip & quét mã túi/vận đơn nhập kho",
                system: "SCS",
                summary: "Quét mã chuyến Trip (QRCode) do lái xe VCC3 cung cấp, sau đó quét mã túi và mã vận đơn (đối với kiện đi ngoài) trên SCS để hoàn tất nhập kho.",
                steps: [],
                ...useGuide("bcvh-5")
              }
            ]
          },
          {
            id: "bcvh-khai-thac-di",
            title: "3. BCVH khai thác & Điều xe",
            systems: ["SCS", "TMS"],
            tasks: [
              {
                id: "bcvh-kt-doi-kiem-tui",
                title: "Đối kiểm bưu gửi trong túi (Kiểm tra túi lớn)",
                system: "SCS",
                summary: "Vào Kiểm tra túi lớn (SCS), quét mã túi lớn nhận từ BCGD, quét đối kiểm từng mã kiện con bên trong túi đến khi xác minh đúng và hoàn tất kiểm tra.",
                steps: [],
                ...useGuide("bcvh-audit-bag")
              },
              {
                id: "bcvh-kt-dong-tui",
                title: "Tác nghiệp đóng túi với các bưu gửi đi trong túi (đóng túi nhiều cấp)",
                system: "SCS",
                summary: "Sử dụng chức năng đóng túi nhiều cấp trên hệ thống SCS đối với các bưu gửi đi trong túi.",
                note: "Đối với kiện đi ngoài không cần tác nghiệp đóng chuyến thư.",
                steps: [],
                ...useGuide("scs-bagging")
              },
              {
                id: "bcvh-kt-xep-hang",
                title: "Tác nghiệp xếp hàng vào vị trí chờ giao",
                system: "SCS",
                summary: "Đối với túi thì quét mã túi, đối với kiện đi ngoài thì quét mã vận đơn để xếp vào khu vực chờ giao xe.",
                steps: [],
                images: [],
                videos: []
              },
              {
                id: "bcvh-kt-dieu-xe-vcc3",
                title: "Tạo lệnh điều xe đột xuất VCC3 (TMS)",
                system: "TMS",
                summary: "Tạo lệnh điều xe đột xuất chặng VCC3 (BCGD → BCVH) trên TMS, gán biển số xe, tài xế và xác nhận phát lệnh.",
                steps: [],
                ...useGuide("tms-adhoc-dispatch")
              },
              {
                id: "bcvh-kt-dieu-xe",
                title: "Tạo lệnh điều xe tăng cường VCC2 (TMS)",
                system: "TMS",
                summary: "Dùng cho chuyến đột xuất/tăng cường VCC2 (BCVH → KTC1); mặc định đã có lịch chạy cố định.",
                steps: [],
                ...useGuide("bcvh-create-vcc2-trip")
              },
              {
                id: "bcvh-kt-giao-vcc2",
                title: "Giao túi/kiện cho VCC2 (Quét mã TRIP & quét túi/vận đơn lên xe)",
                system: "SCS",
                summary: "Quét mã chuyến (TRIP) trên app TMS của lái xe VCC2, quét mã túi và mã vận đơn (kiện đi ngoài) giao lên xe và xác nhận xe đầy.",
                steps: [],
                ...useGuide("bcvh-7")
              },
              {
                id: "bcvh-kt-niem-phong",
                title: "Giao túi/kiện cho VCC2 — Tác nghiệp niêm phong xe (tùy chọn)",
                system: "SCS",
                summary: "Thực hiện niêm phong xe VCC2 sau khi xếp xong hàng (tùy chọn theo quy định tuyến).",
                steps: [],
                images: [],
                videos: []
              }
            ]
          }
        ]
      },

      // =======================================================================
      // NHÁNH 1: KTC1 QUẢNG NGÃI -> BCVH PHÁT (QUẢNG NGÃI) -> BƯU TÁ PHÁT (QUẢNG NGÃI)
      // =======================================================================
      ...buildBranchNodes({
        prefix: "qng",
        regionName: "Quảng Ngãi",
        stepPrefix: "NHÁNH 1",
        ktcAccent: "#7c3aed",
        yCenter: 175
      }),

      // =======================================================================
      // NHÁNH 2: KTC1 KON TUM -> BCVH PHÁT (KON TUM) -> BƯU TÁ PHÁT (KON TUM)
      // =======================================================================
      ...buildBranchNodes({
        prefix: "kt",
        regionName: "Kon Tum",
        stepPrefix: "NHÁNH 2",
        ktcAccent: "#4f46e5",
        yCenter: 450
      })
    ]
  };
})();
