const vn = (x, d = 2) => Number((Math.abs(x) < 1e-6 ? 0 : x).toFixed(d)).toLocaleString('vi-VN')

export default [
  // =========================================================================
  // BÀI 01 — Công việc của nhà quản trị (POLC, Hiệu lực/Hiệu suất, Katz & Mintzberg)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Vòng lặp POLC',
        caption: 'Kiểm soát phải phản hồi tức thì về Hoạch định và Tổ chức trong ca thay vì tổng kết cuối tháng.',
        type: 'loop',
        states: [
          {
            label: 'Vòng POLC khép kín',
            config: {
              ariaLabel: 'Vòng lặp POLC khép kín tại quầy dịch vụ',
              nodes: [
                { label: 'P · Hoạch định', sub: 'Mục tiêu ≥90, ≤3 lỗi', color: 'gold', active: true },
                { label: 'O · Tổ chức', sub: 'Tách nhận–pha–giao', color: 'teal' },
                { label: 'L · Lãnh đạo', sub: 'Đảo vai sau cao điểm', color: 'violet' },
                { label: 'C · Kiểm soát', sub: 'Soát mã trước giao', color: 'teal', active: true },
              ],
              centerTitle: 'Kết quả trong ca',
              centerValue: '94 đơn · 2 lỗi',
              centerTone: 'teal',
            },
          },
          {
            label: 'Đứt khâu Kiểm soát',
            config: {
              ariaLabel: 'Vòng lặp POLC bị đứt tại khâu kiểm soát',
              brokenIndex: 3,
              nodes: [
                { label: 'P · Hoạch định', sub: 'Thưởng theo ly thô', color: 'gold' },
                { label: 'O · Tổ chức', sub: 'Tranh đơn dễ, bỏ sót', color: 'coral' },
                { label: 'L · Lãnh đạo', sub: 'Chữa cháy liên tục', color: 'coral' },
                { label: 'C · Kiểm soát', sub: 'Tổng kết cuối tháng', color: 'coral', active: true },
              ],
              centerTitle: 'Hệ quả đứt vòng',
              centerValue: '104 ly · 9 lỗi!',
              centerTone: 'coral',
            },
          },
        ],
      },
      {
        shortTitle: 'Hiệu lực & Hiệu suất',
        caption: 'Năng suất gộp che giấu phế phẩm; chỉ sản lượng đạt chuẩn trừ lỗi mới đo đúng hiệu suất.',
        type: 'compare',
        slider: { label: 'Tỷ lệ lỗi & tồn ế', min: 0, max: 16, step: 1, value: 5, unit: '%' },
        build: (v) => {
          const qTotal = 268
          const qErr = Math.round((qTotal * v) / 100)
          const hGross = qTotal / 16
          const hUseful = (qTotal - qErr) / 16
          const lossRate = hGross - hUseful
          return {
            layout: 'bars',
            ariaLabel: 'So sánh năng suất gộp và năng suất hữu ích theo tỷ lệ lỗi',
            max: 20,
            threshold: { value: 15, label: 'Chuẩn hữu ích ≥15/h' },
            items: [
              { label: 'Năng suất gộp', value: hGross, display: `${vn(hGross, 2)}/h`, color: 'gold' },
              {
                label: 'Hiệu suất hữu ích',
                value: hUseful,
                display: `${vn(hUseful, 2)}/h`,
                color: v <= 2 ? 'teal' : 'coral',
              },
              { label: 'Hao hụt do sai lỗi', value: lossRate, display: `−${vn(lossRate, 2)}/h`, color: 'coral' },
            ],
          }
        },
      },
      {
        shortTitle: 'Kỹ năng Katz & Vai trò',
        caption: 'Càng lên cấp quản trị cao, trọng tâm dịch chuyển từ kỹ thuật sang con người và tư duy hệ thống.',
        type: 'compare',
        states: [
          {
            label: 'Quản lý Tuyến đầu',
            config: {
              layout: 'bars',
              ariaLabel: 'Cơ cấu kỹ năng Katz của quản lý tuyến đầu',
              max: 100,
              items: [
                { label: 'Kỹ thuật chuyên môn', value: 60, display: '60% (Lõi)', color: 'gold' },
                { label: 'Kỹ năng Con người', value: 30, display: '30%', color: 'teal' },
                { label: 'Tư duy Hệ thống', value: 10, display: '10%', color: 'violet' },
              ],
            },
          },
          {
            label: 'Quản lý Cấp trung',
            config: {
              layout: 'bars',
              ariaLabel: 'Cơ cấu kỹ năng Katz của quản lý cấp trung',
              max: 100,
              items: [
                { label: 'Kỹ thuật chuyên môn', value: 30, display: '30%', color: 'gold' },
                { label: 'Kỹ năng Con người', value: 45, display: '45% (Cầu)', color: 'teal' },
                { label: 'Tư duy Hệ thống', value: 25, display: '25%', color: 'violet' },
              ],
            },
          },
          {
            label: 'Lãnh đạo Cấp cao',
            config: {
              layout: 'bars',
              ariaLabel: 'Cơ cấu kỹ năng Katz của lãnh đạo cấp cao',
              max: 100,
              items: [
                { label: 'Kỹ thuật chuyên môn', value: 10, display: '10%', color: 'gold' },
                { label: 'Kỹ năng Con người', value: 35, display: '35%', color: 'teal' },
                { label: 'Tư duy Hệ thống', value: 55, display: '55% (Chiến)', color: 'violet' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Hiệu suất hữu ích & Đóng góp ròng theo ca (MekongLogis)',
      formulaIndex: 1,
      inputs: [
        { key: 'qTotal', label: 'Tổng kiện đóng trong ca (Q_tổng)', min: 200, max: 300, step: 4, value: 248, unit: 'kiện' },
        { key: 'qErr', label: 'Số kiện sai mã vạch (Q_lỗi)', min: 0, max: 24, step: 1, value: 3, unit: 'kiện' },
        { key: 'hours', label: 'Tổng giờ công tổ (L)', min: 12, max: 24, step: 2, value: 16, unit: 'giờ' },
      ],
      compute(v) {
        const qGood = Math.max(0, v.qTotal - v.qErr)
        const errRate = v.qTotal > 0 ? (v.qErr / v.qTotal) * 100 : 0
        const hGross = v.qTotal / v.hours
        const hUseful = qGood / v.hours
        const netK = qGood * 45 - v.qErr * 120
        const slaOk = qGood >= 240 && errRate <= 2
        return {
          outputs: [
            {
              label: 'Hiệu suất hữu ích',
              value: `${vn(hUseful, 2)} kiện/h`,
              tone: slaOk ? 'ok' : errRate <= 3 ? 'warn' : 'bad',
            },
            {
              label: 'Tỷ lệ lỗi & SLA',
              value: `${vn(errRate, 2)}% (${slaOk ? 'Đạt SLA' : 'Vi phạm'})`,
              tone: slaOk ? 'ok' : 'bad',
            },
            {
              label: 'Đóng góp ròng ca',
              value: `${vn(netK, 0)} nghìn đ`,
              tone: netK >= 10000 ? 'ok' : netK > 0 ? 'warn' : 'bad',
            },
          ],
          bars: [
            { label: 'Năng suất gộp', value: hGross, max: 25, display: `${vn(hGross, 2)}/h`, color: 'gold' },
            {
              label: 'Hiệu suất hữu ích',
              value: hUseful,
              max: 25,
              display: `${vn(hUseful, 2)}/h`,
              color: slaOk ? 'teal' : 'coral',
            },
            {
              label: 'Đóng góp ròng ca',
              value: Math.max(0, netK / 1000),
              max: 14,
              display: `${vn(netK / 1000, 2)} tr đ`,
              color: 'violet',
            },
          ],
          takeaway: slaOk
            ? `Đạt chuẩn SLA (${vn(qGood, 0)} ≥ 240 kiện và lỗi ${vn(errRate, 2)}% ≤ 2%), mang lại ${vn(netK, 0)} nghìn đồng ròng.`
            : `Chưa đạt SLA (${qGood < 240 ? 'thiếu sản lượng chuẩn' : 'vượt trần lỗi 2%'}); tiền phạt ${vn(v.qErr * 120, 0)} nghìn đồng đang ăn mòn lãi ca.`,
        }
      },
    },
    workedChips: [
      { label: 'Nhân sự & Giờ công', value: '4 người · 16 giờ' },
      { label: 'Chuẩn SLA tối thiểu', value: '≥ 240 kiện đúng' },
      { label: 'Trần sai mã vạch', value: '≤ 2% (≤ 4 kiện)' },
      { label: 'Lãi đúng / Phạt lỗi', value: '+45k / −120k đ' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          ariaLabel: 'Bước 1: Kiểm tra hiệu lực SLA tại MekongLogis',
          max: 280,
          threshold: { value: 240, label: 'Mục tiêu ≥ 240 kiện' },
          items: [
            { label: 'PA X · Kiện chuẩn', value: 254, display: '254 (5,2%)', color: 'coral' },
            { label: 'PA Y · Kiện chuẩn', value: 245, display: '245 (1,2%)', color: 'teal' },
            { label: 'PA X · Kiện lỗi', value: 14, display: '14 lỗi ✗', color: 'coral' },
            { label: 'PA Y · Kiện lỗi', value: 3, display: '3 lỗi ✓', color: 'gold' },
          ],
        },
        {
          layout: 'bars',
          ariaLabel: 'Bước 2: So sánh năng suất gộp và hiệu suất hữu ích',
          max: 20,
          items: [
            { label: 'PA X · Năng suất gộp', value: 16.75, display: '16,75/giờ', color: 'gold' },
            { label: 'PA X · Hữu ích', value: 15.88, display: '15,88/giờ', color: 'coral' },
            { label: 'PA Y · Năng suất gộp', value: 15.5, display: '15,50/giờ', color: 'gold' },
            { label: 'PA Y · Hữu ích', value: 15.31, display: '15,31 (SLA)', color: 'teal' },
          ],
        },
        {
          layout: 'bars',
          ariaLabel: 'Bước 3: Đối chiếu đóng góp ròng hai phương án',
          max: 12000,
          items: [
            { label: 'PA X · Tổng thu', value: 11430, display: '11.430k đ', color: 'gold' },
            { label: 'PA X · Phạt & sửa', value: 1680, display: '−1.680k đ', color: 'coral' },
            { label: 'PA X · Lãi ròng', value: 9750, display: '9.750k đ', color: 'coral' },
            { label: 'PA Y · Lãi ròng', value: 10665, display: '10.665k đ', color: 'teal' },
          ],
        },
        {
          layout: 'split',
          ariaLabel: 'Bước 4: Khép vòng POLC tại MekongLogis',
          centerArrow: '→',
          left: {
            title: 'Khoán cá nhân (PA X)',
            badge: 'Đứt khâu kiểm soát',
            color: 'coral',
            rows: [
              ['Tổng / Kiện lỗi', '268 / 14 (5,22%)'],
              ['Trạng thái SLA', 'Vi phạm (> 2%)'],
              ['Hiệu suất hữu ích', '15,88 kiện/giờ'],
              ['Đóng góp ròng', '9.750k đ'],
            ],
          },
          right: {
            title: 'Phân vai + Quét mã',
            badge: 'Khép vòng POLC',
            color: 'teal',
            rows: [
              ['Tổng / Kiện lỗi', '248 / 3 (1,21%)'],
              ['Trạng thái SLA', 'Đạt chuẩn (245)'],
              ['Cắt giảm sai lỗi', '−78,6% lỗi'],
              ['Đóng góp ròng', '10.665k (+915k)'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Gộp $16{,}75$/giờ $\\rightarrow$ Tưởng tối ưu',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trừ phạt lỗi $\\rightarrow$ Thua $915$k/ca',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Giỏi kỹ thuật $\\rightarrow$ Tự động làm sếp',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cần $45\\%$ Con người $\\cdot$ $55\\%$ Hệ thống',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chữa cháy cả ngày $=$ Năng lực cao',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chuẩn bàn giao $\\rightarrow$ Giữ quỹ Hoạch định',
      },
    ],
    miniCaseChips: [
      { label: 'Nhân sự & Công', value: '5 người · 200h/tuần' },
      { label: 'Ngưỡng SLA', value: '≥ 40 KH · ≤ 5% lỗi' },
      { label: 'Phí sửa / ca lỗi', value: '5 giờ công / ca' },
      { label: 'Tổn thất rời bỏ', value: '12 tr đ / ca lỗi' },
    ],
  },

  // =========================================================================
  // BÀI 02 — Các trường phái quản trị (Cổ điển, Hành vi X/Y, Lawrence & Lorsch)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Cổ điển vs Quan liêu',
        caption: 'Chuẩn hóa Taylor–Fayol–Weber khóa sai sót ở khâu lặp lại, nhưng biến thành Red Tape nếu áp cho thử nghiệm.',
        type: 'compare',
        config: {
          layout: 'split',
          ariaLabel: 'So sánh lợi thế cổ điển và điểm gãy quan liêu Red tape',
          centerArrow: 'vs',
          left: {
            title: 'Lợi thế Cổ điển',
            badge: 'Taylor · Fayol · Weber',
            color: 'teal',
            rows: [
              ['Taylor (Định mức)', 'Thao tác chuẩn'],
              ['Fayol (Tổ chức)', 'Thống nhất lệnh'],
              ['Weber (Quy tắc)', 'Luật lệ lý tính'],
              ['Khâu lặp lại', 'Phế phẩm < 0,3%'],
            ],
          },
          right: {
            title: 'Điểm gãy Red Tape',
            badge: 'Quy tắc thành mục đích',
            color: 'coral',
            rows: [
              ['Tiền kiểm cứng', '4 cấp = +6 ngày'],
              ['Xử lý ngoại lệ', 'Tắc nghẽn chờ ký'],
              ['Tâm lý nhóm', 'Sợ sai hơn chậm'],
              ['Nhóm đổi mới', 'Tê liệt phép thử'],
            ],
          },
        },
      },
      {
        shortTitle: 'Vòng xoáy Thuyết X / Y',
        caption: 'Giám sát Thuyết X lên đội sáng tạo gây mất động lực tự ứng nghiệm; Thuyết Y cần gắn trần ngân sách.',
        type: 'loop',
        states: [
          {
            label: 'Vòng xoáy Thuyết X',
            config: {
              ariaLabel: 'Vòng lặp tự ứng nghiệm của Thuyết X',
              brokenIndex: 2,
              nodes: [
                { label: 'Giả định Thuyết X', sub: 'Tin nhân sự né việc', color: 'coral', active: true },
                { label: 'Siết 4 cấp duyệt', sub: 'Vi mô mọi thông số', color: 'coral' },
                { label: 'Mất chủ động R&D', sub: 'Ngại thử, chờ lệnh', color: 'gold' },
                { label: 'Kết quả tụt giảm', sub: 'Chỉ 2 mẫu / quý', color: 'coral' },
              ],
              centerTitle: 'Tự ứng nghiệm X',
              centerValue: 'Chu kỳ 7 ngày!',
              centerTone: 'coral',
            },
          },
          {
            label: 'Trao quyền Thuyết Y',
            config: {
              ariaLabel: 'Vòng lặp trao quyền có kiểm soát của Thuyết Y',
              nodes: [
                { label: 'Giả định Thuyết Y', sub: 'Chủ động nhận việc', color: 'teal', active: true },
                { label: 'Trần & An toàn', sub: '150 tr + khung chuẩn', color: 'gold' },
                { label: 'R&D thử nhanh', sub: '40 vòng thử / quý', color: 'teal' },
                { label: 'Đổi mới bứt phá', sub: '6 mẫu chuẩn / quý', color: 'teal', active: true },
              ],
              centerTitle: 'Hiệu ứng Thuyết Y',
              centerValue: 'Chu kỳ 1,5 ngày',
              centerTone: 'teal',
            },
          },
        ],
      },
      {
        shortTitle: 'Ma trận Tình huống',
        caption: 'Lawrence & Lorsch: Phân hóa cấu trúc khớp độ bất định từng bộ phận, đồng thời giữ cầu nối Tích hợp.',
        type: 'matrix2x2',
        states: [
          {
            label: 'Xưởng CNC ổn định',
            config: {
              ariaLabel: 'Ma trận Lawrence & Lorsch chọn cấu trúc cho Xưởng CNC',
              xAxis: 'Cấu trúc tổ chức (Phân hóa)',
              xLow: 'Cơ học (SOP)',
              xHigh: 'Hữu cơ tự chủ',
              yAxis: 'Độ bất định nhiệm vụ',
              yLow: 'Ổn định',
              yHigh: 'Bất định',
              cells: [
                { title: 'Nghẽn quan liêu', value: 'Tê liệt R&D', sub: 'Duyệt 4 cấp bóp nghẹt thử', color: 'coral' },
                { title: 'Phòng R&D tự chủ', value: 'Khớp · Đổi mới', sub: 'Trần 150 tr + chuẩn an toàn', color: 'teal' },
                { title: 'Xưởng CNC chuẩn', value: 'Khớp · Ổn định', sub: 'SOP Taylor + kiểm định lô', color: 'teal', active: true },
                { title: 'Mất kiểm soát', value: 'Lỗi hàng loạt', sub: 'Tự ý đổi ca → hỏng lô', color: 'coral' },
              ],
            },
          },
          {
            label: 'Phòng R&D sáng tạo',
            config: {
              ariaLabel: 'Ma trận Lawrence & Lorsch chọn cấu trúc cho Phòng R&D',
              xAxis: 'Cấu trúc tổ chức (Phân hóa)',
              xLow: 'Cơ học (SOP)',
              xHigh: 'Hữu cơ tự chủ',
              yAxis: 'Độ bất định nhiệm vụ',
              yLow: 'Ổn định',
              yHigh: 'Bất định',
              cells: [
                { title: 'Nghẽn quan liêu', value: 'Tê liệt R&D', sub: 'Duyệt 4 cấp bóp nghẹt thử', color: 'coral' },
                { title: 'Phòng R&D tự chủ', value: 'Khớp · Đổi mới', sub: 'Trần 150 tr + chuẩn an toàn', color: 'teal', active: true },
                { title: 'Xưởng CNC chuẩn', value: 'Khớp · Ổn định', sub: 'SOP Taylor + kiểm định lô', color: 'teal' },
                { title: 'Mất kiểm soát', value: 'Lỗi hàng loạt', sub: 'Tự ý đổi ca → hỏng lô', color: 'coral' },
              ],
            },
          },
          {
            label: 'Bẫy đồng phục cấu trúc',
            config: {
              ariaLabel: 'Ma trận Lawrence & Lorsch khi đồng phục hóa sai chỗ',
              xAxis: 'Cấu trúc tổ chức (Phân hóa)',
              xLow: 'Cơ học (SOP)',
              xHigh: 'Hữu cơ tự chủ',
              yAxis: 'Độ bất định nhiệm vụ',
              yLow: 'Ổn định',
              yHigh: 'Bất định',
              cells: [
                { title: 'Ép SOP cho R&D', value: 'Chết sáng kiến', sub: 'Mất 6 ngày chờ ký / phép thử', color: 'coral', active: true },
                { title: 'Phòng R&D tự chủ', value: 'Khớp · Đổi mới', sub: 'Trần 150 tr + chuẩn an toàn', color: 'teal' },
                { title: 'Xưởng CNC chuẩn', value: 'Khớp · Ổn định', sub: 'SOP Taylor + kiểm định lô', color: 'teal' },
                { title: 'Thả lỏng xưởng', value: 'Vỡ an toàn lô', sub: 'Không chuẩn vệ sinh / dung sai', color: 'coral', active: true },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Tác động số tầng phê duyệt lên chu kỳ thử nghiệm R&D',
      formulaIndex: 1,
      inputs: [
        { key: 'tProc', label: 'Thời gian chạy thử chuyên môn (T_xử lý)', min: 0.5, max: 3.0, step: 0.5, value: 1.0, unit: 'ngày' },
        { key: 'levels', label: 'Số tầng ký duyệt (n_cấp)', min: 0, max: 5, step: 1, value: 4, unit: 'cấp' },
        { key: 'tWait', label: 'Độ trễ mỗi tầng (T_duyệt)', min: 0.5, max: 2.5, step: 0.5, value: 1.5, unit: 'ngày' },
      ],
      compute(v) {
        const waitTotal = v.levels * v.tWait
        const cycle = v.tProc + waitTotal
        const rounds = 60 / cycle
        const waitPct = (waitTotal / cycle) * 100
        return {
          outputs: [
            {
              label: 'Tổng chu kỳ 1 vòng thử',
              value: `${vn(cycle, 1)} ngày`,
              tone: cycle <= 2.5 ? 'ok' : cycle <= 4.5 ? 'warn' : 'bad',
            },
            {
              label: 'Số vòng thử / quý (60d)',
              value: `${vn(rounds, 1)} vòng`,
              tone: rounds >= 24 ? 'ok' : rounds >= 12 ? 'warn' : 'bad',
            },
            {
              label: 'Tỷ trọng chờ ký duyệt',
              value: `${vn(waitPct, 0)}%`,
              tone: waitPct <= 35 ? 'ok' : waitPct <= 60 ? 'warn' : 'bad',
            },
          ],
          bars: [
            { label: 'Chuyên môn (T_xử lý)', value: v.tProc, max: 16, display: `${vn(v.tProc, 1)} ngày`, color: 'teal' },
            { label: 'Chờ duyệt (n × T_duyệt)', value: waitTotal, max: 16, display: `${vn(waitTotal, 1)} ngày`, color: 'coral' },
            { label: 'Số vòng thử / quý', value: rounds, max: 120, display: `${vn(rounds, 1)} vòng`, color: 'gold' },
          ],
          takeaway:
            waitPct > 50
              ? `Thời gian chờ duyệt chiếm tới ${vn(waitPct, 0)}% chu kỳ; chỉ giữ tầng duyệt khi tổn thất sai sót lớn hơn chi phí trễ ${vn(waitTotal, 1)} ngày.`
              : `Cấu trúc gọn giúp R&D đạt ${vn(rounds, 1)} vòng thử mỗi quý mà vẫn kiểm soát được rủi ro trong khung an toàn.`,
        }
      },
    },
    workedChips: [
      { label: 'Xưởng CNC', value: '12.000 ct · ±0,02mm' },
      { label: 'Chu kỳ cũ R&D', value: '4 cấp = 7 ngày' },
      { label: 'Trần R&D mới', value: '150 tr đ/tháng' },
      { label: 'Quỹ thời gian R&D', value: '60 ngày / quý' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'split',
          ariaLabel: 'Bước 1: Đo độ lặp lại và rủi ro hai bộ phận',
          centerArrow: 'vs',
          left: {
            title: 'Xưởng CNC',
            badge: 'Lặp lại cao · Rủi ro lớn',
            color: 'gold',
            rows: [
              ['Sản lượng', '12.000 ct/tháng'],
              ['Dung sai chuẩn', '≤ ±0,02 mm'],
              ['Hệ quả sai sót', 'Hỏng hàng loạt'],
              ['Trường phái hợp', 'Cổ điển (SOP)'],
            ],
          },
          right: {
            title: 'Phòng R&D',
            badge: 'Bất định cao · Dễ đảo',
            color: 'teal',
            rows: [
              ['Bản chất việc', 'Thử nghiệm mới'],
              ['Chi phí mỗi thử', 'Nhỏ, khoanh vùng'],
              ['Nếu thử hỏng', 'Học nhanh, sửa'],
              ['Trường phái hợp', 'Hữu cơ (Y)'],
            ],
          },
        },
        {
          layout: 'bars',
          ariaLabel: 'Bước 2: Phân hóa số tầng phê duyệt theo đơn vị',
          max: 5,
          items: [
            { label: 'Xưởng CNC (SOP + Lô)', value: 2, display: 'SOP + Kiểm', color: 'gold' },
            { label: 'Phòng R&D (Quy cũ)', value: 4, display: '4 cấp ký', color: 'coral' },
            { label: 'Phòng R&D (Hữu cơ)', value: 1, display: '1 an toàn', color: 'teal' },
          ],
        },
        {
          layout: 'bars',
          ariaLabel: 'Bước 3: Tác động lên chu kỳ và số vòng thử R&D',
          max: 45,
          items: [
            { label: 'Chu kỳ thử R&D cũ', value: 7, display: '7,0 ngày', color: 'coral' },
            { label: 'Chu kỳ thử R&D mới', value: 1.5, display: '1,5 ngày', color: 'teal' },
            { label: 'Vòng thử / quý (Cũ)', value: 8.5, display: '8,5 vòng', color: 'gold' },
            { label: 'Vòng thử / quý (Mới)', value: 40, display: '40 vòng', color: 'teal' },
          ],
        },
        {
          layout: 'split',
          ariaLabel: 'Bước 4: Tích hợp liên phòng giữa R&D và Xưởng CNC',
          centerArrow: '+',
          left: {
            title: 'Kết quả Phân hóa',
            badge: 'Mỗi đơn vị một tốc độ',
            color: 'gold',
            rows: [
              ['Phế phẩm CNC', '< 0,3%'],
              ['Chu kỳ R&D', '1,5 ngày (−79%)'],
              ['Mẫu đạt chuẩn', '2 → 6 mẫu/quý'],
              ['Tự chủ ngân sách', 'Trần 150 tr/th'],
            ],
          },
          right: {
            title: 'Cơ chế Tích hợp',
            badge: 'Chống tối ưu cục bộ',
            color: 'teal',
            rows: [
              ['Kỹ sư chuyển giao', 'Họp 2 tuần/lần'],
              ['Chuẩn chung', 'An toàn hóa chất'],
              ['Kiểm khả thi CNC', 'Trước sản xuất'],
              ['Kết quả tổng', 'Thông suốt xưởng'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Áp 4 cấp ký cho R&D $\\rightarrow$ 7 ngày/thử',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trần $150$ tr + an toàn $\\rightarrow$ $1{,}5$ ngày',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Hiệu ứng Hawthorne thay thế được lương',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cần song hành đãi ngộ & quy trình chuẩn',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Trao quyền $=$ Cắt đứt liên kết phòng ban',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phân hóa càng cao càng cần Tích hợp chặt',
      },
    ],
    miniCaseChips: [
      { label: 'Xưởng sơ chế', value: '30.000 khay/ngày' },
      { label: 'Nhóm R&D & Số', value: '12 nhân sự' },
      { label: 'Nút thắt hiện tại', value: '3 cấp duyệt chung' },
      { label: 'Rủi ro cốt lõi', value: 'Vi sinh ca đêm' },
    ],
  },

  // =========================================================================
  // BÀI 03 — Doanh nghiệp trong nền kinh tế (EXTRA VISUAL: Market, MR=MC, Fisher)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: '4 Cấu trúc thị trường',
        caption: 'Số lượng đối thủ và rào cản gia nhập quyết định quyền định giá vượt chi phí biên (P > MC).',
        type: 'compare',
        states: [
          {
            label: 'Cạnh tranh hoàn hảo',
            config: {
              layout: 'bars',
              ariaLabel: 'Đặc trưng thị trường cạnh tranh hoàn hảo',
              max: 100,
              items: [
                { label: 'Quyền định giá P>MC', value: 5, display: '0 (P = MC)', color: 'coral' },
                { label: 'Rào cản gia nhập', value: 10, display: 'Rất thấp', color: 'gold' },
                { label: 'Dị biệt hóa sản phẩm', value: 5, display: 'Đồng nhất', color: 'muted' },
                { label: 'Số lượng đối thủ', value: 98, display: 'Rất nhiều', color: 'teal' },
              ],
            },
          },
          {
            label: 'Cạnh tranh độc quyền',
            config: {
              layout: 'bars',
              ariaLabel: 'Đặc trưng thị trường cạnh tranh độc quyền',
              max: 100,
              items: [
                { label: 'Quyền định giá P>MC', value: 42, display: 'Hẹp (P>MC)', color: 'gold' },
                { label: 'Rào cản gia nhập', value: 36, display: 'Thấp – TB', color: 'teal' },
                { label: 'Dị biệt hóa sản phẩm', value: 78, display: 'Thương hiệu', color: 'teal' },
                { label: 'Số lượng đối thủ', value: 78, display: 'Nhiều', color: 'violet' },
              ],
            },
          },
          {
            label: 'Độc quyền nhóm',
            config: {
              layout: 'bars',
              ariaLabel: 'Đặc trưng thị trường độc quyền nhóm',
              max: 100,
              items: [
                { label: 'Quyền định giá P>MC', value: 75, display: 'Đáng kể', color: 'gold' },
                { label: 'Rào cản gia nhập', value: 86, display: 'Cao (Vốn)', color: 'coral' },
                { label: 'Phụ thuộc chiến lược', value: 92, display: 'Rất cao', color: 'violet' },
                { label: 'Số lượng đối thủ', value: 22, display: 'Vài ông lớn', color: 'teal' },
              ],
            },
          },
          {
            label: 'Độc quyền tự nhiên',
            config: {
              layout: 'bars',
              ariaLabel: 'Đặc trưng thị trường độc quyền tự nhiên',
              max: 100,
              items: [
                { label: 'Quyền định giá gốc', value: 95, display: 'Điều tiết', color: 'coral' },
                { label: 'Rào cản gia nhập', value: 98, display: 'Độc đạo', color: 'coral' },
                { label: 'Lợi thế theo quy mô', value: 96, display: 'Tối ưu 1 ĐV', color: 'teal' },
                { label: 'Số lượng đối thủ', value: 5, display: '1 đơn vị', color: 'gold' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Giao điểm MR = MC',
        caption: 'Lợi nhuận đạt đỉnh tại $MR = MC$ ($Q = 4$); mở rộng thêm vẫn tăng doanh thu nhưng bào mòn lãi ròng.',
        type: 'curves',
        slider: { label: 'Sản lượng Q', min: 1, max: 6, step: 1, value: 4, unit: 'nghìn thùng' },
        build: (q) => ({
          ariaLabel: 'Đồ thị doanh thu biên MR, chi phí biên MC và lợi nhuận theo sản lượng Q',
          xMin: 1,
          xMax: 6,
          yMin: -35,
          yMax: 65,
          xLabel: 'Sản lượng Q (nghìn thùng/tháng)',
          yLabel: 'Triệu đồng',
          cursorX: q,
          shade: { fromX: 1, toX: 4, color: 'teal', label: 'Miền MR > MC' },
          series: [
            { label: 'MR (tr/k)', color: 'gold', points: [[1, 59], [2, 49], [3, 39], [4, 29], [5, 19], [6, 9]] },
            { label: 'MC (tr/k)', color: 'coral', points: [[1, 22], [2, 22], [3, 24], [4, 28], [5, 36], [6, 44]] },
            { label: 'Lãi π (tr)', color: 'teal', dashed: true, points: [[1, -23], [2, 4], [3, 19], [4, 20], [5, 3], [6, -32]] },
          ],
          markers: [{ x: 4, y: 28.5, label: 'MR≈MC · Đỉnh lãi +20tr', color: 'teal' }],
        }),
      },
      {
        shortTitle: 'Tăng trưởng thực Fisher',
        caption: 'Khi lạm phát tăng, tăng trưởng thực bị xói mòn theo phép chia Fisher và âm nếu tăng danh nghĩa thấp hơn $\\pi$.',
        type: 'waterfall',
        slider: { label: 'Lạm phát ngành π', min: 0, max: 16, step: 0.5, value: 7.2, unit: '%' },
        build: (pi) => {
          const gNom = 12.5
          const gReal = (1 + gNom / 100) / (1 + pi / 100) - 1
          const gRealPct = gReal * 100
          const erosion = gNom - gRealPct
          const gApprox = gNom - pi
          return {
            ariaLabel: 'Thác nước tăng trưởng danh nghĩa sang tăng trưởng thực Fisher',
            unit: '%',
            items: [
              { label: 'Danh nghĩa', value: gNom, kind: 'start', color: 'gold' },
              { label: 'Xói mòn π', value: Number((-erosion).toFixed(2)), kind: 'delta', color: 'coral' },
              {
                label: 'Thực Fisher',
                value: Number(gRealPct.toFixed(2)),
                kind: 'total',
                color: gRealPct >= 0 ? 'teal' : 'coral',
              },
              { label: 'Trừ thô g−π', value: Number(gApprox.toFixed(2)), kind: 'total', color: 'violet' },
            ],
          }
        },
      },
    ],
    playground: {
      title: 'Tỷ lệ chuyển cú sốc chi phí (Pass-through) theo độ co giãn',
      formulaIndex: 2,
      inputs: [
        { key: 'shock', label: 'Cú sốc chi phí đầu vào', min: 5, max: 40, step: 1, value: 20, unit: 'nghìn/tấn' },
        { key: 'ed', label: 'Độ co giãn cầu |ε_d|', min: 0.2, max: 4.0, step: 0.1, value: 2.5, unit: '' },
        { key: 'es', label: 'Độ co giãn cung ε_s', min: 0.2, max: 3.0, step: 0.1, value: 0.5, unit: '' },
      ],
      compute(v) {
        const passRatio = v.es / (v.es + v.ed)
        const passAmt = v.shock * passRatio
        const absorbAmt = v.shock - passAmt
        const passPct = passRatio * 100
        return {
          outputs: [
            {
              label: 'Tỷ lệ chuyển sang giá',
              value: `${vn(passPct, 1)}%`,
              tone: passPct >= 50 ? 'ok' : passPct >= 25 ? 'warn' : 'bad',
            },
            {
              label: 'Khách gánh qua giá mới',
              value: `+${vn(passAmt, 2)}k/tấn`,
              tone: 'accent',
            },
            {
              label: 'DN tự hấp thụ biên',
              value: `−${vn(absorbAmt, 2)}k/tấn`,
              tone: absorbAmt > passAmt ? 'bad' : 'warn',
            },
          ],
          bars: [
            { label: 'Chuyển sang giá bán', value: passAmt, max: 40, display: `+${vn(passAmt, 2)}k`, color: 'teal' },
            { label: 'Nén vào biên lợi nhuận', value: absorbAmt, max: 40, display: `−${vn(absorbAmt, 2)}k`, color: 'coral' },
            { label: 'Tỷ trọng chuyển giá', value: passPct, max: 100, display: `${vn(passPct, 1)}%`, color: 'gold' },
          ],
          takeaway:
            v.ed > v.es
              ? `Vì cầu co giãn mạnh hơn cung (|ε_d| = ${vn(v.ed, 1)} > ε_s = ${vn(v.es, 1)}), doanh nghiệp chỉ chuyển được ${vn(passPct, 1)}% và phải tự gánh ${vn(100 - passPct, 1)}% cú sốc.`
              : `Khi cầu ít co giãn hơn cung, doanh nghiệp có dư địa chuyển ${vn(passPct, 1)}% chi phí tăng thêm sang giá bán.`,
        }
      },
    },
    workedChips: [
      { label: 'Hàm cầu XanhPack', value: 'P = 64 − 5Q' },
      { label: 'Định phí FC', value: '60 tr đ/tháng' },
      { label: 'DT danh nghĩa / π', value: '+12,5% / +7,2%' },
      { label: 'Giá thử đóng cửa', value: '28 nghìn/thùng' },
    ],
    workedVisual: {
      type: 'curves',
      steps: [
        {
          ariaLabel: 'Bước 1: Điểm giao MR = MC tối đa hóa lợi nhuận tại Q = 4',
          xMin: 1,
          xMax: 6,
          yMin: -35,
          yMax: 65,
          xLabel: 'Sản lượng Q (nghìn thùng/tháng)',
          yLabel: 'Triệu đồng',
          cursorX: 4,
          shade: { fromX: 1, toX: 4, color: 'teal', label: 'MR > MC (+lãi)' },
          series: [
            { label: 'MR (tr/k)', color: 'gold', points: [[1, 59], [2, 49], [3, 39], [4, 29], [5, 19], [6, 9]] },
            { label: 'MC (tr/k)', color: 'coral', points: [[1, 22], [2, 22], [3, 24], [4, 28], [5, 36], [6, 44]] },
            { label: 'Lãi π (tr)', color: 'teal', dashed: true, points: [[1, -23], [2, 4], [3, 19], [4, 20], [5, 3], [6, -32]] },
          ],
          markers: [{ x: 4, y: 20, label: 'Đỉnh lãi Q=4 (+20tr)', color: 'teal' }],
        },
        {
          ariaLabel: 'Bước 2: So sánh giá P = 28 với biến phí bình quân AVC = 24',
          xMin: 1,
          xMax: 6,
          yMin: 15,
          yMax: 85,
          xLabel: 'Sản lượng Q (nghìn thùng/tháng)',
          yLabel: 'Nghìn đ/thùng',
          cursorX: 4,
          shade: { fromX: 1, toX: 4, color: 'teal', label: 'P > AVC (Chạy)' },
          series: [
            { label: 'Giá P = 28', color: 'teal', points: [[1, 28], [6, 28]] },
            { label: 'AVC (biến phí)', color: 'gold', points: [[1, 22], [2, 22], [3, 22.67], [4, 24], [5, 26.4], [6, 29.33]] },
            { label: 'ATC (tổng BQ)', color: 'coral', dashed: true, points: [[1, 82], [2, 52], [3, 42.67], [4, 39], [5, 38.4], [6, 39.33]] },
          ],
          markers: [{ x: 4, y: 28, label: 'P=28 > AVC=24 (+16tr)', color: 'teal' }],
        },
        {
          ariaLabel: 'Bước 3: Tách lạm phát ngành khỏi tăng trưởng danh nghĩa bằng Fisher',
          xMin: 0,
          xMax: 1,
          yMin: 98,
          yMax: 115,
          xLabel: 'Năm gốc (0) → Năm nay (1)',
          yLabel: 'Chỉ số (Gốc = 100)',
          cursorX: 1,
          series: [
            { label: 'DT danh nghĩa', color: 'gold', points: [[0, 100], [1, 112.5]] },
            { label: 'Chỉ số giá π', color: 'coral', dashed: true, points: [[0, 100], [1, 107.2]] },
            { label: 'Thực Fisher', color: 'teal', points: [[0, 100], [1, 104.94]] },
          ],
          markers: [
            { x: 1, y: 104.94, label: 'g_thực = +4,94%', color: 'teal' },
            { x: 1, y: 112.5, label: 'Danh nghĩa +12,5%', color: 'gold' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: '$Q = 6$: $TR = 204$ tr $\\rightarrow$ Tưởng tốt nhất',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '$Q = 6$: Lãi âm $-32$ tr $\\cdot$ Đỉnh tại $Q = 4$',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Lỗ kế toán $-44$ tr $\\rightarrow$ Đóng máy ngay',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '$P = 28 > AVC = 24 \\rightarrow$ Giữ máy đỡ lỗ $16$ tr',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'DT $+6\\%$, giá $+8\\%$ $\\rightarrow$ Vẫn tăng trưởng',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Fisher: $1{,}06 / 1{,}08 - 1 = -1{,}85\\%$ thực',
      },
    ],
    miniCaseChips: [
      { label: 'Giá & Sản lượng', value: '185k/tấn · 80k tấn' },
      { label: 'AVC / FC tháng', value: '160k/tấn · 3,0 tỷ' },
      { label: 'DT / Giá ngành π', value: '+10% / +4,5%' },
      { label: 'Cú sốc / Co giãn', value: '+20k · |εd|=2,5, εs=0,5' },
    ],
  },

  // =========================================================================
  // BÀI 04 — Sở hữu, pháp lý và quản trị công ty (Sơ cấp/Thứ cấp, Agency Cost, Tunneling)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Sơ cấp vs Pháp lý',
        caption: 'Chỉ phát hành sơ cấp mới bơm vốn vào công ty; lá chắn trách nhiệm hữu hạn vô hiệu nếu chủ ký bảo lãnh cá nhân.',
        type: 'compare',
        states: [
          {
            label: 'Sơ cấp vs Thứ cấp',
            config: {
              layout: 'split',
              ariaLabel: 'So sánh phát hành sơ cấp và chuyển nhượng thứ cấp',
              centerArrow: 'vs',
              left: {
                title: 'Phát hành Sơ cấp',
                badge: 'Bơm vốn trực tiếp vào DN',
                color: 'teal',
                rows: [
                  ['Tổng số cổ phần', 'Tăng thêm p_mới'],
                  ['Tiền về công ty', 'Đủ 100% vốn I'],
                  ['Sáng lập còn lại', 'S × (1 − p_mới)'],
                  ['Nghĩa vụ trả lãi', '0 đồng lãi vay'],
                ],
              },
              right: {
                title: 'Chuyển nhượng Thứ cấp',
                badge: 'Chỉ đổi chủ cổ phần cũ',
                color: 'coral',
                rows: [
                  ['Tổng số cổ phần', 'Giữ nguyên'],
                  ['Tiền về công ty', '0 đồng vốn chủ'],
                  ['Tiền về tay ai', 'Cá nhân bán CP'],
                  ['Nếu cho DN vay lại', 'Tạo nợ & RPT'],
                ],
              },
            },
          },
          {
            label: 'Tư nhân vs Cổ phần',
            config: {
              layout: 'split',
              ariaLabel: 'Đánh đổi giữa doanh nghiệp tư nhân và công ty cổ phần',
              centerArrow: 'vs',
              left: {
                title: 'DN Tư nhân',
                badge: 'Gọn nhanh · Rủi ro vô hạn',
                color: 'coral',
                rows: [
                  ['Trách nhiệm nợ', 'Vô hạn tài sản'],
                  ['Kênh gọi vốn', 'Vốn tự có / vay'],
                  ['Chi phí tuân thủ', 'Thấp, đơn giản'],
                  ['Chuyển nhượng', 'Khó tách rời chủ'],
                ],
              },
              right: {
                title: 'Công ty Cổ phần',
                badge: 'Hữu hạn · Gọi vốn rộng',
                color: 'teal',
                rows: [
                  ['Trách nhiệm nợ', 'Trong vốn góp'],
                  ['Kênh gọi vốn', 'Phát hành CP mới'],
                  ['Chi phí tuân thủ', 'Kiểm toán, CBTT'],
                  ['Bảo lãnh cá nhân', 'Mất lá chắn nợ'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: 'Chi phí đại diện AC',
        caption: 'Tăng vừa đủ chi phí giám sát – ràng buộc ép tổn thất còn lại rơi mạnh, tối thiểu hóa tổng $AC$.',
        type: 'waterfall',
        slider: { label: 'Chi phí giám sát (C_giám sát)', min: 0, max: 0.9, step: 0.15, value: 0.45, unit: 'tỷ/năm' },
        build: (v) => {
          const cMon = Number(v.toFixed(2))
          const cBond = 0.1
          const lRes = Number((2.7 * Math.exp(-5.5 * cMon)).toFixed(2))
          const total = Number((cMon + cBond + lRes).toFixed(2))
          return {
            ariaLabel: 'Thác chi phí đại diện Jensen & Meckling',
            unit: 'tỷ đ/năm',
            items: [
              { label: 'Giám sát', value: cMon, kind: 'start', color: 'gold' },
              { label: 'Ràng buộc', value: cBond, kind: 'delta', color: 'teal' },
              { label: 'Tổn thất dư', value: lRes, kind: 'delta', color: 'coral' },
              { label: 'Tổng AC', value: total, kind: 'total', color: total <= 1.0 ? 'teal' : 'coral' },
            ],
          }
        },
      },
      {
        shortTitle: 'HĐQT chống Tunneling',
        caption: 'Khi cổ đông chi phối đề xuất giao dịch bên liên quan (RPT), thẩm định độc lập chặn hành vi rút ruột.',
        type: 'tree',
        states: [
          {
            label: 'Thiếu kiểm soát độc lập',
            config: {
              ariaLabel: 'Cây rủi ro rút ruột cổ đông thiểu số khi thiếu kiểm soát độc lập',
              root: { label: 'Đề xuất RPT', value: 'Sân sau 14 tỷ đ' },
              branches: [
                {
                  label: 'Tự phê duyệt RPT',
                  value: 'Không thẩm định',
                  color: 'coral',
                  active: true,
                  children: [
                    { label: 'Thiệt hại công ty', value: '−5,0 tỷ/năm', color: 'coral', active: true },
                    { label: 'Lợi ích sân sau', value: 'Tunneling CĐ nhỏ', color: 'coral' },
                  ],
                },
                {
                  label: 'Ủy ban Kiểm toán',
                  value: 'Bị cắt giảm phí',
                  color: 'muted',
                  children: [{ label: 'Cổ đông đại chúng', value: 'Chịu thiệt thòi', color: 'muted' }],
                },
              ],
            },
          },
          {
            label: 'Kích hoạt HĐQT độc lập',
            config: {
              ariaLabel: 'Cây kiểm soát giao dịch bên liên quan qua Ủy ban Kiểm toán độc lập',
              root: { label: 'Đề xuất RPT', value: 'Sân sau 14 tỷ đ' },
              branches: [
                {
                  label: 'Bên liên quan',
                  value: 'Rút biểu quyết RPT',
                  color: 'muted',
                },
                {
                  label: 'UB Kiểm toán ĐL',
                  value: 'Phí 0,6 tỷ/năm',
                  color: 'teal',
                  active: true,
                  children: [
                    { label: 'Chuẩn Arm-length', value: 'Chốt giá 9,0 tỷ/năm', color: 'teal', active: true },
                    { label: 'Bảo vệ ròng CĐ', value: '+4,4 tỷ/năm', color: 'gold', active: true },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Pha loãng sở hữu & Định giá sau vòng vốn sơ cấp',
      formulaIndex: 0,
      inputs: [
        { key: 'preVal', label: 'Định giá trước vòng vốn (V_trước)', min: 20, max: 100, step: 2, value: 42, unit: 'tỷ đ' },
        { key: 'raise', label: 'Vốn sơ cấp gọi mới (I)', min: 5, max: 45, step: 1, value: 18, unit: 'tỷ đ' },
        { key: 'sPre', label: 'Sở hữu sáng lập ban đầu (S_trước)', min: 50, max: 100, step: 5, value: 75, unit: '%' },
      ],
      compute(v) {
        const postVal = v.preVal + v.raise
        const pNew = (v.raise / postVal) * 100
        const sPost = v.sPre * (1 - v.raise / postVal)
        const minority = Math.max(0, 100 - sPost - pNew)
        return {
          outputs: [
            { label: 'Định giá sau gọi vốn', value: `${vn(postVal, 1)} tỷ đ`, tone: 'accent' },
            {
              label: 'Sáng lập sau vòng vốn',
              value: `${vn(sPost, 1)}%`,
              tone: sPost > 50 ? 'ok' : sPost >= 35 ? 'warn' : 'bad',
            },
            { label: 'Tỷ lệ phát hành mới', value: `${vn(pNew, 1)}%`, tone: 'ok' },
          ],
          bars: [
            {
              label: 'Sáng lập nắm giữ',
              value: sPost,
              max: 100,
              display: `${vn(sPost, 1)}%`,
              color: sPost > 50 ? 'teal' : 'coral',
            },
            { label: 'Nhà đầu tư vòng mới', value: pNew, max: 100, display: `${vn(pNew, 1)}%`, color: 'gold' },
            { label: 'Cổ đông khác', value: minority, max: 100, display: `${vn(minority, 1)}%`, color: 'violet' },
          ],
          takeaway:
            sPost > 50
              ? `Sáng lập giữ ${vn(sPost, 1)}% (> 50% đa số thường) và công ty nhận trọn ${vn(v.raise, 0)} tỷ vốn chủ; vẫn cần kiểm tra ngưỡng biểu quyết đặc biệt 65–75% trong điều lệ.`
              : `Sáng lập tụt xuống ${vn(sPost, 1)}% (< 50%), mất đa số biểu quyết thường sau vòng sơ cấp ${vn(v.raise, 0)} tỷ.`,
        }
      },
    },
    workedChips: [
      { label: 'Sáng lập hiện tại', value: '75% (4,0 tr CP)' },
      { label: 'Định giá trước vòng', value: '42 tỷ đ' },
      { label: 'Vốn cần huy động', value: '18 tỷ đ' },
      { label: 'Tổn thất đại diện gốc', value: '2,80 tỷ/năm' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          ariaLabel: 'Bước 1: Định giá sau gọi vốn và tỷ lệ phát hành mới PA 1',
          max: 65,
          items: [
            { label: 'Định giá trước vòng', value: 42, display: '42,0 tỷ đ', color: 'gold' },
            { label: 'Vốn sơ cấp bơm mới', value: 18, display: '+18,0 tỷ đ', color: 'teal' },
            { label: 'Định giá sau gọi vốn', value: 60, display: '60,0 tỷ đ', color: 'teal' },
            { label: 'Tỷ lệ phát hành mới', value: 30, display: '30% (1,71M)', color: 'violet' },
          ],
        },
        {
          layout: 'split',
          ariaLabel: 'Bước 2: Quyền biểu quyết và vốn thực nhận giữa PA 1 và PA 2',
          centerArrow: 'vs',
          left: {
            title: 'PA 1: Phát hành Sơ cấp',
            badge: 'Tăng vốn chủ +18 tỷ',
            color: 'teal',
            rows: [
              ['Sở hữu sáng lập', '52,5% (> 50%)'],
              ['Vốn chủ công ty', '+18,0 tỷ đ'],
              ['Lãi vay phát sinh', '0 tỷ/năm'],
              ['Quyền kiểm soát', 'Giữ đa số'],
            ],
          },
          right: {
            title: 'PA 2: Thứ cấp + Vay',
            badge: 'Không tăng vốn chủ',
            color: 'coral',
            rows: [
              ['Sở hữu sáng lập', '32,14% (mất ĐS)'],
              ['Vốn chủ công ty', '0 tỷ (+18 tỷ nợ)'],
              ['Lãi vay 12%/năm', '2,16 tỷ/năm'],
              ['Xung đột RPT', 'Chủ nợ bên LQ'],
            ],
          },
        },
        {
          layout: 'bars',
          ariaLabel: 'Bước 3: Cắt giảm tổng chi phí đại diện tại MedTech',
          max: 3.0,
          items: [
            { label: 'Hiện trạng · AC gốc', value: 2.8, display: '2,80 tỷ đ', color: 'coral' },
            { label: 'PA 1 · UB Kiểm toán', value: 0.45, display: '0,45 tỷ đ', color: 'gold' },
            { label: 'PA 1 · Tổn thất còn', value: 0.4, display: '0,40 tỷ đ', color: 'violet' },
            { label: 'PA 1 · Tổng AC mới', value: 0.85, display: '0,85 tỷ đ', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Bán $18$ tỷ CP cũ $\\rightarrow$ Công ty có $18$ tỷ',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Thứ cấp $= 0$ đồng vốn chủ mới cho DN',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: '$52{,}5\\% > 50\\%$ $\\rightarrow$ Quyết mọi nghị quyết',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'M&A / Sửa điều lệ cần $65\\%$–$75\\%$ & phủ quyết',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Cắt $0{,}45$ tỷ giám sát $\\rightarrow$ Tăng lãi ngay',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Mở đường thất thoát $2{,}80$ tỷ/năm',
      },
    ],
    miniCaseChips: [
      { label: 'Cơ cấu cổ phần', value: '40% SL · 60% ĐC' },
      { label: 'Hợp đồng RPT', value: '14 tỷ vs TT 9 tỷ' },
      { label: 'Chênh lệch Tunneling', value: '5,0 tỷ đ/năm' },
      { label: 'Phí thẩm định UBKT', value: '0,6 tỷ đ/năm' },
    ],
  },

  // =========================================================================
  // BÀI 05 — Đạo đức và các bên liên quan (Salience, 3 Phép thử, Scope 1-3)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Ma trận Salience',
        caption: 'Nhóm yếu thế thiếu Quyền lực nhưng có Chính đáng và Khẩn cấp cao dễ bùng phát khủng hoảng nếu bị bỏ rơi.',
        type: 'matrix2x2',
        states: [
          {
            label: 'Bẫy thiên lệch quyền lực',
            config: {
              ariaLabel: 'Ma trận Stakeholder Salience khi thiên lệch theo quyền lực',
              xAxis: 'Quyền lực (Power)',
              xLow: 'Thấp',
              xHigh: 'Cao',
              yAxis: 'Chính đáng & Khẩn cấp',
              yLow: 'Thấp',
              yHigh: 'Cao',
              cells: [
                { title: 'Nhóm Phụ thuộc', value: 'Lao động / Dân cư', sub: 'Bị bỏ sót → nguy cơ đình công', color: 'coral' },
                { title: 'Nhóm Quyết định', value: 'Cổ đông lớn / QLNN', sub: 'Đủ 3 thuộc tính → Luôn ưu tiên', color: 'teal', active: true },
                { title: 'Nhóm Tiềm ẩn', value: 'Bên gián tiếp', sub: '1 thuộc tính → Giữ theo dõi', color: 'muted' },
                { title: 'Nhóm Ngủ đông', value: 'Quỹ / Cơ quan thuế', sub: 'Quyền lực sẵn → Giữ tuân thủ', color: 'gold' },
              ],
            },
          },
          {
            label: 'Quản trị bền vững',
            config: {
              ariaLabel: 'Ma trận Stakeholder Salience khi bảo vệ cả nhóm phụ thuộc',
              xAxis: 'Quyền lực (Power)',
              xLow: 'Thấp',
              xHigh: 'Cao',
              yAxis: 'Chính đáng & Khẩn cấp',
              yLow: 'Thấp',
              yHigh: 'Cao',
              cells: [
                { title: 'Nhóm Phụ thuộc', value: 'Lao động / Dân cư', sub: 'Mở kênh khiếu nại & bảo vệ', color: 'teal', active: true },
                { title: 'Nhóm Quyết định', value: 'Cổ đông lớn / QLNN', sub: 'Đủ 3 thuộc tính → Minh bạch', color: 'teal', active: true },
                { title: 'Nhóm Tiềm ẩn', value: 'Bên gián tiếp', sub: '1 thuộc tính → Giữ theo dõi', color: 'muted' },
                { title: 'Nhóm Ngủ đông', value: 'Quỹ / Cơ quan thuế', sub: 'Quyền lực sẵn → Giữ tuân thủ', color: 'gold' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: '3 Phép thử đạo đức',
        caption: 'Một quyết định quản trị chỉ đạt chuẩn đạo đức khi vượt đồng thời Vị lợi, Nghĩa vụ quyền và Công bằng.',
        type: 'compare',
        states: [
          {
            label: 'Ép giao nhanh (Vi phạm)',
            config: {
              layout: 'bars',
              ariaLabel: 'Đánh giá quyết định ép thời gian giao qua 3 phép thử đạo đức',
              max: 100,
              threshold: { value: 70, label: 'Ngưỡng đạt chuẩn' },
              items: [
                { label: '1. Vị lợi (Lợi gộp)', value: 82, display: 'Đạt bề mặt', color: 'gold' },
                { label: '2. Nghĩa vụ an toàn', value: 22, display: 'Trượt ✗', color: 'coral' },
                { label: '3. Công bằng (Kênh)', value: 15, display: 'Trượt (Ẩn)', color: 'coral' },
              ],
            },
          },
          {
            label: 'Khung an toàn (Đạt chuẩn)',
            config: {
              layout: 'bars',
              ariaLabel: 'Đánh giá quyết định mở kênh khiếu nại qua 3 phép thử đạo đức',
              max: 100,
              threshold: { value: 70, label: 'Ngưỡng đạt chuẩn' },
              items: [
                { label: '1. Vị lợi (Lợi ròng)', value: 86, display: 'Đạt bền ✓', color: 'teal' },
                { label: '2. Nghĩa vụ an toàn', value: 92, display: 'Đạt chuẩn ✓', color: 'teal' },
                { label: '3. Công bằng (Kênh)', value: 90, display: 'Minh bạch ✓', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Nghịch lý Cường độ',
        caption: 'Cường độ phát thải giảm $10\\%$ không ngăn được tổng Scope 1–3 tăng nếu tăng trưởng sản lượng vượt $11{,}1\\%$.',
        type: 'compare',
        slider: { label: 'Tăng trưởng sản lượng g_Q', min: 0, max: 35, step: 1, value: 20, unit: '%' },
        build: (v) => {
          const qScale = 1 + v / 100
          const e12 = 360 * 0.9 * qScale
          const e3 = 90 * qScale
          const eTotal = e12 + e3
          const gTotal = ((eTotal - 450) / 450) * 100
          return {
            layout: 'bars',
            ariaLabel: 'Nghịch lý cường độ giảm nhưng tổng phát thải Scope 1-3 tăng theo sản lượng',
            max: 600,
            threshold: { value: 450, label: 'Mốc gốc 450k tấn' },
            items: [
              { label: 'Mốc gốc 2024 (1+2+3)', value: 450, display: '450k tấn', color: 'gold' },
              { label: 'Scope 1+2 (−10% I_c)', value: e12, display: `${vn(e12, 1)}k tấn`, color: e12 > 360 ? 'coral' : 'teal' },
              { label: 'Scope 3 chuỗi cung', value: e3, display: `${vn(e3, 1)}k tấn`, color: 'violet' },
              {
                label: 'Tổng Scope 1+2+3 mới',
                value: eTotal,
                display: `${vn(eTotal, 0)}k (${gTotal >= 0 ? '+' : ''}${vn(gTotal, 0)}%)`,
                color: eTotal > 450 ? 'coral' : 'teal',
              },
            ],
          }
        },
      },
    ],
    playground: {
      title: 'Nghịch lý cường độ & Tổng phát thải Scope 1–3 (Bình Minh)',
      formulaIndex: 0,
      inputs: [
        { key: 'gI', label: 'Giảm cường độ Scope 1+2 (g_I)', min: -30, max: 0, step: 1, value: -10, unit: '%' },
        { key: 'gQ', label: 'Tăng trưởng sản lượng (g_Q)', min: 0, max: 40, step: 1, value: 20, unit: '%' },
        { key: 'fee', label: 'Phí carbon phần vượt mốc', min: 200, max: 1000, step: 50, value: 500, unit: 'nghìn/tấn' },
      ],
      compute(v) {
        const e12 = 360 * (1 + v.gI / 100) * (1 + v.gQ / 100)
        const e3 = 90 * (1 + v.gQ / 100)
        const eTotal = e12 + e3
        const gE12 = ((e12 - 360) / 360) * 100
        const gEtotal = ((eTotal - 450) / 450) * 100
        const excess = Math.max(0, e12 - 360)
        const costB = (excess * v.fee) / 1000
        return {
          outputs: [
            {
              label: 'Biến động Scope 1+2',
              value: `${gE12 >= 0 ? '+' : ''}${vn(gE12, 1)}%`,
              tone: gE12 <= 0 ? 'ok' : 'bad',
            },
            {
              label: 'Tổng Scope 1+2+3',
              value: `${vn(eTotal, 1)}k (${gEtotal >= 0 ? '+' : ''}${vn(gEtotal, 1)}%)`,
              tone: gEtotal <= 0 ? 'ok' : 'warn',
            },
            {
              label: 'Chi phí hạn mức carbon',
              value: `${vn(costB, 2)} tỷ đ`,
              tone: costB === 0 ? 'ok' : costB <= 10 ? 'warn' : 'bad',
            },
          ],
          bars: [
            {
              label: 'Scope 1+2 (mốc 360k)',
              value: e12,
              max: 640,
              display: `${vn(e12, 1)}k tấn`,
              color: e12 > 360 ? 'coral' : 'teal',
            },
            { label: 'Scope 3 (mốc 90k)', value: e3, max: 640, display: `${vn(e3, 1)}k tấn`, color: 'violet' },
            {
              label: 'Tổng phát thải 1+2+3',
              value: eTotal,
              max: 640,
              display: `${vn(eTotal, 1)}k tấn`,
              color: eTotal > 450 ? 'gold' : 'teal',
            },
          ],
          takeaway:
            gE12 <= 0
              ? `Mức giảm cường độ ${vn(v.gI, 0)}% đủ triệt tiêu tăng trưởng sản lượng +${vn(v.gQ, 0)}%, kéo Scope 1+2 giảm ${vn(Math.abs(gE12), 1)}%.`
              : `Dù cường độ giảm ${vn(Math.abs(v.gI), 0)}%, tăng sản lượng +${vn(v.gQ, 0)}% vẫn đẩy Scope 1+2 tăng +${vn(gE12, 1)}% và phát sinh ${vn(costB, 2)} tỷ phí carbon.`,
        }
      },
    },
    workedChips: [
      { label: 'Sản lượng 2024', value: '500.000 tấn' },
      { label: 'Scope 1+2 gốc', value: '360k (0,720/tấn)' },
      { label: 'Scope 3 gốc', value: '90k (0,180/tấn)' },
      { label: 'Biến động 2025', value: '−10% I · +20% Q' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          ariaLabel: 'Bước 1: Biến động Scope 1+2 năm 2025 tại Xi măng Bình Minh',
          max: 420,
          threshold: { value: 360, label: 'Mốc gốc 2024: 360k' },
          items: [
            { label: 'Scope 1+2 (2024)', value: 360, display: '360,0k tấn', color: 'gold' },
            { label: 'Tác động giảm 10% I', value: 324, display: '324,0k tấn', color: 'teal' },
            { label: 'Thêm +20% sản lượng', value: 388.8, display: '388,8 (+8%)', color: 'coral' },
          ],
        },
        {
          layout: 'bars',
          ariaLabel: 'Bước 2: Cộng Scope 3 toàn phần năm 2025',
          max: 520,
          threshold: { value: 450, label: 'Tổng 2024: 450k' },
          items: [
            { label: 'Scope 1+2 (2025)', value: 388.8, display: '388,8k tấn', color: 'coral' },
            { label: 'Scope 3 vận tải', value: 108, display: '108k (+20%)', color: 'violet' },
            { label: 'Tổng Scope 1+2+3', value: 496.8, display: '497k (+10%)', color: 'coral' },
          ],
        },
        {
          layout: 'split',
          ariaLabel: 'Bước 3: Đối chiếu báo cáo minh bạch và chi phí hạn mức carbon',
          centerArrow: 'vs',
          left: {
            title: 'Báo cáo Tẩy xanh',
            badge: 'Chỉ công bố cường độ',
            color: 'coral',
            rows: [
              ['Cường độ Scope 1+2', '0,720 → 0,648'],
              ['Tỷ lệ công bố', '−10,0% / tấn'],
              ['Bỏ sót Scope 1+2', '+28,8k tấn vượt'],
              ['Bị động tài chính', 'Quên 14,4 tỷ phí'],
            ],
          },
          right: {
            title: 'Báo cáo Chuẩn ESG',
            badge: 'Song hành Tổng & Cường độ',
            color: 'teal',
            rows: [
              ['Tổng Scope 1+2', '388,8k (+8,0%)'],
              ['Tổng Scope 1+2+3', '496,8k (+10,4%)'],
              ['Vượt hạn mức 1+2', '+28.800 tấn'],
              ['Dự phòng tuân thủ', '14,4 tỷ đồng'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Cường độ $-10\\%$ $\\rightarrow$ Khí thải giảm',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '$0{,}90 \\times 1{,}20 = +8\\%$ tổng phát thải',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ kiểm kê điện văn phòng (Scope 2)',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Scope 3 chiếm $90$k–$108$k tấn chuỗi cung',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Tổng lợi ích cao $\\rightarrow$ Cắt an toàn',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải đạt đủ Vị lợi + Quyền + Công bằng',
      },
    ],
    miniCaseChips: [
      { label: 'Đội xe máy xăng', value: '2.000 tài xế' },
      { label: 'Cường độ / Số đơn', value: '−12% / +25%' },
      { label: 'Tổng Scope 1', value: '4.000 → 4.400 tấn' },
      { label: 'Điểm nóng đạo đức', value: 'Tai nạn · Ẩn nút KN' },
    ],
  },

  // =========================================================================
  // BÀI 06 — Kinh doanh quốc tế (Ricardo, CAGE & 5 Entry Modes, TLC & FX)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Lợi thế Ricardo',
        caption: 'Hai nước cùng có lợi khi chuyên môn hóa theo chi phí cơ hội tương đối, bất chấp chênh lệch năng suất tuyệt đối.',
        type: 'compare',
        states: [
          {
            label: 'Chi phí cơ hội (Tự cấp)',
            config: {
              layout: 'split',
              ariaLabel: 'So sánh chi phí cơ hội tương đối giữa Việt Nam và Đức',
              centerArrow: 'vs',
              left: {
                title: 'Việt Nam (2.400h)',
                badge: 'Thấp tuyệt đối cả 2 món',
                color: 'gold',
                rows: [
                  ['Giờ / 1 Áo', '3h (OC 0,25 CB)'],
                  ['Giờ / 1 Cảm biến', '12h (OC 4,0 Áo)'],
                  ['Lợi thế so sánh', 'Áo (0,25 < 0,50)'],
                  ['Tự cấp (50/50)', '400 Áo / 100 CB'],
                ],
              },
              right: {
                title: 'Đức (1.200h)',
                badge: 'Cao tuyệt đối cả 2 món',
                color: 'violet',
                rows: [
                  ['Giờ / 1 Áo', '2h (OC 0,50 CB)'],
                  ['Giờ / 1 Cảm biến', '4h (OC 2,0 Áo)'],
                  ['Lợi thế so sánh', 'Cảm biến (2 < 4)'],
                  ['Tự cấp (50/50)', '300 Áo / 150 CB'],
                ],
              },
            },
          },
          {
            label: 'Sau giao thương (1 CB = 3 Áo)',
            config: {
              layout: 'split',
              ariaLabel: 'Lợi ích sau chuyên môn hóa và giao thương giữa Việt Nam và Đức',
              centerArrow: '⇄',
              left: {
                title: 'Việt Nam · Xuất Áo',
                badge: 'Chuyên môn 800 Áo',
                color: 'teal',
                rows: [
                  ['Sản xuất 100%', '800 Áo / 0 CB'],
                  ['Giao thương', '−360 Áo, +120 CB'],
                  ['Tiêu dùng sau', '440 Áo / 120 CB'],
                  ['Thặng dư ròng', '+40 Áo / +20 CB'],
                ],
              },
              right: {
                title: 'Đức · Xuất Cảm biến',
                badge: 'Chuyên môn 300 CB',
                color: 'teal',
                rows: [
                  ['Sản xuất 100%', '0 Áo / 300 CB'],
                  ['Giao thương', '+360 Áo, −120 CB'],
                  ['Tiêu dùng sau', '360 Áo / 180 CB'],
                  ['Thặng dư ròng', '+60 Áo / +30 CB'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: '5 Phương thức thâm nhập',
        caption: 'Tăng quyền kiểm soát từ Xuất khẩu lên Greenfield FDI làm tăng vọt cam kết vốn và chi phí rút lui.',
        type: 'compare',
        states: [
          {
            label: 'Cam kết vốn & Rút lui',
            config: {
              layout: 'bars',
              ariaLabel: 'So sánh cam kết vốn và chi phí rút lui của 5 phương thức thâm nhập',
              max: 100,
              items: [
                { label: '1. Cấp phép (Lic.)', value: 15, display: 'Rất thấp', color: 'teal' },
                { label: '2. Nhượng quyền', value: 25, display: 'Thấp', color: 'teal' },
                { label: '3. Xuất khẩu', value: 30, display: 'Thấp (Linh)', color: 'gold' },
                { label: '4. Liên doanh (JV)', value: 65, display: 'TB – Cao', color: 'violet' },
                { label: '5. Greenfield FDI', value: 98, display: 'Rất cao', color: 'coral' },
              ],
            },
          },
          {
            label: 'Quyền kiểm soát vận hành',
            config: {
              layout: 'bars',
              ariaLabel: 'So sánh quyền kiểm soát của 5 phương thức thâm nhập',
              max: 100,
              items: [
                { label: '1. Cấp phép (Lic.)', value: 20, display: 'Thấp', color: 'coral' },
                { label: '2. Xuất khẩu', value: 40, display: 'Thấp – TB', color: 'gold' },
                { label: '3. Nhượng quyền', value: 55, display: 'Qua chuẩn', color: 'gold' },
                { label: '4. Liên doanh (JV)', value: 65, display: 'Chia sẻ', color: 'violet' },
                { label: '5. Greenfield FDI', value: 98, display: 'Tối đa', color: 'teal' },
              ],
            },
          },
          {
            label: 'Rủi ro rò rỉ bí quyết IP',
            config: {
              layout: 'bars',
              ariaLabel: 'So sánh rủi ro rò rỉ sở hữu trí tuệ của 5 phương thức thâm nhập',
              max: 100,
              items: [
                { label: '1. Cấp phép (Lic.)', value: 95, display: 'Rất cao!', color: 'coral' },
                { label: '2. Nhượng quyền', value: 65, display: 'TB – Cao', color: 'coral' },
                { label: '3. Liên doanh (JV)', value: 60, display: 'Cao với ĐT', color: 'gold' },
                { label: '4. Xuất khẩu', value: 25, display: 'Thấp (Giữ)', color: 'teal' },
                { label: '5. Greenfield FDI', value: 12, display: 'Rất thấp', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Landed Cost & Tỷ giá',
        caption: 'Năng lực cạnh tranh tính bằng $TLC$ chứ không phải $FOB$; chỉ khóa forward cho phơi nhiễm ngoại tệ ròng.',
        type: 'waterfall',
        states: [
          {
            label: 'Thác Total Landed Cost',
            config: {
              ariaLabel: 'Thác cấu thành Total Landed Cost đơn hàng Việt Thái',
              unit: 'USD/áo',
              items: [
                { label: 'Giá FOB', value: 80, kind: 'start', color: 'gold' },
                { label: 'Cước + BH', value: 4, kind: 'delta', color: 'violet' },
                { label: 'Thuế 8% CIF', value: 6.72, kind: 'delta', color: 'coral' },
                { label: 'Kiểm định', value: 1.28, kind: 'delta', color: 'coral' },
                { label: 'Tổng TLC', value: 92, kind: 'total', color: 'teal' },
              ],
            },
          },
          {
            label: 'Phòng ngừa FX (LumiTech)',
            config: {
              ariaLabel: 'Thác phòng ngừa tự nhiên và hợp đồng kỳ hạn FX',
              unit: 'nghìn USD',
              items: [
                { label: 'Thu xuất khẩu', value: 450, kind: 'start', color: 'teal' },
                { label: 'Chi nhập chip', value: -270, kind: 'delta', color: 'gold' },
                { label: 'Phơi nhiễm', value: 180, kind: 'total', color: 'coral' },
                { label: 'Khóa Forward', value: -180, kind: 'delta', color: 'teal' },
                { label: 'Rủi ro còn', value: 0, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Tính Total Landed Cost (TLC) qua thuế & vận tải quốc tế',
      formulaIndex: 1,
      inputs: [
        { key: 'fob', label: 'Giá xuất xưởng FOB', min: 40, max: 120, step: 2, value: 80, unit: 'USD/sp' },
        { key: 'freight', label: 'Cước vận tải & Bảo hiểm', min: 2, max: 20, step: 1, value: 4, unit: 'USD/sp' },
        { key: 'tariff', label: 'Thuế nhập khẩu trên CIF', min: 0, max: 25, step: 1, value: 8, unit: '%' },
      ],
      compute(v) {
        const cif = v.fob + v.freight
        const duty = (cif * v.tariff) / 100
        const comp = 1.28
        const tlc = cif + duty + comp
        const markupPct = ((tlc - v.fob) / v.fob) * 100
        return {
          outputs: [
            { label: 'Giá CIF tại cảng đích', value: `${vn(cif, 2)} USD`, tone: 'accent' },
            {
              label: 'Total Landed Cost (TLC)',
              value: `${vn(tlc, 2)} USD`,
              tone: tlc <= 95 ? 'ok' : tlc <= 120 ? 'warn' : 'bad',
            },
            { label: 'Độ đội giá từ FOB → TLC', value: `+${vn(markupPct, 1)}%`, tone: 'warn' },
          ],
          bars: [
            { label: 'Giá gốc FOB', value: v.fob, max: 180, display: `${vn(v.fob, 1)} USD`, color: 'gold' },
            {
              label: 'Cước + Thuế CIF + CE',
              value: v.freight + duty + comp,
              max: 180,
              display: `+${vn(v.freight + duty + comp, 2)} USD`,
              color: 'coral',
            },
            { label: 'Tổng giá tới đích TLC', value: tlc, max: 180, display: `${vn(tlc, 2)} USD`, color: 'teal' },
          ],
          takeaway: `Thuế ${vn(v.tariff, 0)}% đánh trên giá CIF (${vn(cif, 2)} USD) cộng phí kiểm định đẩy giá tới đích lên ${vn(tlc, 2)} USD, cao hơn FOB ${vn(markupPct, 1)}%.`,
        }
      },
    },
    workedChips: [
      { label: 'Quỹ giờ VN / Đức', value: '2.400h / 1.200h' },
      { label: 'Tỷ giá trao đổi', value: '1 CB = 3 Áo' },
      { label: 'Đơn xuất khẩu', value: '360 Áo (FOB 80$)' },
      { label: 'Tỷ giá biến động', value: '25.400 → 24.800' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          ariaLabel: 'Bước 1: Đối chiếu chi phí cơ hội tương đối (Ricardo)',
          max: 4.5,
          items: [
            { label: 'VN · OC của 1 Áo', value: 0.25, display: '0,25 CB ★', color: 'teal' },
            { label: 'Đức · OC của 1 Áo', value: 0.5, display: '0,50 CB', color: 'gold' },
            { label: 'Đức · OC của 1 CB', value: 2.0, display: '2,0 Áo ★', color: 'teal' },
            { label: 'VN · OC của 1 CB', value: 4.0, display: '4,0 Áo', color: 'coral' },
          ],
        },
        {
          layout: 'split',
          ariaLabel: 'Bước 2: Chứng minh thặng dư thương mại Việt Nam và Đức',
          centerArrow: '⇄',
          left: {
            title: 'Việt Nam (2.400h)',
            badge: 'Chuyên môn 800 Áo',
            color: 'teal',
            rows: [
              ['Tự cấp (50/50)', '400 Áo / 100 CB'],
              ['Đổi 360 Áo → CB', 'Nhận 120 CB mới'],
              ['Sau giao thương', '440 Áo / 120 CB'],
              ['Thặng dư thu về', '+40 Áo / +20 CB'],
            ],
          },
          right: {
            title: 'Đức (1.200h)',
            badge: 'Chuyên môn 300 CB',
            color: 'teal',
            rows: [
              ['Tự cấp (50/50)', '300 Áo / 150 CB'],
              ['Đổi 120 CB → Áo', 'Nhận 360 Áo KT'],
              ['Sau giao thương', '360 Áo / 180 CB'],
              ['Thặng dư thu về', '+60 Áo / +30 CB'],
            ],
          },
        },
        {
          layout: 'bars',
          ariaLabel: 'Bước 3: Cấu thành Total Landed Cost 92 USD tại Việt Thái',
          max: 100,
          items: [
            { label: 'Giá FOB xuất xưởng', value: 80, display: '80,00 USD', color: 'gold' },
            { label: 'Cước + Bảo hiểm', value: 4, display: '+4,00 USD', color: 'violet' },
            { label: 'Thuế NK (8% CIF)', value: 6.72, display: '+6,72 USD', color: 'coral' },
            { label: 'Kiểm định TBT/SPS', value: 1.28, display: '+1,28 USD', color: 'coral' },
            { label: 'Tổng giá tới đích', value: 92, display: '92,00 USD', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Đức nhanh hơn cả 2 $\\rightarrow$ Tự làm hết',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'VN $OC = 0{,}25 < 0{,}50 \\rightarrow$ Cùng lợi $+100$ Áo',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Lấy $FOB = 80\\$$ để đo sức cạnh tranh',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cộng CIF, thuế & chuẩn $\\rightarrow TLC = 92\\$$',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Gán khuôn mẫu văn hóa cho mọi đối tác',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'CAGE đo cấu trúc; đàm phán bằng dữ liệu',
      },
    ],
    miniCaseChips: [
      { label: 'Ngân sách & Lõi IP', value: '≤ 8 tỷ · Firmware mật' },
      { label: 'Đơn thử 5.000 bộ', value: 'FOB $60 · Cước $6' },
      { label: 'Thuế & Chuẩn CE', value: '5% CIF + $4,7/bộ' },
      { label: 'Thu / Chi USD 90d', value: 'Thu $450k / Chi $270k' },
    ],
  },

  // =========================================================================
  // BÀI 07 — Khởi nghiệp và mô hình kinh doanh (BMC, Lean MVP, Unit Economics)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: '9 Khối BMC thành tiền',
        caption: 'Hai vế Business Model Canvas liên thông trực tiếp: đổi Kênh hay Quan hệ là đổi ngay $CAC$ và biên gộp.',
        type: 'pipeline',
        states: [
          {
            label: 'Mô hình tinh gọn (Lean)',
            config: {
              ariaLabel: 'Dòng giá trị 9 khối Business Model Canvas liên kết tài chính',
              header: 'Vế trái (Chi phí, GM%) → Giá trị → Vế phải (Kênh, CAC, LTV)',
              stages: [
                { label: 'Đối tác·HĐ·NL', cap: 'Chi phí & GM%', color: 'violet' },
                { label: 'Giá trị lõi', cap: 'Giải nỗi đau', color: 'gold' },
                { label: 'Kênh & Quan hệ', cap: 'Phễu → CAC 14,4', color: 'teal' },
                { label: 'Khách & Thu', cap: 'ARPU × GM% / c', color: 'teal' },
              ],
              throughput: 'GM 80% · CAC 14,4tr · LTV:CAC 4,17×',
              throughputTone: 'teal',
            },
          },
          {
            label: 'Tư vấn nặng (Nghẽn CAC)',
            config: {
              ariaLabel: 'Dòng giá trị 9 khối BMC khi đội chi phí bán hàng trực tiếp',
              header: 'Thêm tư vấn 1-1: tăng chuyển đổi nhưng phình CAC & giảm biên',
              stages: [
                { label: 'Đối tác·HĐ·NL', cap: 'Tăng lương bán', color: 'coral' },
                { label: 'Giá trị lõi', cap: 'Kèm tư vấn 1-1', color: 'gold' },
                { label: 'Kênh & Tư vấn', cap: 'CAC vọt 24 tr!', color: 'coral', bottleneck: true },
                { label: 'Khách & Thu', cap: 'Payback chậm', color: 'coral' },
              ],
              throughput: 'GM giảm · CAC vượt trần · Đốt tăng',
              throughputTone: 'coral',
            },
          },
        ],
      },
      {
        shortTitle: 'Vòng Xây–Đo–Học MVP',
        caption: 'MVP chỉ hợp lệ khi khóa trước tiêu chí trả tiền bác bỏ; chỉ số ảo cắt đứt phản hồi học hỏi thật.',
        type: 'loop',
        states: [
          {
            label: 'MVP có tiêu chí bác bỏ',
            config: {
              ariaLabel: 'Vòng lặp Lean Startup Build-Measure-Learn chuẩn với thanh toán thật',
              nodes: [
                { label: '1. Giả thuyết lõi', sub: 'Khách chịu trả cọc?', color: 'gold', active: true },
                { label: '2. MVP thủ công', sub: 'Giao thử thu 24 tr', color: 'teal' },
                { label: '3. Đo hành vi thật', sub: '7 trả · 3 gia hạn', color: 'teal', active: true },
                { label: '4. Học: Giữ / Đổi', sub: 'Đạt ngưỡng ≥ 5 đơn', color: 'violet' },
              ],
              centerTitle: 'Kiểm chứng MVP',
              centerValue: '7 đơn thật ✓',
              centerTone: 'teal',
            },
          },
          {
            label: 'Bẫy Chỉ số ảo (Vanity)',
            config: {
              ariaLabel: 'Vòng lặp Lean bị đứt gãy vì đo chỉ số ảo thay vì thanh toán',
              brokenIndex: 2,
              nodes: [
                { label: '1. Giả thuyết lỏng', sub: 'Chưa đặt tiêu chí', color: 'gold' },
                { label: '2. Làm trang chờ', sub: 'Không nút trả tiền', color: 'coral' },
                { label: '3. Đo chỉ số ảo', sub: '300 lượt bấm thích', color: 'coral', active: true },
                { label: '4. Mù quyết định', sub: '0 bằng chứng chi trả', color: 'coral' },
              ],
              centerTitle: 'Đứt vòng phản hồi',
              centerValue: '0 đơn trả tiền!',
              centerTone: 'coral',
            },
          },
        ],
      },
      {
        shortTitle: 'Kinh tế đơn vị & LTV',
        caption: 'Giảm tỷ lệ rời bỏ tháng $c$ kéo giá trị vòng đời $LTV$ tăng phi tuyến để vượt ngưỡng chuẩn $3\\times CAC$.',
        type: 'compare',
        slider: { label: 'Tỷ lệ rời bỏ tháng (Churn c)', min: 2, max: 12, step: 1, value: 10, unit: '%' },
        build: (c) => {
          const grossMo = 3.0 // ARPU 4tr * GM 75% (CareCloud)
          const ltv = grossMo / (c / 100)
          const cac = 24
          const ratio = ltv / cac
          return {
            layout: 'bars',
            ariaLabel: 'Ảnh hưởng của tỷ lệ rời bỏ lên giá trị vòng đời LTV so với ngưỡng 3× CAC',
            max: 155,
            threshold: { value: 72, label: 'Chuẩn 3× CAC = 72tr' },
            items: [
              {
                label: `LTV (${vn(ratio, 2)}× CAC)`,
                value: ltv,
                display: `${vn(ltv, 0)} tr đ`,
                color: ltv >= 72 ? 'teal' : 'coral',
              },
              { label: 'Ngưỡng chuẩn 3× CAC', value: 72, display: '72,0 tr đ', color: 'gold' },
              { label: 'Chi phí thu hút CAC', value: 24, display: '24,0 tr đ', color: 'violet' },
            ],
          }
        },
      },
    ],
    playground: {
      title: 'Kinh tế đơn vị SaaS: LTV : CAC & Thời gian hoàn vốn CAC',
      formulaIndex: 1,
      inputs: [
        { key: 'arpu', label: 'Doanh thu / khách / tháng (ARPU, GM=80%)', min: 1.5, max: 6.0, step: 0.5, value: 3.0, unit: 'tr đ' },
        { key: 'churn', label: 'Tỷ lệ rời bỏ tháng (c)', min: 2, max: 12, step: 1, value: 4, unit: '%' },
        { key: 'cac', label: 'Chi phí thu hút 1 khách (CAC)', min: 8, max: 32, step: 0.8, value: 19.2, unit: 'tr đ' },
      ],
      compute(v) {
        const gmMo = v.arpu * 0.8
        const ltv = gmMo / (v.churn / 100)
        const ratio = ltv / v.cac
        const payback = v.cac / gmMo
        return {
          outputs: [
            { label: 'Giá trị vòng đời (LTV)', value: `${vn(ltv, 1)} tr đ`, tone: 'accent' },
            {
              label: 'Tỷ số LTV : CAC',
              value: `${vn(ratio, 2)}×`,
              tone: ratio >= 3 ? 'ok' : ratio >= 2 ? 'warn' : 'bad',
            },
            {
              label: 'CAC Payback',
              value: `${vn(payback, 1)} tháng`,
              tone: payback <= 6 ? 'ok' : payback <= 10 ? 'warn' : 'bad',
            },
          ],
          bars: [
            {
              label: 'LTV (tính trên biên gộp)',
              value: ltv,
              max: 250,
              display: `${vn(ltv, 1)} tr`,
              color: ratio >= 3 ? 'teal' : 'coral',
            },
            { label: 'Chi phí thu hút CAC', value: v.cac, max: 250, display: `${vn(v.cac, 1)} tr`, color: 'gold' },
            {
              label: 'CAC Payback (tháng)',
              value: payback,
              max: 30,
              display: `${vn(payback, 1)} th`,
              color: payback <= 8 ? 'violet' : 'coral',
            },
          ],
          takeaway:
            ratio >= 3 && payback <= 8
              ? `Đạt chuẩn bền vững ($LTV:CAC = ${vn(ratio, 2)}\\times \\ge 3\\times$) và hoàn vốn CAC trong ${vn(payback, 1)} tháng.`
              : `Cảnh báo: ${ratio < 3 ? `LTV:CAC mới đạt ${vn(ratio, 2)}× (< 3×)` : `Payback ${vn(payback, 1)} tháng khá dài`}; cần giảm churn hoặc tối ưu CAC trước khi mở rộng quảng cáo.`,
        }
      },
    },
    workedChips: [
      { label: 'ARPU / Biên gộp', value: '3,0 tr · 80%' },
      { label: 'Churn / CAC gốc', value: '4%/th · 19,2 tr' },
      { label: 'Tiền mặt hiện có', value: '3,6 tỷ đ' },
      { label: 'Đốt ròng / New ARR', value: '450 tr/th · 540 tr/Q' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          ariaLabel: 'Bước 1: Đo LTV, LTV:CAC và biên gộp hiện trạng FinLink SME',
          max: 65,
          items: [
            { label: 'Biên gộp / tháng', value: 2.4, display: '2,40 tr đ', color: 'violet' },
            { label: 'Chi phí thu hút CAC', value: 19.2, display: '19,2 tr đ', color: 'gold' },
            { label: 'Ngưỡng chuẩn 3× CAC', value: 57.6, display: '57,6 tr đ', color: 'muted' },
            { label: 'LTV thực tế', value: 60, display: '60tr (3,1×)', color: 'teal' },
          ],
        },
        {
          layout: 'split',
          ariaLabel: 'Bước 2: Kiểm tra Runway 8 tháng và Burn Multiple 2,50×',
          centerArrow: '!',
          left: {
            title: 'Thanh khoản & Hoàn vốn',
            badge: 'Sát vách cạn tiền',
            color: 'coral',
            rows: [
              ['Tiền mặt còn', '3.600 tr đ'],
              ['Đốt ròng / tháng', '450 tr/tháng'],
              ['Runway sống sót', '8,0 tháng'],
              ['CAC Payback', '8,0 tháng (Bằng)'],
            ],
          },
          right: {
            title: 'Hiệu quả đốt vốn',
            badge: 'Vượt trần 2,0×',
            color: 'coral',
            rows: [
              ['Đốt ròng quý', '1.350 tr đ'],
              ['Net New ARR quý', '540 tr đ'],
              ['Burn Multiple', '2,50× (Nặng)'],
              ['Chẩn đoán', 'Cần hạ định phí'],
            ],
          },
        },
        {
          layout: 'split',
          ariaLabel: 'Bước 3: Đối chiếu FinLink SME trước và sau tối ưu đốt vốn',
          centerArrow: '→',
          left: {
            title: 'Hiện trạng',
            badge: 'Rủi ro thanh khoản',
            color: 'coral',
            rows: [
              ['CAC / Đốt ròng', '19,2 / 450 tr'],
              ['LTV : CAC', '3,13× (Đạt)'],
              ['Payback / Runway', '8,0 / 8,0 tháng'],
              ['Burn Multiple', '2,50× (Cao)'],
            ],
          },
          right: {
            title: 'Sau tối ưu đốt vốn',
            badge: 'Bền vững để mở rộng',
            color: 'teal',
            rows: [
              ['CAC / Đốt ròng', '14,4 / 300 tr'],
              ['LTV : CAC', '4,17× (Mạnh)'],
              ['Payback / Runway', '6,0 / 12,0 tháng'],
              ['Burn Multiple', '1,67× (Khỏe)'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Lấy doanh thu gộp: $4{,}0 / 0{,}10 = 40$ tr (ảo)',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Nhân $GM = 75\\%$: $LTV = 30$ tr ($1{,}25\\times$)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: '$300$ lượt bấm quan tâm $=$ Có cầu thật',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chỉ tiền cọc & gia hạn mới chứng minh cầu',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Đẩy quảng cáo khi churn $10\\%$',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Payback $8$th $>$ Runway $6$th $\\rightarrow$ Cạn tiền',
      },
    ],
    miniCaseChips: [
      { label: 'ARPU / Biên gộp', value: '4,0 tr · 75%' },
      { label: 'CAC / Churn tháng', value: '24 tr · 10%/th' },
      { label: 'Tiền mặt / Đốt ròng', value: '2,4 tỷ · 400 tr/th' },
      { label: 'Net New ARR / quý', value: '300 tr đ' },
    ],
  },

  // =========================================================================
  // BÀI 08 — Ra quyết định trong bất định (Decision Tree, Bayes EVSI, Debiasing)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Cây quyết định & EMV',
        caption: 'Lọc bỏ phương án vượt ngưỡng lỗ tối đa trước, rồi tính lùi (rollback) để chọn nhánh có $EMV$ cao nhất.',
        type: 'tree',
        states: [
          {
            label: 'Kịch bản chuẩn (P = 60%)',
            config: {
              ariaLabel: 'Cây quyết định chọn hợp đồng cố định hay linh hoạt khi P cao điểm = 60%',
              root: { label: 'Chọn hợp đồng', value: 'Trần lỗ ≤ 20tr' },
              branches: [
                {
                  label: 'Cố định (EMV 24)',
                  value: 'Ổn định, không lỗ',
                  color: 'gold',
                  children: [{ label: 'Mọi trạng thái', value: '+24 triệu đ', color: 'gold' }],
                },
                {
                  label: 'Linh hoạt (EMV 30)',
                  value: 'Thỏa trần lỗ −15tr',
                  color: 'teal',
                  active: true,
                  children: [
                    { label: 'Cao điểm (60%)', value: '+60 triệu đ', color: 'teal', active: true },
                    { label: 'Thấp điểm (40%)', value: '−15 triệu đ', color: 'coral' },
                  ],
                },
              ],
            },
          },
          {
            label: 'Cao điểm giảm (P = 45%)',
            config: {
              ariaLabel: 'Cây quyết định đổi chiều sang hợp đồng cố định khi P = 45% < 52%',
              root: { label: 'Chọn hợp đồng', value: 'P cao điểm = 45%' },
              branches: [
                {
                  label: 'Cố định (EMV 24)',
                  value: 'Thắng (24 > 18,8)',
                  color: 'teal',
                  active: true,
                  children: [{ label: 'Mọi trạng thái', value: '+24 triệu đ', color: 'teal', active: true }],
                },
                {
                  label: 'Linh hoạt (18,8)',
                  value: 'Dưới ngưỡng 52%',
                  color: 'coral',
                  children: [
                    { label: 'Cao điểm (45%)', value: '+60 triệu đ', color: 'gold' },
                    { label: 'Thấp điểm (55%)', value: '−15 triệu đ', color: 'coral' },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Cập nhật Bayes & EVSI',
        caption: 'Khảo sát chỉ tạo $EVSI > 0$ khi tín hiệu mẫu làm đảo ngược lựa chọn ban đầu; luôn có $EVSI \\le EVPI$.',
        type: 'tree',
        states: [
          {
            label: 'Nhánh tín hiệu T₁ (Đổi PA)',
            config: {
              ariaLabel: 'Cây Bayes khi nhận tín hiệu thuận lợi T1 làm đổi sang PA A',
              root: { label: 'Báo cáo Bayes', value: 'EVSI = 14,8 tỷ' },
              branches: [
                {
                  label: 'Tin tốt T₁ (50%)',
                  value: 'P(S₁|T₁) = 0,64',
                  color: 'teal',
                  active: true,
                  children: [
                    { label: 'Đổi sang PA A ★', value: 'EMV = +62,4 tỷ', color: 'teal', active: true },
                    { label: 'Nếu giữ PA B', value: 'EMV = +32,8 tỷ', color: 'muted' },
                  ],
                },
                {
                  label: 'Tin xấu T₂ (50%)',
                  value: 'P(S₂|T₂) = 0,84',
                  color: 'gold',
                  children: [
                    { label: 'Nếu chọn PA A', value: 'EMV = −14,4 tỷ', color: 'coral' },
                    { label: 'Giữ PA B', value: 'EMV = +23,2 tỷ', color: 'gold' },
                  ],
                },
              ],
            },
          },
          {
            label: 'Nhánh tín hiệu T₂ (Giữ B)',
            config: {
              ariaLabel: 'Cây Bayes khi nhận tín hiệu bất lợi T2 giữ nguyên PA B',
              root: { label: 'Báo cáo Bayes', value: 'EVSI = 14,8 tỷ' },
              branches: [
                {
                  label: 'Tin tốt T₁ (50%)',
                  value: 'P(S₁|T₁) = 0,64',
                  color: 'gold',
                  children: [
                    { label: 'Đổi sang PA A', value: 'EMV = +62,4 tỷ', color: 'gold' },
                    { label: 'Nếu giữ PA B', value: 'EMV = +32,8 tỷ', color: 'muted' },
                  ],
                },
                {
                  label: 'Tin xấu T₂ (50%)',
                  value: 'P(S₂|T₂) = 0,84',
                  color: 'teal',
                  active: true,
                  children: [
                    { label: 'Nếu chọn PA A', value: 'EMV = −14,4 tỷ', color: 'coral' },
                    { label: 'Giữ PA B ★', value: 'EMV = +23,2 tỷ', color: 'teal', active: true },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Khử thiên lệch nhận thức',
        caption: 'Reference Class Forecasting và Pre-mortem sửa sai ước lượng chủ quan và chặn ngụy biện chi phí chìm.',
        type: 'compare',
        states: [
          {
            label: 'Bị thiên lệch chi phối',
            config: {
              layout: 'bars',
              ariaLabel: 'Các sai lệch nhận thức bóp méo xác suất và chi phí chìm',
              max: 100,
              threshold: { value: 50, label: 'Chuẩn thực tế 50%' },
              items: [
                { label: 'Xác suất bị Neo cao', value: 85, display: '85% (Neo)', color: 'coral' },
                { label: 'Níu chi phí chìm', value: 78, display: 'Níu 15 tỷ', color: 'coral' },
                { label: 'Bằng chứng phản biện', value: 15, display: 'Bị lọc bỏ', color: 'muted' },
              ],
            },
          },
          {
            label: 'Sau giao thức Debiasing',
            config: {
              layout: 'bars',
              ariaLabel: 'Hiệu quả sau áp dụng Reference Class và Pre-mortem',
              max: 100,
              threshold: { value: 50, label: 'Chuẩn thực tế 50%' },
              items: [
                { label: 'Ref. Class lịch sử', value: 50, display: '50% Lịch sử', color: 'teal' },
                { label: 'Bỏ qua chi phí chìm', value: 0, display: '0% (Loại)', color: 'teal' },
                { label: 'Phản biện Pre-mortem', value: 90, display: 'Khóa ngưỡng', color: 'gold' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Cập nhật Bayes: EVPI, EVSI & Quyết định mua khảo sát',
      formulaIndex: 2,
      inputs: [
        { key: 'p1', label: 'Xác suất thuận lợi P(S₁)', min: 15, max: 75, step: 5, value: 40, unit: '%' },
        { key: 'acc', label: 'Độ tin cậy khảo sát P(Tᵢ|Sᵢ)', min: 50, max: 100, step: 5, value: 75, unit: '%' },
        { key: 'fee', label: 'Phí khảo sát (C_mẫu)', min: 2, max: 25, step: 1, value: 10, unit: 'tỷ đ' },
      ],
      compute(v) {
        const p1 = v.p1 / 100
        const p2 = 1 - p1
        const q = v.acc / 100
        const emvA = p1 * 120 + p2 * -40
        const emvB = p1 * 40 + p2 * 20
        const emv0 = Math.max(emvA, emvB)
        const emvPerfect = p1 * 120 + p2 * 20
        const evpi = Math.max(0, emvPerfect - emv0)

        const pT1 = q * p1 + (1 - q) * p2
        const pT2 = (1 - q) * p1 + q * p2
        const emvT1 =
          pT1 > 0
            ? Math.max((q * p1 * 120 + (1 - q) * p2 * -40) / pT1, (q * p1 * 40 + (1 - q) * p2 * 20) / pT1)
            : emv0
        const emvT2 =
          pT2 > 0
            ? Math.max(((1 - q) * p1 * 120 + q * p2 * -40) / pT2, ((1 - q) * p1 * 40 + q * p2 * 20) / pT2)
            : emv0
        const evsi = Math.max(0, pT1 * emvT1 + pT2 * emvT2 - emv0)
        const engs = evsi - v.fee
        return {
          outputs: [
            { label: 'Trần hoàn hảo (EVPI)', value: `${vn(evpi, 1)} tỷ đ`, tone: 'accent' },
            {
              label: 'Giá trị mẫu (EVSI)',
              value: `${vn(evsi, 1)} tỷ đ`,
              tone: evsi > v.fee ? 'ok' : evsi > 0 ? 'warn' : 'bad',
            },
            {
              label: 'Lợi ích ròng (ENGS)',
              value: `${engs >= 0 ? '+' : ''}${vn(engs, 1)} tỷ đ`,
              tone: engs > 0 ? 'ok' : 'bad',
            },
          ],
          bars: [
            { label: 'EVPI (Trần tối đa)', value: evpi, max: 45, display: `${vn(evpi, 1)} tỷ`, color: 'gold' },
            { label: 'EVSI (Thông tin mẫu)', value: evsi, max: 45, display: `${vn(evsi, 1)} tỷ`, color: 'teal' },
            {
              label: 'Phí khảo sát C_mẫu',
              value: v.fee,
              max: 45,
              display: `${vn(v.fee, 1)} tỷ`,
              color: engs > 0 ? 'violet' : 'coral',
            },
          ],
          takeaway:
            engs > 0
              ? `Nên mua khảo sát: $EVSI = ${vn(evsi, 1)}$ tỷ lớn hơn phí ${vn(v.fee, 1)} tỷ, tạo lợi ích kỳ vọng ròng +${vn(engs, 1)} tỷ đồng.`
              : `Không nên mua: dù phí ${vn(v.fee, 1)} tỷ < EVPI (${vn(evpi, 1)} tỷ), $EVSI$ thực tế chỉ đạt ${vn(evsi, 1)} tỷ nên mua sẽ lỗ kỳ vọng ${vn(Math.abs(engs), 1)} tỷ.`,
        }
      },
    },
    workedChips: [
      { label: 'PA A (Lớn)', value: '+120 / −40 tỷ' },
      { label: 'PA B (Chuẩn)', value: '+40 / +20 tỷ' },
      { label: 'Tiên nghiệm P(S₁)', value: '40% (S₂ = 60%)' },
      { label: 'Báo cáo (10 tỷ)', value: 'Tin cậy 80% / 70%' },
    ],
    workedVisual: {
      type: 'tree',
      steps: [
        {
          ariaLabel: 'Bước 1: Cây quyết định ban đầu và EVPI tại SolarGrid VN',
          root: { label: 'Chưa khảo sát', value: 'Chọn B (EMV 28)' },
          branches: [
            {
              label: 'PA A · Quy mô lớn',
              value: 'EMV = 24,0 tỷ',
              color: 'coral',
              children: [
                { label: 'S₁ (P = 0,40)', value: '+120 tỷ đ', color: 'teal' },
                { label: 'S₂ (P = 0,60)', value: '−40 tỷ đ', color: 'coral' },
              ],
            },
            {
              label: 'PA B · Chuẩn ★',
              value: 'EMV = 28,0 tỷ',
              color: 'teal',
              active: true,
              children: [
                { label: 'S₁ (P = 0,40)', value: '+40 tỷ đ', color: 'teal', active: true },
                { label: 'S₂ (P = 0,60)', value: '+20 tỷ đ', color: 'gold', active: true },
              ],
            },
            {
              label: 'Thông tin hoàn hảo',
              value: 'EVPI = 32 tỷ đ',
              color: 'gold',
            },
          ],
        },
        {
          ariaLabel: 'Bước 2: Cập nhật xác suất hậu nghiệm theo Định lý Bayes',
          root: { label: 'Tiên nghiệm 40%', value: 'Tin cậy 0,8/0,7' },
          branches: [
            {
              label: 'Tín hiệu T₁ (0,50)',
              value: 'P(S,T₁)=0,32+0,18',
              color: 'teal',
              active: true,
              children: [
                { label: 'Hậu nghiệm S₁|T₁', value: '0,32/0,50 = 0,64', color: 'teal', active: true },
                { label: 'Hậu nghiệm S₂|T₁', value: '0,18/0,50 = 0,36', color: 'gold' },
              ],
            },
            {
              label: 'Tín hiệu T₂ (0,50)',
              value: 'P(S,T₂)=0,08+0,42',
              color: 'violet',
              active: true,
              children: [
                { label: 'Hậu nghiệm S₁|T₂', value: '0,08/0,50 = 0,16', color: 'gold' },
                { label: 'Hậu nghiệm S₂|T₂', value: '0,42/0,50 = 0,84', color: 'violet', active: true },
              ],
            },
          ],
        },
        {
          ariaLabel: 'Bước 3: Tính EMV hậu nghiệm và EVSI = 14,8 tỷ',
          root: { label: 'EMV mẫu 42,8 tỷ', value: 'EVSI = 14,8 tỷ' },
          branches: [
            {
              label: 'Gặp T₁ → Chọn PA A',
              value: 'EMV = 62,4 tỷ ★',
              color: 'teal',
              active: true,
              children: [
                { label: 'PA A (0,64/0,36)', value: '+62,4 tỷ (Đổi)', color: 'teal', active: true },
                { label: 'PA B (0,64/0,36)', value: '+32,8 tỷ', color: 'muted' },
              ],
            },
            {
              label: 'Gặp T₂ → Chọn PA B',
              value: 'EMV = 23,2 tỷ ★',
              color: 'gold',
              active: true,
              children: [
                { label: 'PA A (0,16/0,84)', value: '−14,4 tỷ (Tránh)', color: 'coral' },
                { label: 'PA B (0,16/0,84)', value: '+23,2 tỷ (Giữ)', color: 'gold', active: true },
              ],
            },
          ],
        },
        {
          ariaLabel: 'Bước 4: Chốt quyết định mua báo cáo lãi ròng +4,8 tỷ',
          root: { label: 'Chọn phương án', value: 'Mua BC (+4,8 tỷ)' },
          branches: [
            {
              label: 'Mua báo cáo 10 tỷ',
              value: 'Ròng 32,8 (+4,8)',
              color: 'teal',
              active: true,
              children: [
                { label: 'ENGS = EVSI − Phí', value: '14,8 − 10 = +4,8 tỷ', color: 'teal', active: true },
                { label: 'Quy tắc rẽ nhánh', value: 'T₁→PA A · T₂→PA B', color: 'gold', active: true },
              ],
            },
            {
              label: 'Không mua (PA B)',
              value: 'EMV = 28,0 tỷ',
              color: 'muted',
            },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Phí $6$ tỷ $< EVPI = 25$ tỷ $\\rightarrow$ Mua ngay',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '$EVSI = 4{,}0$ tỷ $<$ Phí $6{,}0$ tỷ $\\rightarrow$ Lỗ $-2$ tỷ',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Dừng $= -15$ tỷ R&D $\\rightarrow$ Cố gỡ vốn',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '$15$ tỷ đã chìm ở mọi nhánh $\\rightarrow$ Loại bỏ',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Rủi ro xui $1$ lần $=$ Quyết định sai',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Đo qua $EMV$, Ref. Class & Pre-mortem',
      },
    ],
    miniCaseChips: [
      { label: 'R&D đã chi (Chìm)', value: '15 tỷ đ' },
      { label: 'Mở rộng (50/50)', value: '+90 / −50 tỷ' },
      { label: 'Khảo sát 70%', value: 'Phí 6,0 tỷ đ' },
      { label: 'EVPI / EVSI Bayes', value: '25 tỷ / 4,0 tỷ' },
    ],
  },
]
