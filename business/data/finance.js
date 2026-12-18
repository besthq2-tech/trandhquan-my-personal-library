export default [
  // =========================================================================
  // BÀI 41: Đọc báo cáo tài chính
  // =========================================================================
  {
    title: 'Đọc báo cáo tài chính',
    en: 'Financial statements & cash flow',
    question:
      'Mộc cần tiền trong tháng để trả lương. Từ hai hợp đồng có cùng mức lãi gộp, chọn phương án tạo ít nhất 40 triệu dòng tiền thuần trong tháng. Chi phí trực tiếp đều đã trả.',
    metrics: ['Lãi gộp triệu', 'Tiền thuần triệu'],
    options: [
      {
        label: 'Bán chịu 150, chi 100, thu kỳ sau',
        values: [50, -100],
        reason: 'Ghi nhận phải thu 150 sau bàn giao. Doanh thu chưa thành tiền nên cần tài trợ phần chi.',
      },
      {
        label: 'Thu ngay 130, chi 80',
        values: [50, 50],
        reason: 'Lãi gộp bằng phương án kia nhưng tiền đã về, đủ mục tiêu trong tháng.',
      },
    ],
    best: 1,
    why: 'Tách thời điểm thực hiện nghĩa vụ, phát sinh chi phí và thu chi tiền. Cùng mức lãi có thể cần lượng vốn ngắn hạn rất khác.',
    intuition:
      'Lợi nhuận kế toán đo giá trị tạo ra khi hoàn thành nghĩa vụ giao hàng, còn dòng tiền đo lượng tiền thực sự ra vào tài khoản. Khi bán chịu, doanh thu lập tức tăng lãi gộp nhưng tiền mặt bị khóa trong khoản phải thu đến kỳ sau. Vì vậy hai thương vụ có cùng lãi gộp vẫn tạo ra vị thế tiền mặt trái ngược.',
    mechanisms: [
      {
        heading: 'Liên kết bốn báo cáo tài chính',
        body: 'Bốn báo cáo tạo thành hệ thống khép kín giữa trạng thái tại hai thời điểm và lưu lượng trong kỳ. Lợi nhuận sau thuế từ Kết quả kinh doanh chuyển vào Lợi nhuận giữ lại, cập nhật Vốn chủ trên Bảng cân đối kế toán cuối kỳ.',
        points: [
          'Bảng cân đối luôn giữ $\\text{Tổng Tài sản} = \\text{Nợ phải trả} + \\text{Vốn chủ}$ ở đầu và cuối kỳ.',
          'Lưu chuyển tiền tệ nối Tiền đầu kỳ sang cuối kỳ qua ba luồng: kinh doanh ($CFO$), đầu tư ($CFI$) và tài trợ ($CFF$).',
        ],
      },
      {
        heading: 'Kế toán dồn tích và cầu nối Lãi ròng sang CFO',
        body: 'Kế toán dồn tích ghi nhận doanh thu và chi phí theo lúc chuyển giao nghĩa vụ chứ không theo lúc thu chi tiền. Quy đổi lãi ròng ($NI$) sang $CFO$ gián tiếp cần điều chỉnh khoản phi tiền và vốn lưu động.',
        points: [
          'Cộng ngược khấu hao ($Dep$) vì giảm $NI$ nhưng không chi tiền trong kỳ.',
          'Tăng Phải thu ($\\Delta AR > 0$) hoặc Tồn kho ($\\Delta Inv > 0$) hút tiền (trừ ra); tăng Phải trả ($\\Delta AP > 0$) giữ tiền (cộng vào).',
        ],
      },
      {
        heading: 'Đọc báo cáo dưới góc quản trị và bẫy EBITDA',
        body: 'Coi $\\text{EBITDA}$ là tiền mặt sẵn có là sai lầm vì chỉ số này bỏ qua lãi vay, thuế, chi đầu tư ($\\text{CapEx}$) và vốn lưu động tăng thêm khi mở rộng.',
        points: [
          'Doanh nghiệp có $\\text{EBITDA}$ cao vẫn có thể âm tiền ($CFO < 0$) nếu bán chịu và tồn kho phình to.',
          'Cần theo dõi đồng thời biên gộp, tuổi nợ phải thu và dòng tiền tự do ($FCF = CFO - \\text{CapEx}$).',
        ],
      },
    ],
    formulas: [
      {
        name: 'Phương trình cân đối kế toán và Vốn chủ cuối kỳ',
        math: '\\text{Tổng Tài sản}_1 = \\text{Nợ phải trả}_1 + \\text{Vốn góp}_1 + \\left(\\text{LN giữ lại}_0 + NI - \\text{Cổ tức}\\right)',
        vars: '$NI$: Lợi nhuận sau thuế kỳ; $\\text{LN giữ lại}_0$: Lợi nhuận giữ lại đầu kỳ.',
        rule: 'Mọi mô hình tài chính chuẩn phải bảo toàn cân bằng hai vế; lệch 1 đồng báo hiệu bỏ sót dòng liên kết.',
      },
      {
        name: 'Lưu chuyển tiền tệ từ hoạt động kinh doanh (Gián tiếp)',
        math: '\\text{CFO} = NI + Dep - \\Delta AR - \\Delta Inv + \\Delta AP',
        vars: '$Dep$: Khấu hao kỳ; $\\Delta AR = AR_1 - AR_0$; $\\Delta Inv = Inv_1 - Inv_0$; $\\Delta AP = AP_1 - AP_0$.',
        rule: 'Tài sản hoạt động tăng làm giảm tiền (dấu trừ), nợ phải trả hoạt động tăng giúp giữ tiền (dấu cộng).',
      },
      {
        name: 'Đối chiếu số dư tiền cuối kỳ',
        math: '\\text{Tiền}_1 = \\text{Tiền}_0 + \\text{CFO} + \\text{CFI} + \\text{CFF}',
        vars: '$\\text{CFO}, \\text{CFI}, \\text{CFF}$: Dòng tiền kinh doanh, đầu tư và tài trợ.',
        rule: 'Số dư $\\text{Tiền}_1$ phải khớp tuyệt đối với dòng Tiền trên Bảng cân đối kế toán cuối kỳ.',
      },
    ],
    workedExample: {
      company: 'Công ty Cơ khí Tân Tiến',
      industry: 'Sản xuất thiết bị công nghiệp',
      setup:
        'Đầu Năm 1 (tỷ đồng): Tiền 15, $AR_0 = 20$, $Inv_0 = 25$, TSCĐ ròng 60 (Tổng Tài sản = 120); $AP_0 = 20$, Vay dài hạn 50, Vốn góp 40, LN giữ lại 10 (Tổng Nguồn vốn = 120). Trong năm: Doanh thu 150, Giá vốn chưa khấu hao 90, Chi phí BH&QL 20, Khấu hao $Dep = 10$, Lãi vay 5, Thuế TNDN 20% (đều đã chi tiền). Cuối năm: $AR_1 = 32$, $Inv_1 = 33$, $AP_1 = 24$; mua máy mới $\\text{CapEx} = 18$, vay mới +15, chia cổ tức tiền mặt 6.',
      steps: [
        {
          label: 'Bước 1 — Lập Báo cáo kết quả kinh doanh',
          detail:
            '$\\text{EBITDA} = 150 - 90 - 20 = 40$ tỷ; $\\text{EBIT} = 40 - 10 = 30$ tỷ; $EBT = 30 - 5 = 25$ tỷ; Thuế 20% = 5 tỷ $\\Rightarrow$ Lãi sau thuế $NI = 20$ tỷ đồng.',
        },
        {
          label: 'Bước 2 — Tính lưu chuyển tiền gián tiếp (CFO, CFI, CFF)',
          detail:
            'Với $\\Delta AR = +12$, $\\Delta Inv = +8$, $\\Delta AP = +4$: $CFO = 20 + 10 - 12 - 8 + 4 = +14$ tỷ. Ngoài ra $CFI = -18$ tỷ, $CFF = +15 - 6 = +9$ tỷ $\\Rightarrow$ Tiền cuối kỳ $= 15 + 14 - 18 + 9 = 20$ tỷ đồng.',
        },
        {
          label: 'Bước 3 — Khóa Bảng cân đối kế toán cuối kỳ',
          detail:
            'TSCĐ ròng $= 60 - 10 + 18 = 68$ tỷ $\\Rightarrow$ Tổng Tài sản $= 20 + 32 + 33 + 68 = 153$ tỷ. Bên nguồn vốn: $AP_1 = 24$, Vay dài hạn $= 65$ (Nợ = 89), Vốn góp 40, LN giữ lại $= 10 + 20 - 6 = 24$ (Vốn chủ = 64) $\\Rightarrow$ Tổng Nợ + Vốn chủ $= 89 + 64 = 153$ tỷ đồng.',
        },
      ],
      table: {
        caption: 'Đối chiếu 3 báo cáo tài chính — Cơ khí Tân Tiến (tỷ đồng)',
        headers: ['Khoản mục', 'Đầu kỳ ($t=0$)', 'Biến động Năm 1', 'Cuối kỳ ($t=1$)'],
        rows: [
          ['Tiền mặt', '15', '$+14\\text{ (CFO)} - 18\\text{ (CFI)} + 9\\text{ (CFF)}$', '20'],
          ['Phải thu ($AR$) & Tồn kho ($Inv$)', '45', '$+12\\text{ (AR)} + 8\\text{ (Inv)} = +20$', '65'],
          ['Tài sản cố định ròng', '60', '$+18\\text{ (CapEx)} - 10\\text{ (Dep)} = +8$', '68'],
          ['**Tổng Tài sản**', '**120**', '**+33**', '**153**'],
          ['Phải trả ($AP$) & Vay dài hạn', '70', '$+4\\text{ (AP)} + 15\\text{ (Vay mới)} = +19$', '89'],
          ['Vốn góp & LN giữ lại', '50', '$+20\\text{ (NI)} - 6\\text{ (Cổ tức)} = +14$', '64'],
          ['**Tổng Nợ + Vốn chủ**', '**120**', '**+33**', '**153**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Dù $\\text{EBITDA}$ đạt 40 tỷ, $CFO$ chỉ còn 14 tỷ (và $FCF = -4$ tỷ) do mở rộng phải thu và tồn kho hút 16 tỷ tiền mặt; Bảng CĐKT cuối kỳ khớp chính xác 153 = 153 tỷ và Tiền cuối = 20 tỷ.',
    },
    links: [
      {
        ch: 44,
        note: 'Phân tích cách rút ngắn ngày thu nợ $DSO$ và tồn kho $DIO$ để giải phóng 16 tỷ vốn lưu động đang khóa $CFO$.',
      },
      {
        ch: 47,
        note: 'Kết hợp dữ liệu KQKD và Bảng CĐKT qua mô hình DuPont và $EVA$ để đo hiệu quả trên vốn đầu tư.',
      },
      {
        ch: 33,
        note: 'Đối chiếu số dư tồn kho và doanh thu trên sổ với công suất xưởng và điểm nghẽn giao hàng thực tế.',
      },
    ],
    libraryLinks: [
      { href: '/accounting/#ch2', label: 'Nguyên lý kế toán · Bài 02: Giới thiệu BCTC' },
      { href: '/accounting/#ch16', label: 'Nguyên lý kế toán · Bài 16: Lưu chuyển tiền tệ' },
      { href: '/accounting/#workshop', label: 'Xưởng thực hành ghi sổ kép (16 bút toán)' },
    ],
    traps: [
      {
        title: 'Nhầm EBITDA là dòng tiền mặt sẵn sàng trả nợ',
        detail:
          'Ở Tân Tiến, $\\text{EBITDA}$ đạt 40 tỷ nhưng sau lãi vay, thuế, vốn lưu động (+16 tỷ) và $\\text{CapEx}$ (18 tỷ), dòng tiền tự do thực chất âm 4 tỷ đồng.',
      },
      {
        title: 'Ghi nhận doanh thu ngay khi khách ứng trước tiền mặt',
        detail:
          'Tiền khách trả trước chỉ làm tăng Tiền và Nợ hợp đồng (Doanh thu chưa thực hiện); doanh thu chỉ xuất hiện khi hàng hoặc dịch vụ được bàn giao.',
      },
      {
        title: 'Tính CFO bằng Lãi ròng cộng Khấu hao mà bỏ quên vốn lưu động',
        detail:
          'Tính tắt $NI + Dep = 30$ tỷ bỏ qua biến động $AR$ và $Inv$ làm đánh giá dư khả năng tạo tiền tới 16 tỷ đồng.',
      },
    ],
    miniCase: {
      company: 'Công ty Dược phẩm Đông Phương',
      industry: 'Phân phối dược phẩm',
      scenario:
        'Báo cáo năm của Đông Phương ghi nhận Doanh thu 200 tỷ đồng, Lợi nhuận sau thuế $NI = 18$ tỷ, Khấu hao $Dep = 6$ tỷ. Trong năm, Phải thu tăng từ 24 lên 42 tỷ, Tồn kho tăng từ 30 lên 39 tỷ, Phải trả tăng từ 22 lên 27 tỷ. Công ty chi 10 tỷ mua kho lạnh ($\\text{CapEx}$), vay thêm 12 tỷ dài hạn và không chia cổ tức. Tiền đầu kỳ là 14 tỷ đồng.',
      question:
        'Lưu chuyển tiền thuần từ hoạt động kinh doanh ($CFO$) và số dư Tiền cuối kỳ của Đông Phương lần lượt bằng bao nhiêu?',
      options: [
        '$CFO = 24$ tỷ đồng; Tiền cuối kỳ = 40 tỷ đồng',
        '$CFO = 2$ tỷ đồng; Tiền cuối kỳ = 18 tỷ đồng',
        '$CFO = 46$ tỷ đồng; Tiền cuối kỳ = 62 tỷ đồng',
        '$CFO = -3$ tỷ đồng; Tiền cuối kỳ = 13 tỷ đồng',
      ],
      correct: 1,
      feedback: [
        'Bạn chỉ lấy $NI + Dep = 24$ tỷ mà bỏ quên phần hút tiền của Phải thu (+18) và Tồn kho (+9) cũng như phần giữ tiền từ Phải trả (+5).',
        'Chuẩn xác! $CFO = 18 + 6 - 18 - 9 + 5 = 2$ tỷ đồng, và Tiền cuối kỳ $= 14 + 2 - 10 + 12 = 18$ tỷ đồng.',
        'Bạn đã đảo ngược dấu vốn lưu động: Phải thu và Tồn kho tăng làm giảm tiền (dấu trừ), còn Phải trả tăng mới mang dấu cộng.',
        'Bạn trừ đúng $\\Delta AR$ và $\\Delta Inv$ nhưng lại quên cộng phần Phải trả nhà cung cấp tăng thêm $\\Delta AP = +5$ tỷ đồng.',
      ],
      solutionSteps: [
        'Tính biến động vốn lưu động: $\\Delta AR = 42 - 24 = +18$ tỷ; $\\Delta Inv = 39 - 30 = +9$ tỷ; $\\Delta AP = 27 - 22 = +5$ tỷ.',
        'Tính $CFO = NI + Dep - \\Delta AR - \\Delta Inv + \\Delta AP = 18 + 6 - 18 - 9 + 5 = 2$ tỷ đồng.',
        'Tổng hợp các luồng tiền: $CFI = -10$ tỷ và $CFF = +12$ tỷ $\\Rightarrow$ Tiền cuối kỳ $= 14 + 2 - 10 + 12 = 18$ tỷ đồng.',
      ],
      solutionTable: {
        caption: 'Cầu nối dòng tiền — Dược phẩm Đông Phương (tỷ đồng)',
        headers: ['Khoản mục', 'Phép tính', 'Giá trị'],
        rows: [
          ['$NI + Dep$', '$18 + 6$', '+24'],
          ['$-\\Delta AR - \\Delta Inv + \\Delta AP$', '$-18 - 9 + 5$', '-22'],
          ['**Dòng tiền kinh doanh ($CFO$)**', '$24 - 22$', '**+2**'],
          ['Đầu tư ($CFI$) & Tài trợ ($CFF$)', '$-10 + 12$', '+2'],
          ['**Tiền cuối kỳ** (Đầu kỳ 14 + Tổng biến động 4)', '$14 + 2 + 2$', '**18**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      universityExtension:
        '**Mở rộng bậc đại học:** Tỷ số chất lượng lợi nhuận ($CFO / NI = 2 / 18 \\approx 0,11$) thấp xa mức 1,0 cảnh báo tăng trưởng doanh thu dựa nặng vào bán chịu và tồn kho. Trong định giá, nhà phân tích dùng thêm Dòng tiền tự do doanh nghiệp $FCFF = CFO + \\text{Lãi vay}(1 - T) - \\text{CapEx}$.',
    },
  },

  // =========================================================================
  // BÀI 42: Chi phí, hòa vốn và quyết định
  // =========================================================================
  {
    title: 'Chi phí, hòa vốn và quyết định',
    en: 'Cost behavior & CVP',
    question:
      'Quán bán 4.000 ly mỗi tháng, giá 45 nghìn, biến phí 20 nghìn, định phí 80 triệu. Chọn phương án giúp lãi đạt ít nhất 30 triệu. Mọi dữ kiện khác giữ nguyên.',
    metrics: ['Ly tháng', 'Lãi triệu'],
    options: [
      {
        label: 'Giảm giá 5 nghìn để bán 5.000 ly',
        values: [5000, 20],
        reason: 'Đóng góp 20 nghìn × 5.000 = 100 triệu, còn 20 sau định phí. Phục vụ thêm một nghìn đơn mà lãi không đổi.',
      },
      {
        label: 'Giữ giá, giảm biến phí 3 nghìn nhờ định mức',
        values: [4000, 32],
        reason: '4.000 × 28 nghìn − 80 triệu = 32 triệu. Phải theo dõi chất lượng và phản ứng khách.',
      },
    ],
    best: 1,
    why: 'Đòn bẩy về giá và biến phí tác động lên toàn bộ lượng bán. Khi công suất đầy, kiểm tra chi phí tăng ca và định phí phát sinh thêm.',
    intuition:
      'Trên đồ thị hòa vốn, giữ giá và hạ biến phí cải thiện số dư đảm phí trên toàn bộ sản lượng hiện có, tạo đòn bẩy lợi nhuận mạnh hơn hẳn việc hạ giá để đuổi theo số lượng. Khi ra quyết định ngắn hạn, chỉ giữ lại các dòng tiền tương lai thực sự thay đổi giữa hai phương án.',
    mechanisms: [
      {
        heading: 'Phân loại chi phí và CVP đa sản phẩm',
        body: 'Trong phạm vi công suất phù hợp, tổng định phí không đổi còn tổng biến phí biến thiên tuyến tính theo mức hoạt động. Với danh mục nhiều sản phẩm, điểm hòa vốn dùng số dư đảm phí bình quân gia quyền theo cơ cấu bán dự kiến.',
        points: [
          'Số dư đảm phí đơn vị ($CM = P - VC$) là phần thu để bù đắp định phí và tạo lợi nhuận.',
          'Vượt ngưỡng công suất khiến định phí nhảy bậc (thêm ca, thuê thêm kho), làm đường tổng chi phí gãy khúc.',
        ],
      },
      {
        heading: 'Biên an toàn và Độ bẩy hoạt động (DOL)',
        body: 'Biên an toàn đo khoảng cách doanh số trước khi chạm điểm lỗ, còn Độ bẩy hoạt động ($DOL$) đo phần trăm thay đổi của $\\text{EBIT}$ khi doanh thu đổi 1%. Doanh nghiệp định phí cao có $DOL$ lớn: lãi tăng vọt khi vượt hòa vốn nhưng rơi nhanh khi cầu giảm.',
        points: [
          'Biên an toàn tỷ lệ ($MOS\\% = (Q - Q_{BE}) / Q$) càng hẹp thì rủi ro lỗ hoạt động càng cao.',
          'Tại đúng điểm hòa vốn ($\\text{EBIT} = 0$), $DOL$ không xác định và chỉ dùng gần mức sản lượng gốc.',
        ],
      },
      {
        heading: 'Chi phí thích hợp cho đơn đặc biệt và Tự làm hay Mua',
        body: 'Giá thành kế toán đầy đủ chứa định phí phân bổ không tránh được nên dễ gây sai lầm khi nhận đơn hàng giá thấp hoặc xét thuê ngoài. Quyết định chuẩn chỉ tính chi phí biến đổi tăng thêm, định phí riêng tránh được và chi phí cơ hội của công suất khan hiếm.',
        points: [
          'Chi phí chìm đã chi và định phí chung vẫn trả dù chọn phương án nào đều bị loại khỏi bảng so sánh.',
          'Nếu máy đã chạy kín chỗ, nhận đơn mới phải cộng thêm chi phí cơ hội là số dư đảm phí của đơn hàng thường bị cắt.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Điểm hòa vốn đa sản phẩm và Mục tiêu lợi nhuận',
        math: 'Q_{BE} = \\frac{FC}{\\overline{CM}}, \\quad \\overline{CM} = \\sum_{i=1}^{k} w_i (P_i - VC_i)',
        vars: '$FC$: Định phí kỳ; $w_i$: Tỷ trọng sản lượng mặt hàng $i$; $P_i, VC_i$: Giá và biến phí đơn vị.',
        rule: 'Khi đặt mục tiêu lợi nhuận trước thuế $\\text{EBIT}_{\\text{mục tiêu}}$, thay tử số thành $FC + \\text{EBIT}_{\\text{mục tiêu}}$ và giữ nguyên giả định cơ cấu $w_i$.',
      },
      {
        name: 'Độ bẩy hoạt động (DOL)',
        math: 'DOL = \\frac{\\text{Tổng } CM}{\\text{EBIT}}, \\quad \\%\\Delta \\text{EBIT} \\approx DOL \\times \\%\\Delta \\text{Doanh thu}',
        vars: '$\\text{Tổng } CM$: Tổng số dư đảm phí; $\\text{EBIT} = \\text{Tổng } CM - FC$.',
        rule: 'Giá trị $DOL$ thay đổi theo từng mức sản lượng và không còn tuyến tính nếu định phí nhảy bậc.',
      },
      {
        name: 'Lợi nhuận tăng thêm trong quyết định ngắn hạn',
        math: '\\Delta \\text{EBIT} = \\Delta R - \\Delta C_{\\text{tránh được}} - C_{\\text{cơ hội}}',
        vars: '$\\Delta R$: Doanh thu tăng thêm; $\\Delta C_{\\text{tránh được}}$: Chi phí thay đổi thực tế; $C_{\\text{cơ hội}}$: Lợi ích bị hy sinh.',
        rule: 'Loại hoàn toàn chi phí chìm và định phí chung không đổi trước khi kết luận.',
      },
    ],
    workedExample: {
      company: 'Nhà máy Nhựa Gia dụng Trường Phát',
      industry: 'Sản xuất công nghiệp',
      setup:
        'Trường Phát sản xuất hộp Loại A (giá 50 nghìn, biến phí 30 nghìn, $CM_A = 20$ nghìn, tỷ trọng 60%) và Loại B (giá 80 nghìn, biến phí 45 nghìn, $CM_B = 35$ nghìn, tỷ trọng 40%). Định phí nhà máy 520 triệu/tháng; hiện bán 30.000 hộp/tháng (18.000 A và 12.000 B), công suất tối đa 32.000 hộp. Đối tác đặt đơn đặc biệt 4.000 hộp A giá 42 nghìn (biến phí 30 nghìn, tốn thêm 10 triệu làm khuôn).',
      steps: [
        {
          label: 'Bước 1 — Điểm hòa vốn đa sản phẩm',
          detail:
            '$\\overline{CM} = 0,6 \\times 20 + 0,4 \\times 35 = 26$ nghìn/hộp $\\Rightarrow Q_{BE} = \\frac{520.000}{26} = 20.000$ hộp/tháng (12.000 A và 8.000 B).',
        },
        {
          label: 'Bước 2 — Biên an toàn và DOL ở mức 30.000 hộp',
          detail:
            'Tổng $CM = 30.000 \\times 26\\text{ nghìn} = 780$ triệu; $\\text{EBIT} = 780 - 520 = 260$ triệu. Biên an toàn $MOS = \\frac{30.000 - 20.000}{30.000} = 33,33\\%$; $DOL = \\frac{780}{260} = 3,0$.',
        },
        {
          label: 'Bước 3 — Đơn đặc biệt 4.000 hộp A với công suất dư 2.000 hộp',
          detail:
            'Nhận đủ 4.000 hộp buộc cắt 2.000 hộp A bán lẻ (chi phí cơ hội $2.000 \\times 20\\text{ nghìn} = 40$ triệu), làm $\\Delta \\text{EBIT} = 4.000 \\times (42 - 30) - 10 - 40 = -2$ triệu. Nếu chỉ nhận đúng 2.000 hộp công suất dư, $\\Delta \\text{EBIT} = 2.000 \\times 12 - 10 = +14$ triệu đồng.',
        },
      ],
      table: {
        caption: 'So sánh phương án xử lý đơn đặc biệt — Nhựa Trường Phát (triệu đồng)',
        headers: ['Chỉ tiêu', 'Hiện trạng (30.000 sp)', 'Nhận đủ 4.000 sp', 'Đề xuất: 2.000 sp dư'],
        rows: [
          ['Đóng góp bán thường', '780', '740 (mất 2.000 A)', '780'],
          ['Lãi gộp đơn đặc biệt (trước khuôn)', '0', '+48', '+24'],
          ['Chi phí khuôn riêng & Định phí', '-520', '-530 (-10 khuôn)', '-530 (-10 khuôn)'],
          ['**Lợi nhuận hoạt động (EBIT)**', '**260**', '**258 (giảm 2)**', '**274 (tăng +14)**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Nhận trọn 4.000 hộp làm $EBIT$ giảm 2 triệu vì mất đơn giá 50 nghìn; giới hạn ở 2.000 hộp công suất dư giúp tăng thêm +14 triệu đồng lợi nhuận.',
    },
    links: [
      {
        ch: 33,
        note: 'Khi đạt trần công suất tại điểm nghẽn, chi phí cơ hội quyết định mức giá tối thiểu cho đơn nhận thêm.',
      },
      {
        ch: 29,
        note: 'Kết hợp độ co giãn cầu với số dư đảm phí để định giá tối đa hóa tổng $CM$ thay vì giảm giá đại trà.',
      },
      {
        ch: 43,
        note: 'Dùng định mức biến phí và định phí chuẩn từ phân tích CVP làm nền xây dựng ngân sách linh hoạt.',
      },
    ],
    libraryLinks: [
      { href: '/accounting/#ch19', label: 'Nguyên lý kế toán · Bài 19: Phân tích CVP' },
      { href: '/accounting/#ch26', label: 'Nguyên lý kế toán · Bài 26: Quyết định ngắn hạn' },
    ],
    traps: [
      {
        title: 'Từ chối đơn hàng chỉ vì giá thấp hơn giá thành kế toán đầy đủ',
        detail:
          'Cộng định phí phân bổ (17,33 nghìn) nâng giá thành hộp A lên 47,33 nghìn khiến người đọc tưởng giá 42 nghìn bị lỗ, bỏ mất +14 triệu từ công suất nhàn rỗi.',
      },
      {
        title: 'Bỏ quên chi phí cơ hội khi nhà máy đã chạm trần công suất',
        detail:
          'Chỉ tính $48 - 10 = +38$ triệu mà quên mất 40 triệu đóng góp từ 2.000 hộp bán lẻ bị cắt khiến doanh nghiệp lỗ thực 2 triệu đồng.',
      },
      {
        title: 'Ngoại suy DOL cố định ngoài phạm vi công suất phù hợp',
        detail:
          '$DOL = 3,0$ chỉ đúng quanh mốc 30.000 hộp; khi tụt sát hòa vốn $DOL$ vọt cao, còn vượt trần công suất thì định phí nhảy bậc.',
      },
    ],
    miniCase: {
      company: 'Công ty Cơ khí chính xác Việt Hưng',
      industry: 'Gia công cơ khí',
      scenario:
        'Việt Hưng tự gia công 10.000 linh kiện K10 mỗi quý với chi phí đơn vị: Vật liệu 40 nghìn, Nhân công 25 nghìn, Biến phí chung 15 nghìn, Định phí phân xưởng phân bổ 30 nghìn (tổng giá thành 110 nghìn/chiếc). Nhà cung cấp chào bán 10.000 chiếc giá 92 nghìn/chiếc. Nếu thuê ngoài, Việt Hưng tránh được toàn bộ biến phí và 50 triệu lương giám sát riêng dây chuyền K10; 250 triệu định phí còn lại là khấu hao không tránh được. Mặt bằng giải phóng có thể cho thuê ngay thu ròng 100 triệu đồng/quý.',
      question:
        'So với tự gia công, thuê ngoài trọn gói 10.000 linh kiện K10 làm lợi nhuận quý của Việt Hưng thay đổi thế nào?',
      options: [
        'Tăng 180 triệu đồng vì giá mua 92 nghìn thấp hơn giá thành đầy đủ 110 nghìn',
        'Giảm 70 triệu đồng vì giá mua 920 triệu cao hơn chi phí tự làm tránh được 850 triệu',
        'Tăng 30 triệu đồng nhờ tiết kiệm 850 triệu chi phí tự làm và thu thêm 100 triệu tiền thuê mặt bằng',
        'Giảm 120 triệu đồng vì biến phí tự sản xuất chỉ tốn 800 triệu so với 920 triệu mua ngoài',
      ],
      correct: 2,
      feedback: [
        'Bạn đã cộng nhầm 250 triệu khấu hao không tránh được vào khoản tiết kiệm và bỏ qua 100 triệu tiền thuê mặt bằng.',
        'Bạn tính đúng chi phí tự sản xuất tránh được (850 triệu) nhưng lại quên chi phí cơ hội 100 triệu tiền cho thuê mặt bằng bị mất nếu tự làm.',
        'Chính xác! Tổng lợi ích thích hợp khi thuê ngoài là $800 + 50 + 100 = 950$ triệu đồng, vượt giá mua 920 triệu nên lãi quý tăng +30 triệu đồng.',
        'Bạn chỉ tính biến phí (800 triệu) mà bỏ sót 50 triệu lương giám sát tránh được và 100 triệu thu nhập cho thuê mặt bằng.',
      ],
      solutionSteps: [
        'Tính biến phí tránh được: $10.000 \\times (40 + 25 + 15) = 800$ triệu đồng; cộng 50 triệu lương giám sát riêng thành 850 triệu chi phí tự làm tránh được (loại 250 triệu khấu hao không đổi).',
        'Cộng chi phí cơ hội của mặt bằng nếu tiếp tục tự làm: 100 triệu/quý $\\Rightarrow$ Tổng chi phí thích hợp của tự làm $= 850 + 100 = 950$ triệu đồng.',
        'So với giá mua ngoài $10.000 \\times 92\\text{ nghìn} = 920$ triệu: thuê ngoài giúp tăng lợi nhuận ròng $950 - 920 = +30$ triệu đồng/quý.',
      ],
      solutionTable: {
        caption: 'Phân tích chi phí thích hợp Make-or-Buy — Việt Hưng (triệu đồng)',
        headers: ['Khoản mục', 'Tự làm', 'Thuê ngoài', 'Chênh lệch (Thuê − Tự làm)'],
        rows: [
          ['Giá mua ngoài (10.000 × 92 nghìn)', '0', '-920', '-920'],
          ['Biến phí + Lương giám sát tránh được', '-850', '0', '+850'],
          ['Cho thuê mặt bằng giải phóng', '0', '+100', '+100'],
          ['Khấu hao nhà xưởng không tránh được', '-250', '-250', '0'],
          ['**Tổng chi phí ròng**', '**-1.100**', '**-1.070**', '**+30 (Thuê ngoài lợi hơn)**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      universityExtension:
        '**Mở rộng bậc đại học:** Giải điểm bàng quan sản lượng $Q^*$: $80Q^* + 50.000 + 100.000 = 92Q^* \\Rightarrow Q^* = 12.500$ chiếc/quý. Dưới 12.500 chiếc thuê ngoài có lợi hơn; vượt 12.500 chiếc tự sản xuất rẻ hơn vì định phí và tiền mặt bằng được chia đều trên nhiều sản phẩm.',
    },
  },

  // =========================================================================
  // BÀI 43: Ngân sách và phân tích sai lệch
  // =========================================================================
  {
    title: 'Ngân sách và phân tích sai lệch',
    en: 'Budgeting & variance analysis',
    question:
      'Dự toán 1.000 đơn với biến phí chuẩn 20 nghìn mỗi đơn, thực tế 1.200 đơn tốn 25 triệu. Chọn cơ sở đánh giá phần chi vượt do vận hành sau khi tách sản lượng.',
    metrics: ['Ngân sách triệu', 'Vượt chi triệu'],
    options: [
      {
        label: 'Ngân sách tĩnh',
        values: [20, 5],
        reason: 'Chênh 5 gồm 4 triệu do 200 đơn tăng thêm và 1 triệu chi phí vượt chuẩn ở lượng thực.',
      },
      {
        label: 'Ngân sách linh hoạt',
        values: [24, 1],
        reason: 'Tính lại 1.200 × 20 nghìn. Phần còn lại 1 triệu cần điều tra giá mua, hao hụt và cơ cấu món.',
      },
    ],
    best: 1,
    why: 'Khi hoạt động tăng, dùng ngân sách tĩnh để đánh giá năng suất có thể phạt người quản lý vì phục vụ thêm khách.',
    intuition:
      'Ngân sách tĩnh khóa chi tiêu theo sản lượng kế hoạch ban đầu, khiến tăng trưởng đơn hàng bị hiểu nhầm thành vượt chi phí. Khi điều chỉnh định mức về đúng sản lượng thực tế qua ngân sách linh hoạt, phần chênh lệch còn lại mới phản ánh đúng giá mua và hiệu suất vận hành.',
    mechanisms: [
      {
        heading: 'Chuỗi ngân sách tổng thể (Master Budget)',
        body: 'Ngân sách tổng thể khởi đầu từ dự báo tiêu thụ, suy ra ngân sách sản xuất có xét tồn kho mục tiêu, sau đó tính dự toán vật liệu, nhân công, sản xuất chung và quy đổi thành ngân sách tiền mặt dựa trên lịch thu nợ và trả nhà cung cấp.',
        points: [
          'Ngân sách sản xuất bằng sản lượng bán dự kiến cộng tồn thành phẩm cuối mục tiêu trừ tồn đầu kỳ.',
          'Ngân sách tiền mặt loại bỏ khấu hao phi tiền mặt để xác định đúng tháng thiếu tiền cần vay hạn mức.',
        ],
      },
      {
        heading: 'Phân tích sai lệch 3 cấp độ: Tĩnh, Linh hoạt và Giá – Lượng',
        body: 'Chèn Ngân sách linh hoạt vào giữa Thực tế và Ngân sách tĩnh giúp tách Sai lệch Sản lượng bán (Cấp 2) khỏi Sai lệch Hiệu quả vận hành. Ở Cấp 3, sai lệch chi phí đầu vào được tách tiếp thành Sai lệch Giá mua và Sai lệch Lượng tiêu hao.',
        points: [
          'Phòng Thu mua chịu trách nhiệm chính về Sai lệch Giá $AQ \\times (AP - SP)$ khi đàm phán đơn giá.',
          'Xưởng Sản xuất chịu trách nhiệm về Sai lệch Lượng $SP \\times (AQ - SQ)$ do hao hụt hoặc năng suất.',
        ],
      },
      {
        heading: 'Hành vi lập ngân sách và Dự báo cuốn chiếu',
        body: 'Gắn thưởng cứng với việc không vượt ngân sách tĩnh khuyến khích quản lý tạo đệm dự phòng (budgetary slack) bằng cách hạ thấp chỉ tiêu bán và thổi phồng định mức chi phí.',
        points: [
          'Tách dự báo trung thực phục vụ cung ứng khỏi mục tiêu thi đua để giảm động cơ bóp méo số liệu.',
          'Dùng dự báo cuốn chiếu (Rolling Forecast) cập nhật liên tục 12 tháng tới khi giả định thay đổi nhưng vẫn lưu kế hoạch gốc để đối chiếu.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Phương trình sản xuất trong ngân sách tổng thể',
        math: 'Q_{\\text{SX}} = Q_{\\text{bán}} + \\text{Tồn thành phẩm cuối} - \\text{Tồn thành phẩm đầu}',
        vars: '$Q_{\\text{SX}}$: Sản lượng cần sản xuất; $Q_{\\text{bán}}$: Sản lượng dự kiến tiêu thụ.',
        rule: 'Áp dụng tương tự để suy ra lượng nguyên liệu cần mua từ nhu cầu sản xuất và tồn kho vật tư mục tiêu.',
      },
      {
        name: 'Tách sai lệch Giá và sai lệch Lượng đầu vào',
        math: '\\text{Sai lệch Giá} = AQ \\times (AP - SP), \\quad \\text{Sai lệch Lượng} = SP \\times (AQ - SQ)',
        vars: '$AQ, AP$: Lượng và giá thực tế; $SQ$: Lượng chuẩn cho đầu ra thực tế; $SP$: Đơn giá chuẩn.',
        rule: 'Với chi phí, dương là Bất lợi (U) và âm là Thuận lợi (F); không cộng thêm phần tương tác vì đã nằm trong sai lệch giá.',
      },
      {
        name: 'Cầu nối lợi nhuận từ Ngân sách tĩnh sang Thực tế',
        math: '\\text{EBIT}_{\\text{thực}} - \\text{EBIT}_{\\text{tĩnh}} = \\left(\\text{EBIT}_{\\text{linh hoạt}} - \\text{EBIT}_{\\text{tĩnh}}\\right) + \\left(\\text{EBIT}_{\\text{thực}} - \\text{EBIT}_{\\text{linh hoạt}}\\right)',
        vars: '$\\text{EBIT}_{\\text{linh hoạt}}$: Lợi nhuận theo định mức chuẩn tại sản lượng thực tế.',
        rule: 'Giữ quy ước tác động lên lãi: doanh thu vượt chuẩn mang dấu cộng (F), chi phí vượt chuẩn mang dấu trừ (U).',
      },
    ],
    workedExample: {
      company: 'Công ty May mặc Bình An',
      industry: 'Dệt may xuất khẩu',
      setup:
        'Ngân sách tĩnh tháng dự toán 10.000 áo: giá bán 250 nghìn, định mức vải 1,5 m/áo với $SP = 80$ nghìn/m (120 nghìn/áo), biến phí khác 50 nghìn/áo ($CM = 80$ nghìn), định phí 500 triệu $\\Rightarrow \\text{EBIT}_{\\text{tĩnh}} = 300$ triệu. Thực tế bán 12.000 áo đúng giá 250 nghìn (doanh thu 3.000 triệu); thu mua đổi vải giá rẻ $AP = 75$ nghìn/m nhưng xưởng cắt tiêu hao $AQ = 19.200$ m (tổng chi vải 1.440 triệu); biến phí khác đúng chuẩn 600 triệu; định phí thực tế 510 triệu.',
      steps: [
        {
          label: 'Bước 1 — Dựng Ngân sách linh hoạt tại 12.000 áo',
          detail:
            'Tăng thêm 2.000 áo tạo Sai lệch Sản lượng $+2.000 \\times 80\\text{ nghìn} = +160$ triệu (F). Tại 12.000 áo, định mức vải chuẩn $SQ = 18.000$ m tốn 1.440 triệu, biến phí khác 600 triệu, định phí 500 triệu $\\Rightarrow \\text{EBIT}_{\\text{linh hoạt}} = 460$ triệu đồng.',
        },
        {
          label: 'Bước 2 — Tách sai lệch Cấp 3 trên nguyên liệu vải',
          detail:
            'Chi phí vải thực 1.440 triệu trùng khít mức linh hoạt 1.440 triệu (chênh Cấp 2 bằng 0). Nhưng tách Cấp 3 cho thấy: Sai lệch Giá $= 19.200 \\times (75 - 80) = -96$ triệu (Thuận lợi) và Sai lệch Lượng $= 80 \\times (19.200 - 18.000) = +96$ triệu (Bất lợi, hao dư 1.200 m).',
        },
        {
          label: 'Bước 3 — Hoàn tất cầu nối sang Lợi nhuận thực tế',
          detail:
            'Cộng sai lệch định phí $-10$ triệu ($510$ so với $500$): $\\text{EBIT}_{\\text{thực}} = 300 + 160 + 96 - 96 - 10 = 450$ triệu đồng. Vải rẻ giúp Thu mua ghi công +96 triệu nhưng gây co rút làm xưởng mất đúng -96 triệu.',
        },
      ],
      table: {
        caption: 'Cầu nối Ngân sách Tĩnh — Linh hoạt — Thực tế — May mặc Bình An (triệu đồng)',
        headers: ['Chỉ tiêu', 'Tĩnh (10.000)', 'Chênh Sản lượng', 'Linh hoạt (12.000)', 'Sai lệch Cấp 2–3', 'Thực tế (12.000)'],
        rows: [
          ['Doanh thu (250k/áo)', '2.500', '+500 (F)', '3.000', '0', '3.000'],
          ['Chi phí vải (18.000 m chuẩn)', '1.200', '+240 (U)', '1.440', 'Giá: -96 (F) / Lượng: +96 (U)', '1.440'],
          ['Biến phí khác & Định phí', '1.000', '+100 (U)', '1.100', '+10 (U) định phí', '1.110'],
          ['**Lợi nhuận (EBIT)**', '**300**', '**+160 (F)**', '**460**', '**-10 (U)**', '**450**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Báo cáo Cấp 3 bóc trần hai sai lệch triệt tiêu nhau ở mục vải (+96 triệu giá rẻ và -96 triệu hao hụt), giúp ban giám đốc xử lý đúng nút thắt chất lượng đầu vào.',
    },
    links: [
      {
        ch: 42,
        note: 'Lấy biến phí đơn vị chuẩn và định phí từ mô hình CVP làm đầu vào xây dựng ngân sách linh hoạt.',
      },
      {
        ch: 37,
        note: 'Phối hợp kiểm định vật tư để phòng mua hàng không đánh đổi chất lượng và tỷ lệ phế phẩm lấy đơn giá rẻ.',
      },
      {
        ch: 15,
        note: 'Gắn KPI sai lệch chi phí với tỷ lệ lỗi sản phẩm trong Thẻ điểm cân bằng để tránh tối ưu cục bộ.',
      },
    ],
    libraryLinks: [
      { href: '/accounting/#ch23', label: 'Nguyên lý kế toán · Bài 23: Lập ngân sách' },
      { href: '/accounting/#ch24', label: 'Nguyên lý kế toán · Bài 24: Chi phí định mức & sai lệch' },
    ],
    traps: [
      {
        title: 'Thấy sai lệch tổng bằng 0 liền kết luận vận hành hoàn hảo',
        detail:
          'Sai lệch Giá -96 triệu và Lượng +96 triệu triệt tiêu nhau trên báo cáo Cấp 2, che khuất lỗi nguyên liệu kém chất lượng làm tốn thêm 1.200 m vải.',
      },
      {
        title: 'Dùng ngân sách tĩnh thưởng phạt khi sản lượng biến động',
        detail:
          'Khi lượng bán tăng 20%, so chi phí thực với dự toán tĩnh biến tăng trưởng đơn hàng thành lỗi vượt chi phí.',
      },
      {
        title: 'Tạo đệm dự phòng (Budgetary Slack) để dễ đạt KPI',
        detail:
          'Thưởng cứng theo mức bám sát dự toán khiến các phòng ban cố tình khai thấp doanh thu và khai cao chi phí chuẩn.',
      },
    ],
    miniCase: {
      company: 'Công ty Thực phẩm Xanh VinaFresh',
      industry: 'Chế biến thực phẩm',
      scenario:
        'Định mức sản xuất 1 thùng nước ép là $4\\text{ kg}$ trái cây với giá chuẩn $SP = 25$ nghìn/kg. Tháng này công ty dự toán làm 2.000 thùng nhưng thực tế sản xuất 2.500 thùng, mua và xuất dùng toàn bộ $AQ = 10.600\\text{ kg}$ với giá thực tế $AP = 23$ nghìn/kg.',
      question:
        'Tại đầu ra thực tế 2.500 thùng, Sai lệch Giá và Sai lệch Lượng nguyên liệu của VinaFresh lần lượt bằng bao nhiêu?',
      options: [
        'Sai lệch Giá 21,2 triệu Thuận lợi; Sai lệch Lượng 65,0 triệu Bất lợi',
        'Sai lệch Giá 21,2 triệu Thuận lợi; Sai lệch Lượng 15,0 triệu Bất lợi',
        'Sai lệch Giá 20,0 triệu Thuận lợi; Sai lệch Lượng 13,8 triệu Bất lợi',
        'Sai lệch Giá 21,2 triệu Bất lợi; Sai lệch Lượng 15,0 triệu Thuận lợi',
      ],
      correct: 1,
      feedback: [
        'Bạn đã so 10.600 kg với định mức tĩnh 8.000 kg (2.000 thùng) thay vì định mức linh hoạt 10.000 kg (2.500 thùng).',
        'Chính xác! $SQ = 2.500 \\times 4 = 10.000\\text{ kg}$; Sai lệch Giá $= 10.600 \\times (23 - 25) = -21,2$ triệu (Thuận lợi) và Sai lệch Lượng $= 25 \\times (10.600 - 10.000) = +15,0$ triệu (Bất lợi).',
        'Bạn đã đảo trọng số giữa $AQ$ và $SQ$, và giữa $SP$ với $AP$ trong hai công thức sai lệch.',
        'Trị số đúng nhưng bạn gắn ngược chiều Thuận lợi và Bất lợi cho chi phí.',
      ],
      solutionSteps: [
        'Tính lượng chuẩn linh hoạt cho 2.500 thùng thực tế: $SQ = 2.500 \\times 4 = 10.000\\text{ kg}$.',
        'Tính Sai lệch Giá $= AQ \\times (AP - SP) = 10.600 \\times (23 - 25) = -21,2$ triệu đồng (Thuận lợi).',
        'Tính Sai lệch Lượng $= SP \\times (AQ - SQ) = 25 \\times (10.600 - 10.000) = +15,0$ triệu đồng (Bất lợi).',
      ],
      solutionTable: null,
      universityExtension:
        '**Mở rộng bậc đại học:** Nếu lượng mua ($Q_{\\text{mua}}$) khác lượng dùng ($Q_{\\text{dùng}}$), Sai lệch Giá mua được ghi nhận ngay lúc nhập kho ($PPV = Q_{\\text{mua}}(AP - SP)$) để giữ sổ tồn kho theo giá chuẩn $SP$, tách biệt hoàn toàn với Sai lệch Lượng tại xưởng ($SP(Q_{\\text{dùng}} - SQ)$).',
    },
  },

  // =========================================================================
  // BÀI 44: Vốn lưu động và thanh khoản
  // =========================================================================
  {
    title: 'Vốn lưu động và thanh khoản',
    en: 'Working capital & cash conversion cycle',
    question:
      'Mộc có 50 ngày tồn, 35 ngày thu nợ và 25 ngày trả nhà cung cấp. Muốn chu kỳ tiền không quá 45 ngày mà vẫn trả đúng hạn 25 ngày.',
    metrics: ['Chu kỳ ngày', 'Ngày trả'],
    options: [
      {
        label: 'Giảm tồn xuống 38 và thu nợ xuống 30',
        values: [43, 25],
        reason: '38 + 30 − 25 = 43 ngày. Giảm 17 ngày tài trợ trung bình nhưng cần theo dõi hết hàng.',
      },
      {
        label: 'Giữ tồn và thu nợ, tự trả chậm hơn',
        values: [45, 40],
        reason: 'Chu kỳ tiền đạt 45 nhưng vi phạm thời hạn đã thống nhất. Nguy cơ mất chiết khấu và nguồn cung.',
      },
    ],
    best: 0,
    why: 'Thương lượng điều khoản trước khi thay đổi. Rút ngắn chu kỳ bằng cách đẩy rủi ro lên đối tác có thể làm tổng chi phí tăng.',
    intuition:
      'Chu kỳ chuyển đổi tiền mặt ($CCC = DIO + DSO - DPO$) đo số ngày đồng tiền bị giam giữa lúc trả nhà cung cấp và lúc thu tiền khách hàng. Tự ý trả chậm nhà cung cấp làm mất chiết khấu đắt đỏ và uy tín nguồn hàng, trong khi nén $DIO$ và $DSO$ thực sự giải phóng tiền mặt bền vững.',
    mechanisms: [
      {
        heading: 'Ba đồng hồ vận hành và Chu kỳ chuyển đổi tiền mặt',
        body: 'Các chỉ số $DIO$, $DSO$ và $DPO$ quy đổi số dư tồn kho, phải thu và phải trả trên Bảng cân đối kế toán sang số ngày hoạt động thực tế. Khi rút ngắn từng đồng hồ, lượng tiền giải phóng phải tính theo đúng dòng doanh thu ngày hoặc giá vốn ngày tương ứng.',
        points: [
          '$CCC$ âm xảy ra khi doanh nghiệp thu tiền trước hoặc bán lẻ tiền mặt trong khi nhà cung cấp cho nợ dài ($DPO > DIO + DSO$).',
          'Dùng số dư bình quân đầu và cuối kỳ để tránh sai lệch từ biến động mùa vụ cuối năm.',
        ],
      },
      {
        heading: 'Thanh khoản tĩnh vs dự báo tiền động',
        body: 'Tỷ số hiện hành và tỷ số nhanh phản ánh khả năng trả nợ ngắn hạn tại một ngày khóa sổ nhưng có thể gây chủ quan nếu tồn kho lỗi thời hoặc nợ phải thu khó đòi.',
        points: [
          'Tỷ số nhanh loại hàng tồn kho khỏi tử số để đo phần tài sản dễ chuyển thành tiền nhất.',
          'Quản trị thanh khoản hiệu quả đòi hỏi lịch dự báo tiền theo tuần và kiểm tra hạn mức tín dụng dự phòng khi khách lớn chậm trả.',
        ],
      },
      {
        heading: 'Chi phí vốn ngầm khi bỏ qua chiết khấu thanh toán sớm',
        body: 'Điều khoản 2/10 net 30 (giảm 2% nếu trả trong 10 ngày, hạn chót 30 ngày) không hề miễn phí nếu giữ tiền tới ngày 30. Từ bỏ 2% để lấy thêm 20 ngày tín dụng tương đương vay nhà cung cấp ở lãi suất hiệu dụng quy năm lên tới 44,6%/năm.',
        points: [
          'Khi lãi suất quy năm của chiết khấu bị bỏ qua cao hơn lãi suất hạn mức ngân hàng, doanh nghiệp nên rút hạn mức để thanh toán sớm.',
          'Đàm phán kéo dài $DPO$ minh bạch khác hoàn toàn với việc tự ý trả trễ hạn làm mất nguồn cung ưu tiên.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Ba chỉ số vòng quay và Chu kỳ tiền (CCC)',
        math: 'DIO = \\frac{\\overline{Inv}}{\\text{COGS}} \\times 365, \\quad DSO = \\frac{\\overline{AR}}{\\text{Doanh thu bán chịu}} \\times 365, \\quad DPO = \\frac{\\overline{AP}}{\\text{Mua chịu}} \\times 365',
        vars: '$\\overline{Inv}, \\overline{AR}, \\overline{AP}$: Số dư bình quân đầu và cuối kỳ; $CCC = DIO + DSO - DPO$.',
        rule: 'Nếu báo cáo ngoài không tách Mua chịu, có thể tạm thay mẫu số $DPO$ bằng $\\text{COGS}$ khi tồn kho ổn định và nêu rõ giả định.',
      },
      {
        name: 'Lượng tiền giải phóng từ nén vốn lưu động',
        math: '\\Delta \\text{Tiền} = \\frac{\\text{COGS}}{365}(-\\Delta DIO) + \\frac{\\text{Doanh thu}}{365}(-\\Delta DSO) + \\frac{\\text{Mua chịu}}{365}(\\Delta DPO)',
        vars: '$\\Delta DIO, \\Delta DSO, \\Delta DPO$: Thay đổi số ngày (âm là rút ngắn, dương là kéo dài).',
        rule: 'Tính riêng từng cấu phần theo đúng mẫu số doanh thu hay giá vốn thay vì nhân chung $\\Delta CCC$ với một ước lượng thô.',
      },
      {
        name: 'Chi phí quy năm khi bỏ chiết khấu thương mại',
        math: 'r_{\\text{năm}} = \\left(1 + \\frac{d}{1 - d}\\right)^{\\frac{365}{N - n}} - 1',
        vars: '$d$: Tỷ lệ chiết khấu; $n$: Hạn hưởng chiết khấu (ngày); $N$: Hạn thanh toán chuẩn (ngày).',
        rule: 'So sánh $r_{\\text{năm}}$ (hoặc xấp xỉ đơn $\\frac{d}{1-d} \\times \\frac{365}{N-n}$) với lãi suất vay ngắn hạn để chốt ngày trả tối ưu.',
      },
    ],
    workedExample: {
      company: 'Công ty Phân phối Thiết bị Điện Minh An',
      industry: 'Phân phối & Bán buôn',
      setup:
        'Trong năm 365 ngày, Minh An có Doanh thu bán chịu 365 tỷ (1,0 tỷ/ngày), Giá vốn và lượng mua 292 tỷ (0,8 tỷ/ngày). Số dư bình quân: Tồn kho 48 tỷ, Phải thu 55 tỷ, Phải trả 24 tỷ. Nhà cung cấp áp dụng điều khoản 2/10 net 30, nhưng Minh An đang trả ngày 30 trong khi hạn mức ngân hàng lãi suất chỉ 8,5%/năm.',
      steps: [
        {
          label: 'Bước 1 — Tính DIO, DSO, DPO và CCC hiện tại',
          detail:
            '$DIO = \\frac{48}{292} \\times 365 = 60$ ngày; $DSO = \\frac{55}{365} \\times 365 = 55$ ngày; $DPO = \\frac{24}{292} \\times 365 = 30$ ngày $\\Rightarrow CCC = 60 + 55 - 30 = 85$ ngày (vốn lưu động ròng $NWC = 79$ tỷ đồng).',
        },
        {
          label: 'Bước 2 — Tính chính xác tiền mặt giải phóng khi nén DIO và DSO',
          detail:
            'Hạ $DIO$ xuống 45 ngày và $DSO$ xuống 40 ngày (giữ $DPO = 30$, $CCC$ mới còn 55 ngày): Tồn kho giảm $15 \\times 0,8 = 12$ tỷ (còn 36 tỷ); Phải thu giảm $15 \\times 1,0 = 15$ tỷ (còn 40 tỷ) $\\Rightarrow$ Tổng tiền giải phóng chính xác $= 12 + 15 = 27$ tỷ đồng.',
        },
        {
          label: 'Bước 3 — Đánh giá chi phí bỏ qua chiết khấu 2/10 net 30',
          detail:
            'Chậm trả 20 ngày để mất 2% tương đương lãi suất $r_{\\text{năm}} = (1 + \\frac{0,02}{0,98})^{365/20} - 1 \\approx 44,59\\%/\\text{năm}$ (lãi đơn 37,24%). So với lãi vay ngân hàng 8,5%/năm, dùng tiền giải phóng hoặc rút hạn mức để trả ngày 10 tiết kiệm 36,09 điểm phần trăm/năm.',
        },
      ],
      table: {
        caption: 'Hiệu quả giải phóng vốn lưu động — Thiết bị Điện Minh An (tỷ đồng)',
        headers: ['Khoản mục', 'Hiện trạng', 'Sau tối ưu', 'Tiền giải phóng'],
        rows: [
          ['Tồn kho (0,8 tỷ/ngày)', '48 tỷ (60 ngày)', '36 tỷ (45 ngày)', '+12'],
          ['Phải thu (1,0 tỷ/ngày)', '55 tỷ (55 ngày)', '40 tỷ (40 ngày)', '+15'],
          ['Phải trả (0,8 tỷ/ngày)', '24 tỷ (30 ngày)', '24 tỷ (30 ngày)', '0'],
          ['**NWC / Chu kỳ tiền ($CCC$)**', '**79 tỷ (85 ngày)**', '**52 tỷ (55 ngày)**', '**+27 tỷ đồng**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Giảm 15 ngày tồn kho và 15 ngày thu nợ giải phóng đúng 27 tỷ tiền mặt, đồng thời giúp Minh An tận dụng chiết khấu 2/10 net 30 để tránh chi phí ngầm 44,59%/năm.',
    },
    links: [
      {
        ch: 41,
        note: 'Biến động của $AR$, $Inv$ và $AP$ chính là phần điều chỉnh vốn lưu động chuyển hóa Lãi ròng thành $CFO$.',
      },
      {
        ch: 36,
        note: 'Áp dụng mô hình tồn kho an toàn và EOQ để cắt giảm $DIO$ xuống 45 ngày mà không đứt hàng.',
      },
      {
        ch: 37,
        note: 'Đàm phán điều khoản thanh toán và chiết khấu thương mại minh bạch với nhà cung cấp.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch16', label: 'Nguyên lý kế toán · Bài 16: Lưu chuyển tiền tệ' }],
    traps: [
      {
        title: 'Coi trả chậm và bỏ qua chiết khấu là nguồn vốn miễn phí',
        detail:
          'Từ bỏ điều khoản 2/10 net 30 khiến doanh nghiệp chịu chi phí vốn hiệu dụng tới 44,59%/năm, đắt gấp 5 lần vay ngân hàng.',
      },
      {
        title: 'Tin tưởng mù quáng vào Tỷ số thanh toán hiện hành trên 2,0',
        detail:
          'Tỷ số cao nhưng chứa đầy hàng tồn kho ế hoặc nợ phải thu quá hạn khó đòi vẫn không cứu được thanh khoản khi đến hạn trả lương.',
      },
      {
        title: 'Nhân ΔCCC với một mẫu số chung duy nhất để tính tiền giải phóng',
        detail:
          'Vì $DSO$ tính trên doanh thu ngày (1,0 tỷ) còn $DIO$ tính trên giá vốn ngày (0,8 tỷ), gộp chung mẫu số sẽ làm sai lệch số tiền mặt thu hồi.',
      },
    ],
    miniCase: {
      company: 'Công ty Dệt may Hưng Thịnh',
      industry: 'Dệt may & Nguyên phụ liệu',
      scenario:
        'Hưng Thịnh mua nguyên liệu 180 tỷ đồng/năm theo điều khoản 3/15 net 45 (chiết khấu 3% nếu trả trong 15 ngày, hạn chót 45 ngày). Công ty đang giữ tiền tới ngày 45 mới trả, dù còn dư hạn mức vay vốn lưu động ngân hàng lãi suất 9%/năm (1 năm = 365 ngày).',
      question:
        'Chi phí lãi suất hiệu dụng kép quy năm khi bỏ chiết khấu 3/15 net 45 bằng bao nhiêu, và Hưng Thịnh nên chọn cách trả nào?',
      options: [
        'Khoảng 44,9%/năm; nên rút hạn mức ngân hàng 9%/năm để trả ngày 15 và nhận chiết khấu 3%',
        'Chỉ tốn 3%/năm, thấp hơn lãi vay 9%/năm nên giữ tiền trả ngày 45 để khỏi vay ngân hàng',
        'Khoảng 28,0%/năm (tính trên 45 ngày); tiếp tục giữ tiền tới ngày 45 để kéo dài chu kỳ tiền',
        'Khoảng 37,6%/năm theo lãi kép; vẫn nên giữ tới ngày 45 vì kéo dài $DPO$ luôn có lợi hơn đi vay',
      ],
      correct: 0,
      feedback: [
        'Chính xác! Tỷ lệ kỳ 30 ngày là $3/97 \\approx 3,093\\%$, ghép kép $365/30 \\approx 12,17$ kỳ cho ra 44,87%/năm — rút hạn mức 9%/năm trả ngày 15 sinh lợi ròng lớn.',
        '3% là mức chiết khấu chỉ cho 30 ngày tăng thêm (45 − 15), không phải lãi suất quy năm để so với 9%/năm.',
        'Thời gian tín dụng tăng thêm là $45 - 15 = 30$ ngày chứ không phải 45 ngày, và 28% vẫn đắt hơn 9%/năm.',
        '37,6% là lãi đơn chứ chưa ghép kép (44,87%), và mức nào cũng đắt hơn lãi vay 9%/năm gấp 4–5 lần.',
      ],
      solutionSteps: [
        'Tính chi phí kỳ 30 ngày ($N - n = 45 - 15$): $\\frac{0,03}{1 - 0,03} = \\frac{0,03}{0,97} \\approx 3,0928\\%$.',
        'Quy đổi lãi kép quy năm: $r_{\\text{năm}} = (1 + \\frac{0,03}{0,97})^{365/30} - 1 = (1,030928)^{12,1667} - 1 \\approx 44,87\\%/\\text{năm}$.',
        'So sánh $44,87\\% \\gg 9\\% \\Rightarrow$ Rút hạn mức ngân hàng 9%/năm để thanh toán vào ngày 15 và hưởng trọn chiết khấu 3%.',
      ],
      solutionTable: null,
      universityExtension:
        '**Mở rộng bậc đại học:** Các doanh nghiệp đầu chuỗi dùng **Tài trợ chuỗi cung ứng (Reverse Factoring)**: ngân hàng đối tác thanh toán sớm cho nhà cung cấp ngay ngày 15 dựa trên hạn mức tín dụng thấp lãi của bên mua, giúp nhà cung cấp có tiền ngay trong khi bên mua vẫn giữ $DPO = 45$ ngày.',
    },
  },

  // =========================================================================
  // BÀI 45: Tiền tệ, ngân hàng và nguồn vốn
  // =========================================================================
  {
    title: 'Tiền tệ, ngân hàng và nguồn vốn',
    en: 'Financial institutions, securities & capital structure',
    question:
      'Dự án cần 500 triệu. Mộc phải giữ nghĩa vụ trả lãi tiền mặt mỗi năm dưới 40 triệu và chấp nhận nhượng tối đa 25% quyền sở hữu.',
    metrics: ['Lãi năm triệu', 'Tỷ lệ nhượng %'],
    options: [
      {
        label: 'Vay 500 triệu lãi 10%',
        values: [50, 0],
        reason: 'Không pha loãng nhưng lãi tiền 50 vượt giới hạn, chưa xét hoàn gốc.',
      },
      {
        label: 'Phát hành 20% vốn sau đầu tư',
        values: [0, 20],
        reason: 'Không có lãi bắt buộc theo giả định cổ phần phổ thông. Chủ cũ chia sẻ quyền và lợi ích tương lai.',
      },
    ],
    best: 1,
    why: 'Vốn chủ có chi phí cơ hội ngay cả khi không trả lãi cố định. Góp 500 lấy 20% hàm ý định giá sau đầu tư 2.500 triệu.',
    intuition:
      'Nợ vay tạo áp lực trả lãi và gốc cố định bất kể kết quả kinh doanh nhưng bảo toàn quyền sở hữu và sinh ra lá chắn thuế. Vốn cổ phần loại bỏ nghĩa vụ tiền mặt bắt buộc, đổi lại cổ đông cũ phải chia sẻ tăng trưởng tương lai và chịu chi phí cơ hội vốn cao hơn.',
    mechanisms: [
      {
        heading: 'Trung gian tài chính, Thị trường Sơ cấp và Thứ cấp',
        body: 'Ngân hàng nhận tiền gửi, sàng lọc tín dụng và cấp vốn lưu động hoặc vay dài hạn. Thị trường sơ cấp bơm vốn mới trực tiếp vào doanh nghiệp phát hành, còn thị trường thứ cấp chuyển nhượng giữa các nhà đầu tư để tạo thanh khoản và hình thành giá vốn thị trường.',
        points: [
          'Cần tách lãi suất danh nghĩa trên hợp đồng, lãi suất thực sau lạm phát và lãi suất hiệu dụng gồm phí thu xếp.',
          'Khớp kỳ hạn nguồn vốn: dùng hạn mức ngắn hạn cho nhu cầu mùa vụ, dùng vay dài hạn hoặc cổ phần cho tài sản nhiều năm.',
        ],
      },
      {
        heading: 'Lá chắn thuế của nợ và Lý thuyết Đánh đổi (Trade-off)',
        body: 'Theo Modigliani–Miller có thuế, lãi vay được khấu trừ thuế tạo lá chắn thuế giúp giảm chi phí vốn ban đầu. Tuy nhiên nợ quá cao làm tăng xác suất kiệt quệ tài chính và chi phí phá sản kỳ vọng, xác lập cấu trúc vốn mục tiêu cân bằng hai lực này.',
        points: [
          'Cấu trúc vốn tối ưu đạt được khi lợi ích lá chắn thuế biên từ nợ vay bằng chi phí kiệt quệ biên tăng thêm.',
          'Doanh nghiệp dòng tiền ổn định và nhiều tài sản thế chấp chịu được tỷ lệ nợ cao hơn công ty công nghệ biến động mạnh.',
        ],
      },
      {
        heading: 'CAPM, WACC và Điểm giao cắt đòn bẩy EPS–EBIT',
        body: 'Chi phí vốn chủ ($R_e$) đo bằng mô hình CAPM theo rủi ro hệ thống $\\beta$; kết hợp $R_e$ với chi phí nợ sau thuế theo tỷ trọng thị trường cho ra $\\text{WACC}$. Đòn bẩy nợ tạo ra ngưỡng $\\text{EBIT}^*$ mà phía trên đó nợ khuếch đại $EPS$, còn phía dưới đó lãi vay đè bẹp cổ đông.',
        points: [
          'Khi $\\text{EBIT} > \\text{EBIT}^*$, dùng nợ cho $EPS$ cao hơn nhờ số cổ phần lưu hành ít hơn.',
          'Khi $\\text{EBIT} < \\text{EBIT}^*$, phương án nhiều vốn chủ an toàn và bảo vệ lợi nhuận mỗi cổ phần tốt hơn.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Mô hình định giá tài sản vốn (CAPM)',
        math: 'R_e = R_f + \\beta \\times (R_m - R_f)',
        vars: '$R_f$: Lãi suất phi rủi ro; $\\beta$: Rủi ro hệ thống; $(R_m - R_f)$: Phần bù rủi ro thị trường.',
        rule: 'Phân biệt tổng lợi suất thị trường $R_m$ với phần bù rủi ro $(R_m - R_f)$ trước khi thế số.',
      },
      {
        name: 'Chi phí vốn bình quân gia quyền (WACC)',
        math: '\\text{WACC} = \\frac{E}{E + D} R_e + \\frac{D}{E + D} R_d (1 - T)',
        vars: '$E, D$: Giá trị thị trường của vốn chủ và nợ vay; $R_d$: Lãi suất nợ trước thuế; $T$: Thuế suất TNDN.',
        rule: 'Dùng tỷ trọng thị trường (hoặc mục tiêu) thay cho giá trị sổ sách; chỉ nhân $(1 - T)$ khi lãi vay được khấu trừ thuế.',
      },
      {
        name: 'Điểm bàng quan EPS–EBIT',
        math: '\\frac{(\\text{EBIT}^* - I_1)(1 - T)}{N_1} = \\frac{(\\text{EBIT}^* - I_2)(1 - T)}{N_2}',
        vars: '$I_1, I_2$: Lãi vay năm; $N_1, N_2$: Số lượng cổ phiếu lưu hành ở hai phương án.',
        rule: 'Dự báo $\\text{EBIT}$ ổn định trên $\\text{EBIT}^*$ ủng hộ vay nợ; biến động dưới $\\text{EBIT}^*$ ủng hộ vốn cổ phần.',
      },
    ],
    workedExample: {
      company: 'Công ty Cổ phần Logistics Đông Hải',
      industry: 'Vận tải & Kho bãi niêm yết',
      setup:
        'Đông Hải có vốn chủ thị trường $E = 600$ tỷ (30 triệu cổ phiếu giá 20.000 đồng) và 0 nợ vay, cần huy động 400 tỷ (tổng vốn mới 1.000 tỷ), thuế $T = 20\\%$. Thị trường có $R_f = 4,5\\%$, $(R_m - R_f) = 6,5\\%$, $\\beta = 1,2$ tại cấu trúc 40% nợ. Xét 2 phương án: PA1 (Vốn chủ) phát hành thêm 20 triệu cổ phiếu ($N_1 = 50$ triệu cp, $I_1 = 0$); PA2 (Nợ vay) phát hành 400 tỷ trái phiếu lãi suất $R_d = 10\\%$ ($N_2 = 30$ triệu cp, $I_2 = 40$ tỷ/năm).',
      steps: [
        {
          label: 'Bước 1 — Tính CAPM và WACC tại cấu trúc mục tiêu PA2 (60% E / 40% D)',
          detail:
            '$R_e = 4,5\\% + 1,2 \\times 6,5\\% = 12,3\\%$; $R_d(1 - T) = 10\\% \\times 0,8 = 8,0\\% \\Rightarrow \\text{WACC} = 0,6 \\times 12,3\\% + 0,4 \\times 8,0\\% = 10,58\\%$.',
        },
        {
          label: 'Bước 2 — Tìm điểm giao cắt EPS–EBIT',
          detail:
            'Giải $\\frac{\\text{EBIT}^* \\times 0,8}{50} = \\frac{(\\text{EBIT}^* - 40) \\times 0,8}{30} \\Rightarrow 30\\,\\text{EBIT}^* = 50\\,\\text{EBIT}^* - 2.000 \\Rightarrow \\text{EBIT}^* = 100$ tỷ đồng (tại đó cả hai cho $EPS = 1.600$ đồng/cp).',
        },
        {
          label: 'Bước 3 — Đối chiếu độ nhạy EPS theo các kịch bản EBIT',
          detail:
            'Tại $\\text{EBIT} = 160$ tỷ: PA2 đạt $EPS = 3.200$ đồng vượt PA1 (2.560 đồng). Nhưng tại $\\text{EBIT} = 40$ tỷ: lãi vay ngốn sạch lợi nhuận khiến $EPS$ của PA2 rơi về 0 đồng trong khi PA1 vẫn đạt 640 đồng.',
        },
      ],
      table: {
        caption: 'Bảng nhạy EPS theo EBIT — Logistics Đông Hải (đồng/cổ phiếu)',
        headers: ['Kịch bản', 'PA1: 100% Vốn chủ (50 tr cp)', 'PA2: 400 tỷ Nợ vay (30 tr cp)', 'Chênh lệch (PA2 − PA1)'],
        rows: [
          ['Suy yếu: $\\text{EBIT} = 40$ tỷ', '640 (Lãi ròng 32 tỷ)', '0 (Lãi ròng 0 tỷ)', '-640'],
          ['Giao cắt: $\\text{EBIT}^* = 100$ tỷ', '1.600 (Lãi ròng 80 tỷ)', '1.600 (Lãi ròng 48 tỷ)', '0'],
          ['Thuận lợi: $\\text{EBIT} = 160$ tỷ', '2.560 (Lãi ròng 128 tỷ)', '3.200 (Lãi ròng 96 tỷ)', '+640'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Tài trợ nợ đưa $\\text{WACC}$ về 10,58% và khuếch đại $EPS$ khi $\\text{EBIT} > 100$ tỷ, nhưng tạo rủi ro xóa sạch lợi nhuận cổ đông nếu $\\text{EBIT}$ rơi về 40 tỷ trở xuống.',
    },
    links: [
      {
        ch: 46,
        note: 'Dùng $\\text{WACC} = 10,58\\%$ làm suất chiết khấu chuẩn để thẩm định dòng tiền dự án mở rộng bằng $\\text{NPV}$.',
      },
      {
        ch: 44,
        note: 'Phân biệt hạn mức vay ngắn hạn nuôi chu kỳ tiền $CCC$ với trái phiếu dài hạn tài trợ hạ tầng.',
      },
      {
        ch: 4,
        note: 'Phát hành cổ phần mới tác động trực tiếp đến tỷ lệ biểu quyết và quyền kiểm soát quản trị công ty.',
      },
    ],
    libraryLinks: [
      { href: '/accounting/#ch13', label: 'Nguyên lý kế toán · Bài 13: Vay dài hạn và trái phiếu' },
      { href: '/accounting/#ch14', label: 'Nguyên lý kế toán · Bài 14: Vốn cổ phần và cổ tức' },
    ],
    traps: [
      {
        title: 'Coi vốn cổ phần là miễn phí vì không phải trả lãi hàng tháng',
        detail:
          'Cổ đông yêu cầu $R_e = 12,3\\%$ cao hơn nhiều so với chi phí nợ sau thuế 8,0% do chịu rủi ro sau cùng.',
      },
      {
        title: 'Tính WACC bằng trọng số giá trị sổ sách và quên lá chắn thuế',
        detail:
          'Giá trị sổ sách phản ánh quá khứ thay vì chi phí cơ hội thị trường hiện hành, còn bỏ $(1 - T)$ làm sai lệch chi phí nợ thực.',
      },
      {
        title: 'Nhầm giao dịch thứ cấp là doanh nghiệp huy động được vốn mới',
        detail:
          'Mua cổ phiếu từ cổ đông cũ trên sàn chứng khoán chỉ chuyển tiền giữa hai nhà đầu tư, không tăng thêm đồng tiền nào vào két công ty.',
      },
    ],
    miniCase: {
      company: 'Công ty Hạ tầng Kỹ thuật Bình Minh',
      industry: 'Hạ tầng & Năng lượng',
      scenario:
        'Bình Minh có cấu trúc vốn thị trường gồm 600 tỷ đồng Vốn chủ sở hữu và 400 tỷ đồng Nợ vay dài hạn chịu lãi trước thuế $R_d = 9\\%/\\text{năm}$. Thị trường ghi nhận $R_f = 4\\%$, phần bù rủi ro $(R_m - R_f) = 6\\%$, hệ số $\\beta = 1,25$, và thuế suất TNDN $T = 20\\%$. Dự án mở rộng trạm biến áp có rủi ro tương đồng doanh nghiệp đạt $IRR = 9,5\\%/\\text{năm}$.',
      question:
        'Chi phí vốn bình quân gia quyền (WACC) của Bình Minh bằng bao nhiêu và có nên chấp thuận dự án có IRR 9,5% không?',
      options: [
        '$\\text{WACC} = 8,92\\%$; nên chấp thuận vì $IRR = 9,5\\%$ cao hơn $\\text{WACC}$',
        '$\\text{WACC} = 10,50\\%$; nên từ chối vì $IRR = 9,5\\%$ thấp hơn $\\text{WACC}$',
        '$\\text{WACC} = 9,78\\%$; nên từ chối vì $IRR = 9,5\\%$ thấp hơn $\\text{WACC}$, dự án làm giảm giá trị doanh nghiệp',
        '$\\text{WACC} = 6,78\\%$; nên chấp thuận vì $IRR = 9,5\\%$ cao hơn chi phí vốn',
      ],
      correct: 2,
      feedback: [
        'Bạn đã đảo ngược tỷ trọng Vốn chủ (60%) và Nợ vay (40%) khi tính $\\text{WACC}$.',
        'Bạn tính đúng $R_e = 11,5\\%$ nhưng quên nhân lá chắn thuế $(1 - T)$ cho chi phí nợ vay.',
        'Chính xác! $R_e = 11,5\\%$ và $R_d(1 - T) = 7,2\\%$ cho $\\text{WACC} = 9,78\\%$. Vì $IRR = 9,5\\% < 9,78\\%$, dự án có NPV âm nên phải từ chối.',
        'Bạn đã lấy $6\\% - 4\\% = 2\\%$ như thể 6% là tổng lợi suất thị trường $R_m$, trong khi đề đã cho sẵn phần bù rủi ro $(R_m - R_f) = 6\\%$.',
      ],
      solutionSteps: [
        'Tính chi phí vốn chủ theo CAPM: $R_e = 4\\% + 1,25 \\times 6\\% = 11,5\\%$.',
        'Tính chi phí nợ sau thuế: $R_d(1 - T) = 9\\% \\times (1 - 0,20) = 7,2\\%$.',
        'Tính $\\text{WACC} = 0,6 \\times 11,5\\% + 0,4 \\times 7,2\\% = 6,90\\% + 2,88\\% = 9,78\\% > IRR = 9,5\\% \\Rightarrow$ Từ chối dự án.',
      ],
      solutionTable: null,
      universityExtension:
        '**Mở rộng bậc đại học:** Nếu dự án mới thuộc ngành có rủi ro khác biệt hoặc thay đổi đòn bẩy mạnh, phải khử đòn bẩy beta ngành so sánh và tái đòn bẩy theo công thức Hamada: $\\beta_L = \\beta_U \\left[1 + (1 - T)\\frac{D}{E}\\right]$ trước khi tính $\\text{WACC}$ riêng cho dự án.',
    },
  },

  // =========================================================================
  // BÀI 46: Thẩm định đầu tư
  // =========================================================================
  {
    title: 'Thẩm định đầu tư',
    en: 'Time value, NPV & IRR',
    question:
      'Hai máy cùng cần 100 triệu hôm nay. Chiết khấu 10% một năm, cuối năm 2 không còn giá trị bán lại. Chọn NPV cao hơn, giả định rủi ro như nhau.',
    metrics: ['Tổng thu triệu', 'NPV triệu'],
    options: [
      {
        label: 'Thu 100 cuối năm 1 và 20 cuối năm 2',
        values: [120, 7.44],
        reason: '100 / 1,1 + 20 / 1,1² − 100 ≈ 7,44 triệu.',
      },
      {
        label: 'Thu 20 cuối năm 1 và 105 cuối năm 2',
        values: [125, 4.96],
        reason: '20 / 1,1 + 105 / 1,1² − 100 ≈ 4,96 triệu. Thu nhiều hơn nhưng chờ lâu hơn.',
      },
    ],
    best: 0,
    why: 'Thời điểm tạo tiền thay đổi giá trị. So theo hiện giá của dòng tiền tăng thêm sau khi trừ vốn bỏ ra.',
    intuition:
      'Một đồng hôm nay đáng giá hơn một đồng tương lai vì có thể tái đầu tư sinh lời ngay theo chi phí cơ hội vốn. Khi kéo thanh suất chiết khấu trên đồ thị, các khoản tiền thu muộn bị chiết khấu mạnh hơn gấp bội và có thể đảo chiều xếp hạng tại tỷ suất giao nhau.',
    mechanisms: [
      {
        heading: 'Ba thước đo cốt lõi: NPV, IRR và Hoàn vốn',
        body: 'Giá trị hiện tại ròng (NPV) quy đổi dòng tiền tương lai về hiện tại theo chi phí vốn để đo phần giá trị ròng tăng thêm bằng tiền hôm nay. Tỷ suất hoàn vốn nội bộ (IRR) tìm suất chiết khấu làm NPV bằng 0, còn Hoàn vốn chỉ đo tốc độ thu hồi gốc thô mà bỏ qua giá trị thời gian.',
        points: [
          'Dự án độc lập đáng đầu tư khi $\\text{NPV} > 0$ (tương đương $IRR > \\text{WACC}$ với dòng tiền chuẩn).',
          'Dòng tiền đổi dấu nhiều lần (như chi phí hoàn nguyên cuối kỳ) có thể làm phương trình $IRR$ có nhiều nghiệm.',
        ],
      },
      {
        heading: 'Dòng tiền tự do (FCF) và Lá chắn thuế khấu hao',
        body: 'Thẩm định dự án dùng dòng tiền tự do sau thuế tăng thêm thay vì lãi kế toán. Khấu hao tuy không chi tiền nhưng giúp giảm thu nhập chịu thuế, tạo ra lá chắn thuế tiền mặt bằng đúng $D \\cdot T$.',
        points: [
          'Vốn lưu động bổ sung ($\\Delta \\text{NWC}$) làm tiền ra ở Năm 0 và thu hồi vào năm cuối.',
          'Tính đủ chi phí cơ hội của tài sản sẵn có và tác động lên sản phẩm cũ; loại chi phí chìm và lãi vay (đã nằm trong $\\text{WACC}$).',
        ],
      },
      {
        heading: 'Tỷ suất giao nhau và Quy tắc dự án loại trừ nhau',
        body: 'Giữa hai phương án loại trừ nhau khác quy mô vốn hoặc khác thời điểm thu tiền, đường $\\text{NPV}$ của chúng cắt nhau tại Tỷ suất giao nhau (Crossover Rate). Phía bên trái điểm cắt, dự án quy mô lớn thắng về $\\text{NPV}$ dù $IRR$ thấp hơn.',
        points: [
          'Không bao giờ dùng $IRR$ để chọn giữa hai dự án loại trừ nhau vì $IRR$ bỏ qua quy mô tuyệt đối.',
          'Khi thời hạn khác nhau và có thể lặp lại, quy về Chuỗi niên kim tương đương (EAC) trước khi so sánh.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Giá trị hiện tại ròng (NPV)',
        math: '\\text{NPV} = \\sum_{t=1}^{n} \\frac{CF_t}{(1 + r)^t} - I_0',
        vars: '$CF_t$: Dòng tiền tự do năm $t$; $r$: Chi phí vốn ($\\text{WACC}$); $I_0$: Vốn đầu tư ban đầu tại $t = 0$.',
        rule: 'Với các dự án loại trừ nhau không giới hạn ngân sách, luôn chọn dự án có $\\text{NPV}$ cao nhất.',
      },
      {
        name: 'Tỷ suất hoàn vốn nội bộ (IRR)',
        math: '\\sum_{t=1}^{n} \\frac{CF_t}{(1 + \\text{IRR})^t} - I_0 = 0',
        vars: '$\\text{IRR}$: Suất chiết khấu làm hiện giá dòng thu đúng bằng vốn bỏ ra $I_0$.',
        rule: 'Chỉ dùng $IRR$ đo biên an toàn với $\\text{WACC}$ cho từng dự án đơn lẻ, không dùng xếp hạng thay $\\text{NPV}$.',
      },
      {
        name: 'Dòng tiền tự do dự án & Lá chắn thuế khấu hao',
        math: 'CF_t = \\text{NOPAT}_t + D_t - \\text{CapEx}_t - \\Delta \\text{NWC}_t = (\\text{EBITDA}_t - D_t)(1 - T) + D_t - \\text{CapEx}_t - \\Delta \\text{NWC}_t',
        vars: '$D_t$: Khấu hao kỳ $t$; $T$: Thuế suất TNDN; $\\Delta \\text{NWC}_t$: Tăng vốn lưu động ròng.',
        rule: 'Công thức tương đương $\\text{EBITDA}_t(1 - T) + D_t \\cdot T - \\text{CapEx}_t - \\Delta \\text{NWC}_t$, nêu bật lá chắn thuế khấu hao $D_t \\cdot T$.',
      },
    ],
    workedExample: {
      company: 'Công ty bao bì Minh Phát',
      industry: 'Sản xuất công nghiệp',
      setup:
        'Minh Phát xét đầu tư dây chuyền ép nhựa tự động với $I_0 = 900$ triệu, vòng đời 3 năm, khấu hao đường thẳng 300 triệu/năm (thanh lý bằng 0). Dây chuyền giúp tiết kiệm $\\text{EBITDA}$ +500 triệu/năm, thuế $T = 20\\%$, $\\text{WACC} = 10\\%/\\text{năm}$.',
      steps: [
        {
          label: 'Bước 1 — Tính EBIT, thuế và NOPAT',
          detail:
            '$\\text{EBIT} = 500 - 300 = 200$ triệu/năm; thuế $= 200 \\times 20\\% = 40$ triệu $\\Rightarrow \\text{NOPAT} = 160$ triệu đồng/năm.',
        },
        {
          label: 'Bước 2 — Cộng ngược khấu hao (Lá chắn thuế 60 triệu)',
          detail:
            '$CF_t = \\text{NOPAT} + D = 160 + 300 = 460$ triệu/năm (tương đương $500 \\times 0,8 + 300 \\times 0,2 = 400 + 60 = 460$ triệu).',
        },
        {
          label: 'Bước 3 — Chiết khấu dòng tiền và tính NPV, IRR',
          detail:
            'Tại $\\text{WACC} = 10\\%$: Năm 0 là $-900$; Năm 1 là $+418,18$; Năm 2 là $+380,17$; Năm 3 là $+345,60$ triệu $\\Rightarrow \\text{NPV} = +243,95$ triệu đồng và $\\text{IRR} \\approx 24,8\\%$. (Liên kết Bài 44: nếu cần ứng thêm 100 triệu $\\text{NWC}$ ở Năm 0 và thu hồi ở Năm 3, $\\text{NPV}$ giảm $100 - 75,13 = 24,87$ triệu còn $+219,08$ triệu).',
        },
      ],
      table: {
        caption: 'Bảng chiết khấu dòng tiền — Bao bì Minh Phát (triệu đồng)',
        headers: ['Thời điểm', 'Dòng tiền ($CF_t$)', 'Hệ số chiết khấu (10%)', 'Hiện giá ($PV$)'],
        rows: [
          ['Năm 0 ($I_0$)', '-900,00', '1,0000', '-900,00'],
          ['Năm 1', '+460,00', '0,9091', '+418,18'],
          ['Năm 2', '+460,00', '0,8264', '+380,17'],
          ['Năm 3', '+460,00', '0,7513', '+345,60'],
          ['**Tổng NPV (IRR ≈ 24,8%)**', '**+480,00**', '**—**', '**+243,95**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Dự án đạt $\\text{NPV} = +243,95$ triệu đồng và $\\text{IRR} \\approx 24,8\\% > 10\\%$ $\\text{WACC}$, nên phê duyệt đầu tư ngay cả khi phải bổ sung 100 triệu vốn lưu động.',
    },
    links: [
      {
        ch: 45,
        note: 'Suất chiết khấu $10\\%$ chính là $\\text{WACC}$ phản ánh cơ cấu nợ và chi phí vốn chủ của doanh nghiệp.',
      },
      {
        ch: 44,
        note: 'Bổ sung vốn lưu động ($\\Delta \\text{NWC}$) ở Năm 0 và thu hồi Năm 3 làm phát sinh chi phí thời gian của tiền.',
      },
      {
        ch: 48,
        note: 'Khi nhu cầu biến động, mở rộng $\\text{NPV}$ tĩnh sang đánh giá quyền chọn thực trì hoãn hoặc phân kỳ.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch27', label: 'Nguyên lý kế toán · Bài 27: Thẩm định dự án vốn' }],
    traps: [
      {
        title: 'Chọn dự án vì IRR cao hơn mà quên quy mô',
        detail:
          'Dự án X bỏ 100 triệu thu 150 triệu có $\\text{IRR} = 50\\%$ và $\\text{NPV}_{10\\%} = 36,4$ triệu; Dự án Y bỏ 1 tỷ thu 1,3 tỷ có $\\text{IRR} = 30\\%$ nhưng $\\text{NPV}_{10\\%} = 181,8$ triệu. Chọn X theo IRR làm mất 145,4 triệu giá trị.',
      },
      {
        title: 'Cộng chi phí chìm 50 triệu khảo sát vào vốn đầu tư ban đầu',
        detail:
          'Khoản 50 triệu khảo sát đã chi không thể thu hồi dù chọn phương án nào; đưa vào $I_0$ có thể đẩy dự án tốt thành âm giả tạo.',
      },
      {
        title: 'Coi nhà kho có sẵn là miễn phí, bỏ qua chi phí cơ hội',
        detail:
          'Nếu nhà kho có sẵn cho thuê được 80 triệu/năm sau thuế, khoản 80 triệu/năm này phải trừ vào dòng tiền dự án mới.',
      },
    ],
    miniCase: {
      company: 'Chuỗi bán lẻ An Gia',
      industry: 'Bán lẻ chuỗi',
      scenario:
        'An Gia chọn một trong hai phương án loại trừ nhau với chi phí vốn $r = 12\\%/\\text{năm}$ (ngân sách không giới hạn). Trước đó công ty đã chi 100 triệu nghiên cứu thị trường. Phương án 1 (Cửa hàng nhỏ): $I_0 = 500$ triệu, thu ròng cuối năm 1 là 672 triệu ($\\text{NPV}_1 = +100$ triệu, $\\text{IRR}_1 = 34,4\\%$). Phương án 2 (Kho trung tâm): $I_0 = 2.000$ triệu, cuối năm 1 thu 1.200 triệu, cuối năm 2 thu 1.344 triệu ($\\text{NPV}_2 = +142,86$ triệu, $\\text{IRR}_2 \\approx 17,3\\%$).',
      question:
        'Khoản 100 triệu nghiên cứu thị trường được xử lý ra sao, và An Gia nên chọn phương án nào?',
      options: [
        'Cộng 100 triệu vào $I_0$ mỗi phương án; chọn Phương án 2 vì $\\text{NPV}_2$ còn $+42,86$ triệu vẫn lớn hơn 0 triệu',
        'Loại 100 triệu chi phí chìm; chọn Phương án 1 (Cửa hàng nhỏ) vì $\\text{IRR}_1 = 34,4\\%$ cao hơn $\\text{IRR}_2 = 17,3\\%$',
        'Loại 100 triệu chi phí chìm; chọn Phương án 2 (Kho trung tâm) vì $\\text{NPV}_2 = +142,86$ triệu cao hơn $\\text{NPV}_1 = +100$ triệu',
        'Phân bổ 100 triệu theo tỷ lệ vốn; chọn Phương án 1 vì hoàn vốn nhanh trong 1 năm',
      ],
      correct: 2,
      feedback: [
        '100 triệu đã chi từ trước là chi phí chìm không đổi theo quyết định nên không được cộng vào $I_0$.',
        'Bạn loại đúng chi phí chìm nhưng mắc bẫy quy mô khi chọn theo $IRR$: Phương án 1 tạo ít giá trị ròng hơn Phương án 2 (+100 so với +142,86 triệu).',
        'Chính xác! Loại bỏ 100 triệu chi phí chìm và chọn Phương án 2 vì tối đa hóa $\\text{NPV}$ ($+142,86 > +100$ triệu).',
        'Phân bổ chi phí chìm làm sai lệch $I_0$, và tiêu chí hoàn vốn 1 năm bỏ qua dòng tiền lớn ở năm 2 của Phương án 2.',
      ],
      solutionSteps: [
        'Loại bỏ 100 triệu chi phí nghiên cứu thị trường vì đây là chi phí chìm đã phát sinh.',
        'Kiểm tra tại $r = 12\\%$: $\\text{NPV}_1 = \\frac{672}{1,12} - 500 = +100,00$ triệu; $\\text{NPV}_2 = \\frac{1.200}{1,12} + \\frac{1.344}{1,12^2} - 2.000 = +142,86$ triệu.',
        'Khi không giới hạn ngân sách, chọn Phương án 2 (Kho trung tâm) để tối đa hóa giá trị ròng tăng thêm (+42,86 triệu so với Phương án 1).',
      ],
      solutionTable: {
        caption: 'So sánh hai phương án đầu tư — Chuỗi bán lẻ An Gia (triệu đồng)',
        headers: ['Chỉ tiêu', 'PA1 (Cửa hàng nhỏ)', 'PA2 (Kho trung tâm)'],
        rows: [
          ['Vốn đầu tư thích hợp ($I_0$)', '-500,00', '-2.000,00'],
          ['Dòng tiền Năm 1 / Năm 2', '+672,00 / —', '+1.200,00 / +1.344,00'],
          ['Tỷ suất hoàn vốn ($\\text{IRR}$)', '34,4%', '17,3%'],
          ['**Giá trị hiện tại ròng ($\\text{NPV}_{12\\%}$)**', '**+100,00**', '**+142,86 (Chọn)**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      universityExtension:
        '**Mở rộng bậc đại học:** Khi hai dự án có vòng đời khác nhau (1 năm vs 2 năm) và có thể lặp lại liên tục, phải quy đổi về **Chuỗi niên kim tương đương (EAC)**: $\\text{EAC} = \\frac{\\text{NPV} \\times r}{1 - (1 + r)^{-n}}$. Khi đó $\\text{EAC}_1 = \\frac{100 \\times 0,12}{1 - 1,12^{-1}} = 112,00$ triệu/năm, vượt $\\text{EAC}_2 = \\frac{142,86 \\times 0,12}{1 - 1,12^{-2}} = 84,53$ triệu/năm nếu mô hình cửa hàng nhỏ thực sự nhân bản được ở Năm 2.',
    },
  },

  // =========================================================================
  // BÀI 47: Phân tích hiệu quả và phân bổ vốn
  // =========================================================================
  {
    title: 'Phân tích hiệu quả và phân bổ vốn',
    en: 'DuPont, ROI & residual income',
    question:
      'Đơn vị đang tạo lãi 200 trên vốn 1.000. Dự án mới dùng 200 vốn, tạo 32 lãi một năm. Chi phí vốn yêu cầu 12%. Chọn phương án tăng lợi nhuận thặng dư RI.',
    metrics: ['ROI chung %', 'RI triệu'],
    options: [
      {
        label: 'Giữ nguyên bộ phận',
        values: [20, 80],
        reason: 'RI = 200 − 12% × 1.000 = 80. ROI cao hơn giúp quản lý dễ đạt chỉ tiêu tỷ lệ.',
      },
      {
        label: 'Nhận dự án',
        values: [19.33, 88],
        reason: 'Lãi 232 trên vốn 1.200. RI = 232 − 144 = 88, tăng 8 dù ROI bình quân giảm.',
      },
    ],
    best: 1,
    why: 'Lợi suất riêng dự án 16% cao hơn mức yêu cầu 12% nhưng thấp hơn ROI cũ 20%. Thiết kế thưởng có thể khiến quản lý từ chối dự án tốt.',
    intuition:
      'Thưởng theo tỷ lệ ROI tạo động cơ đầu tư dưới mức: giám đốc đơn vị đang đạt 20% sẽ gạt bỏ dự án lãi 16% vì nó kéo bình quân xuống 19,33%, dù dự án vượt xa chi phí vốn 12%. Dùng Lợi nhuận thặng dư ($RI$) hay Giá trị kinh tế gia tăng ($EVA$) khôi phục sự đồng thuận với cổ đông.',
    mechanisms: [
      {
        heading: 'Phân rã DuPont 3 nhân tố và 5 nhân tố',
        body: 'DuPont 3 nhân tố tách $\\text{ROE}$ thành Biên lãi ròng, Vòng quay tài sản và Đòn bẩy vốn. Mô hình 5 nhân tố tách thêm gánh nặng thuế và gánh nặng lãi vay khỏi Biên $\\text{EBIT}$, phân biệt rõ $\\text{ROE}$ đến từ hiệu suất vận hành hay từ vay nợ rủi ro.',
        points: [
          'Dùng số dư Tài sản và Vốn chủ bình quân đầu và cuối kỳ để đồng bộ với dòng Doanh thu và Lợi nhuận.',
          'Đòn bẩy quá mức nâng Hệ số nhân vốn chủ nhưng kéo tụt Hệ số gánh nặng lãi vay ($EBT / \\text{EBIT}$).',
        ],
      },
      {
        heading: 'Đồng thuận mục tiêu: ROI đối đầu RI và EVA',
        body: '$ROI$ dễ gây bệnh từ chối dự án tốt ở các đơn vị lãi cao hoặc trì hoãn thay máy mới để giữ nhỏ mẫu số tài sản. Thước đo $RI$ và $\\text{EVA} = \\text{NOPAT} - \\text{WACC} \\times \\text{Vốn đầu tư}$ đảm bảo mọi dự án có $ROIC > \\text{WACC}$ đều được chấp thuận.',
        points: [
          'Hạn chế của $RI$ và $EVA$ là thiên vị đơn vị quy mô vốn lớn khi so số tuyệt đối giữa các khối.',
          'Với tài sản nhiều năm, nên kiểm tra thêm $\\text{NPV}$ thay vì chỉ đánh giá qua $RI$ năm đầu.',
        ],
      },
      {
        heading: 'Trung tâm trách nhiệm và Giá chuyển giao tối thiểu',
        body: 'Đánh giá Trung tâm chi phí, doanh thu, lợi nhuận hay đầu tư theo đúng phạm vi kiểm soát được. Khi mua bán nội bộ, Giá chuyển giao tối thiểu ($\\text{TP}_{\\min}$) bằng chi phí biến đổi tăng thêm cộng phần đóng góp mất đi do phải cắt đơn ngoài.',
        points: [
          'Khi còn công suất dư, đóng góp mất đi bằng 0 nên $\\text{TP}_{\\min}$ bằng chi phí biến đổi sản xuất nội bộ.',
          'Khi chạy hết công suất, $\\text{TP}_{\\min}$ tăng lên bằng giá bán ngoài trừ chi phí bán hàng ngoài tiết kiệm được.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Mô hình DuPont 5 nhân tố',
        math: '\\text{ROE} = \\frac{NI}{EBT} \\times \\frac{EBT}{\\text{EBIT}} \\times \\frac{\\text{EBIT}}{R} \\times \\frac{R}{\\overline{TA}} \\times \\frac{\\overline{TA}}{\\overline{E}}',
        vars: '$\\frac{NI}{EBT}$: Thuế; $\\frac{EBT}{\\text{EBIT}}$: Lãi vay; $\\frac{\\text{EBIT}}{R}$: Biên hoạt động; $\\frac{R}{\\overline{TA}}$: Vòng quay TS; $\\frac{\\overline{TA}}{\\overline{E}}$: Đòn bẩy.',
        rule: 'Luôn kiểm tra độc lập Biên $\\text{EBIT}$ và Vòng quay tài sản trước khi kết luận từ mức $\\text{ROE}$ cuối cùng.',
      },
      {
        name: 'Giá trị kinh tế gia tăng (EVA)',
        math: '\\text{EVA} = \\text{NOPAT} - \\left(\\text{WACC} \\times \\text{Vốn đầu tư}\\right) = \\left(\\text{ROIC} - \\text{WACC}\\right) \\times \\text{Vốn đầu tư}',
        vars: '$\\text{NOPAT} = \\text{EBIT}(1 - T)$; $\\text{Vốn đầu tư} = \\text{Nợ chịu lãi} + \\text{Vốn chủ}$.',
        rule: 'Chỉ khi $\\text{ROIC} > \\text{WACC}$ ($\\text{EVA} > 0$) doanh nghiệp mới thực sự tạo giá trị kinh tế ròng.',
      },
      {
        name: 'Giá chuyển giao nội bộ tối thiểu',
        math: '\\text{TP}_{\\min} = MC + \\text{Đóng góp mất đi mỗi đơn vị}',
        vars: '$MC$: Chi phí biến đổi tăng thêm; $\\text{Đóng góp mất đi}$: Số dư đảm phí bị hy sinh khi kín công suất.',
        rule: 'Chuyển giao nội bộ chỉ có lợi cho tập đoàn khi $\\text{TP}_{\\min}$ không vượt quá giá mua từ nhà cung cấp ngoài.',
      },
    ],
    workedExample: {
      company: 'Tập đoàn Công nghiệp Nam Việt',
      industry: 'Đa ngành · Sản xuất & Phân phối',
      setup:
        'Hai khối thành viên có cùng $\\text{ROE} = 18,0\\%$, $\\text{WACC} = 11,0\\%$, thuế 20% (tỷ đồng). Khối Thiết bị A: Doanh thu 600, $\\text{EBIT} = 90$, Lãi vay 0, $NI = 72$; $\\overline{TA} = 500$, Nợ không lãi 100, Nợ vay 0, $\\overline{E} = 400$. Khối Vật tư B: Doanh thu 400, $\\text{EBIT} = 60$, Lãi vay 24, $NI = 28,8$; $\\overline{TA} = 500$, Nợ không lãi 100, Nợ vay 240, $\\overline{E} = 160$. Khối A đang xét dự án mới dùng 100 tỷ vốn tạo $\\text{NOPAT} = 14$ tỷ/năm.',
      steps: [
        {
          label: 'Bước 1 — Phân rã DuPont 5 nhân tố cho Khối A và Khối B',
          detail:
            'Cùng Gánh nặng thuế (0,80) và Biên $\\text{EBIT}$ (15,0%), nhưng Khối A quay tài sản 1,20 vòng không vay nợ cho $\\text{ROE}_A = 0,80 \\times 1,00 \\times 0,15 \\times 1,20 \\times 1,25 = 18,0\\%$. Khối B chỉ quay 0,80 vòng, mất 40% $\\text{EBIT}$ trả lãi ($0,60$) và phải dùng đòn bẩy 3,125× mới đạt $\\text{ROE}_B = 18,0\\%$.',
        },
        {
          label: 'Bước 2 — Tính ROIC và EVA trên cùng 400 tỷ Vốn đầu tư',
          detail:
            'Khối A: $\\text{NOPAT} = 72$ tỷ $\\Rightarrow \\text{ROIC}_A = 18,0\\%$, $\\text{EVA}_A = 72 - 11\\% \\times 400 = +28,0$ tỷ. Khối B: $\\text{NOPAT} = 48$ tỷ $\\Rightarrow \\text{ROIC}_B = 12,0\\%$, $\\text{EVA}_B = 48 - 44 = +4,0$ tỷ đồng.',
        },
        {
          label: 'Bước 3 — Kiểm tra dự án mới tại Khối A',
          detail:
            'Dự án lãi 14% ($> 11\\%$ $\\text{WACC}$) kéo ROIC chung Khối A từ 18,0% xuống $\\frac{72+14}{500} = 17,2\\%$, nhưng nâng $\\text{EVA}$ thêm $+14 - 11 = +3,0$ tỷ (lên +31,0 tỷ), chứng minh giá trị ròng tăng thêm.',
        },
      ],
      table: {
        caption: 'So sánh DuPont 5 nhân tố và EVA — Tập đoàn Nam Việt (tỷ đồng)',
        headers: ['Chỉ tiêu', 'Khối Thiết bị A', 'Khối Vật tư B', 'Nhận xét'],
        rows: [
          ['Thuế ($NI/EBT$) × Lãi ($EBT/\\text{EBIT}$)', '0,80 × 1,00', '0,80 × 0,60', 'B mất 40% EBIT trả lãi'],
          ['Biên EBIT × Vòng quay × Đòn bẩy', '15,0% × 1,20 × 1,25×', '15,0% × 0,80 × 3,125×', 'A quay tài sản nhanh hơn 50%'],
          ['**ROE (Tỷ suất VCSH)**', '**18,0%**', '**18,0%**', '**Bằng nhau nhưng rủi ro khác hẳn**'],
          ['**ROIC / EVA ($\\text{WACC} = 11\\%$)**', '**18,0% / +28,0 tỷ**', '**12,0% / +4,0 tỷ**', '**Khối A tạo EVA gấp 7 lần**'],
        ],
        hasTotal: true,
        alignText: true,
      },
      conclusion:
        'DuPont 5 nhân tố và $\\text{EVA}$ vạch rõ chất lượng đằng sau cùng mức ROE 18%: Khối A tạo +28 tỷ giá trị kinh tế nhờ hiệu suất tài sản, trong khi Khối B phụ thuộc đòn bẩy cao và chỉ tạo +4 tỷ $\\text{EVA}$.',
    },
    links: [
      {
        ch: 45,
        note: 'Đòn bẩy nợ khuếch đại $\\text{ROE}$ qua hệ số nhân vốn chủ nhưng làm giảm hệ số gánh nặng lãi vay.',
      },
      {
        ch: 41,
        note: 'Rút trích $\\text{EBIT}$, tài sản bình quân và nợ chịu lãi từ hệ thống BCTC liên kết để tính $ROIC$ và $\\text{EVA}$.',
      },
      {
        ch: 15,
        note: 'Kết hợp $EVA$ với chỉ số chất lượng và bảo trì trong Thẻ điểm cân bằng để ngăn bóp ngắn hạn.',
      },
    ],
    libraryLinks: [
      { href: '/accounting/#ch25', label: 'Nguyên lý kế toán · Bài 25: Kế toán trách nhiệm' },
      { href: '/accounting/#ch30', label: 'Nguyên lý kế toán · Bài 30: Phân tích BCTC' },
    ],
    traps: [
      {
        title: 'Chấm điểm các đơn vị có cùng ROE như nhau mà bỏ qua đòn bẩy',
        detail:
          'Khối B đạt ROE 18% nhờ hệ số nhân 3,125×, che lấp vòng quay tài sản yếu và rủi ro mất khả năng trả lãi khi doanh thu giảm.',
      },
      {
        title: 'Thưởng theo ROI khiến quản lý từ chối dự án tạo EVA dương',
        detail:
          'Đơn vị đạt ROI 18% sẽ từ chối dự án lãi 14% (vượt WACC 11%) hoặc ngại thay máy mới vì làm tăng mẫu số tài sản.',
      },
      {
        title: 'Ép giá chuyển giao nội bộ theo giá thành đầy đủ khi dư công suất',
        detail:
          'Cộng định phí phân bổ vào giá bán nội bộ khi bên bán đang nhàn rỗi đẩy bên mua ra mua ngoài giá rẻ hơn, làm tập đoàn mất phần đóng góp nội bộ.',
      },
    ],
    miniCase: {
      company: 'Tập đoàn Điện tử Hoàng Gia',
      industry: 'Sản xuất linh kiện & Lắp ráp',
      scenario:
        'Bộ phận Mạch sản xuất bảng mạch có giá bán ra thị trường ngoài 500 nghìn đồng/chiếc, biến phí sản xuất 320 nghìn/chiếc, chi phí bán hàng và đóng gói ra ngoài 20 nghìn/chiếc (tránh được khi chuyển giao nội bộ), định phí phân bổ 100 nghìn/chiếc. Hiện Bộ phận Mạch chạy tại 100% công suất tối đa và bán hết ra ngoài. Bộ phận Lắp ráp cần 5.000 bảng mạch và nhận báo giá mua ngoài 470 nghìn đồng/chiếc.',
      question:
        'Giá chuyển giao nội bộ tối thiểu Bộ phận Mạch chấp nhận được là bao nhiêu, và tập đoàn nên xử lý đơn 5.000 chiếc thế nào?',
      options: [
        'Tối thiểu 320 nghìn/chiếc; chuyển giao nội bộ vì 320 nghìn rẻ hơn giá mua ngoài 470 nghìn',
        'Tối thiểu 480 nghìn/chiếc; để Bộ phận Lắp ráp mua ngoài giá 470 nghìn nhằm giữ đóng góp cao hơn cho tập đoàn',
        'Tối thiểu 420 nghìn/chiếc (biến phí 320 cộng định phí 100); chuyển giao nội bộ ở mức 450 nghìn',
        'Tối thiểu 500 nghìn/chiếc; để Lắp ráp mua ngoài 470 nghìn giúp tập đoàn tiết kiệm 30 nghìn mỗi chiếc',
      ],
      correct: 1,
      feedback: [
        '320 nghìn chỉ đúng khi còn công suất nhàn rỗi; tại 100% công suất, bán nội bộ phải hy sinh đóng góp 160 nghìn/chiếc từ khách ngoài.',
        'Chính xác! $\\text{TP}_{\\min} = 320 + 160 = 480$ nghìn/chiếc, cao hơn giá mua ngoài 470 nghìn nên mua ngoài giúp tập đoàn lợi thêm 10 nghìn/chiếc (50 triệu đồng).',
        'Định phí phân bổ 100 nghìn không thay đổi nên không tính vào giá sàn, trong khi chi phí cơ hội 160 nghìn lại bị bỏ sót.',
        'Bán ra ngoài tốn thêm 20 nghìn chi phí bán hàng nên giá sàn tương đương chỉ là 480 nghìn chứ không phải 500 nghìn; mức lợi thực tế là 10 nghìn/chiếc.',
      ],
      solutionSteps: [
        'Tính đóng góp bị mất khi cắt đơn bán ngoài: $500 - 320 - 20 = 160$ nghìn đồng/chiếc.',
        'Tính giá chuyển giao tối thiểu ở 100% công suất: $\\text{TP}_{\\min} = 320 + 160 = 480$ nghìn đồng/chiếc.',
        'Vì $480 > 470$, để Bộ phận Lắp ráp mua ngoài giá 470 nghìn và Bộ phận Mạch tiếp tục bán ra ngoài giúp tập đoàn lợi thêm $5.000 \\times (480 - 470) = 50$ triệu đồng.',
      ],
      solutionTable: null,
      universityExtension:
        '**Mở rộng bậc đại học:** Khi thị trường trung gian không hoàn hảo, doanh nghiệp dùng **Giá chuyển giao hai mức (Dual Transfer Pricing)** hoặc thương lượng trong khoảng $[\\text{TP}_{\\min}, P_{\\text{ngoài}}]$ khi bên bán còn dư công suất để giữ sự đồng thuận giữa hai bộ phận.',
    },
  },

  // =========================================================================
  // BÀI 48: Rủi ro và điều hành tích hợp
  // =========================================================================
  {
    title: 'Rủi ro và điều hành tích hợp',
    en: 'Enterprise risk & general management',
    question:
      'Mộc chỉ có thể chọn một chiến lược sáu tháng. Theo kịch bản xấu, cần duy trì ít nhất 30 triệu tiền mặt tại mọi thời điểm, sau đó mới so lãi kỳ vọng.',
    metrics: ['Lãi dự kiến triệu', 'Tiền thấp nhất triệu'],
    options: [
      {
        label: 'Mở đồng thời hai điểm bán',
        values: [230, -45],
        reason: 'Lợi nhuận kỳ vọng hấp dẫn nhưng tiền đặt cọc và hàng đầu kỳ làm thiếu vốn trước khi có doanh số.',
      },
      {
        label: 'Mở một điểm và giữ quyền thuê điểm hai',
        values: [170, 42],
        reason: 'Chi phí quyền chọn làm giảm lãi kỳ vọng. Đổi lại doanh nghiệp có thể kiểm chứng nhu cầu và trì hoãn cam kết lớn.',
      },
    ],
    best: 1,
    why: 'Phương án có lợi nhuận kỳ vọng cao hơn bị loại bởi giới hạn thanh khoản. Nếu có tài trợ cam kết, cần tính lại chi phí và mức thiếu trong kịch bản xấu.',
    intuition:
      'Tối đa hóa giá trị kỳ vọng sẽ thất bại nếu doanh nghiệp cạn tiền trong kịch bản xấu trước khi trung bình dài hạn kịp phát huy. Đặt giới hạn thanh khoản sống còn rồi mua sự linh hoạt bằng quyền chọn thực giúp thu hẹp đáy lỗ mà vẫn giữ cơ hội mở rộng.',
    mechanisms: [
      {
        heading: 'Quản trị rủi ro doanh nghiệp (ERM) và Rủi ro đuôi',
        body: 'Ma trận rủi ro phân loại sự cố theo Xác suất $\\times$ Tác động và tách Rủi ro tiềm ẩn (trước kiểm soát) khỏi Rủi ro còn lại (sau khi Tránh, Giảm, Chia sẻ hoặc Chấp nhận). Quan trọng nhất, Tổn thất kỳ vọng ($EL = p \\times L$) thường che khuất rủi ro đuôi xác suất thấp nhưng đủ sức làm doanh nghiệp phá sản ngay lập tức.',
        points: [
          'Kiểm tra sức chịu đựng thanh khoản tại điểm đáy dòng tiền trong kịch bản xấu chứ không chỉ nhìn số dư cuối kỳ.',
          'Đánh giá tương quan chéo khi đứt nguồn cung xảy ra đồng thời với suy giảm cầu và siết hạn mức vay.',
        ],
      },
      {
        heading: 'Định giá Quyền chọn Thực (Real Options Valuation)',
        body: '$\\text{NPV}$ tĩnh giả định đầu tư cố định một lần và chịu thụ động mọi biến động. Khi doanh nghiệp nắm quyền trì hoãn, mở rộng theo pha hoặc từ bỏ sau tín hiệu thị trường ban đầu, giá trị quyền chọn thực bằng phần chênh giữa $\\text{NPV}$ cây quyết định linh hoạt và $\\text{NPV}$ tĩnh.',
        points: [
          'Độ bất định càng cao thì giá trị của quyền chọn phân kỳ càng lớn vì doanh nghiệp cắt được nhánh lỗ nặng.',
          'Phí đặt cọc hoặc chi phí thí điểm cao hơn ở pha đầu chính là giá mua bảo hiểm linh hoạt.',
        ],
      },
      {
        heading: 'Bản ghi nhớ điều hành tích hợp đa chức năng',
        body: 'Quyết định điều hành phải nối đồng bộ Marketing (Bài 29), Vận hành (Bài 33), Vốn lưu động (Bài 44) và Đầu tư (Bài 46), kèm người phụ trách và ngưỡng đảo quyết định.',
        points: [
          'Nêu rõ ràng buộc sống còn, phương án giữ nguyên và giả định nhạy cảm nhất.',
          'Chốt trước ngưỡng kích hoạt hành động để tránh do dự khi thị trường đổi chiều.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tổn thất kỳ vọng và Ngưỡng đệm thanh khoản',
        math: 'EL = p \\times L, \\quad \\text{Đệm thanh khoản} \\ge \\left|\\text{Đáy dòng tiền kịch bản xấu}\\right|',
        vars: '$EL$: Tổn thất kỳ vọng; $p$: Xác suất xảy ra sự cố; $L$: Tổn thất thực tế nếu sự kiện xảy ra.',
        rule: 'Không dùng $EL$ làm quỹ dự phòng cho rủi ro đuôi ($p$ nhỏ, $L$ lớn); quỹ và hạn mức phải chịu được cú sốc thực tế $L$.',
      },
      {
        name: 'Giá trị Quyền chọn Thực (Real Option Value)',
        math: '\\text{ROV} = \\text{NPV}_{\\text{linh hoạt}} - \\text{NPV}_{\\text{tĩnh}}',
        vars: '$\\text{NPV}_{\\text{linh hoạt}}$: Hiện giá ròng kỳ vọng khi có quyền điều chỉnh quy mô; $\\text{NPV}_{\\text{tĩnh}}$: Hiện giá ròng nếu cam kết cố định tại $t = 0$.',
        rule: 'Chi phí mua quyền chọn hợp lý khi nhỏ hơn $\\text{ROV}$ mang lại hoặc giúp phương án vượt qua giới hạn thanh khoản tối thiểu.',
      },
    ],
    workedExample: {
      company: 'Công ty Dược mỹ phẩm Hoàng Liên',
      industry: 'Sản xuất & Phân phối đa kênh',
      setup:
        'Hoàng Liên tung dòng serum mới với $r = 10\\%$, thị trường năm sau có 50% Nhu cầu Cao và 50% Nhu cầu Thấp. Chiến lược Tĩnh (lắp 2 dây chuyền ngay $t=0$): chi 2.000 triệu, thu hiện giá 3.000 triệu nếu Cao ($\\text{NPV} = +1.000$) và 1.000 triệu nếu Thấp ($\\text{NPV} = -1.000$). Chiến lược Quyền chọn Thực (phân kỳ): tại $t=0$ chi 1.150 triệu (1.100 dây chuyền 1 + 50 phí giữ quyền). Tại $t=1$: nếu Cao, pha 1 thu 1.320 triệu (PV = 1.200) và kích hoạt mở rộng chi 1.100 triệu tại $t=1$ thu 1.815 triệu tại $t=2$; nếu Thấp, pha 1 thu 880 triệu (PV = 800) và dừng mở rộng.',
      steps: [
        {
          label: 'Bước 1 — Đánh giá Chiến lược Tĩnh',
          detail:
            '$\\text{NPV}_{\\text{tĩnh}} = 0,5 \\times (+1.000) + 0,5 \\times (-1.000) = 0$ triệu đồng; hòa vốn kỳ vọng nhưng chịu lỗ đáy -1.000 triệu nếu thị trường thấp.',
        },
        {
          label: 'Bước 2 — Tính từng nhánh và Giá trị Quyền chọn Thực (ROV)',
          detail:
            'Nhánh Cao: quyền mở rộng cho $\\text{NPV}_{t=1} = -1.100 + \\frac{1.815}{1,1} = +550$ triệu (quy về $t=0$ là +500 triệu) $\\Rightarrow \\text{NPV}_{\\text{Cao}} = 1.200 + 500 - 1.150 = +550$ triệu. Nhánh Thấp hủy mở rộng cho $\\text{NPV}_{\\text{Thấp}} = 800 - 1.150 = -350$ triệu. Suy ra $\\text{NPV}_{\\text{linh hoạt}} = 0,5(550) + 0,5(-350) = +100$ triệu và $\\text{ROV} = +100$ triệu đồng.',
        },
        {
          label: 'Bước 3 — Bản ghi nhớ điều hành tích hợp (Bài 29 · 33 · 44 · 46)',
          detail:
            'Marketing (Bài 29) giữ giá mở bán cao để đo độ co giãn cầu thực; Vận hành (Bài 33) khóa công suất pha 1 đúng 1 dây chuyền; Tài chính (Bài 44) yêu cầu đại lý đặt cọc giữ $DSO \\le 25$ ngày; và mốc đảo quyết định tại ngày 90: kích hoạt dây chuyền 2 (Bài 46) nếu tái đặt hàng $\\ge 45\\%$, dừng nếu $< 25\\%$.',
        },
      ],
      table: {
        caption: 'So sánh Chiến lược Tĩnh và Quyền chọn Thực — Hoàng Liên (triệu đồng)',
        headers: ['Chỉ tiêu', 'Chiến lược Tĩnh', 'Chiến lược Quyền chọn'],
        rows: [
          ['Vốn cam kết tại $t = 0$', '-2.000', '-1.150 (gồm 50 phí quyền chọn)'],
          ['NPV Cao (50%) / Thấp (50%)', '+1.000 / -1.000', '+550 / -350'],
          ['**NPV kỳ vọng & Giá trị quyền chọn**', '**0**', '**+100 ($\\text{ROV} = +100$ triệu)**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Bỏ 50 triệu mua quyền chọn phân kỳ giúp Hoàng Liên nâng $\\text{NPV}$ kỳ vọng từ 0 lên +100 triệu đồng và cắt giảm 65% mức lỗ đáy ở kịch bản xấu.',
    },
    links: [
      {
        ch: 46,
        note: 'Mở rộng mô hình $\\text{NPV}$ tĩnh sang cây quyết định nhiều nhánh để lượng hóa giá trị quyền chọn thực.',
      },
      {
        ch: 44,
        note: 'Ràng buộc tiền mặt tối thiểu trong kịch bản xấu buộc phải giữ chặt chu kỳ tiền $CCC$ và hạn mức dự phòng.',
      },
      {
        ch: 29,
        note: 'Dùng phản ứng giá và tỷ lệ tái mua ở pha thử nghiệm làm tín hiệu kích hoạt mở rộng quy mô.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch8', label: 'Nguyên lý kế toán · Bài 08: Kiểm soát nội bộ & Tiền' }],
    traps: [
      {
        title: 'Dùng tổn thất kỳ vọng làm quỹ dự phòng chống rủi ro đuôi',
        detail:
          'Rủi ro xác suất 2% gây thiệt hại 5 tỷ có tổn thất kỳ vọng 100 triệu; quỹ 100 triệu hoàn toàn sụp đổ nếu biến cố xảy ra dù chỉ một lần.',
      },
      {
        title: 'Bỏ lỡ phương án phân kỳ vì đánh giá bằng NPV tĩnh',
        detail:
          'Loại phương án thí điểm chỉ vì chi phí đơn vị cao hơn đầu tư ồ ạt bỏ quên giá trị quyền được cắt lỗ khi thị trường xấu.',
      },
      {
        title: 'Lập bản ghi nhớ điều hành thiếu ngưỡng đảo quyết định rõ ràng',
        detail:
          'Không ấn định sẵn con số cảnh báo sớm (như $DSO > 40$ ngày hay tái đặt hàng $< 25\\%$) khiến tổ chức do dự khi khủng hoảng xảy ra.',
      },
    ],
    miniCase: {
      company: 'Công ty Logistics Cảng Xanh',
      industry: 'Kho vận & Chuỗi lạnh',
      scenario:
        'Cảng Xanh xét hai phương án thuê kho lạnh với chi phí vốn $r = 10\\%/\\text{năm}$ và quy định sống còn của hội đồng quản trị: mức $\\text{NPV}$ âm ở kịch bản xấu không được vượt quá -250 triệu đồng. Thị trường năm tới có 60% Tăng trưởng và 40% Suy giảm. Phương án Tĩnh (thuê 5 năm ngay $t=0$): chi 800 triệu; thu 1.540 triệu ở $t=1$ nếu Tăng trưởng ($\\text{NPV} = +600$) và thu 440 triệu ở $t=1$ nếu Suy giảm ($\\text{NPV} = -400$). Phương án Quyền chọn (thuê thử 1 năm kèm quyền gia hạn): chi 500 triệu ở $t=0$; tại $t=1$, nếu Tăng trưởng thu 770 triệu ($PV = 700$) và chi thêm 330 triệu tại $t=1$ để thu 605 triệu tại $t=2$; nếu Suy giảm thu 385 triệu ($PV = 350$) và hủy quyền mở rộng.',
      question:
        'NPV kỳ vọng của hai phương án bằng bao nhiêu và phương án nào đáp ứng điều kiện an toàn thanh khoản?',
      options: [
        'PA Tĩnh có $\\text{NPV}$ kỳ vọng +200 triệu, PA Quyền chọn +180 triệu; chọn PA Tĩnh vì kỳ vọng cao hơn',
        'PA Tĩnh có $\\text{NPV}$ kỳ vọng +200 triệu (vi phạm ngưỡng lỗ -400 < -250), PA Quyền chọn +180 triệu; chọn PA Quyền chọn',
        'PA Tĩnh có $\\text{NPV}$ kỳ vọng +200 triệu, PA Quyền chọn +100 triệu; chọn PA Tĩnh vì vượt trội cả hai mặt',
        'PA Tĩnh có $\\text{NPV}$ kỳ vọng +200 triệu, tổn thất kỳ vọng kịch bản xấu chỉ là -160 triệu (đạt ngưỡng -250) nên chọn PA Tĩnh',
      ],
      correct: 1,
      feedback: [
        'PA Tĩnh có $\\text{NPV}$ kỳ vọng cao hơn (+200 so với +180 triệu) nhưng lỗ -400 triệu khi suy giảm đã phá vỡ giới hạn an toàn -250 triệu.',
        'Chính xác! PA Quyền chọn giữ mức lỗ tối đa ở -150 triệu (an toàn trước ngưỡng -250 triệu) với cái giá chấp nhận được là kỳ vọng +180 triệu.',
        'Ở PA Quyền chọn nhánh Suy giảm, công ty hủy quyền mở rộng nên không chi thêm 330 triệu ($\\text{NPV} = 350 - 500 = -150$), đưa kỳ vọng lên +180 triệu.',
        'Bạn đã nhầm Tổn thất kỳ vọng ($40\\% \\times (-400) = -160$ triệu) với mức lỗ thực tế -400 triệu mà công ty phải gánh khi kịch bản xấu xảy ra.',
      ],
      solutionSteps: [
        'PA Tĩnh: $\\text{NPV}_{\\text{tĩnh}} = 0,6(600) + 0,4(-400) = +200$ triệu; nhưng lỗ kịch bản xấu là -400 triệu, vi phạm ngưỡng -250 triệu.',
        'PA Quyền chọn: nhánh Tăng trưởng đạt $700 + \\frac{-330 + 605/1,1}{1,1} - 500 = 700 + 200 - 500 = +400$ triệu; nhánh Suy giảm đạt $350 - 500 = -150$ triệu.',
        'Kỳ vọng PA Quyền chọn $= 0,6(400) + 0,4(-150) = +180$ triệu; đáy lỗ -150 triệu thỏa mãn ngưỡng $\\ge -250$ triệu $\\Rightarrow$ Chọn PA Quyền chọn.',
      ],
      solutionTable: {
        caption: 'Đánh giá kỳ vọng và giới hạn chịu sốc — Cảng Xanh (triệu đồng)',
        headers: ['Chỉ tiêu', 'PA Tĩnh', 'PA Quyền chọn'],
        rows: [
          ['Nhánh Tăng trưởng (60%)', '+600', '+400'],
          ['Nhánh Suy giảm (40%)', '-400 (Vi phạm -250)', '-150 (An toàn)'],
          ['**NPV kỳ vọng & Kết luận**', '**+200 (Loại)**', '**+180 (Chọn)**'],
        ],
        hasTotal: true,
        alignText: false,
      },
      universityExtension:
        '**Mở rộng bậc đại học:** Kiểm tra giới hạn lỗ kịch bản xấu gắn liền với thước đo **Cash-Flow-at-Risk (CFaR)** và **VaR**. Các quyền chọn thực giúp bẻ cong phân phối lợi suất, cắt cụt đuôi lỗ bên trái bằng một khoản phí quyền chọn hữu hạn.',
    },
  },
]
