export default [
  {
    title: 'Quy trình, công suất và điểm nghẽn',
    en: 'Process analysis & bottlenecks',
    question:
      'Ba trạm nhận đơn, pha và đóng nắp có công suất 90, 60 và 80 ly mỗi giờ. Khách cần 85 ly. Với cùng ngân sách nâng một trạm thêm 30, chọn phương án tăng số ly giao được nhiều nhất.',
    metrics: ['Ly giao mỗi giờ', 'Ly thiếu'],
    options: [
      {
        label: 'Nâng trạm nhận đơn',
        values: [60, 25],
        reason:
          'Công suất mới 120, 60, 80. Trạm pha vẫn giới hạn dòng ra. Hàng đợi trước trạm pha có thể dài thêm.',
      },
      {
        label: 'Nâng trạm pha',
        values: [80, 5],
        reason: 'Công suất mới 90, 90, 80. Điểm nghẽn chuyển sang đóng nắp.',
      },
    ],
    best: 1,
    why: 'Tăng 30 tại trạm nghẽn giúp toàn hệ thống tăng 20. Cần rà lại điểm nghẽn sau mỗi thay đổi.',
    intuition:
      'Tốc độ một dây chuyền nối tiếp bị khóa chặt bởi **trạm chậm nhất (điểm nghẽn)** chứ không phải trung bình các trạm. Khi kéo thanh công suất pha trong đồ thị, đầu ra tăng tới ngưỡng đóng nắp (80) hoặc nhu cầu (85) rồi nằm ngang; nâng trạm không nghẽn chỉ dồn ứ bán thành phẩm.',
    mechanisms: [
      {
        heading: 'Dòng quy trình, Takt Time và Thông lượng',
        body: 'Sơ đồ dòng công việc tách thời gian xử lý thực khỏi chờ đợi, vận chuyển và làm lại. Ở trạng thái ổn định, cần phân biệt đúng ba đại lượng dòng chảy:',
        points: [
          '**Thời gian dòng chảy ($T_{\\text{flow}}$) và Chu kỳ ($CT$)**: $T_{\\text{flow}}$ là tổng thời gian một đơn vị đi hết quy trình, còn $CT$ là khoảng cách giữa hai đơn vị hoàn thành liên tiếp.',
          '**Nhịp cầu ($\\text{Takt Time}$)**: Thời gian tối đa cho phép cho mỗi sản phẩm để kịp nhu cầu khách hàng; nếu $CT > TT$ tại nút nghẽn, hệ thống sẽ giao thiếu.',
          '**Trạm nối tiếp và song song**: Với các trạm nối tiếp đạt chất lượng 100%, thông lượng trần bằng công suất trạm nhỏ nhất; trạm song song chia được tải thì cộng dồn công suất.',
        ],
      },
      {
        heading: 'Công suất thiết kế, công suất hữu hiệu và OEE',
        body: 'Lập lịch bằng công suất thiết kế (lý thuyết liên tục) thường gây vỡ tiến độ. Vận hành thực tế đo bằng **công suất hữu hiệu** (đã trừ dừng máy kế hoạch, đổi khuôn) và **OEE**:',
        points: [
          '**Hiệu suất sử dụng ($U$)**: Bằng đầu ra thực tế chia công suất hữu hiệu. Ép trạm *không nghẽn* chạy 100% không tăng doanh thu mà chỉ chất đống bán thành phẩm dở dang (WIP).',
          '**OEE ($A \\times P \\times Q$)**: Tích của tính sẵn sàng ($A$), tốc độ thực ($P$) và tỷ lệ đạt chuẩn ($Q$). Phế phẩm ($Q$ thấp) tại điểm nghẽn làm mất thẳng công suất bán hàng.',
        ],
      },
      {
        heading: 'Thuyết ràng buộc (Goldratt TOC) và Cơ cấu sản phẩm',
        body: '**5 bước tập trung của Goldratt** gồm: (1) xác định điểm nghẽn; (2) khai thác tối đa điểm nghẽn; (3) đồng bộ mọi trạm khác theo nhịp điểm nghẽn; (4) đầu tư mở rộng nếu lợi ích vượt chi phí; và (5) lặp lại rà soát điểm nghẽn mới.',
        points: [
          '**Quy tắc tối ưu dưới một ràng buộc**: Khi một máy là nút cổ chai duy nhất, xếp thứ tự ưu tiên theo **số dư đảm phí trên mỗi phút máy nghẽn**, không xếp theo lãi trên từng sản phẩm.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Takt Time và Thông lượng dây chuyền',
        math: 'TT = \\frac{T_{\\text{vận hành}}}{D}, \\quad TH = \\min\\left(D,\\; \\min_{i} C_i\\right)',
        vars: '$TT$: nhịp cầu (phút/đơn vị); $T_{\\text{vận hành}}$: quỹ thời gian ròng; $D$: nhu cầu mỗi kỳ; $C_i$: công suất hữu hiệu trạm $i$.',
        rule: 'Phải quy đổi về cùng đơn vị thời gian và kiểm tra lại $\\min_i C_i$ ngay sau mỗi lần nâng cấp một trạm.',
      },
      {
        name: 'Hiệu suất sử dụng và OEE',
        math: 'U = \\frac{\\text{Đầu ra thực tế}}{C_{\\text{hữu hiệu}}}, \\quad \\text{OEE} = A \\times P \\times Q',
        vars: '$U$: mức dùng công suất; $A$: tỷ lệ thời gian chạy thực; $P$: hiệu suất tốc độ; $Q$: tỷ lệ sản phẩm đạt ngay lần đầu.',
        rule: 'Luôn đối chiếu đầu ra với công suất hữu hiệu và tách riêng tổn thất $A, P, Q$ tại nút cổ chai.',
      },
      {
        name: 'Đóng góp trên mỗi phút nút cổ chai',
        math: '\\text{CM}_{\\text{nghẽn}} = \\frac{P - VC}{t_{\\text{nghẽn}}}',
        vars: '$P$: giá bán; $VC$: biến phí đơn vị; $t_{\\text{nghẽn}}$: thời gian gia công tại trạm nghẽn.',
        rule: 'Sản xuất tối đa theo cầu cho mã có $\\text{CM}_{\\text{nghẽn}}$ cao nhất trước khi phân bổ phút nghẽn cho mã kế tiếp.',
      },
    ],
    workedExample: {
      company: 'Công ty Linh kiện Điện tử Bình Minh',
      industry: 'Sản xuất điện tử công nghiệp · Bắc Ninh',
      setup:
        'Ba mã bo mạch M1, M2, M3 đều qua trạm **hàn bề mặt SMT** (nút cổ chai duy nhất, quỹ hữu hiệu **2.400 phút/tuần**; định phí xưởng 95 triệu/tuần). Nhu cầu cả 3 mã đòi hỏi 3.600 phút SMT (thiếu 1.200 phút).',
      steps: [
        {
          label: 'Bước 1 — Tính số dư đảm phí mỗi phút SMT',
          detail:
            'M1: $CM = 1.200 - 750 = 450$ nghìn, tốn $6$ phút $\\Rightarrow 75$ nghìn/phút. M2: $CM = 1.650 - 1.050 = 600$ nghìn, tốn $10$ phút $\\Rightarrow 60$ nghìn/phút. M3: $CM = 900 - 580 = 320$ nghìn, tốn $4$ phút $\\Rightarrow 80$ nghìn/phút.',
        },
        {
          label: 'Bước 2 — Xếp hạng ưu tiên theo nút cổ chai',
          detail:
            'Dù M2 lãi đơn vị cao nhất (600 nghìn), thứ tự ưu tiên chuẩn là **M3 (80) > M1 (75) > M2 (60)** nghìn/phút.',
        },
        {
          label: 'Bước 3 — Phân bổ hết 2.400 phút SMT',
          detail:
            'Làm đủ cầu M3 ($150 \\times 4 = 600$ phút), đủ cầu M1 ($200 \\times 6 = 1.200$ phút), dùng $600$ phút cuối làm $600 / 10 = 60$ chiếc M2.',
        },
        {
          label: 'Bước 4 — Đối chiếu tổng đóng góp',
          detail:
            'Phương án tối ưu đạt $48 + 90 + 36 = 174$ triệu đồng CM (lãi 79 triệu). Nếu chọn nhầm M2 trước ($180$ chiếc tốn 1.800 phút, còn 600 phút làm 100 M1), CM chỉ đạt 153 triệu — hụt **21 triệu/tuần**.',
        },
      ],
      table: {
        caption: 'Bảng tối ưu cơ cấu sản phẩm trên quỹ 2.400 phút SMT/tuần',
        headers: ['Mã SP', 'CM/sp (nghìn)', 'Phút SMT', 'CM/phút', 'SL chọn', 'Phút dùng', 'Tổng CM (triệu)'],
        rows: [
          ['M3 (Ưu tiên 1)', '320', '4', '80', '150', '600', '48'],
          ['M1 (Ưu tiên 2)', '450', '6', '75', '200', '1.200', '90'],
          ['M2 (Ưu tiên 3)', '600', '10', '60', '60', '600', '36'],
          ['Tổng cộng', '—', '—', '—', '410', '2.400', '174'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Ưu tiên theo đóng góp mỗi phút máy SMT mang lại **174 triệu đồng** CM, vượt 21 triệu/tuần so với xếp theo lãi đơn vị. Các trạm còn lại chỉ xả phôi đúng nhịp 2.400 phút để tránh tồn dở dang.',
    },
    links: [
      {
        ch: 19,
        note: 'Thiết kế ca và cân bằng chuyền giúp thu hẹp thời gian chờ giữa các trạm.',
      },
      {
        ch: 35,
        note: 'Biến động ngẫu nhiên làm hàng đợi bùng nổ trước nút cổ chai dù tải chưa chạm 100%.',
      },
      {
        ch: 42,
        note: 'Số dư đảm phí là cơ sở chọn sản phẩm khi có giới hạn công suất.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch26', label: 'Nguyên lý kế toán · Bài 26: Ra quyết định ngắn hạn' }],
    traps: [
      {
        title: 'Chạy trạm không nghẽn hết 100% công suất',
        detail:
          'Ép máy trước điểm nghẽn chạy tối đa để hạ giá thành kế toán chỉ chất đống bán thành phẩm WIP, chiếm mặt bằng và giam vốn mà không tăng hàng bán.',
      },
      {
        title: 'Nhầm công suất thiết kế với công suất hữu hiệu',
        detail:
          'Không trừ thời gian chuyển đổi khuôn, bảo trì và tỷ lệ phế phẩm sẽ khiến kế hoạch giao hàng vỡ trận ngay khi đơn tăng.',
      },
      {
        title: 'Xếp hạng sản phẩm theo CM trên từng đơn vị thay vì mỗi phút nghẽn',
        detail:
          'Sản phẩm lãi cao nhất mỗi cái thường ngốn nhiều giờ máy nghẽn nhất, làm giảm lợi nhuận trên mỗi giờ vận hành nhà máy.',
      },
    ],
    miniCase: {
      company: 'Nhà máy Cơ khí Chính xác Trường Sơn',
      industry: 'Gia công linh kiện ô tô · Hải Phòng',
      scenario:
        'Dây chuyền gồm Tiện CNC (40 cái/giờ), Mài tinh (25 cái/giờ) và CMM (35 cái/giờ). Trên máy Mài tinh (quỹ 480 phút/ca), nhà máy nhận làm 2 mã: X có CM 240 nghìn/cái, mài 3 phút/cái (cầu tối đa 100 cái/ca); Y có CM 300 nghìn/cái, mài 5 phút/cái (cầu tối đa 80 cái/ca).',
      question: 'Phương án phân bổ nào trên quỹ 480 phút máy Mài tinh cho tổng số dư đảm phí cao nhất mỗi ca?',
      options: [
        'Làm đủ 80 cái Y trước rồi lấy 80 phút còn lại làm 26 cái X, thu 30,24 triệu đồng.',
        'Làm đủ 100 cái X trước rồi lấy 180 phút còn lại làm 36 cái Y, thu 34,8 triệu đồng.',
        'Chia đôi 240 phút cho mỗi mã để ra 80 cái X và 48 cái Y, thu 33,6 triệu đồng.',
        'Nâng công suất trạm Tiện CNC từ 40 lên 50 cái/giờ để giải phóng phôi cho máy mài.',
      ],
      correct: 1,
      feedback: [
        'Sai quy tắc. Y có CM/cái cao hơn (300 > 240) nhưng CM/phút mài chỉ là 60 nghìn/phút, kém xa X (80 nghìn/phút).',
        'Chính xác. X cho 80 nghìn/phút nên làm đủ 100 cái (300 phút, thu 24 triệu); 180 phút còn lại làm 36 cái Y (10,8 triệu), tổng 34,8 triệu/ca.',
        'Chia đôi 240 phút lãng phí quỹ giờ của mã lợi thế hơn nên thua phương án tối ưu 1,2 triệu/ca.',
        'Tiện CNC (40/giờ) đang nhanh hơn Mài tinh (25/giờ), nâng Tiện chỉ dồn phôi chờ trước máy mài.',
      ],
      solutionSteps: [
        'Bước 1: Điểm nghẽn là máy Mài tinh (25 < 35 và 40). Tính đóng góp mỗi phút mài: $\\text{CM}_{\\text{nghẽn}}(X) = 240 / 3 = 80$ nghìn/phút; $\\text{CM}_{\\text{nghẽn}}(Y) = 300 / 5 = 60$ nghìn/phút.',
        'Bước 2: Làm đủ cầu X trước: $100 \\times 3 = 300$ phút $\\Rightarrow 100 \\times 240 = 24.000$ nghìn ($24$ triệu).',
        'Bước 3: Lấy $480 - 300 = 180$ phút còn lại làm Y: $180 / 5 = 36$ cái $\\Rightarrow 36 \\times 300 = 10.800$ nghìn ($10,8$ triệu). Tổng CM = **34,8 triệu đồng/ca**.',
      ],
      solutionTable: {
        caption: 'Phân bổ tối ưu 480 phút máy Mài tinh tại Trường Sơn',
        headers: ['Mã hàng', 'CM/cái (nghìn)', 'Phút mài', 'CM/phút', 'SL chọn', 'Phút dùng', 'Tổng CM (triệu)'],
        rows: [
          ['Trục X', '240', '3', '80', '100', '300', '24,0'],
          ['Trục Y', '300', '5', '60', '36', '180', '10,8'],
          ['Tổng cộng', '—', '—', '—', '136', '480', '34,8'],
        ],
        hasTotal: true,
        alignText: false,
      },
      universityExtension:
        'Mở rộng bậc đại học: Khi có từ **2 nút cổ chai trở lên** đồng thời bị chạm trần giữa nhiều mã sản phẩm, quy tắc tỷ lệ đơn giản $\\text{CM}/t$ không còn đủ; cần thiết lập bài toán **Quy hoạch tuyến tính (Linear Programming)** để tìm điểm cực biên tối ưu.',
    },
  },

  {
    title: 'Dự báo và kế hoạch tổng hợp',
    en: 'Forecasting & aggregate planning',
    question:
      'Nhu cầu ba tuần gần nhất là 100, 120 và 140 thùng, tuần tiếp theo thực tế 150. So sai số tuyệt đối của hai dự báo lập trước khi biết thực tế.',
    metrics: ['Dự báo', 'Sai số tuyệt đối'],
    options: [
      {
        label: 'Trung bình ba tuần',
        values: [120, 30],
        reason: 'Trọng số bằng nhau giúp làm mượt nhiễu nhưng phản ứng chậm khi có xu hướng.',
      },
      {
        label: 'Dùng tuần gần nhất',
        values: [140, 10],
        reason: 'Bám sát xu hướng lần này. Một tuần thắng chưa chứng minh phương pháp tốt hơn lâu dài.',
      },
    ],
    best: 1,
    why: 'Đánh giá trên nhiều cửa sổ liên tiếp ngoài mẫu, giữ đúng chân trời ra quyết định. Tránh dùng thông tin tương lai trong lúc tạo dự báo.',
    intuition:
      'Mọi dự báo đều đánh đổi giữa **độ mượt** (lọc nhiễu) và **độ nhạy** (bám xu hướng). Khi kéo thanh trọng số gần nhất lên sát 100%, dự báo bám nhanh cú nhảy mới nhưng dễ rung lắc theo nhiễu ngẫu nhiên; ngoài ra, giá trị thực của dự báo nằm ở cách chuyển hóa thành kế hoạch S&OP cân bằng giữa nhân sự, tăng ca và tồn kho.',
    mechanisms: [
      {
        heading: 'Phân rã chuỗi thời gian và bẫy cầu bị kiểm duyệt',
        body: 'Nhu cầu thường gồm bốn thành phần: **Mức nền ($L$)**, **Xu hướng ($T$)**, **Mùa vụ ($S$)** và **Nhiễu ngẫu nhiên ($\\varepsilon$)**, cộng tác động khuyến mãi hoặc mở mới điểm bán.',
        points: [
          '**Cầu bị kiểm duyệt (Censored Demand)**: Dữ liệu bán ghi lại $\\min(\\text{Cầu thực}, \\text{Tồn kho})$. Không loại trừ ngày hết hàng sẽ kéo dự báo tụt thấp hơn nhu cầu thật.',
          '**Kiểm định ngoài mẫu**: Đánh giá trên nhiều cửa sổ trượt liên tiếp, tuyệt đối tránh rò rỉ dữ liệu tương lai lúc tạo dự báo.',
        ],
      },
      {
        heading: 'Trung bình trượt, San bằng mũ và Hệ thước đo sai số',
        body: 'Trung bình trượt ($k$ kỳ) gán trọng số đều $1/k$ nên phản ứng chậm khi có xu hướng. **San bằng mũ đơn (SES)** cập nhật dự báo theo tỷ lệ $\\alpha$ của sai số kỳ vừa qua, gán trọng số giảm dần theo hàm mũ cho quá khứ.',
        points: [
          '**Hệ số $\\alpha$ trong khoảng $(0, 1)$**: $\\alpha$ nhỏ lọc nhiễu tốt; $\\alpha$ lớn bám nhanh dịch chuyển nhưng dễ dao động (cần Holt/Holt–Winters nếu có xu hướng và mùa vụ rõ).',
          '**Bốn thước đo lỗi**: **MFE (Bias)** phát hiện thiên lệch có dấu; **MAE** đo sai lệch trung bình theo đơn vị gốc; **RMSE** phạt nặng sai số cực đại; **MAPE** so sánh chéo giữa các SKU nhưng vô nghĩa khi thực tế bằng hoặc gần $0$.',
        ],
      },
      {
        heading: 'Từ dự báo đến S&OP và Kế hoạch tổng hợp',
        body: '**S&OP** đồng bộ Kinh doanh – Vận hành – Cung ứng – Tài chính trên một kế hoạch 3–18 tháng theo ba chiến lược chi phí:',
        points: [
          '**Sản xuất đều (Level)**: Giữ ổn định nhân sự, dùng tồn kho hấp thụ đỉnh mùa vụ (không tốn tuyển/sa thải nhưng chi giữ kho cao).',
          '**Bám sát cầu (Chase)**: Tăng giảm ca hoặc nhân sự khớp đúng cầu từng kỳ (tồn kho gần 0 nhưng tốn chi phí tuyển, đào tạo, sa thải).',
          '**Kết hợp (Hybrid)**: Duy trì đội ngũ lõi ổn định + tồn đệm vừa phải + tăng ca hoặc gia công ngoài ở quý đỉnh để đạt tổng chi thấp nhất.',
        ],
      },
    ],
    formulas: [
      {
        name: 'San bằng mũ đơn (SES)',
        math: 'F_{t+1} = F_t + \\alpha\\,(A_t - F_t) = \\alpha A_t + (1 - \\alpha) F_t',
        vars: '$F_{t+1}$: dự báo kỳ tới; $F_t$: dự báo kỳ hiện tại; $A_t$: thực tế kỳ hiện tại; $\\alpha$: hệ số làm mượt.',
        rule: 'Chỉ dùng SES thuần túy cho chuỗi không có xu hướng dài hạn hay mùa vụ mạnh.',
      },
      {
        name: 'Thiên lệch (MFE), MAE và RMSE',
        math: '\\text{MFE} = \\frac{1}{n}\\sum_{t=1}^{n} e_t, \\quad \\text{MAE} = \\frac{1}{n}\\sum_{t=1}^{n} |e_t|, \\quad \\text{RMSE} = \\sqrt{\\frac{1}{n}\\sum_{t=1}^{n} e_t^2}',
        vars: '$e_t = A_t - F_t$: sai số có dấu; $n$: số kỳ đánh giá ngoài mẫu.',
        rule: 'Kiểm tra MFE trước để bắt bệnh lệch thiếu ($> 0$) hay thừa ($< 0$), rồi so RMSE với MAE xem có lỗi đột biến lớn không.',
      },
      {
        name: 'Sai số phần trăm tuyệt đối trung bình (MAPE)',
        math: '\\text{MAPE} = \\frac{100\\%}{n}\\sum_{t=1}^{n} \\left|\\frac{A_t - F_t}{A_t}\\right|',
        vars: '$A_t > 0$: nhu cầu thực tế; $F_t$: dự báo tại kỳ $t$.',
        rule: 'Tránh dùng MAPE cho mã bán chậm có kỳ bằng 0; thay bằng WAPE ($\\sum |e_t| / \\sum A_t$).',
      },
    ],
    workedExample: {
      company: 'Công ty Cổ phần Thiết bị Y tế Nam Việt',
      industry: 'Sản xuất vật tư y tế · TP.HCM',
      setup:
        'Phòng kế hoạch đánh giá mô hình dự báo găng tay y tế (nghìn thùng) qua 4 quý gần nhất trước kỳ họp S&OP để xác định độ lệch và mức tồn đệm cần thiết.',
      steps: [
        {
          label: 'Bước 1 — Tính sai số có dấu từng quý',
          detail:
            'Với $e_t = A_t - F_t$, bốn quý lần lượt có $e_1 = +8$, $e_2 = +16$, $e_3 = +20$ và $e_4 = -24$ nghìn thùng.',
        },
        {
          label: 'Bước 2 — Tính MFE (Bias) và MAE',
          detail:
            '$\\sum e_t = +20 \\Rightarrow \\text{MFE} = 20 / 4 = +5$ nghìn/quý (dự báo thiếu có hệ thống). $\\sum |e_t| = 68 \\Rightarrow \\text{MAE} = 68 / 4 = 17$ nghìn thùng.',
        },
        {
          label: 'Bước 3 — Tính RMSE để phát hiện lỗi lớn',
          detail:
            '$\\sum e_t^2 = 64 + 256 + 400 + 576 = 1.296 \\Rightarrow \\text{RMSE} = \\sqrt{1.296 / 4} = \\sqrt{324} = 18$ nghìn thùng (lớn hơn MAE = 17 do cú lệch -24 ở Q4).',
        },
        {
          label: 'Bước 4 — Tính MAPE và hiệu chỉnh mô hình',
          detail:
            'Sai số tương đối 4 quý là $8\\%, 10\\%, 10\\%, 16\\% \\Rightarrow \\text{MAPE} = 44\\% / 4 = 11\\%$. Cần bổ sung thành phần xu hướng và gắn $\\text{RMSE} = 18$ vào bài toán tồn đệm S&OP.',
        },
      ],
      table: {
        caption: 'Bảng đánh giá 4 chỉ số sai số dự báo của Nam Việt (nghìn thùng)',
        headers: ['Kỳ', 'Thực tế ($A_t$)', 'Dự báo ($F_t$)', 'Sai số ($e_t$)', '$|e_t|$', '$e_t^2$', '$|e_t|/A_t$'],
        rows: [
          ['Quý 1', '100', '92', '+8', '8', '64', '8%'],
          ['Quý 2', '160', '144', '+16', '16', '256', '10%'],
          ['Quý 3', '200', '180', '+20', '20', '400', '10%'],
          ['Quý 4', '150', '174', '-24', '24', '576', '16%'],
          ['Trung bình kỳ', '152,5', '147,5', '+5 (MFE)', '17 (MAE)', '18 (RMSE)', '11% (MAPE)'],
        ],
        hasTotal: true,
        alignText: false,
      },
      conclusion:
        'Dù MAPE chỉ **11%**, MFE dương **+5 nghìn/quý** cho thấy mô hình phẳng bám chậm xu hướng tăng ở Q1–Q3 rồi phản ứng quá đà ở Q4. Nâng cấp sang mô hình có xu hướng và kiểm chứng ngoài mẫu giúp giảm sai lệch trực tiếp cho ngân sách S&OP.',
    },
    links: [
      {
        ch: 13,
        note: 'Dự báo nhu cầu là đầu vào trực tiếp của lập kế hoạch mục tiêu và ngân sách.',
      },
      {
        ch: 36,
        note: 'Độ lệch sai số dự báo quyết định quy mô tồn kho an toàn.',
      },
      {
        ch: 37,
        note: 'Cập nhật dự báo thô qua nhiều tầng tạo hiệu ứng roi da ngược chuỗi.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch23', label: 'Nguyên lý kế toán · Bài 23: Lập ngân sách tổng thể' }],
    traps: [
      {
        title: 'Dùng dữ liệu bán được thay cho nhu cầu thật khi hết hàng',
        detail:
          'Doanh số bị cắt ngọn do hết tồn kho khiến mô hình tưởng nhu cầu giảm và cắt thêm lượng nhập ở kỳ sau.',
      },
      {
        title: 'Chỉ nhìn MAPE hoặc chọn mô hình khớp đẹp trong mẫu',
        detail:
          'Mô hình nhiều tham số khớp chặt quá khứ dễ sai nặng ngoài mẫu, còn MAPE mất nghĩa khi cầu gần 0.',
      },
      {
        title: 'Tách rời khuyến mãi khỏi kế hoạch S&OP',
        detail:
          'Kinh doanh tự đẩy chương trình giảm giá không báo trước làm vỡ hoàn toàn kế hoạch Level hay Chase đã chốt.',
      },
    ],
    miniCase: {
      company: 'Công ty Thủy sản Đông lạnh Mekong Fresh',
      industry: 'Chế biến thực phẩm xuất khẩu · Cần Thơ',
      scenario:
        'Dự báo cầu 4 quý tới là Q1: 180, Q2: 220, Q3: 340, Q4: 260 tấn (tổng 1.000 tấn; tồn đầu và cuối năm bằng 0). Đầu năm có 20 công nhân (10 tấn/người/quý, lương 20 triệu/người/quý = 2 triệu/tấn). Phí tuyển: 10 triệu/người; sa thải: 15 triệu/người; lưu kho lạnh: 2 triệu/tấn/quý; gia công ngoài: 3,2 triệu/tấn.',
      question:
        'Giữa 3 phương án S&OP: Level (25 người cố định = 250 tấn/quý), Chase (đổi nhân sự khớp cầu mỗi quý), và Hybrid (giữ 20 người lõi + lưu kho 20 tấn Q1 sang Q2 + gia công ngoài 200 tấn ở Q3–Q4), phương án nào rẻ nhất?',
      options: [
        'Level rẻ nhất (2.266 triệu đồng) vì tránh được đơn giá gia công ngoài.',
        'Chase rẻ nhất (2.250 triệu đồng) vì chi phí lưu kho lạnh bằng 0.',
        'Hybrid rẻ nhất (2.280 triệu đồng), tiết kiệm 30 triệu so với Chase và 130 triệu so với Level.',
        'Cả ba phương án đều tốn đúng 2.310 triệu đồng vì cùng cung ứng 1.000 tấn.',
      ],
      correct: 2,
      feedback: [
        'Kho lạnh 2 triệu/tấn/quý đẩy chi phí lưu kho của Level lên 360 triệu (180 tấn-quý), cộng 50 triệu tuyển 5 người thành 2.410 triệu.',
        'Biến động nhân sự liên tục (-2, +4, +12, -8 người) ở phương án Chase tốn tới 310 triệu phí tuyển/sa thải, tổng cộng 2.310 triệu.',
        'Chính xác. Hybrid giữ 20 người (1.600 triệu), lưu kho 20 tấn (40 triệu) và gia công 200 tấn (640 triệu) đạt tổng 2.280 triệu — thấp nhất cả ba.',
        'Cấu trúc chi phí lưu kho, tuyển/sa thải và gia công khiến ba phương án chênh tới 130 triệu đồng.',
      ],
      solutionSteps: [
        'Bước 1 — **Level (25 người)**: Tuyển 5 người ($50$) + lương ($2.000$) + lưu kho cuối quý $70+100+10+0 = 180$ tấn-quý ($360$) = **2.410 triệu**.',
        'Bước 2 — **Chase (18 → 22 → 34 → 26 người)**: Lương ($2.000$) + tuyển/sa thải $30 + 40 + 120 + 120 = 310$ + lưu kho ($0$) = **2.310 triệu**.',
        'Bước 3 — **Hybrid (20 lõi + ngoài)**: Lương ($1.600$, làm 800 tấn) + tuyển/nghỉ ($0$) + lưu 20 tấn Q1 sang Q2 ($40$) + gia công 140 tấn Q3 và 60 tấn Q4 ($200 \\times 3,2 = 640$) = **2.280 triệu**.',
      ],
      solutionTable: {
        caption: 'So sánh chi phí S&OP cả năm tại Mekong Fresh (triệu đồng)',
        headers: ['Khoản mục chi phí', 'Level (25 người)', 'Chase (linh hoạt)', 'Hybrid (20 lõi + ngoài)'],
        rows: [
          ['Lương nhân sự chính thức', '2.000', '2.000', '1.600'],
          ['Tuyển mới & sa thải', '50', '310', '0'],
          ['Gia công ngoài', '0', '0', '640'],
          ['Lưu kho lạnh cuối quý', '360', '0', '40'],
          ['Tổng chi phí S&OP', '2.410', '2.310', '2.280'],
        ],
        hasTotal: true,
        alignText: false,
      },
      universityExtension:
        'Mở rộng bậc đại học: Thực tế các nhà máy giải bài toán S&OP đa kỳ bằng **Quy hoạch tuyến tính (LP)** với biến nhân sự, thuê/sa thải, tăng ca, gia công và phương trình cân bằng $I_t = I_{t-1} + P_t + O_t + S_t - D_t$ để tìm biên chi phí cực tiểu toàn cục.',
    },
  },

  {
    title: 'Hàng đợi và thiết kế dịch vụ',
    en: "Queueing & Little's law",
    question:
      'Khách đến 45 người mỗi giờ. Với mô hình một quầy M/M/1 ổn định, cần tổng thời gian trong hệ thống trung bình tối đa 5 phút. Chọn phương án đủ nhanh.',
    metrics: ['Phục vụ mỗi giờ', 'Phút trong hệ'],
    options: [
      {
        label: 'Quầy 50 khách mỗi giờ',
        values: [50, 12],
        reason: 'Sử dụng 90% công suất. Tổng thời gian trung bình 60 / (50 − 45) = 12 phút.',
      },
      {
        label: 'Quầy 60 khách mỗi giờ',
        values: [60, 4],
        reason:
          'Sử dụng 75% công suất. Tổng thời gian trung bình 4 phút, trong đó phục vụ trung bình 1 phút.',
      },
    ],
    best: 1,
    why: 'Dư địa công suất có giá trị khi thời điểm đến và thời gian xử lý biến động. Chỉ nhìn năng lực lớn hơn nhu cầu trung bình chưa đủ.',
    intuition:
      'Khi nhịp đến và thời gian xử lý ngẫu nhiên, **hàng đợi bùng nổ phi tuyến** lúc mức dùng công suất tiến sát 100%, chứ không đợi cầu vượt công suất mới tắc. Khi đẩy thanh tốc độ khách đến sát tốc độ phục vụ trên đồ thị, đường thời gian dựng đứng rất nhanh ở vùng 85%–95%.',
    mechanisms: [
      {
        heading: 'Định luật Little và kỷ luật ranh giới đo',
        body: 'Định luật Little ($L = \\lambda W$) đúng với **mọi hệ thống ở trạng thái ổn định**, bất kể phân phối xác suất đến–đi, miễn là giữ đúng cùng ranh giới đo và đơn vị thời gian:',
        points: [
          '**Đồng nhất ranh giới**: Nếu $L$ đếm cả người đang chờ lẫn đang phục vụ thì dùng $W$; nếu chỉ đếm hàng chờ ($L_q$) thì chỉ dùng thời gian chờ thuần ($W_q$).',
          '**Quy đổi đơn vị**: Luôn đưa $\\lambda$ (khách/giờ) và $W$ (giờ hoặc đổi phút chia 60) về cùng thang đo trước khi nhân.',
        ],
      },
      {
        heading: 'Mô hình M/M/1 và bùng nổ phi tuyến khi ρ tiến tới 1',
        body: 'Mô hình **M/M/1** giả định lượt đến Poisson ($\\lambda$), phục vụ phân phối mũ ($\\mu$), một quầy và hàng chờ không giới hạn. Hệ thống ổn định khi $\\rho = \\lambda / \\mu < 1$.',
        points: [
          '**Hệ số khuếch đại $\\frac{1}{1-\\rho}$**: Khi $\\rho$ tăng từ 50% lên 75%, số khách trong hệ $L$ tăng gấp 3 (từ 1 lên 3); nhưng khi nhích từ 80% lên 95%, $L$ nhảy từ 4 lên **19 khách**.',
          '**Dư địa công suất bắt buộc**: Ép quầy bận 95%–98% khiến khách hàng hứng trọn hàng chờ kéo dài mỗi khi có cụm khách đến dồn.',
        ],
      },
      {
        heading: 'Gộp hàng M/M/s, kiểm soát biến động và phân vị P90',
        body: 'Giảm chờ không chỉ nhờ tăng người mà qua **tái cấu trúc hàng đợi** và **giảm biến động** (thời gian chờ tỷ lệ với tổng bình phương hệ số biến thiên đến và xử lý).',
        points: [
          '**Gộp hàng ($M/M/s$ vs $s \\times M/M/1$)**: Gộp thành một hàng chung cho $s$ quầy xóa cảnh quầy này ngồi không khi quầy kia kẹt cứng, thường cắt $W_q$ xuống khoảng một nửa.',
          '**Đặt lịch, phân luồng và đuôi P90**: Đặt hẹn, tách ca phức tạp và đo thêm mốc **P90** ($\\approx 2,303\\,W$ trong M/M/1) giúp chặn nguy cơ khách bỏ hàng khi một nhóm phải chờ quá lâu.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Định luật Little',
        math: 'L = \\lambda W, \\quad L_q = \\lambda W_q, \\quad W = W_q + \\frac{1}{\\mu}',
        vars: '$L, L_q$: số khách trung bình trong hệ và trong hàng chờ; $\\lambda$: tốc độ đến; $W, W_q$: thời gian trong hệ và chờ; $\\mu$: tốc độ phục vụ.',
        rule: 'Luôn kiểm tra ranh giới đo (gồm hay không gồm người đang phục vụ) và đồng bộ đơn vị giờ/phút.',
      },
      {
        name: 'Các chỉ số trạng thái ổn định M/M/1',
        math: 'W = \\frac{1}{\\mu - \\lambda}, \\quad W_q = \\frac{\\rho}{\\mu - \\lambda}, \\quad L = \\frac{\\rho}{1 - \\rho}, \\quad L_q = \\frac{\\rho^2}{1 - \\rho}',
        vars: '$\\rho = \\frac{\\lambda}{\\mu} < 1$: tỷ lệ sử dụng công suất quầy.',
        rule: 'Không áp dụng công thức M/M/1 khi $\\lambda \\ge \\mu$ hoặc khi nhiều quầy phục vụ một hàng chung (phải dùng M/M/s).',
      },
      {
        name: 'Phân vị đuôi P90 của thời gian trong hệ M/M/1',
        math: '\\text{P90} = W \\ln(10) \\approx 2,303\\, W',
        vars: '$\\text{P90}$: ngưỡng thời gian mà 10% khách chậm nhất phải vượt qua.',
        rule: 'Kiểm tra song song $W$ và P90 trước khi cam kết SLA thời gian chờ.',
      },
    ],
    workedExample: {
      company: 'Trung tâm Chẩn đoán & Xét nghiệm Vạn Hạnh',
      industry: 'Y tế & Chăm sóc sức khỏe · TP.HCM',
      setup:
        'Hai điều dưỡng lấy mẫu có tốc độ $\\mu = 24$ người/giờ mỗi người ($2,5$ phút/ca), tổng cầu $\\lambda = 36$ người/giờ. So sánh 2 hàng tách biệt ($\\lambda_1 = 18$/quầy, $\\rho = 75\\%$), 1 hàng chung **M/M/2** ($\\rho = 75\\%$) và tải cao điểm $\\lambda_1 = 22,8$/quầy ($\\rho = 95\\%$).',
      steps: [
        {
          label: 'Bước 1 — Hai hàng tách biệt ở tải 75% (2 × M/M/1)',
          detail:
            'Mỗi hàng có $W = \\frac{60}{24 - 18} = 10$ phút, chờ $W_q = 10 - 2,5 = 7,5$ phút; số người chờ mỗi hàng $L_q = 18 \\times \\frac{7,5}{60} = 2,25$ người (tổng **4,50 người**). Phân vị $\\text{P90} = 23,03$ phút.',
        },
        {
          label: 'Bước 2 — Gộp thành 1 hàng chung M/M/2 ở tải 75%',
          detail:
            'Với $a = \\lambda/\\mu = 1,5, s = 2, \\rho = 0,75$: $P_0 = (1 + 1,5 + \\frac{1,5^2}{2\\times 0,25})^{-1} = \\frac{1}{7}$, xác suất phải chờ $P_{\\text{chờ}} = \\frac{9}{14}$. Số người chờ trung bình còn $L_q = \\frac{(9/14)\\times 0,75}{0,25} = \\frac{27}{14} \\approx 1,93$ người.',
        },
        {
          label: 'Bước 3 — Thời gian chờ rút ngắn nhờ gộp hàng',
          detail:
            'Theo định luật Little: $W_q = \\frac{27/14}{36} \\times 60 = \\frac{45}{14} \\approx 3,21$ phút; tổng thời gian $W = 3,21 + 2,5 = 5,71$ phút — giảm **57% thời gian xếp hàng** mà không thêm nhân sự.',
        },
        {
          label: 'Bước 4 — Minh họa bùng nổ ở tải 95% trên quầy tách biệt',
          detail:
            'Khi $\\lambda_1 = 22,8 < 24$ ($\\rho = 95\\%$), $W$ vọt lên $\\frac{60}{24 - 22,8} = 50$ phút ($W_q = 47,5$ phút) và tổng hai hàng chờ phình thành **36,1 người** ($L = 38$ người trong hệ).',
        },
      ],
      table: {
        caption: 'So sánh cấu hình hàng đợi tại Trung tâm Vạn Hạnh',
        headers: ['Cấu hình', 'Tải ($\\rho$)', 'Chờ $W_q$ (phút)', 'Trong hệ $W$ (phút)', 'Khách chờ ($L_q$)'],
        rows: [
          ['2 quầy tách biệt (18 người/giờ/quầy)', '75%', '7,50', '10,00', '4,50'],
          ['1 hàng chung M/M/2 (36 người/giờ)', '75%', '3,21', '5,71', '1,93'],
          ['2 quầy tách biệt khi tải cao (22,8/giờ)', '95%', '47,50', '50,00', '36,10'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Chuyển từ 2 hàng riêng sang **1 hàng chung M/M/2** cắt giảm hơn một nửa thời gian xếp hàng nhờ xóa thời gian chết cục bộ, trong khi ép mức sử dụng lên 95% khiến hàng đợi tăng gấp 8 lần.',
    },
    links: [
      {
        ch: 28,
        note: 'Thời gian chờ và độ tin cậy trải nghiệm quyết định đánh giá chất lượng dịch vụ.',
      },
      {
        ch: 33,
        note: 'Biến động đến–đi tạo hàng đợi ngay cả khi điểm nghẽn chưa chạm 100% công suất.',
      },
      {
        ch: 40,
        note: 'Đặt lịch trực tuyến và dữ liệu thời gian thực giúp san phẳng nhịp đến theo khung giờ.',
      },
    ],
    traps: [
      {
        title: 'Tưởng năng lực trung bình lớn hơn cầu là không có hàng đợi',
        detail:
          'Ở mức dùng 90% ($\\mu = 50, \\lambda = 45$), biến động ngẫu nhiên vẫn kéo dài thời gian trong hệ gấp 10 lần thời gian phục vụ thực.',
      },
      {
        title: 'Áp công thức M/M/1 cho hệ nhiều quầy độc lập hoặc gộp hàng',
        detail:
          'Phải chia tải cho từng quầy nếu xếp riêng, hoặc dùng công thức đa máy M/M/s nếu nối một hàng chung.',
      },
      {
        title: 'Chỉ theo dõi trung bình W mà bỏ qua phân vị đuôi P90',
        detail:
          'Trung bình 5 phút đồng nghĩa 10% khách hàng đang phải chờ vượt 11,5 phút và dễ rời bỏ dịch vụ.',
      },
    ],
    miniCase: {
      company: 'Trung tâm Tư vấn Y tế Từ xa MedLink Việt Nam',
      industry: 'Y tế số & Telehealth · Hà Nội',
      scenario:
        'Bàn trực cấp cứu từ xa (M/M/1) có năng lực xử lý $\\mu = 12$ cuộc/giờ (5 phút/ca). Hiện nhận $\\lambda = 9$ cuộc/giờ. Một chiến dịch truyền thông kéo lượng gọi tăng 22,2% lên $\\lambda = 11$ cuộc/giờ mà chưa bổ sung bác sĩ trực.',
      question:
        'Khi tốc độ gọi tăng từ 9 lên 11 cuộc/giờ (vẫn thấp hơn công suất 12), thời gian trung bình trong hệ ($W$) và số ca tồn đọng ($L$) thay đổi ra sao?',
      options: [
        '$W$ tăng 22,2% từ 20 phút lên 24,4 phút; $L$ tăng từ 3 lên 3,7 ca.',
        '$W$ tăng gấp 3 lần từ 20 phút lên 60 phút; $L$ nhảy từ 3 lên 11 ca, với mốc P90 vọt lên ~138 phút.',
        'Vì 12 vẫn lớn hơn 11 nên không có hàng đợi, $W$ giữ ở mức 5 phút xử lý.',
        'Hệ thống mất ổn định vô hạn vì tỷ lệ sử dụng vượt ngưỡng 90%.',
      ],
      correct: 1,
      feedback: [
        'Sai vì giả định tuyến tính theo phần trăm cầu mà quên hiệu $\\mu - \\lambda$ bị thu hẹp từ 3 xuống 1.',
        'Chính xác. Tải tăng từ 75% lên 91,7% kéo $W$ từ $60/(12-9) = 20$ phút lên $60/(12-11) = 60$ phút và $L$ từ 3 lên 11 ca.',
        'Bỏ qua biến động ngẫu nhiên của cuộc gọi đến và độ dài tư vấn từng ca bệnh.',
        'Với $\\lambda = 11 < 12$, hệ thống vẫn có nghiệm hữu hạn nhưng độ trễ đã bị khuếch đại quá ngưỡng an toàn.',
      ],
      solutionSteps: [
        'Bước 1 — Trước chiến dịch ($\\lambda = 9, \\mu = 12$): $W = \\frac{60}{12 - 9} = 20$ phút; $L = 9 \\times \\frac{20}{60} = 3$ ca.',
        'Bước 2 — Sau chiến dịch ($\\lambda = 11, \\mu = 12$): $W = \\frac{60}{12 - 11} = 60$ phút (tăng gấp 3 lần); $L = 11 \\times \\frac{60}{60} = 11$ ca.',
        'Bước 3 — Kiểm tra đuôi: $\\text{P90} = 60 \\times 2,303 \\approx 138,2$ phút.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi bệnh nhân bỏ cuộc giữa chừng (**reneging**) do chờ lâu, tốc độ phục vụ hữu hiệu giảm theo tổn thất doanh thu; áp dụng **hàng đợi ưu tiên không ngắt (Non-preemptive Priority)** tách ca nặng khỏi ca hỏi thủ tục giúp bảo vệ an toàn lâm sàng.',
    },
  },

  {
    title: 'Quản trị tồn kho',
    en: 'EOQ, reorder point & safety stock',
    question:
      'Nhu cầu 3.600 túi mỗi năm, phí đặt mỗi lần 100 nghìn, chi phí giữ một túi một năm 20 nghìn. Chọn cỡ lô tiết kiệm hơn khi không thiếu hàng.',
    metrics: ['Lần đặt mỗi năm', 'Tổng chi triệu'],
    options: [
      {
        label: '600 túi mỗi lần',
        values: [6, 6.6],
        reason: 'Đặt hàng tốn 0,6 triệu. Tồn chu kỳ trung bình 300 túi tốn 6 triệu.',
      },
      {
        label: '200 túi mỗi lần',
        values: [18, 3.8],
        reason: 'Chi đặt 1,8 triệu và giữ trung bình 100 túi tốn 2 triệu. Gần cỡ lô tối ưu lý thuyết.',
      },
    ],
    best: 1,
    why: 'Tối thiểu hóa tổng D × S / Q + H × Q / 2. Giá mua không đổi và không giảm theo lô nên được loại khỏi phép so.',
    intuition:
      'Quản trị tồn kho gồm hai câu hỏi: **đặt bao nhiêu ($Q^*$)** cân bằng phí đặt với phí lưu giữ, và **khi nào đặt ($\\text{ROP}$)** phòng ngừa biến động trong thời gian chờ giao. Khi kéo thanh số túi mỗi lô trên đồ thị, đường tổng chi có **đáy phẳng** quanh $Q^*$: làm tròn theo quy cách pallet tăng rất ít chi phí, nhưng đặt lô quá lớn sẽ đội chi phí lưu giữ rất nhanh.',
    mechanisms: [
      {
        heading: 'Cỡ lô kinh tế EOQ, đáy phẳng và chiết khấu theo lượng',
        body: 'Mô hình **EOQ** cực tiểu hóa tổng chi phí đặt và giữ hàng hằng năm. Tại $Q^*$, **chi phí đặt hàng bằng đúng chi phí giữ tồn chu kỳ**.',
        points: [
          '**Đáy phẳng (Flat-bottom)**: Khi $Q$ lệch $\\pm 25\\%$ so với $Q^*$ để khớp bội số thùng hay hạn dùng, tổng chi liên quan chỉ tăng khoảng $2,5\\%$.',
          '**Chiết khấu sản lượng**: Nếu nhà cung cấp giảm giá mua $C$ theo bậc số lượng, phải tính $C\\cdot D + \\frac{D}{Q}S + \\frac{Q}{2}H$ tại $Q^*$ khả thi và các ngưỡng chiết khấu để chọn phương án rẻ nhất.',
        ],
      },
      {
        heading: 'Điểm đặt lại (ROP), tồn an toàn và vị thế tồn kho',
        body: 'Khi nhu cầu ngày và thời gian giao ($L$) dao động, cần giữ **tồn kho an toàn ($\\text{SS}$)** và theo dõi **vị thế tồn kho** thay vì chỉ nhìn hàng trên kệ.',
        points: [
          '**Vị thế tồn kho (Inventory Position)**: Bằng $\\text{Sẵn có} + \\text{Đang đi đường} - \\text{Nợ khách}$. Chỉ đặt khi vị thế giảm tới $\\text{ROP}$ để tránh đặt trùng đơn.',
          '**Quy luật $\\sqrt{L}$ và biến động kép**: Với $L$ cố định, độ lệch chuẩn cầu trong thời gian chờ là $\\sigma_d\\sqrt{L}$ (không nhân thẳng $L$). Khi cả $L$ cũng dao động ($\\sigma_L$), $\\sigma_{LT}$ phải gộp cả phương sai của cầu lẫn độ trễ giao hàng.',
        ],
      },
      {
        heading: 'CSL vs Fill Rate và Ma trận ABC–XYZ',
        body: 'Phân bổ vốn tồn kho đòi hỏi chọn đúng thước đo phục vụ và phân tầng kiểm soát danh mục:',
        points: [
          '**Cycle Service Level (CSL) vs Fill Rate**: CSL là xác suất *không hết hàng trong một chu kỳ*, còn Fill Rate là tỷ lệ *đơn vị nhu cầu* đáp ứng ngay. Đặt lô nhỏ nhiều lần làm tăng số lần chịu rủi ro cạn kho mỗi năm.',
          '**Ma trận ABC–XYZ**: **ABC** xếp theo giá trị tiêu thụ năm (nhóm A chiếm 70–80% giá trị); **XYZ** xếp theo độ biến thiên cầu ($X$ đều, $Z$ thất thường), kết hợp rà soát tính thiết yếu vận hành.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Cỡ lô kinh tế EOQ và tổng chi phí liên quan',
        math: 'Q^* = \\sqrt{\\frac{2DS}{H}}, \\quad TC(Q) = \\frac{D}{Q}S + \\frac{Q}{2}H',
        vars: '$D$: nhu cầu năm; $S$: phí cố định mỗi đơn; $H$: phí giữ một đơn vị mỗi năm.',
        rule: 'Đưa $D$ và $H$ về cùng kỳ 1 năm và tính đủ chi phí vốn vào $H$.',
      },
      {
        name: 'Điểm đặt lại khi thời gian chờ L cố định',
        math: '\\text{ROP} = \\bar{d}L + z\\,\\sigma_d\\sqrt{L}',
        vars: '$\\bar{d}$: cầu bình quân ngày; $L$: ngày chờ giao; $\\sigma_d$: độ lệch chuẩn cầu ngày; $z$: hệ số phân vị chuẩn ứng với CSL (95% dùng $z = 1,65$).',
        rule: 'Luôn đối chiếu $\\text{ROP}$ với vị thế tồn kho (gồm cả hàng đang trên đường về).',
      },
      {
        name: 'Tồn an toàn khi cả cầu và lead time biến động',
        math: '\\sigma_{LT} = \\sqrt{L\\,\\sigma_d^2 + \\bar{d}^2\\,\\sigma_L^2}, \\quad \\text{SS} = z\\,\\sigma_{LT}',
        vars: '$\\sigma_L$: độ lệch chuẩn thời gian giao (ngày); $\\sigma_{LT}$: độ lệch chuẩn cầu trong thời gian chờ.',
        rule: 'Khi nhà cung cấp giao trễ thất thường, số hạng $\\bar{d}^2\\sigma_L^2$ thường lớn hơn nhiều so với $L\\sigma_d^2$.',
      },
    ],
    workedExample: {
      company: 'Công ty Cổ phần Nhựa & Bao bì Tân Tiến',
      industry: 'Sản xuất bao bì công nghiệp · Bình Dương',
      setup:
        'Nhu cầu phụ gia nhựa $D = 18.000$ kg/năm (300 ngày làm việc $\\Rightarrow \\bar{d} = 60$ kg/ngày, $\\sigma_d = 15$ kg/ngày). Phí đặt $S = 900$ nghìn/lần (`0,9` triệu), phí giữ $H = 40$ nghìn/kg/năm (`0,04` triệu). Nhà cung cấp đóng pallet 1.000 kg; mục tiêu CSL 95% ($z = 1,65$).',
      steps: [
        {
          label: 'Bước 1 — Tính EOQ và kiểm tra làm tròn pallet 1.000 kg',
          detail:
            '$Q^* = \\sqrt{\\frac{2 \\times 18.000 \\times 900}{40}} = 900$ kg (20 lần/năm; chi đặt $18$ + giữ $18 = 36,0$ triệu/năm). Làm tròn pallet $1.000$ kg (18 lần/năm) cho tổng chi $16,2 + 20,0 = 36,2$ triệu — chỉ tăng **0,56%**.',
        },
        {
          label: 'Bước 2 — Tính ROP khi L = 4 ngày cố định',
          detail:
            '$\\bar{d}L = 60 \\times 4 = 240$ kg; $\\text{SS} = 1,65 \\times 15 \\times \\sqrt{4} = 49,5 \\approx 50$ kg $\\Rightarrow \\text{ROP} = 290$ kg.',
        },
        {
          label: 'Bước 3 — Điều chỉnh khi thời gian giao biến động (σ_L = 1 ngày)',
          detail:
            '$\\sigma_{LT} = \\sqrt{4 \\times 15^2 + 60^2 \\times 1^2} = \\sqrt{4.500} \\approx 67,08$ kg $\\Rightarrow \\text{SS} = 1,65 \\times 67,08 \\approx 111$ kg $\\Rightarrow \\text{ROP} = 240 + 111 = 351$ kg.',
        },
        {
          label: 'Bước 4 — Kiểm tra vị thế tồn kho hiện tại',
          detail:
            'Kho còn 220 kg trên kệ nhưng có 900 kg đang đi đường (không có nợ khách): vị thế $= 220 + 900 = 1.120 > 351$ kg $\\Rightarrow$ **không đặt thêm**.',
        },
      ],
      table: {
        caption: 'So sánh chính sách cỡ lô tại Nhựa Tân Tiến',
        headers: ['Chính sách lô', 'Số đơn/năm', 'Chi đặt (triệu)', 'Chi giữ (triệu)', 'Tổng chi (triệu)', 'Nhận xét'],
        rows: [
          ['EOQ chuẩn ($Q^* = 900$ kg)', '20', '18,0', '18,0', '36,0', 'Đáy lý thuyết, lẻ pallet'],
          ['Pallet chuẩn ($Q = 1.000$ kg)', '18', '16,2', '20,0', '36,2', 'Tăng 0,56%, chuẩn đóng gói'],
          ['Lô lớn ($Q = 1.800$ kg)', '10', '9,0', '36,0', '45,0', 'Tăng chi phí +25%'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Chốt lô **1.000 kg** vừa tận dụng tính đáy phẳng của EOQ vừa khớp chuẩn vận tải, còn **ROP = 351 kg** bảo vệ dây chuyền trước rủi ro trễ giao hàng từ nhà cung cấp.',
    },
    links: [
      {
        ch: 37,
        note: 'Đặt theo lô lớn góp phần tạo hiệu ứng roi da lên nhà cung cấp.',
      },
      {
        ch: 44,
        note: 'Tồn kho cao trực tiếp kéo dài chu kỳ tiền mặt và giam vốn lưu động.',
      },
      {
        ch: 48,
        note: 'Đánh đổi rủi ro đứt hàng với rủi ro hàng lỗi thời và thanh khoản.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch10', label: 'Nguyên lý kế toán · Bài 10: Hàng tồn kho' }],
    traps: [
      {
        title: 'Chỉ nhìn tồn trên kệ mà quên đơn hàng đang đi đường',
        detail:
          'Thấy tồn thực tế tụt dưới ROP rồi phát lệnh mới khi lô trước sắp về tới cổng sẽ làm tồn kho phình gấp đôi.',
      },
      {
        title: 'Nhân tồn an toàn với L thay vì √L hoặc bỏ quên σ_L',
        detail:
          'Nhân thẳng $L$ làm dư vốn nặng, nhưng bỏ qua độ bất định giao hàng $\\sigma_L$ lại khiến kho hụt hàng đúng lúc cao điểm.',
      },
      {
        title: 'Gom lô quá lớn để giảm số lần đặt hàng',
        detail:
          'Cắt giảm một nửa phí hành chính đặt đơn nhưng đẩy chi phí vốn, mặt bằng và hao hụt lưu kho tăng vọt.',
      },
    ],
    miniCase: {
      company: 'Hệ thống Phụ tùng Ô tô An Phát',
      industry: 'Phân phối phụ tùng & Logistics · Đồng Nai',
      scenario:
        'Kho xuất bình quân $\\bar{d} = 25$ bộ má phanh/ngày ($\\sigma_d = 6$ bộ/ngày), thời gian giao cố định $L = 9$ ngày, mục tiêu CSL 95% ($z = 1,65$). Hiện trên kệ có 180 bộ, đang có 200 bộ trên đường về và đang nợ khách 20 bộ.',
      question: 'Điểm đặt lại (ROP) chuẩn và quyết định đặt hàng đúng lúc này là gì?',
      options: [
        'ROP = 255 bộ; đặt thêm ngay vì tồn ròng trên kệ (180 − 20 = 160) thấp hơn 255 bộ.',
        'ROP = 315 bộ; đặt thêm ngay vì hàng trên kệ cộng hàng sắp về chưa tới 400 bộ.',
        'ROP = 255 bộ; không đặt thêm vì vị thế tồn kho đạt 360 bộ lớn hơn 255 bộ.',
        'ROP = 225 bộ; không cần tồn an toàn do thời gian giao 9 ngày cố định.',
      ],
      correct: 2,
      feedback: [
        'Tính đúng ROP = 255 bộ nhưng quên cộng 200 bộ đang đi đường vào vị thế tồn kho nên đặt trùng đơn.',
        'Sai quy luật $\\sqrt{L}$: đã nhân $\\sigma_d$ với $9$ thay vì $\\sqrt{9} = 3$.',
        'Chính xác. $\\text{SS} = 1,65 \\times 6 \\times 3 = 29,7 \\approx 30 \\Rightarrow \\text{ROP} = 225 + 30 = 255$ bộ; vị thế $= 180 + 200 - 20 = 360 > 255$.',
        'Dù $L$ cố định, cầu ngày vẫn dao động ($\\sigma_d = 6$); bỏ $\\text{SS}$ làm xác suất thiếu hàng lên tới 50% mỗi chu kỳ.',
      ],
      solutionSteps: [
        'Bước 1: $\\text{SS} = 1,65 \\times 6 \\times \\sqrt{9} = 1,65 \\times 18 = 29,7 \\approx 30$ bộ.',
        'Bước 2: $\\text{ROP} = 25 \\times 9 + 30 = 225 + 30 = 255$ bộ.',
        'Bước 3: Vị thế tồn kho $= 180 + 200 - 20 = 360$ bộ $> 255$ bộ $\\Rightarrow$ **chưa cần đặt mới**.',
      ],
      solutionTable: {
        caption: 'Kiểm soát vị thế tồn kho và ROP tại An Phát',
        headers: ['Chỉ tiêu kiểm soát', 'Giá trị (bộ)', 'Công thức / Diễn giải'],
        rows: [
          ['Cầu kỳ vọng trong 9 ngày', '225', '$25 \\times 9$'],
          ['Tồn kho an toàn ($\\text{SS}$)', '30', '$1,65 \\times 6 \\times \\sqrt{9} = 29,7$'],
          ['Điểm đặt lại chuẩn ($\\text{ROP}$)', '255', '$225 + 30$'],
          ['Vị thế tồn kho ($\\text{IP}$)', '360', '$180 + 200 - 20 > 255$ (Không đặt)'],
        ],
        hasTotal: false,
        alignText: false,
      },
      universityExtension:
        'Mở rộng bậc đại học: Khi gộp tồn đệm của $n$ kho khu vực độc lập cùng phân phối về 1 kho trung tâm (**Risk Pooling**), tổng tồn an toàn giảm theo hệ số $\\frac{1}{\\sqrt{n}}$ (với 4 kho giảm được **50%** lượng đệm) mà vẫn giữ nguyên CSL.',
    },
  },

  {
    title: 'Chuỗi cung ứng và mua hàng',
    en: 'Supply chain, sourcing & resilience',
    question:
      'Mộc cần tỷ lệ giao đúng đủ từ 95% và tổng chi mỗi tháng không quá 110 triệu. So báo giá sau khi cộng lỗi và vận chuyển.',
    metrics: ['Đúng đủ %', 'Chi triệu'],
    options: [
      {
        label: 'Một nguồn xa giá thấp',
        values: [88, 103],
        reason: 'Cước nhanh và trễ cảng làm mất một số đơn. Phụ thuộc một nguồn khiến phục hồi chậm.',
      },
      {
        label: 'Hai nguồn có tuyến vận chuyển riêng',
        values: [97, 109],
        reason: 'Đạt cả hai điều kiện nhưng cần duy trì tiêu chuẩn chất lượng và chi phí điều phối.',
      },
    ],
    best: 1,
    why: 'Hai nhà cung cấp chỉ giúp phân tán rủi ro nếu không cùng phụ thuộc một nút hạ tầng hoặc một nguồn nguyên liệu duy nhất.',
    intuition:
      'Chuỗi cung ứng là một mạng lưới có độ trễ vật lý và thông tin chứ không phải giao dịch mua đứt bán đoạn. Nhìn đơn giá tại cổng nhà máy sẽ bỏ sót cước vận chuyển, tồn kho trên đường, lỗi và rủi ro đứt tuyến; còn truyền tin qua nhiều cấp thiếu minh bạch sẽ khuếch đại dao động nhỏ thành bão đơn hàng.',
    mechanisms: [
      {
        heading: 'Tổng chi phí sở hữu (TLC) và bản đồ rủi ro đa tầng',
        body: 'So sánh nhà cung cấp phải dựa trên **Tổng chi phí tiếp nhận (TLC)** và bản đồ chuỗi tới tận nhà cung cấp cấp 2–3.',
        points: [
          '**Chi phí ẩn sau giá mua**: Gồm cước, bảo hiểm, thuế, thông quan, vốn giam trong hàng đi đường, kiểm tra/làm lại hàng lỗi và cước bay chữa cháy.',
          '**Ảo giác đa nguồn**: Hai đối tác cấp 1 cùng lấy chung một phôi nguyên liệu cấp 2 hay đi chung một cửa khẩu vẫn sụp đổ đồng thời khi nút chung gặp sự cố.',
        ],
      },
      {
        heading: 'Hiệu ứng roi da (Bullwhip Effect): 4 nguyên nhân cấu trúc',
        body: 'Biến động nhỏ ở người mua cuối có thể khuếch đại phương sai đơn đặt lên trên ($\\text{Var}(Q) \\gg \\text{Var}(D)$) do bốn cơ chế cấu trúc:',
        points: [
          '**Dự báo lặp đa tầng và đặt theo lô**: Mỗi tầng cập nhật dự báo từ đơn đặt cấp dưới thay vì dữ liệu bán thực (POS), cộng thêm gom lô theo xe/EOQ.',
          '**Khuyến mãi và trò chơi phân bổ (Shortage Gaming)**: Giảm giá ngắn hạn tạo sóng mua gom; còn khi khan hàng, đại lý đặt khống để được chia phần nhiều hơn rồi hủy hàng loạt.',
        ],
      },
      {
        heading: 'Hoạch định vật tư (MRP) và Đa nguồn cung linh hoạt',
        body: 'Với nhu cầu phụ thuộc, **MRP** nổ định mức vật tư (BOM) từ lịch sản xuất chính (MPS), trừ tồn sẵn có và hàng sắp về, cộng tồn an toàn để ra **nhu cầu ròng**, rồi lùi lịch đặt đúng bằng thời gian chờ $L$.',
        points: [
          '**Đa nguồn (Dual Sourcing)**: Giữ 70%–80% cho nguồn xa giá tốt và 20%–30% cho nguồn gần linh hoạt giúp rút ngắn thời gian phục hồi (TTR) khi đứt tuyến.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tổng chi phí tiếp nhận (Total Landed Cost)',
        math: '\\text{TLC} = P_{\\text{mua}} + C_{\\text{vận chuyển}} + C_{\\text{thuế}} + C_{\\text{tồn đường dài}} + C_{\\text{lỗi và trễ}}',
        vars: '$P_{\\text{mua}}$: giá xuất xưởng; $C_{\\text{tồn đường dài}}$: chi phí vốn hàng trên đường; $C_{\\text{lỗi và trễ}}$: kỳ vọng thiệt hại sai hỏng và cước chữa cháy.',
        rule: 'Quy mọi khoản mục về cùng đơn vị sản phẩm trước khi so sánh nguồn xa và nguồn gần.',
      },
      {
        name: 'Cận dưới hệ số khuếch đại roi da (Bullwhip)',
        math: 'B = \\frac{\\text{Var}(Q)}{\\text{Var}(D)} \\ge 1 + \\frac{2L}{p} + \\frac{2L^2}{p^2}',
        vars: '$Q$: đơn đặt lên nhà cung cấp; $D$: cầu cuối; $L$: thời gian chờ; $p$: số kỳ dự báo trung bình trượt.',
        rule: 'Độ trễ $L$ khuếch đại dao động theo $L^2$; chia sẻ dữ liệu POS thực (VMI), rút ngắn $L$ và ổn định giá giúp dập hiệu ứng roi da.',
      },
      {
        name: 'Nhu cầu ròng từng tuần trong MRP',
        math: '\\text{Nhu cầu ròng}_t = \\max\\left(0,\\; \\text{Gộp}_t - \\text{Tồn đầu}_t - \\text{Sắp về}_t + \\text{SS}\\right)',
        vars: '$\\text{Gộp}_t$: cầu từ MPS $\\times$ BOM; $\\text{Sắp về}_t$: đơn cũ giao đúng tuần $t$; $\\text{SS}$: tồn an toàn.',
        rule: 'Phát lệnh đặt ở tuần $t - L$ để hàng về kịp lịch tuần $t$.',
      },
    ],
    workedExample: {
      company: 'Công ty Điện gia dụng SunTech Việt Nam',
      industry: 'Lắp ráp thiết bị gia dụng · Hưng Yên',
      setup:
        'Lịch MPS máy lọc không khí SunAir-X cần: Tuần 3 là 200 máy, Tuần 4: 300, Tuần 5: 250, Tuần 6: 350 máy (mỗi máy dùng **2 bộ lọc HEPA-Pro**). Kho đầu Tuần 1 có 350 bộ, hàng sắp về Tuần 3 là 400 bộ, giữ tồn an toàn $SS = 100$ bộ, thời gian chờ $L = 2$ tuần (lô L4L).',
      steps: [
        {
          label: 'Bước 1 — Nổ nhu cầu gộp từ MPS (× 2)',
          detail: 'Tuần 1–2 là 0; Tuần 3–6 lần lượt cần $400, 600, 500, 700$ bộ lọc.',
        },
        {
          label: 'Bước 2 — Đối trừ tồn và hàng sắp về ở Tuần 1–3',
          detail:
            'Tuần 3 có $350 + 400 = 750$ bộ khả dụng, trừ 400 bộ xuất dùng vẫn còn 350 bộ ($\\ge SS = 100$) nên nhu cầu ròng bằng 0.',
        },
        {
          label: 'Bước 3 — Tính nhu cầu ròng Tuần 4, 5, 6 (giữ SS = 100)',
          detail:
            'Tuần 4 thiếu $600 + 100 - 350 = 350$ bộ (tồn cuối về 100). Tuần 5 và 6 tồn đầu đúng 100 bằng $\\text{SS}$ nên cần nhận đủ $500$ và $700$ bộ.',
        },
        {
          label: 'Bước 4 — Lùi ngày phát lệnh trước 2 tuần',
          detail:
            'Với $L = 2$, phải phát lệnh đặt hàng vào **Tuần 2 (350 bộ)**, **Tuần 3 (500 bộ)** và **Tuần 4 (700 bộ)**.',
        },
      ],
      table: {
        caption: 'Bảng hoạch định MRP bộ lọc HEPA-Pro ($SS = 100$, $L = 2$ tuần)',
        headers: ['Chỉ tiêu (bộ)', 'Tuần 1', 'Tuần 2', 'Tuần 3', 'Tuần 4', 'Tuần 5', 'Tuần 6'],
        rows: [
          ['Nhu cầu gộp (2 × MPS)', '0', '0', '400', '600', '500', '700'],
          ['Hàng đã đặt sắp về', '0', '0', '400', '0', '0', '0'],
          ['Tồn dự kiến cuối tuần', '350', '350', '350', '100', '100', '100'],
          ['Nhu cầu ròng (Net Req)', '0', '0', '0', '350', '500', '700'],
          ['Nhận hàng kế hoạch', '0', '0', '0', '350', '500', '700'],
          ['Phát lệnh đặt (lùi 2 tuần)', '0', '350', '500', '700', '0', '0'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Dù Tuần 4 mới phát sinh thiếu hụt, MRP buộc phòng mua phát lệnh 350 bộ từ **Tuần 2**. Tổng lượng đặt 1.550 bộ khớp đúng 2.200 nhu cầu sau khi trừ 350 tồn đầu, 400 sắp về và giữ lại 100 đệm.',
    },
    links: [
      {
        ch: 8,
        note: 'Đánh đổi chi phí dự phòng trước rủi ro gián đoạn bất định trên tuyến vận chuyển.',
      },
      {
        ch: 36,
        note: 'EOQ giải bài toán cầu độc lập, còn MRP điều phối linh kiện phụ thuộc theo lịch lắp ráp.',
      },
      {
        ch: 48,
        note: 'Khả năng phục hồi nguồn cung là trụ cột trong quản trị rủi ro vận hành.',
      },
    ],
    traps: [
      {
        title: 'So nhà cung cấp bằng đơn giá FOB mà quên chi phí TLC',
        detail:
          'Báo giá rẻ 8% tại cảng đi dễ bị xóa sạch bởi cước bay chữa cháy, tồn trên biển và phế phẩm.',
      },
      {
        title: 'Tưởng ký hai nhà cung cấp cấp 1 là đã phân tán rủi ro',
        detail:
          'Nếu cả hai cùng phụ thuộc một nhà máy phôi cấp 2 hay chung một cảng biển, sự cố tại điểm nghẽn chung sẽ đánh sập cả hai.',
      },
      {
        title: 'Đặt theo nhu cầu gộp hoặc quên lùi lead time trong MRP',
        detail:
          'Quên trừ tồn đầu và hàng sắp về gây dư kho, còn quên lùi $L$ tuần khiến dây chuyền dừng máy chờ linh kiện.',
      },
    ],
    miniCase: {
      company: 'Công ty Thiết bị Cơ điện Hà Thành',
      industry: 'Sản xuất tủ điện công nghiệp · Hà Nội',
      scenario:
        'Nhu cầu 1.000 át-tô-mát/tháng. Nguồn A (nhập khẩu) giá FOB 800 nghìn/bộ, cước và thuế 120 nghìn, tồn đường dài + chữa cháy trễ 60 nghìn, lỗi 30 nghìn. Phương án Đa nguồn (70% A + 30% nội địa B trọn gói 960 nghìn, lỗi 10 nghìn, giao 3 ngày) giúp nguồn B ứng cứu kịp nên chi chữa cháy trễ ở nhánh A giảm còn 40 nghìn/bộ.',
      question: 'Theo Tổng chi phí tiếp nhận (TLC), chi phí mỗi bộ của Một nguồn A so với Đa nguồn 70/30 là bao nhiêu?',
      options: [
        'Một nguồn A rẻ hơn hẳn (800 nghìn vs 960 nghìn) nhờ giá FOB thấp.',
        'Một nguồn A có TLC = 1.010 nghìn/bộ; Đa nguồn có TLC bình quân = 984 nghìn/bộ.',
        'Một nguồn A là 920 nghìn/bộ; Đa nguồn là 1.020 nghìn/bộ.',
        'Cả hai phương án cùng có TLC bằng 990 nghìn/bộ.',
      ],
      correct: 1,
      feedback: [
        '800 nghìn mới là giá FOB, bỏ sót toàn bộ cước, thuế, tồn đường dài, chữa cháy và hàng lỗi.',
        'Chính xác. $\\text{TLC}_A = 800 + 120 + 60 + 30 = 1.010$ nghìn; với Đa nguồn: nhánh A còn $990$, nhánh B là $970 \\Rightarrow$ bình quân $0,7(990) + 0,3(970) = 984$ nghìn/bộ.',
        'Đã bỏ qua chi phí lỗi và tồn đường dài của nguồn A và tính sai tỷ trọng.',
        'Đa nguồn tiết kiệm hơn tới 26 nghìn/bộ (26 triệu đồng/tháng) bên cạnh khả năng phục hồi nhanh.',
      ],
      solutionSteps: [
        'Bước 1 — **Một nguồn A**: $800 + 120 + 60 + 30 = 1.010$ nghìn/bộ.',
        'Bước 2 — **Đa nguồn 70/30**: nhánh A giảm chữa cháy còn 40 nghìn $\\Rightarrow \\text{TLC}_{A\\text{-mới}} = 800 + 120 + 40 + 30 = 990$ nghìn; nhánh B $= 960 + 10 = 970$ nghìn.',
        'Bước 3 — **Bình quân**: $0,7 \\times 990 + 0,3 \\times 970 = 693 + 291 = 984$ nghìn/bộ (rẻ hơn 26 triệu/tháng).',
      ],
      solutionTable: {
        caption: 'So sánh TLC tại Cơ điện Hà Thành (nghìn đồng/bộ)',
        headers: ['Khoản mục', 'Một nguồn A', 'Nhánh A (70%)', 'Nhánh B (30%)'],
        rows: [
          ['Giá mua / giao kho', '800', '800', '960'],
          ['Cước & thuế nhập', '120', '120', '0'],
          ['Tồn đường dài & chữa cháy', '60', '40', '0'],
          ['Kiểm tra & làm lại lỗi', '30', '30', '10'],
          ['TLC từng nhánh', '1.010', '990', '970'],
        ],
        hasTotal: true,
        alignText: false,
      },
      universityExtension:
        'Mở rộng bậc đại học: Mô hình khả năng phục hồi chuỗi cung ứng đối chiếu **Time to Survive ($TTS$)** với **Time to Recover ($TTR$)**; thiết kế Đa nguồn nhằm giữ $TTS \\ge TTR$ khi một cảng hay nhà cung cấp cấp 2 ngưng trệ.',
    },
  },

  {
    title: 'Chất lượng và cải tiến liên tục',
    en: 'Lean, Six Sigma & quality management',
    question:
      'Mộc làm 1.000 đơn mỗi tuần. Cần dưới 15 lỗi và tổng chi phí chất lượng không quá 5 triệu. So sau bốn tuần thử.',
    metrics: ['Lỗi mỗi tuần', 'Chi triệu'],
    options: [
      {
        label: 'Thêm kiểm tra cuối dây chuyền',
        values: [22, 4],
        reason: 'Tìm được nhiều lỗi trước giao nhưng nguồn gây nhầm kích cỡ vẫn còn.',
      },
      {
        label: 'Dùng khay định hình và mã màu ngay khi nhận',
        values: [8, 4.8],
        reason: 'Ngăn chọn sai cốc sớm. Cần duy trì phương án cho người khó phân biệt màu.',
      },
    ],
    best: 1,
    why: 'Đầu tư phòng ngừa tại nguồn có thể giảm làm lại, phế phẩm và khiếu nại. Đo độ ổn định qua nhiều kỳ trước khi kết luận.',
    intuition:
      'Kiểm tra cuối chuyền chỉ chặn hàng hỏng chứ **không xóa nguyên nhân sinh lỗi** — xưởng vẫn mất nguyên vật tư và công làm phế phẩm. Đầu tư phòng ngừa tại nguồn triệt tiêu lỗi từ đầu; đồng thời một quy trình chạy ổn định thống kê vẫn có thể tạo hàng ngoài chuẩn nếu tâm bị lệch hoặc độ phân tán quá rộng.',
    mechanisms: [
      {
        heading: 'Mô hình chi phí chất lượng (PAF) và Truy nguyên gốc lỗi',
        body: 'Chi phí chất lượng tách thành 4 nhóm **PAF**: Phòng ngừa, Thẩm định, Sai hỏng nội bộ và Sai hỏng bên ngoài (bảo hành, thu hồi, mất uy tín — thường lớn nhất nhưng hay thiếu trên sổ sách).',
        points: [
          '**Pareto và Xương cá**: Pareto xếp nhóm lỗi theo tổn thất tài chính hoặc tần suất (nhớ rà riêng lỗi hiếm có rủi ro an toàn cao), kết hợp xương cá Ishikawa và 5 Whys để truy gốc rễ.',
        ],
      },
      {
        heading: 'Lean (7 Lãng phí & Poka-Yoke) và Six Sigma (DMAIC)',
        body: '**Lean** tăng tốc dòng giá trị bằng cách cắt **7 lãng phí** (Vận chuyển, Tồn kho, Thao tác thừa, Chờ đợi, Sản xuất dư, Xử lý thừa, Phế phẩm) và gá chống sai sót **Poka-Yoke**. **Six Sigma** chạy chu trình **DMAIC** (*Xác định – Đo – Phân tích – Cải tiến – Kiểm soát*) để nén biến động quá trình.',
        points: [
          '**Kết hợp Lean–Six Sigma**: Lean làm lộ điểm tắc và rút chu kỳ; Six Sigma giải quyết các sai lệch ngẫu nhiên phức tạp bằng kiểm chứng thống kê.',
        ],
      },
      {
        heading: 'Kiểm soát thống kê (SPC) và Chỉ số năng lực Cp, Cpk',
        body: 'SPC phân biệt rành mạch **tiếng nói quá trình** với **tiếng nói khách hàng**:',
        points: [
          '**Giới hạn kiểm soát vs Giới hạn kỹ thuật**: $\\text{UCL}, \\text{LCL}$ lấy từ hành vi quá trình để phát hiện nguyên nhân đặc biệt; $\\text{USL}, \\text{LSL}$ đến từ chuẩn khách hàng. **Ổn định thống kê chưa chắc đạt yêu cầu kỹ thuật.**',
          '**$C_p$ vs $C_{pk}$**: $C_p$ đo tiềm năng khi tâm đúng giữa; $C_{pk}$ phạt mạnh nếu trung bình $\\mu$ lệch tâm. Chuẩn công nghiệp thường yêu cầu $C_{pk} \\ge 1,33$.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Giới hạn kiểm soát biểu đồ trung bình mẫu (X-bar)',
        math: '\\text{UCL}_{\\bar{X}} = \\mu + 3\\frac{\\sigma}{\\sqrt{n}}, \\quad \\text{LCL}_{\\bar{X}} = \\mu - 3\\frac{\\sigma}{\\sqrt{n}}',
        vars: '$\\mu$: trung bình quá trình; $\\sigma$: độ lệch chuẩn từng cá thể; $n$: cỡ mẫu.',
        rule: 'Mọi điểm nằm trong $[\\text{LCL}, \\text{UCL}]$ cho thấy quá trình ổn định; tránh chỉnh tay máy trước dao động ngẫu nhiên (tampering).',
      },
      {
        name: 'Chỉ số năng lực tiềm năng (Cp)',
        math: 'C_p = \\frac{\\text{USL} - \\text{LSL}}{6\\sigma}',
        vars: '$\\text{USL}, \\text{LSL}$: cận trên và dưới của tiêu chuẩn kỹ thuật.',
        rule: '$C_p$ cao chỉ chứng tỏ máy đủ chính xác về độ phân tán, chưa bảo đảm không có phế phẩm nếu bị lệch tâm.',
      },
      {
        name: 'Chỉ số năng lực thực tế (Cpk)',
        math: 'C_{pk} = \\min\\left(\\frac{\\text{USL} - \\mu}{3\\sigma},\\; \\frac{\\mu - \\text{LSL}}{3\\sigma}\\right)',
        vars: '$\\mu$: trung bình thực tế của dây chuyền.',
        rule: 'Khi $C_{pk} < 1,33$ (nhất là $< 1,00$), dây chuyền đang sinh lỗi vượt chuẩn dù biểu đồ SPC hoàn toàn ổn định.',
      },
    ],
    workedExample: {
      company: 'Công ty Cổ phần Dược phẩm Thiên Ân',
      industry: 'Sản xuất dược phẩm GMP · Long An',
      setup:
        'Dây chuyền dập viên nén Paracetamol có chuẩn khối lượng $\\text{LSL} = 488$ mg, $\\text{USL} = 512$ mg (mục tiêu $500 \\pm 12$ mg). Lấy 25 mẫu cỡ $n = 4$ viên cho thấy quá trình **hoàn toàn ổn định thống kê** trên biểu đồ $\\bar{X}$, nhưng trung bình bị lệch ở $\\mu = 505$ mg và $\\sigma = 2,5$ mg.',
      steps: [
        {
          label: 'Bước 1 — Dựng giới hạn kiểm soát SPC (n = 4)',
          detail:
            '$\\sigma_{\\bar{X}} = 2,5 / \\sqrt{4} = 1,25$ mg $\\Rightarrow \\text{LCL}_{\\bar{X}} = 501,25$ mg và $\\text{UCL}_{\\bar{X}} = 508,75$ mg. Mọi điểm mẫu nằm gọn trong dải này (ổn định).',
        },
        {
          label: 'Bước 2 — Tính năng lực tiềm năng Cp',
          detail:
            '$C_p = \\frac{512 - 488}{6 \\times 2,5} = \\frac{24}{15} = 1,60$ ($> 1,33$). Máy có độ chính xác cơ khí rất tốt.',
        },
        {
          label: 'Bước 3 — Tính Cpk thực tế và phát hiện lỗi ẩn',
          detail:
            'Phía trên: $\\frac{512 - 505}{7,5} = 0,93$; phía dưới: $\\frac{505 - 488}{7,5} = 2,27$. Suy ra $C_{pk} = \\min(0,93;\\; 2,27) = 0,93 < 1,33$ (và $< 1,00$).',
        },
        {
          label: 'Bước 4 — Khắc phục đúng tâm thay vì thay máy',
          detail:
            'Cách trần 512 chỉ $2,8\\sigma$ tương đương **~2.600 viên vượt chuẩn/triệu viên**. Chỉnh tâm khuôn lùi từ 505 về **500 mg** lập tức đưa $C_{pk} = C_p = 1,60$.',
        },
      ],
      table: {
        caption: 'So sánh ổn định SPC và năng lực quy trình (chuẩn 488–512 mg)',
        headers: ['Trạng thái máy', '$\\mu$ (mg)', '$\\sigma$', 'Dải SPC ($n=4$)', '$C_p$', '$C_{pk}$', 'Đạt chuẩn GMP ($\\ge 1,33$)'],
        rows: [
          ['Trước chỉnh tâm (Ổn định nhưng lệch)', '505', '2,5', '501,25 – 508,75', '1,60', '0,93', 'Không đạt (~2.600 ppm)'],
          ['Sau chỉnh tâm khuôn về 500 mg', '500', '2,5', '496,25 – 503,75', '1,60', '1,60', 'Đạt chuẩn (< 2 ppm)'],
        ],
        hasTotal: false,
        alignText: true,
      },
      conclusion:
        'Dây chuyền **ổn định thống kê hoàn toàn** vẫn trượt chuẩn năng lực ($C_{pk} = 0,93 < 1,33$) do lệch tâm 5 mg. Chỉnh tâm đúng điểm DMAIC xử lý triệt để lỗi mà không tốn chi phí đầu tư thiết bị mới.',
    },
    links: [
      {
        ch: 15,
        note: 'Hệ thống kiểm soát chất lượng bảo vệ uy tín và chi phí dài hạn trong thẻ điểm cân bằng.',
      },
      {
        ch: 33,
        note: 'Giảm phế phẩm nâng trực tiếp $Q$ trong OEE và mở khóa công suất trạm nghẽn.',
      },
      {
        ch: 37,
        note: 'Kiểm soát chất lượng đầu vào tại nhà cung cấp giảm chi phí thẩm định cuối chuyền.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch24', label: 'Nguyên lý kế toán · Bài 24: Chi phí chuẩn và phân tích sai lệch' }],
    traps: [
      {
        title: 'Nhầm giới hạn kiểm soát SPC với giới hạn kỹ thuật khách hàng',
        detail:
          'Thấy điểm đo nằm gọn trong UCL/LCL rồi kết luận sản phẩm đạt chuẩn mà không kiểm tra $C_{pk}$.',
      },
      {
        title: 'Chỉnh máy liên tục theo dao động tự nhiên (Tampering)',
        detail:
          'Can thiệp sau mỗi mẫu hơi lệch trong vùng kiểm soát thực chất làm phương sai $\\sigma^2$ tăng gấp đôi.',
      },
      {
        title: 'Chỉ báo cáo Cp cao mà che khuất Cpk thấp',
        detail:
          '$C_p = 1,60$ trở nên vô nghĩa với khách hàng nếu tâm quá trình đang lệch khiến $C_{pk} = 0,93$.',
      },
    ],
    miniCase: {
      company: 'Nhà máy Ép phun Linh kiện Y tế Đông Á',
      industry: 'Sản xuất chi tiết nhựa y tế · Bắc Ninh',
      scenario:
        'Thân ống tiêm 5 ml có chuẩn đường kính trong $\\text{LSL} = 11,80$ mm, $\\text{USL} = 12,20$ mm. Khi dây chuyền chạy ổn định thống kê, đo 100 chi tiết ghi nhận $\\mu = 12,08$ mm và $\\sigma = 0,04$ mm.',
      question: 'Chỉ số $C_p, C_{pk}$ và kết luận kỹ thuật đúng nhất là gì?',
      options: [
        '$C_p = 1,67$ và $C_{pk} = 1,00$; máy ổn định nhưng chưa đạt chuẩn $1,33$, cần chỉnh tâm về $12,00$ mm.',
        '$C_p = 1,67$ và $C_{pk} = 1,67$; quá trình đã ổn định nên đạt chuẩn.',
        '$C_p = 1,00$ và $C_{pk} = 0,80$; phải mua khuôn mới có độ phân tán nhỏ hơn.',
        '$C_p = 2,33$ và $C_{pk} = 1,67$; chỉ cần tăng nhân sự kiểm tra cuối chuyền.',
      ],
      correct: 0,
      feedback: [
        'Chính xác. $C_p = 0,40/(6\\times 0,04) = 1,67$ nhưng lệch tâm kéo $C_{pk} = (12,20-12,08)/0,12 = 1,00 < 1,33$; chỉnh tâm về $12,00$ mm sẽ đưa $C_{pk} = 1,67$.',
        'Đã bỏ qua độ lệch tâm $0,08$ mm khiến giá trị thực sát trần trên.',
        'Tính nhầm $6\\sigma = 0,24$; máy không cần thay khuôn mới.',
        '2,33 là tỷ số phía cận dưới, không phải $C_p$.',
      ],
      solutionSteps: [
        'Bước 1: $C_p = \\frac{12,20 - 11,80}{6 \\times 0,04} = \\frac{0,40}{0,24} \\approx 1,67$.',
        'Bước 2: Nhánh trên $= \\frac{12,20 - 12,08}{3 \\times 0,04} = \\frac{0,12}{0,12} = 1,00$; nhánh dưới $= \\frac{12,08 - 11,80}{0,12} \\approx 2,33$.',
        'Bước 3: $C_{pk} = \\min(1,00;\\; 2,33) = 1,00 < 1,33 \\Rightarrow$ cần hiệu chỉnh tâm khuôn về $12,00$ mm.',
      ],
      solutionTable: null,
      universityExtension:
        'Mở rộng bậc đại học: Khi tính tỷ lệ lỗi dài hạn **Six Sigma** (giả định độ dịch tâm tự nhiên $\\pm 1,5\\sigma$), $C_{pk} = 1,33$ ứng với ~63 DPMO, còn $C_p = 2,00$ đạt ngưỡng **3,4 DPMO**.',
    },
  },

  {
    title: 'Quản trị dự án',
    en: 'Project management, CPM & Agile',
    question:
      'Dự án có A chuẩn bị 2 ngày, tiếp theo B thi công 6 và C thiết kế 4 chạy song song, D nghiệm thu 2 sau cả hai. Chỉ đủ tiền rút một ngày ở B hoặc C. Cần xong trong 9 ngày.',
    metrics: ['Ngày hoàn tất', 'Ngày rút được'],
    options: [
      {
        label: 'Rút C từ 4 còn 3',
        values: [10, 0],
        reason: 'Đường A–B–D vẫn dài 10 ngày. Nghiệm thu phải đợi B.',
      },
      {
        label: 'Rút B từ 6 còn 5',
        values: [9, 1],
        reason: 'A–B–D còn 9, A–C–D dài 8. D có thể bắt đầu sớm hơn một ngày.',
      },
    ],
    best: 1,
    why: 'Chỉ rút hoạt động đang giới hạn ngày kết thúc mới có thể rút cả dự án. Sau mỗi thay đổi cần tính lại đường găng.',
    intuition:
      'Thời hạn dự án bị quyết định bởi **đường dài nhất không có dự trữ (đường găng)**, không phải hạng mục dễ rút nhất. Khi kéo thanh thời gian B hoặc C trong đồ thị, rút một nhánh có độ dự trữ ($\\text{Slack} > 0$) hoàn toàn không đẩy được ngày nghiệm thu cuối lên sớm hơn.',
    mechanisms: [
      {
        heading: 'WBS, Điều lệ dự án và Kiểm soát trượt phạm vi',
        body: '**Điều lệ dự án** chốt mục tiêu, nhà tài trợ và tiêu chí nghiệm thu; **WBS** phân rã sản phẩm bàn giao thành gói việc kiểm soát được theo **quy tắc 100%**.',
        points: [
          '**Chống trượt phạm vi (Scope Creep)**: Mọi yêu cầu bổ sung phải đánh giá đồng thời tác động lên chi phí, tiến độ và rủi ro trước khi duyệt.',
        ],
      },
      {
        heading: 'Đường găng CPM và Tối ưu rút ngắn tiến độ (Crashing)',
        body: 'Lượt **tính xuôi** lấy $ES = \\max EF$ tiền nhiệm; lượt **tính ngược** từ hạn cuối lấy $LF = \\min LS$ kế tiếp để ra độ dự trữ $\\text{Slack} = LS - ES$.',
        points: [
          '**Chiến thuật Project Crashing**: Mỗi bước chỉ rút trên **đường găng hiện hành** tại hạng mục (hoặc tập hạng mục phủ hết mọi nhánh găng song song) có chi phí rút/ngày rẻ nhất.',
          '**Ràng buộc nguồn lực**: Hai việc song song trên sơ đồ nhưng dùng chung một tổ kỹ thuật thực chất phải xếp nối tiếp.',
        ],
      },
      {
        heading: 'Quản trị giá trị thu được (EVM) và Waterfall vs Agile',
        body: '**EVM** quy đổi cả tiến độ và ngân sách về cùng đơn vị tiền tệ thông qua Giá trị kế hoạch ($PV$), Giá trị thu được ($EV$) và Chi phí thực tế ($AC$).',
        points: [
          '**$CPI$ và $SPI$**: $CPI = EV/AC$ đo hiệu suất chi phí, $SPI = EV/PV$ đo tiến độ; dự báo tổng chi $EAC = BAC/CPI$.',
          '**Waterfall vs Agile Scrum**: Waterfall hợp dự án hạ tầng chốt cứng; Agile chia vòng lặp Sprint để thích nghi khi yêu cầu còn biến động.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Tính xuôi, tính ngược và Độ dự trữ (CPM)',
        math: 'ES_i = \\max_{p} EF_p, \\quad LF_i = \\min_{s} LS_s, \\quad \\text{Slack}_i = LS_i - ES_i',
        vars: '$ES_i, EF_i$: bắt đầu, kết thúc sớm nhất; $LS_i, LF_i$: bắt đầu, kết thúc muộn nhất.',
        rule: 'Các việc có $\\text{Slack}_i = 0$ tạo thành đường găng; tính lại đường găng sau mỗi bước rút.',
      },
      {
        name: 'Chi phí rút ngắn mỗi ngày (Crash Slope)',
        math: '\\text{Crash Cost/ngày} = \\frac{C_{\\text{rút}} - C_{\\text{thường}}}{T_{\\text{thường}} - T_{\\text{rút}}}',
        vars: '$C_{\\text{rút}}, C_{\\text{thường}}$: chi phí rút và chuẩn; $T_{\\text{rút}}, T_{\\text{thường}}$: thời gian rút và chuẩn.',
        rule: 'Chỉ rút khi chi phí rút/ngày nhỏ hơn tiền phạt trễ hạn hoặc thưởng vượt tiến độ mỗi ngày.',
      },
      {
        name: 'Chỉ số hiệu suất và dự báo EVM',
        math: '\\text{CPI} = \\frac{EV}{AC}, \\quad \\text{SPI} = \\frac{EV}{PV}, \\quad \\text{EAC} = \\frac{BAC}{\\text{CPI}}',
        vars: '$PV$: giá trị kế hoạch; $EV$: giá trị hoàn thành thực; $AC$: thực chi; $BAC$: tổng ngân sách gốc.',
        rule: 'Không so $AC$ với $PV$; phải so $AC$ với $EV$ để biết dự án đang tiết kiệm hay đội vốn.',
      },
    ],
    workedExample: {
      company: 'Công ty Hạ tầng & Năng lượng VietGrid',
      industry: 'Thi công điện mặt trời áp mái · Đà Nẵng',
      setup:
        'Dự án trạm điện mái gồm 5 hạng mục A–E dài chuẩn **20 ngày**. Chủ đầu tư phạt **15 triệu/ngày** nếu trễ sau mốc **16 ngày**. Tìm lịch CPM chuẩn và phương án rút 4 ngày rẻ nhất.',
      steps: [
        {
          label: 'Bước 1 — Lịch CPM gốc (20 ngày)',
          detail:
            'Nhánh $A\\to B\\to D\\to E = 4+8+6+2 = 20$ ngày (Đường găng, $\\text{Slack} = 0$). Nhánh $A\\to C\\to D\\to E = 19$ ngày, nên C có $ES = 4, EF = 11, LS = 5, LF = 12 \\Rightarrow \\text{Slack} = 1$ ngày.',
        },
        {
          label: 'Bước 2 — Rút 20 → 19 ngày: bỏ qua C',
          detail:
            'C rút rẻ nhất (5 triệu/ngày) nhưng không găng. Trên đường găng chọn **B (8 triệu/ngày)** rút còn 7 ngày (tốn **8 triệu**). Lúc này cả B và C cùng dài **19 ngày** (hai đường găng!).',
        },
        {
          label: 'Bước 3 — Rút 19 → 17 ngày: chọn nút chung D',
          detail:
            'Rút song song B+C tốn $8 + 5 = 13$ triệu/ngày, đắt hơn rút nút chung **D (10 triệu/ngày)**. Rút D 2 ngày (6 → 4) tốn **20 triệu**, đưa dự án còn **17 ngày**.',
        },
        {
          label: 'Bước 4 — Rút 17 → 16 ngày: đồng bộ B + C',
          detail:
            'D hết biên rút. So cặp **B+C ($8+5=13$ triệu)** với nút chung **A (18 triệu)** $\\Rightarrow$ rút B (còn 6) và C (còn 6) tốn **13 triệu**. Tổng chi rút 4 ngày là $8 + 20 + 13 = 41$ triệu, tránh phạt $4 \\times 15 = 60$ triệu (**lãi ròng 19 triệu**).',
        },
      ],
      table: {
        caption: 'Bảng CPM và phương án Project Crashing (20 ngày → 16 ngày)',
        headers: ['Hạng mục', 'Trước', 'Thường', 'Min', 'ES–EF / LS–LF', 'Slack', 'Phí rút (tr/ngày)', 'Ngày rút'],
        rows: [
          ['A: Khảo sát & phép đấu', '—', '4', '3', '0–4 / 0–4', '0 (Găng)', '18', '0'],
          ['B: Gia công khung mái', 'A', '8', '5', '4–12 / 4–12', '0 (Găng)', '8', '2 (còn 6)'],
          ['C: Nhập biến tần', 'A', '7', '6', '4–11 / 5–12', '1', '5', '1 (còn 6)'],
          ['D: Lắp đặt & đấu nối', 'B, C', '6', '4', '12–18 / 12–18', '0 (Găng)', '10', '2 (còn 4)'],
          ['E: Kiểm định đóng điện', 'D', '2', '2', '18–20 / 18–20', '0 (Găng)', '—', '0'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Rút tiến độ phải tính lại đường găng sau từng ngày: tránh C khi nó chưa găng, ưu tiên nút chung D (10 triệu) thay cho cặp B+C (13 triệu), rồi phối B+C khi D hết biên. Tổng chi 41 triệu đổi lấy 60 triệu tránh phạt.',
    },
    links: [
      {
        ch: 13,
        note: 'Gắn chặt WBS với ngân sách và mục tiêu phạm vi khi lập kế hoạch.',
      },
      {
        ch: 21,
        note: 'Phối hợp liên phòng quyết định tốc độ chuyển giao tại các nút găng.',
      },
      {
        ch: 40,
        note: 'Chọn Waterfall hay Agile quyết định khả năng phản ứng khi yêu cầu thay đổi.',
      },
    ],
    traps: [
      {
        title: 'Rút việc rẻ nhất ngoài đường găng',
        detail:
          'Rút hạng mục có $\\text{Slack} > 0$ chỉ làm tốn thêm tiền mà ngày hoàn thành dự án đứng yên.',
      },
      {
        title: 'Quên nhánh song song đã thành đường găng mới',
        detail:
          'Khi rút ngắn một nhánh chạm bằng nhánh phụ, chỉ rút đơn lẻ một bên sẽ không còn giảm được tổng thời gian.',
      },
      {
        title: 'Nhìn AC < PV trong EVM rồi tưởng đang tiết kiệm',
        detail:
          'Chi ít tiền hơn kế hoạch có thể do làm chậm việc; phải so $AC$ với giá trị hoàn thành $EV$.',
      },
    ],
    miniCase: {
      company: 'Công ty Giải pháp Phần mềm Tài chính FinCore',
      industry: 'Triển khai hệ thống ERP · Hà Nội',
      scenario:
        'Dự án ERP có ngân sách gốc $BAC = 1.200$ triệu đồng trong 6 tháng. Hết tháng 3, kế hoạch phải xong 50% ($PV = 600$ triệu). Thực tế mới nghiệm thu 40% khối lượng, còn chi thực tế đã trả là $AC = 576$ triệu đồng.',
      question: 'Theo hệ chỉ số EVM, nhận định nào chính xác về dự án FinCore?',
      options: [
        'Dự án đang tiết kiệm 24 triệu vì thực chi 576 nhỏ hơn kế hoạch 600 triệu.',
        'Dự án trễ tiến độ ($\\text{SPI} = 0,80$) và vượt chi ($\\text{CPI} = 0,833$); nếu giữ hiệu suất này, tổng chi cuối dự án dự báo vọt lên 1.440 triệu.',
        'Dự án chỉ chậm tiến độ nhẹ nhưng hoàn toàn dưới ngân sách vì $\\text{CPI} = 1,04$.',
        'Tổng chi ước tính khi hoàn tất ($\\text{EAC}$) là 1.152 triệu đồng.',
      ],
      correct: 1,
      feedback: [
        'Bẫy EVM: so $AC = 576$ với $PV = 600$ bỏ qua việc bạn mới làm được khối lượng đáng giá 480 triệu.',
        'Chính xác. $EV = 40\\% \\times 1.200 = 480$ triệu; $\\text{SPI} = 480/600 = 0,80$, $\\text{CPI} = 480/576 = 5/6 \\approx 0,833 \\Rightarrow \\text{EAC} = 1.200 / (5/6) = 1.440$ triệu.',
        'Đã chia ngược $PV/AC$; chuẩn phải lấy $EV/AC = 480/576 < 1$.',
        'Với $\\text{CPI} = 0,833 < 1$, mỗi 1 đồng giá trị tốn 1,2 đồng chi nên dự toán sẽ đội thêm 240 triệu.',
      ],
      solutionSteps: [
        'Bước 1: $EV = 40\\% \\times 1.200 = 480$ triệu đồng.',
        'Bước 2: $\\text{SPI} = 480 / 600 = 0,80$; $\\text{CPI} = 480 / 576 = 5/6 \\approx 0,833$ (vượt chi $96$ triệu so với giá trị tạo ra).',
        'Bước 3: $\\text{EAC} = \\frac{1.200}{5/6} = 1.440$ triệu đồng (nguy cơ vượt dự toán 240 triệu).',
      ],
      solutionTable: {
        caption: 'Bảng chỉ số EVM cuối tháng 3 — FinCore',
        headers: ['Chỉ số EVM', 'Giá trị', 'Ý nghĩa quản trị'],
        rows: [
          ['$BAC$ (Ngân sách gốc)', '1.200 triệu', 'Tổng dự toán được duyệt'],
          ['$PV$ (Kế hoạch tháng 3)', '600 triệu', '50% khối lượng theo lịch'],
          ['$EV$ (Giá trị thu được)', '480 triệu', '40% khối lượng nghiệm thu'],
          ['$AC$ (Chi phí thực tế)', '576 triệu', 'Số tiền đã giải ngân'],
          ['$\\text{CPI} = EV/AC$', '0,833', 'Mỗi 1 đồng việc tốn 1,2 đồng chi'],
          ['$\\text{SPI} = EV/PV$', '0,800', 'Đạt 80% tốc độ kế hoạch'],
          ['$\\text{EAC} = BAC/\\text{CPI}$', '1.440 triệu', 'Dự báo đội vốn +240 triệu'],
        ],
        hasTotal: false,
        alignText: true,
      },
      universityExtension:
        'Mở rộng bậc đại học: Chỉ số hiệu suất cần đạt cho phần còn lại **TCPI** $= \\frac{BAC - EV}{BAC - AC} = \\frac{720}{624} \\approx 1,154$ cho thấy từ tháng 4 phải nâng hiệu suất chi phí lên $1,154$ mới giữ nổi trần 1.200 triệu.',
    },
  },

  {
    title: 'Hệ thống thông tin và đổi mới',
    en: 'MIS, analytics & innovation management',
    question:
      'Mộc muốn thống nhất dữ liệu tồn và đơn hàng. Mục tiêu dưới 2% đơn sai tồn, trong ngân sách 80 triệu.',
    metrics: ['Đơn sai tồn %', 'Chi triệu'],
    options: [
      {
        label: 'Mua thêm bảng điều khiển từ tệp cũ',
        values: [6, 28],
        reason: 'Giao diện dễ xem hơn nhưng mã sản phẩm trùng và nhập liệu cuối ngày không đổi.',
      },
      {
        label: 'Chuẩn mã và đồng bộ đơn với kho',
        values: [1.5, 74],
        reason: 'Dữ liệu cập nhật ngay khi bán. Phân quyền và đối chiếu cuối ngày giúp phát hiện đồng bộ thiếu.',
      },
    ],
    best: 1,
    why: 'Chất lượng quyết định bị giới hạn bởi chất lượng dữ liệu nguồn. Xác định ai chịu trách nhiệm khi hai hệ thống cho số khác nhau.',
    intuition:
      'Dashboard hay mô hình dự báo tinh vi không thể cứu dữ liệu gốc trùng mã và lệch định nghĩa. Muốn chuyển từ mô tả sang chẩn đoán nguyên nhân và tối ưu hành động, doanh nghiệp phải dựng **một nguồn sự thật duy nhất (Single Source of Truth)**, loại bỏ **biến nhiễu ẩn (Confounding)** trong hồi quy và kiểm định nghiêm ngặt theo trục thời gian.',
    mechanisms: [
      {
        heading: 'Kiến trúc dữ liệu, 4 tầng phân tích và Chi phí chuyển đổi',
        body: '**TPS** ghi giao dịch, **ERP** nối tồn kho–kế toán cùng bộ mã, **CRM** quản trị khách hàng, và **Kho dữ liệu** hợp nhất lịch sử theo một chuẩn định nghĩa, dấu thời gian và phân quyền (*Single Source of Truth*).',
        points: [
          '**4 tầng trưởng thành phân tích**: (1) *Mô tả* (KPI đã xảy ra); (2) *Chẩn đoán* (tại sao — hồi quy bội); (3) *Dự báo* (ước lượng tương lai); (4) *Tối ưu* (chọn hành động dưới ràng buộc).',
          '**Đổi mới & Chi phí chuyển đổi**: Thử nguyên mẫu theo mốc cấp vốn và điều kiện dừng; tính đủ chi phí đào tạo, làm sạch dữ liệu, gián đoạn và khóa chặt nhà cung cấp (lock-in).',
        ],
      },
      {
        heading: 'Hồi quy tuyến tính bội và Diễn giải thống kê',
        body: '**Hồi quy bội** ($\\hat{Y} = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + ... + \\beta_k X_k$) tách riêng tác động từng yếu tố lên kết quả kinh doanh.',
        points: [
          '**Diễn giải *ceteris paribus***: Hệ số $\\hat{\\beta}_j$ đo thay đổi kỳ vọng của $Y$ khi $X_j$ tăng 1 đơn vị **trong khi giữ cố định các biến kiểm soát khác**.',
          '**Kiểm định ($t$-stat, $p$-value) và Adjusted $R^2$**: $|t_j| = |\\hat{\\beta}_j/\\text{SE}| \\ge 2$ ($p < 0,05$) xác nhận ý nghĩa thống kê; dùng **Adjusted $R^2$** để phạt khi thêm biến rác.',
        ],
      },
      {
        heading: 'Thiên lệch biến bỏ sót, Overfitting và Tách tập thời gian',
        body: 'Hai sai lầm định lượng phổ biến nhất là nhầm tương quan thiếu biến kiểm soát thành nhân quả và chọn mô hình học vẹt quá khứ:',
        points: [
          '**Thiên lệch biến bỏ sót (Confounding)**: Bỏ qua biến $Z$ vừa ảnh hưởng $Y$ vừa tương quan với $X_1$ sẽ làm lệch (thậm chí đảo dấu) hệ số $\\hat{\\beta}_1$.',
          '**Overfitting & Time-split Validation**: Mô hình khớp đẹp tập huấn luyện dễ sai ngoài mẫu; phải tách **Train/Test theo trục thời gian** (tránh rò rỉ tương lai) và giữ quyền can thiệp của con người.',
        ],
      },
    ],
    formulas: [
      {
        name: 'Mô hình hồi quy tuyến tính bội và thống kê t',
        math: '\\hat{Y} = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\beta_3 X_3, \\quad t_j = \\frac{\\hat{\\beta}_j}{\\text{SE}(\\hat{\\beta}_j)}',
        vars: '$\\hat{Y}$: giá trị dự báo; $\\hat{\\beta}_j$: hệ số giữ cố định các biến khác; $\\text{SE}$: sai số chuẩn.',
        rule: 'Với mẫu vừa và lớn, $|t_j| \\ge 2$ ($p < 0,05$) xác nhận biến có đóng góp thống kê sau khi đã kiểm soát biến khác.',
      },
      {
        name: 'Hệ số xác định hiệu chỉnh (Adjusted R²)',
        math: 'R^2_{\\text{adj}} = 1 - (1 - R^2)\\,\\frac{n - 1}{n - k - 1}',
        vars: '$n$: số quan sát; $k$: số biến giải thích; $R^2$: tỷ lệ phương sai được giải thích.',
        rule: 'Loại bỏ biến thêm vào nếu nó làm $R^2$ tăng nhẹ nhưng kéo $R^2_{\\text{adj}}$ tụt xuống.',
      },
      {
        name: 'Thiên lệch biến bỏ sót (Omitted Variable Bias)',
        math: '\\text{E}[\\hat{b}_1^{\\text{thiếu}}] = \\beta_1 + \\beta_2 \\cdot \\frac{\\text{Cov}(X_1, X_2)}{\\text{Var}(X_1)}',
        vars: '$\\hat{b}_1^{\\text{thiếu}}$: hệ số khi thiếu $X_2$; $\\text{Cov}(X_1, X_2)$: hiệp phương sai hai biến.',
        rule: 'Khi biến bị bỏ sót vừa ảnh hưởng $Y$ ($\\beta_2 \\neq 0$) vừa tương quan với $X_1$, mô hình đơn biến sẽ bóp méo tác động thật.',
      },
    ],
    workedExample: {
      company: 'Chuỗi Bán lẻ Dược mỹ phẩm An Khang Mart',
      industry: 'Bán lẻ đa chi nhánh · 64 cửa hàng',
      setup:
        'Sau khi chuẩn hóa mã SKU lên Kho dữ liệu, nhóm BI hồi quy doanh thu tháng $Y$ (triệu đồng) của $n = 64$ cửa hàng theo $k = 3$ biến: lưu lượng khách ($X_1$, nghìn lượt), mức giảm giá ($X_2$, %) và khoảng cách đối thủ ($X_3$, km), đạt $R^2 = 0,760$.',
      steps: [
        {
          label: 'Bước 1 — Diễn giải ceteris paribus và ý nghĩa thống kê',
          detail:
            'Giữ các yếu tố khác cố định: thêm 1.000 khách tăng **18,5 triệu** ($t = 7,40;\\; p < 0,001$); tăng 1 điểm % giảm giá tăng **14,0 triệu** ($t = 3,50;\\; p = 0,001$); xa đối thủ thêm 1 km tăng **24,0 triệu** ($t = 2,40;\\; p = 0,019$).',
        },
        {
          label: 'Bước 2 — Kiểm tra Adjusted R² chống Overfitting',
          detail:
            '$R^2_{\\text{adj}} = 1 - 0,240 \\times \\frac{63}{60} = 0,748$. Khi thử nhồi thêm 10 biến phụ ($k = 13$), $R^2$ nhích lên $0,780$ nhưng $R^2_{\\text{adj}} = 1 - 0,220 \\times \\frac{63}{50} = 0,723$ bị giảm $\\Rightarrow$ loại bỏ biến rác.',
        },
        {
          label: 'Bước 3 — Vạch trần thiên lệch biến bỏ sót',
          detail:
            'Khi chạy đơn biến $Y$ theo $X_2$, hệ số lại âm ($-6,5$) vì cửa hàng vắng khách ($X_1$ thấp) hay giảm giá sâu ($X_2$ cao, $\\text{Cov}(X_1, X_2) < 0$). Chỉ khi kiểm soát $X_1$, tác động dương $+14,0$ mới lộ rõ.',
        },
        {
          label: 'Bước 4 — Kiểm định dự báo theo tách thời gian',
          detail:
            'Tại cửa hàng kiểm thử tháng sau ($X_1 = 22, X_2 = 8, X_3 = 1,5$): $\\hat{Y} = 120 + 18,5(22) + 14,0(8) + 24,0(1,5) = 675$ triệu đồng.',
        },
      ],
      table: {
        caption: 'Hồi quy bội doanh thu $Y$ tại An Khang Mart ($n = 64, R^2 = 0,760, R^2_{\\text{adj}} = 0,748$)',
        headers: ['Biến số', 'Hệ số ($\\hat{\\beta}$)', 'SE', '$t$-stat', '$p$-value', 'Diễn giải ceteris paribus'],
        rows: [
          ['Hằng số ($\\beta_0$)', '120,0', '40,0', '3,00', '0,004', 'Mức nền khi $X = 0$'],
          ['$X_1$: Khách (nghìn lượt)', '18,5', '2,5', '7,40', '< 0,001', '+1.000 lượt $\\to$ +18,5 triệu'],
          ['$X_2$: Giảm giá (%)', '14,0', '4,0', '3,50', '0,001', '+1 điểm % $\\to$ +14,0 triệu'],
          ['$X_3$: Cách đối thủ (km)', '24,0', '10,0', '2,40', '0,019', '+1 km $\\to$ +24,0 triệu'],
        ],
        hasTotal: false,
        alignText: false,
      },
      conclusion:
        'Chuẩn hóa dữ liệu nguồn cùng **hồi quy bội kiểm soát nhiễu** giúp tránh kết luận ngược về khuyến mãi, còn **Adjusted $R^2$** và tách thời gian chặn Overfitting.',
    },
    links: [
      {
        ch: 8,
        note: 'Đánh giá rủi ro và chi phí chuyển đổi trước khi thay thế hạ tầng công nghệ.',
      },
      {
        ch: 25,
        note: 'Thiết kế thử nghiệm đối chứng giúp tách nhân quả khỏi biến nhiễu quan sát.',
      },
      {
        ch: 34,
        note: 'Kiểm định tách trục thời gian bắt buộc cho mọi mô hình dự báo kinh doanh.',
      },
    ],
    libraryLinks: [{ href: '/accounting/#ch7', label: 'Nguyên lý kế toán · Bài 07: Hệ thống thông tin và chứng từ' }],
    traps: [
      {
        title: 'Đồng nhất p-value < 0,05 với quan hệ nhân quả',
        detail:
          'Biến có $p$-value nhỏ vẫn đổi dấu hoàn toàn nếu bỏ sót biến nhiễu Confounding như lưu lượng khách.',
      },
      {
        title: 'Chọn mô hình theo R² huấn luyện hoặc xáo trộn thời gian',
        detail:
          'Nhồi biến làm $R^2$ tăng giả tạo, còn xáo trộn chuỗi thời gian gây rò rỉ dữ liệu tương lai.',
      },
      {
        title: 'Dựng dashboard đẹp trước khi chuẩn hóa mã và định nghĩa',
        detail:
          'Hai phòng ban hiểu khác nhau về chỉ tiêu sẽ chỉ tranh cãi nhanh hơn trên cùng dữ liệu lỗi.',
      },
    ],
    miniCase: {
      company: 'Công ty Logistics & Kho vận Giao Hàng Việt',
      industry: 'Vận tải & Hoàn tất đơn hàng · 49 kho vùng',
      scenario:
        'Hồi quy trên $n = 49$ kho giải thích chi phí/đơn hàng (nghìn đồng). **Mô hình 1** chỉ đưa tỷ lệ tự động hóa ($X_1$, %) ra $\\hat{\\beta}_1 = +0,45$ ($p = 0,01;\\; R^2 = 0,32$), khiến ban giám đốc suýt hủy dự án băng chuyền. **Mô hình 2** ($k = 3$ biến, $R^2 = 0,82$) thêm quy mô ($X_2$) và tỷ lệ hàng cồng kềnh ($X_3$, %) làm hệ số $X_1$ đảo dấu thành $\\hat{\\beta}_1 = -0,38$ ($\\text{SE} = 0,095;\\; p < 0,001$), còn $X_3$ có $\\hat{\\beta}_3 = +0,90$. Thực tế kho nhiều hàng cồng kềnh được ưu tiên lắp băng chuyền trước.',
      question:
        'Kết luận nào đúng về sự đảo dấu của $\\hat{\\beta}_1$ và $R^2_{\\text{adj}}$ của Mô hình 2 ($n = 49, k = 3, R^2 = 0,82$)?',
      options: [
        'Mô hình 2 bị đa cộng tuyến nên sai; giữ Mô hình 1 vì $p = 0,01$ đã có ý nghĩa.',
        'Mô hình 1 mắc **thiên lệch biến bỏ sót** do thiếu $X_3$; ở Mô hình 2, $t_1 = -4,00$ cho thấy tự động hóa thực chất *giảm* 0,38 nghìn/đơn và $R^2_{\\text{adj}} = 0,808$.',
        'Thêm biến làm $R^2_{\\text{adj}}$ của Mô hình 2 tụt còn $0,720$ nên kém tin cậy.',
        'Hệ số $+0,45$ phản ánh đúng việc lắp băng chuyền làm tăng chi phí kho.',
      ],
      correct: 1,
      feedback: [
        'Đảo dấu khi thêm biến kiểm soát là dấu hiệu giải tỏa nhiễu bỏ sót chứ không phải sai lầm để quay lại mô hình thiếu biến.',
        'Chính xác. Vì hàng cồng kềnh ($X_3$) vừa đẩy chi phí ($+0,90$) vừa gắn với việc lắp tự động hóa ($\\text{Cov} > 0$), thiếu $X_3$ đã đảo dấu $X_1$. Và $R^2_{\\text{adj}} = 1 - 0,18 \\times \\frac{48}{45} = 0,808$.',
        'Tính nhầm công thức Adjusted $R^2$: $1 - (1 - 0,82)\\frac{48}{45} = 1 - 0,192 = 0,808$, cao hơn hẳn $0,306$ của Mô hình 1.',
        '$+0,45$ là hệ số bị bóp méo bởi biến nhiễu $X_3$.',
      ],
      solutionSteps: [
        'Bước 1: Do kho nhiều hàng cồng kềnh ($X_3$) được ưu tiên tự động hóa ($X_1$) nên $\\text{Cov}(X_1, X_3) > 0$ và $\\beta_3 = +0,90 > 0 \\Rightarrow$ thiếu $X_3$ cộng thiên lệch dương làm $\\hat{\\beta}_1$ đảo thành $+0,45$.',
        'Bước 2: Ở Mô hình 2, $t_1 = -0,38 / 0,095 = -4,00$ ($p < 0,001$) khẳng định tự động hóa giảm chi phí ròng.',
        'Bước 3: $R^2_{\\text{adj}} = 1 - (1 - 0,82)\\frac{49 - 1}{49 - 3 - 1} = 1 - 0,18 \\times \\frac{48}{45} = 0,808$ (so với $0,306$ ở Mô hình 1).',
      ],
      solutionTable: {
        caption: 'So sánh Mô hình 1 (thiếu biến) và Mô hình 2 ($n = 49$)',
        headers: ['Chỉ tiêu', 'Mô hình 1 (chỉ $X_1$)', 'Mô hình 2 ($X_1, X_2, X_3$)'],
        rows: [
          ['Hệ số tự động hóa ($\\hat{\\beta}_1$)', '+0,45 (bị nhiễu)', '-0,38 (tác động ròng)'],
          ['$\\text{SE}_1$ / $t$-stat', '0,168 / $t = +2,68$', '0,095 / $t = -4,00$'],
          ['$R^2$ thô', '0,320', '0,820'],
          ['$R^2_{\\text{adj}}$', '0,306', '0,808'],
        ],
        hasTotal: false,
        alignText: true,
      },
      universityExtension:
        'Mở rộng bậc đại học: Để loại nốt biến ẩn không quan sát được (như năng lực trưởng kho), doanh nghiệp chạy **Thử nghiệm đối chứng (RCT)** hoặc **Sai phân của sai phân (Difference-in-Differences)** trước và sau khi lắp băng chuyền trên nhóm đối chứng tương đương.',
    },
  },
]
