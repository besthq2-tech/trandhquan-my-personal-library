const fmt = (v, digits = 2) => {
  const x = Number(v)
  if (!Number.isFinite(x)) return '0'
  return Number((Math.abs(x) < 1e-6 ? 0 : x).toFixed(digits)).toLocaleString('vi-VN')
}

const modularChannels = (n, k) => {
  const groups = Math.max(1, Math.min(k, n))
  const base = Math.floor(n / groups)
  const rem = n % groups
  const pairs = (x) => (x * (x - 1)) / 2
  const internal = rem * pairs(base + 1) + (groups - rem) * pairs(base)
  const rep = pairs(groups)
  return { internal, rep, total: internal + rep, groups }
}

export default [
  // ===========================================================================
  // BÀI 17 · HOẠCH ĐỊNH NHÂN SỰ VÀ TUYỂN DỤNG
  // ===========================================================================
  {
    scenes: [
      {
        shortTitle: 'Hao hụt & bậc ca',
        caption: 'Hao hụt khả dụng làm co giờ hữu ích, buộc **làm tròn lên** theo ca nguyên nên nhu cầu nhảy theo bậc.',
        type: 'compare',
        slider: { label: 'Tỷ lệ hao hụt s', min: 0, max: 40, step: 5, value: 15, unit: '%' },
        build(s) {
          const useful = 480 * (1 - s / 100)
          const raw = 14400 / useful
          const need = Math.ceil(raw)
          const gap = Math.max(0, need - 24)
          return {
            layout: 'bars',
            max: 55,
            threshold: { value: 30, label: 'Mức s=0% (30 ng)' },
            items: [
              { label: 'Đang có ổn định', value: 24, display: '24 người', color: 'gold' },
              { label: 'Tính thô liên tục', value: raw, display: `${fmt(raw, 1)} người`, color: 'violet' },
              {
                label: 'Cần xếp trọn ca',
                value: need,
                display: `${need} người`,
                color: need > 36 ? 'coral' : 'teal',
              },
              { label: 'Thiếu ròng phải bù', value: gap, display: `+${gap} người`, color: 'coral' },
            ],
          }
        },
      },
      {
        shortTitle: 'Phễu Yield & RJP',
        caption: 'Kênh đại trà rẻ lúc nhận vào nhưng rụng **50% thử việc**, khiến tổng chi bị đội cao.',
        type: 'compare',
        states: [
          {
            label: 'Kênh A · Đại trà (50%)',
            config: {
              layout: 'funnel',
              stages: [
                { label: '1. Hồ sơ', value: 100, pct: '120 HS', color: 'gold' },
                { label: '2. Sàng lọc', value: 88, pct: '48 đạt', color: 'gold' },
                { label: '3. Nhận việc', value: 76, pct: '24 vào', color: 'coral' },
                { label: '4. Đạt 60d', value: 66, pct: '12 chuẩn', color: 'coral' },
              ],
            },
          },
          {
            label: 'Kênh B · RJP + Thử (75%)',
            config: {
              layout: 'funnel',
              stages: [
                { label: '1. Hồ sơ RJP', value: 100, pct: '40 HS', color: 'gold' },
                { label: '2. Bài thử', value: 88, pct: '20 đạt', color: 'teal' },
                { label: '3. Nhận việc', value: 76, pct: '16 vào', color: 'teal' },
                { label: '4. Đạt 60d', value: 66, pct: '12 chuẩn', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Giá trị dự báo r',
        caption: 'Bài thử mẫu công việc ($r \\approx 0{,}54$) và phỏng vấn cấu trúc vượt trội phỏng vấn tự do.',
        type: 'compare',
        states: [
          {
            label: 'Hệ số dự báo r',
            config: {
              layout: 'bars',
              max: 0.7,
              threshold: { value: 0.5, label: 'Mức mạnh r = 0,50' },
              items: [
                { label: 'Bài thử công việc', value: 0.54, display: 'r = 0,54', color: 'teal' },
                { label: 'PV hành vi cấu trúc', value: 0.51, display: 'r = 0,51', color: 'teal' },
                { label: 'Kiểm tra tư duy', value: 0.51, display: 'r = 0,51', color: 'gold' },
                { label: 'Phỏng vấn tự do', value: 0.25, display: 'r = 0,25', color: 'coral' },
                { label: 'Số năm thâm niên', value: 0.18, display: 'r = 0,18', color: 'coral' },
              ],
            },
          },
          {
            label: 'CPQH vs Đơn giá vào',
            config: {
              layout: 'bars',
              max: 9,
              threshold: { value: 6, label: 'CPQH Kênh B (6 tr)' },
              items: [
                { label: 'Đơn giá vào A', value: 3.75, display: '3,75 tr', color: 'gold' },
                { label: 'Đơn giá vào B', value: 4.5, display: '4,50 tr', color: 'violet' },
                { label: 'CPQH Kênh B', value: 6.0, display: '6,00 tr', color: 'teal' },
                { label: 'CPQH Kênh A', value: 7.5, display: '7,50 tr', color: 'coral' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Bộ tính Nhu cầu ca & Phễu tuyển (L17)',
      formulaIndex: 0,
      inputs: [
        { key: 'Q', label: 'Sản lượng mỗi ca', min: 1000, max: 3600, step: 100, value: 2400, unit: 'kiện' },
        { key: 's', label: 'Hao hụt khả dụng s', min: 0, max: 40, step: 5, value: 15, unit: '%' },
        { key: 'avail', label: 'Nhân sự sẵn có', min: 12, max: 42, step: 1, value: 24, unit: 'người' },
      ],
      compute(v) {
        const useful = 480 * (1 - v.s / 100)
        const raw = (v.Q * 6) / useful
        const need = Math.ceil(raw)
        const gap = Math.max(0, need - v.avail)
        const offersA = Math.ceil(gap / 0.4)
        const offersB = Math.ceil(gap / 0.6)
        return {
          outputs: [
            { label: 'Giờ hữu ích/ca', value: `${fmt(useful, 0)} phút`, tone: 'accent' },
            { label: 'Nhân sự cần (N)', value: `${need} người`, tone: gap === 0 ? 'ok' : 'warn' },
            { label: 'Cần tuyển ròng', value: `${gap} chuẩn`, tone: gap === 0 ? 'ok' : gap <= 12 ? 'warn' : 'bad' },
            { label: 'Thư mời Kênh B (60%)', value: `${offersB} thư`, tone: 'ok' },
          ],
          bars: [
            { label: 'Sẵn có ổn định', value: v.avail, max: 60, display: `${v.avail} ng`, color: 'gold' },
            { label: 'Nhu cầu ca (N)', value: need, max: 60, display: `${need} ng`, color: 'teal' },
            { label: 'Thư mời Kênh B', value: offersB, max: 60, display: `${offersB} thư`, color: 'violet' },
            { label: 'Thư mời Kênh A', value: offersA, max: 60, display: `${offersA} thư`, color: 'coral' },
          ],
          takeaway:
            gap === 0
              ? `Quỹ giờ hữu ích ${fmt(useful, 0)} phút đủ cho ${v.avail} người hiện có gánh ${fmt(v.Q, 0)} kiện/ca.`
              : `Với hao hụt ${v.s}%, cần ${need} người (bù ${gap} chuẩn); giữ phễu 60% của Kênh B chỉ cần ${offersB} thư mời thay vì ${offersA}.`,
        }
      },
    },
    workedChips: [
      { label: 'Tải việc ca', value: '14.400 phút' },
      { label: 'Giờ hữu ích', value: '408 phút (-15%)' },
      { label: 'Cần thêm', value: '12 người chuẩn' },
      { label: 'CPQH B vs A', value: '6,00 vs 7,50 tr' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          max: 40,
          threshold: { value: 36, label: 'Đủ ca: 36 người' },
          items: [
            { label: 'Tính theo 480p', value: 30, display: '30 (thiếu)', color: 'coral' },
            { label: 'Tính theo 408p', value: 36, display: '36 (chuẩn)', color: 'teal' },
            { label: 'Hiện có ổn định', value: 24, display: '24 người', color: 'gold' },
            { label: 'Thiếu ròng', value: 12, display: '+12 chuẩn', color: 'violet' },
          ],
        },
        {
          layout: 'bars',
          max: 125,
          items: [
            { label: 'Hồ sơ Kênh A', value: 120, display: '120 HS', color: 'coral' },
            { label: 'Hồ sơ Kênh B', value: 40, display: '40 HS', color: 'teal' },
            { label: 'Nhận việc A (50%)', value: 24, display: '24 → 12', color: 'gold' },
            { label: 'Nhận việc B (75%)', value: 16, display: '16 → 12', color: 'teal' },
          ],
        },
        {
          layout: 'split',
          centerArrow: 'vs',
          left: {
            title: 'Kênh A · Đại trà',
            badge: 'Rụng 50% thử việc',
            color: 'coral',
            rows: [
              ['Hồ sơ → Vào', '120 → 24'],
              ['Đạt chuẩn', '12 người'],
              ['Đơn giá vào', '3,75 triệu'],
              ['CPQH / Tổng', '7,50 / 90 tr'],
            ],
          },
          right: {
            title: 'Kênh B · Giới thiệu',
            badge: 'Tiết kiệm 18 tr (-20%)',
            color: 'teal',
            rows: [
              ['Hồ sơ → Vào', '40 → 16'],
              ['Đạt chuẩn', '12 người'],
              ['Đơn giá vào', '4,50 triệu'],
              ['CPQH / Tổng', '6,00 / 72 tr'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ nhìn $3{,}75\\text{ tr}$/nhận việc',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Tính $\\text{CPQH} = 7{,}50\\text{ tr}$/người đạt',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chia thẳng cho $480$ phút/ca',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trừ $s=15\\%$ còn $408$ phút hữu ích',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Tin thâm niên & PV tự do ($r \\approx 0{,}25$)',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Dùng bài thử & PV cấu trúc ($r > 0{,}50$)',
      },
    ],
    miniCaseChips: [
      { label: 'Tổng tải ca', value: '9.000 phút' },
      { label: 'Hữu ích (s=20%)', value: '384 phút' },
      { label: 'Thiếu ròng', value: '6 (24 - 18)' },
      { label: 'Phễu 80%×75%', value: 'Cần 10 thư mời' },
    ],
  },

  // ===========================================================================
  // BÀI 18 · KHÁC BIỆT CÁ NHÂN VÀ HÒA NHẬP
  // ===========================================================================
  {
    scenes: [
      {
        shortTitle: 'Big Five & tình huống',
        caption: 'Quy trình chặt nén sai khác cá nhân; chỉ ở **tình huống mơ hồ** tính cách mới chi phối mạnh.',
        type: 'compare',
        states: [
          {
            label: 'Tình huống yếu (Mơ hồ)',
            config: {
              layout: 'radar',
              axes: [
                { label: 'Tận tâm', value: 86 },
                { label: 'Cởi mở', value: 82 },
                { label: 'Hướng ngoại', value: 80 },
                { label: 'Hợp tác', value: 78 },
                { label: 'Ổn định CX', value: 84 },
              ],
              compareAxes: [42, 48, 35, 50, 44],
            },
          },
          {
            label: 'Tình huống mạnh (Bảng kiểm)',
            config: {
              layout: 'radar',
              axes: [
                { label: 'Tận tâm', value: 86 },
                { label: 'Cởi mở', value: 62 },
                { label: 'Hướng ngoại', value: 58 },
                { label: 'Hợp tác', value: 80 },
                { label: 'Ổn định CX', value: 82 },
              ],
              compareAxes: [80, 58, 52, 74, 76],
            },
          },
        ],
      },
      {
        shortTitle: 'Cây quy kết Kelley',
        caption: 'Khi **tính đồng thuận cao** (nhiều người cùng lỗi), gốc rễ nằm ở hệ thống chứ không phải thái độ.',
        type: 'tree',
        states: [
          {
            label: 'Đồng thuận cao → Hệ thống',
            config: {
              root: { label: 'Lỗi bàn giao ca', value: '3 trục Kelley' },
              branches: [
                {
                  label: 'Đặc thù cao',
                  value: 'Việc khác vẫn tốt',
                  color: 'teal',
                  active: true,
                  children: [{ label: 'Lỗi cục bộ', value: 'Theo công cụ ca', color: 'teal', active: true }],
                },
                {
                  label: 'Đồng thuận cao',
                  value: 'Cả 3 người bị',
                  color: 'teal',
                  active: true,
                  children: [{ label: 'Lỗi hệ thống', value: 'Thiếu form chuẩn', color: 'teal', active: true }],
                },
                {
                  label: 'Nhất quán thấp',
                  value: 'Chỉ ca thiếu tool',
                  color: 'gold',
                  active: true,
                  children: [{ label: 'Sửa quy trình', value: 'Không quy thái độ', color: 'gold', active: true }],
                },
              ],
            },
          },
          {
            label: 'Đồng thuận thấp → Cá nhân',
            config: {
              root: { label: 'Lỗi bàn giao ca', value: '3 trục Kelley' },
              branches: [
                {
                  label: 'Đặc thù thấp',
                  value: 'Lỗi ở nhiều việc',
                  color: 'coral',
                  active: true,
                  children: [{ label: 'Rộng phạm vi', value: 'Hụt kỹ năng nền', color: 'coral', active: true }],
                },
                {
                  label: 'Đồng thuận thấp',
                  value: 'Chỉ 1 người lỗi',
                  color: 'coral',
                  active: true,
                  children: [{ label: 'Khác đồng đội', value: 'Đào tạo kèm 1-1', color: 'coral', active: true }],
                },
                {
                  label: 'Nhất quán cao',
                  value: 'Lặp ở mọi ca',
                  color: 'coral',
                  active: true,
                  children: [{ label: 'Có tính ổn định', value: 'Theo dõi cải thiện', color: 'coral', active: true }],
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Kiểm toán Quy tắc 4/5',
        caption: 'Khi tỷ số tác động $\\text{IR} < 80\\%$, quy trình phát tín hiệu rủi ro thiên kiến cần rà soát.',
        type: 'compare',
        slider: { label: 'Số vượt vòng nhóm ≥35t (/40)', min: 6, max: 18, step: 1, value: 10, unit: 'người' },
        build(pass35) {
          const sr35 = (pass35 / 40) * 100
          const ir35 = (sr35 / 40) * 100
          return {
            layout: 'bars',
            max: 110,
            threshold: { value: 80, label: 'Ngưỡng 4/5 (80%)' },
            items: [
              { label: 'Nam <35t (40,0%)', value: 100, display: 'IR 100%', color: 'gold' },
              { label: 'Nữ <35t (35,0%)', value: 87.5, display: 'IR 87,5%', color: 'teal' },
              {
                label: `Nhóm ≥35t (${fmt(sr35, 1)}%)`,
                value: Math.min(110, ir35),
                display: `IR ${fmt(ir35, 1)}%`,
                color: ir35 >= 80 ? 'teal' : 'coral',
              },
            ],
          }
        },
      },
    ],
    playground: {
      title: 'Máy kiểm toán Quy tắc 4/5 (Adverse Impact)',
      formulaIndex: 0,
      inputs: [
        { key: 'refSR', label: 'Tỷ lệ chọn nhóm chuẩn', min: 20, max: 70, step: 5, value: 40, unit: '%' },
        { key: 'grpApp', label: 'Số dự tuyển nhóm xét', min: 10, max: 100, step: 5, value: 40, unit: 'người' },
        { key: 'grpPass', label: 'Số vượt vòng nhóm xét', min: 2, max: 40, step: 1, value: 10, unit: 'người' },
      ],
      compute(v) {
        const pass = Math.min(v.grpPass, v.grpApp)
        const srGrp = (pass / v.grpApp) * 100
        const ir = srGrp / v.refSR
        const smallSample = v.grpApp < 20
        const ok = ir >= 0.8
        const tone = !ok ? (smallSample ? 'warn' : 'bad') : 'ok'
        return {
          outputs: [
            { label: 'SR nhóm chuẩn', value: `${fmt(v.refSR, 1)}%`, tone: 'accent' },
            { label: 'SR nhóm xét', value: `${fmt(srGrp, 1)}%`, tone: 'accent' },
            { label: 'Tỷ số tác động IR', value: fmt(ir, 3), tone },
            { label: 'Tín hiệu 4/5', value: ok ? 'Đạt (≥ 0,80)' : smallSample ? 'Cỡ mẫu nhỏ' : 'Cảnh báo (< 0,80)', tone },
          ],
          bars: [
            { label: 'Nhóm chuẩn', value: v.refSR, max: 100, display: `${fmt(v.refSR, 1)}%`, color: 'gold' },
            { label: 'Nhóm đang xét', value: srGrp, max: 100, display: `${fmt(srGrp, 1)}%`, color: ok ? 'teal' : 'coral' },
            { label: 'Tỷ số IR (%)', value: Math.min(120, ir * 100), max: 120, display: `${fmt(ir * 100, 1)}%`, color: ok ? 'teal' : 'coral' },
            { label: 'Ngưỡng chuẩn 4/5', value: 80, max: 120, display: '80,0%', color: 'violet' },
          ],
          takeaway: ok
            ? `Tỷ số $\\text{IR} = ${fmt(ir, 3)} \\ge 0{,}80$: chưa có tín hiệu tác động bất lợi, vẫn cần giữ bảng chấm hành vi ẩn danh.`
            : smallSample
              ? `$\\text{IR} = ${fmt(ir, 3)} < 0{,}80$ nhưng cỡ mẫu chỉ ${v.grpApp} người; cần kiểm định Fisher trước khi kết luận.`
              : `$\\text{IR} = ${fmt(ir, 3)} < 0{,}80$: cảnh báo tác động bất lợi, cần rà soát thiên lệch tiêu chí và chấm ẩn danh.`,
        }
      },
    },
    workedChips: [
      { label: 'Tổng ứng viên', value: '200 người' },
      { label: 'Nhóm chuẩn Nam <35t', value: '40,0%' },
      { label: 'IR nhóm ≥35t cũ', value: '0,625 (Lệch)' },
      { label: 'IR sau mô phỏng', value: '0,875 (Đạt)' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          max: 50,
          items: [
            { label: 'Nam <35t (40/100)', value: 40, display: '40,0%', color: 'gold' },
            { label: 'Nữ <35t (21/60)', value: 35, display: '35,0%', color: 'teal' },
            { label: '≥35t cũ (10/40)', value: 25, display: '25,0%', color: 'coral' },
            { label: 'Bình quân đợt', value: 35.5, display: '35,5%', color: 'violet' },
          ],
        },
        {
          layout: 'bars',
          max: 110,
          threshold: { value: 80, label: 'Ngưỡng 4/5 (80%)' },
          items: [
            { label: 'Nam <35t (Chuẩn)', value: 100, display: 'IR 1,000', color: 'gold' },
            { label: 'Nữ <35t (Đạt)', value: 87.5, display: 'IR 0,875', color: 'teal' },
            { label: '≥35t (Cảnh báo)', value: 62.5, display: 'IR 0,625', color: 'coral' },
          ],
        },
        {
          layout: 'bars',
          max: 110,
          threshold: { value: 80, label: 'Ngưỡng 4/5 (80%)' },
          items: [
            { label: 'Nam <35t (Chuẩn)', value: 100, display: 'IR 1,000', color: 'gold' },
            { label: '≥35t sau sửa (14/40)', value: 87.5, display: 'IR 0,875', color: 'teal' },
            { label: 'Đồng thuận chấm', value: 92, display: 'Po = 92%', color: 'violet' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Đồng thuận $95\\%$ = chấm đúng',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cùng thiên kiến hào quang vẫn sai',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Mặc định đổ lỗi thái độ cá nhân',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Đồng thuận cao $\\Rightarrow$ lỗi hệ thống',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Kết luận lệch ngay trên $n = 4$',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Xét cỡ mẫu & kiểm định Fisher',
      },
    ],
    miniCaseChips: [
      { label: 'Nội thành', value: '48/120 (40,0%)' },
      { label: 'Chi nhánh tỉnh', value: '13/50 (26,0%)' },
      { label: 'Tỷ số IR', value: '0,65 (< 0,80)' },
      { label: 'Biện pháp', value: 'Ẩn danh + BARS' },
    ],
  },

  // ===========================================================================
  // BÀI 19 · ĐỘNG LỰC VÀ THIẾT KẾ CÔNG VIỆC
  // ===========================================================================
  {
    scenes: [
      {
        shortTitle: 'Hai nhân tố Herzberg',
        caption: 'Yếu tố vệ sinh chỉ giúp **hết bất mãn**; động lực thật đến từ thành tựu, công nhận và tự chủ.',
        type: 'compare',
        states: [
          {
            label: 'Vệ sinh vs Động lực',
            config: {
              layout: 'split',
              centerArrow: '≠',
              left: {
                title: 'Yếu tố Vệ sinh',
                badge: 'Thiếu gây bất mãn',
                color: 'coral',
                rows: [
                  ['Lương cứng', 'Ngăn rời bỏ'],
                  ['Điều kiện ca', 'An toàn cơ bản'],
                  ['Chính sách', 'Rõ, công bằng'],
                  ['Tác động trần', 'Chỉ về mức 0'],
                ],
              },
              right: {
                title: 'Yếu tố Động lực',
                badge: 'Tạo cống hiến cao',
                color: 'teal',
                rows: [
                  ['Thành tựu', 'Mục tiêu rõ'],
                  ['Công nhận', 'Đúng thành tích'],
                  ['Tự chủ (AU)', 'Tự quyết xử lý'],
                  ['Phát triển', 'Học & thăng tiến'],
                ],
              },
            },
          },
          {
            label: 'Bẫy chỉ tăng lương cứng',
            config: {
              layout: 'split',
              centerArrow: 'vs',
              left: {
                title: 'Chỉ tăng thưởng/lương',
                badge: 'Lỗi ghi nhận vẫn còn',
                color: 'coral',
                rows: [
                  ['Bất mãn lương', 'Giảm tạm thời'],
                  ['Niềm tin I', 'Vẫn gần 0'],
                  ['Tự chủ công việc', 'Không đổi'],
                  ['Hiệu suất SLA', 'Dậm chân ~77%'],
                ],
              },
              right: {
                title: 'Minh bạch + Làm giàu',
                badge: 'Đủ cả 2 tầng',
                color: 'teal',
                rows: [
                  ['Công thức thưởng', 'Rõ từng bước'],
                  ['Niềm tin I', 'Vọt lên 0,85'],
                  ['Tự chủ & Phản hồi', 'Tăng gấp đôi'],
                  ['Hiệu suất SLA', 'Đạt 93–94%'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: 'Phép nhân Vroom (E×I×V)',
        caption: 'Vì $M = E \\times I \\times V$ là phép nhân, khi **tính công cụ $I$** gãy về $0$, thưởng $V$ lớn vẫn vô hiệu.',
        type: 'compare',
        slider: { label: 'Tính công cụ I (minh bạch thưởng)', min: 0, max: 1, step: 0.05, value: 0.25, unit: '' },
        build(I) {
          const E = 0.7
          const V = 0.8
          const M = E * I * V
          return {
            layout: 'bars',
            max: 1,
            threshold: { value: 0.45, label: 'Mục tiêu M >= 0,45' },
            items: [
              { label: 'Kỳ vọng (E)', value: E, display: fmt(E, 2), color: 'gold' },
              { label: 'Công cụ (I)', value: I, display: fmt(I, 2), color: I < 0.5 ? 'coral' : 'teal' },
              { label: 'Giá trị thưởng (V)', value: V, display: fmt(V, 2), color: 'violet' },
              {
                label: 'Động lực M = E×I×V',
                value: M,
                display: fmt(M, 3),
                color: M < 0.25 ? 'coral' : M < 0.45 ? 'gold' : 'teal',
              },
            ],
          }
        },
      },
      {
        shortTitle: '5 trục JCM tạo MPS',
        caption: 'Trong **MPS**, tự chủ ($\\text{AU}$) và phản hồi ($\\text{FB}$) là hệ số nhân nên tạo đòn bẩy lớn nhất.',
        type: 'pipeline',
        states: [
          {
            label: 'Trước: Cắt mảnh (MPS 20,0)',
            config: {
              header: 'Thang 1–7 · Nghẽn AU',
              stages: [
                { label: 'Kỹ năng SV', cap: '4,5 / 7', util: 64, color: 'gold' },
                { label: 'Toàn vẹn TI', cap: '2,5 / 7', util: 36, color: 'coral' },
                { label: 'Ý nghĩa TS', cap: '5,0 / 7', util: 71, color: 'gold' },
                { label: 'Tự chủ AU', cap: '2,0 / 7', util: 29, bottleneck: true },
                { label: 'Phản hồi FB', cap: '2,5 / 7', util: 36, color: 'coral' },
              ],
              throughput: 'MPS = 20,0 / 343',
              throughputTone: 'coral',
            },
          },
          {
            label: 'Sau: Làm giàu (MPS 137,5)',
            config: {
              header: 'Giao trọn + CSAT nhanh',
              stages: [
                { label: 'Kỹ năng SV', cap: '5,0 / 7', util: 71, color: 'teal' },
                { label: 'Toàn vẹn TI', cap: '5,5 / 7', util: 79, color: 'teal' },
                { label: 'Ý nghĩa TS', cap: '6,0 / 7', util: 86, color: 'teal' },
                { label: 'Tự chủ AU', cap: '5,0 / 7', util: 71, color: 'teal' },
                { label: 'Phản hồi FB', cap: '5,0 / 7', util: 71, color: 'teal' },
              ],
              throughput: 'MPS = 137,5 / 343',
              throughputTone: 'teal',
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Phòng thí nghiệm Kỳ vọng Vroom (M = E × I × V)',
      formulaIndex: 0,
      inputs: [
        { key: 'E', label: 'Kỳ vọng E (nỗ lực → kết quả)', min: 0, max: 1, step: 0.05, value: 0.7, unit: '' },
        { key: 'I', label: 'Công cụ I (kết quả → thưởng)', min: 0, max: 1, step: 0.05, value: 0.25, unit: '' },
        { key: 'V', label: 'Giá trị thưởng V', min: 0, max: 1, step: 0.05, value: 0.8, unit: '' },
      ],
      compute(v) {
        const M = v.E * v.I * v.V
        const minKey =
          v.E <= v.I && v.E <= v.V ? 'E (Kỹ năng)' : v.I <= v.E && v.I <= v.V ? 'I (Minh bạch)' : 'V (Phần thưởng)'
        const minVal = Math.min(v.E, v.I, v.V)
        const doubleVGain = v.E * v.I * Math.min(1, v.V * 1.25) - M
        const tone = M >= 0.45 ? 'ok' : M >= 0.25 ? 'warn' : 'bad'
        return {
          outputs: [
            { label: 'Lực động lực M', value: fmt(M, 3), tone },
            { label: 'Mắt xích yếu nhất', value: `${minKey}: ${fmt(minVal, 2)}`, tone: minVal < 0.4 ? 'bad' : 'accent' },
            { label: 'Nếu tăng V +25%', value: `+${fmt(doubleVGain, 3)}`, tone: doubleVGain < 0.05 ? 'warn' : 'ok' },
          ],
          bars: [
            { label: 'Kỳ vọng E', value: v.E, max: 1, display: fmt(v.E, 2), color: 'gold' },
            { label: 'Công cụ I', value: v.I, max: 1, display: fmt(v.I, 2), color: v.I < 0.5 ? 'coral' : 'teal' },
            { label: 'Giá trị V', value: v.V, max: 1, display: fmt(v.V, 2), color: 'violet' },
            { label: 'Động lực M', value: M, max: 1, display: fmt(M, 3), color: tone === 'ok' ? 'teal' : 'coral' },
          ],
          takeaway:
            minVal < 0.4
              ? `Nút thắt nằm ở **${minKey} = ${fmt(minVal, 2)}**; cần vá mắt xích này trước khi chi thêm ngân sách thưởng.`
              : `Cả ba mắt xích cân đối giúp động lực đạt $M = ${fmt(M, 3)}$; tiếp tục gia cố tự chủ $\\text{AU}$ để bền vững.`,
        }
      },
    },
    workedChips: [
      { label: 'M trước sửa', value: '0,140 (I = 0,25)' },
      { label: 'M sau sửa', value: '0,578 (×4,13)' },
      { label: 'MPS (JCM)', value: '20,0 → 137,5' },
      { label: 'SLA hoàn thành', value: '74% → 94%' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          max: 1,
          threshold: { value: 0.45, label: 'Mục tiêu M >= 0,45' },
          items: [
            { label: 'Kỳ vọng E', value: 0.7, display: '0,70', color: 'gold' },
            { label: 'Công cụ I (lỗi)', value: 0.25, display: '0,25', color: 'coral' },
            { label: 'Giá trị V', value: 0.8, display: '0,80', color: 'violet' },
            { label: 'M trước sửa', value: 0.14, display: '0,140', color: 'coral' },
          ],
        },
        {
          layout: 'bars',
          max: 1,
          threshold: { value: 0.45, label: 'Mục tiêu M >= 0,45' },
          items: [
            { label: 'Kỳ vọng E mới', value: 0.85, display: '0,85', color: 'teal' },
            { label: 'Công cụ I mới', value: 0.85, display: '0,85', color: 'teal' },
            { label: 'Giá trị V giữ', value: 0.8, display: '0,80', color: 'violet' },
            { label: 'M sau sửa', value: 0.578, display: '0,578', color: 'teal' },
          ],
        },
        {
          layout: 'split',
          centerArrow: '→',
          left: {
            title: 'Trước tái thiết kế',
            badge: 'SLA 74%',
            color: 'coral',
            rows: [
              ['Động lực Vroom', '0,140'],
              ['TB (SV, TI, TS)', '4,00 / 7'],
              ['AU × FB', '2,0 × 2,5 = 5'],
              ['Điểm MPS', '20,0 điểm'],
            ],
          },
          right: {
            title: 'Sau làm giàu việc',
            badge: 'SLA 94% (+20%)',
            color: 'teal',
            rows: [
              ['Động lực Vroom', '0,578 (×4,1)'],
              ['TB (SV, TI, TS)', '5,50 / 7'],
              ['AU × FB', '5,0 × 5,0 = 25'],
              ['Điểm MPS', '137,5 (×6,9)'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Tăng gấp đôi $V$ khi $I=0{,}20$',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '$M$ vẫn kẹt đáy; sửa ghi nhận $I$ trước',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Nhồi thêm việc lặp tăng $\\text{SV}$',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Tăng $\\text{AU}$ & $\\text{FB}$ nhân vọt $\\text{MPS}$',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Lương cứng cao tạo sáng tạo',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Lương là vệ sinh; tự chủ tạo động lực',
      },
    ],
    miniCaseChips: [
      { label: 'Vroom gốc', value: '0,8×0,2×0,9 = 0,144' },
      { label: 'Nếu V = 1,00', value: 'M chỉ lên 0,160' },
      { label: 'MPS hiện tại', value: '30,0 (AU = 1,5)' },
      { label: 'Đòn bẩy ưu tiên', value: 'Sửa I & nới AU' },
    ],
  },

  // ===========================================================================
  // BÀI 20 · LÃNH ĐẠO VÀ QUYỀN LỰC
  // ===========================================================================
  {
    scenes: [
      {
        shortTitle: 'Ma trận Hersey–Blanchard',
        caption: 'Khớp hành vi **Chỉ dẫn × Hỗ trợ** với độ sẵn sàng $R_1 \\rightarrow R_4$ để tránh vỡ quy trình hoặc ức chế.',
        type: 'matrix2x2',
        states: [
          {
            label: 'R1 Mới → S1 Chỉ dẫn',
            config: {
              yAxis: 'Hành vi Hỗ trợ',
              yHigh: 'Cao',
              yLow: 'Thấp',
              xAxis: 'Hành vi Chỉ dẫn',
              xLow: 'Thấp',
              xHigh: 'Cao',
              cells: [
                { title: 'S3 · Hỗ trợ', value: 'R3 · Vững, e ngại', sub: 'Tham vấn, khích lệ', color: 'gold' },
                { title: 'S2 · Huấn luyện', value: 'R2 · Đang học', sub: 'Làm mẫu + giải thích', color: 'gold' },
                { title: 'S4 · Ủy quyền', value: 'R4 · Thuần thục', sub: 'Trao quyền tự quyết', color: 'gold' },
                { title: 'S1 · Chỉ dẫn', value: 'R1 · Mới vào', sub: 'Bước rõ, bám sát', color: 'teal', active: true },
              ],
            },
          },
          {
            label: 'R2 Học việc → S2 Huấn luyện',
            config: {
              yAxis: 'Hành vi Hỗ trợ',
              yHigh: 'Cao',
              yLow: 'Thấp',
              xAxis: 'Hành vi Chỉ dẫn',
              xLow: 'Thấp',
              xHigh: 'Cao',
              cells: [
                { title: 'S3 · Hỗ trợ', value: 'R3 · Vững, e ngại', sub: 'Tham vấn, khích lệ', color: 'gold' },
                { title: 'S2 · Huấn luyện', value: 'R2 · Đang học', sub: 'Làm mẫu + phản hồi', color: 'teal', active: true },
                { title: 'S4 · Ủy quyền', value: 'R4 · Thuần thục', sub: 'Trao quyền tự quyết', color: 'gold' },
                { title: 'S1 · Chỉ dẫn', value: 'R1 · Mới vào', sub: 'Bước rõ, bám sát', color: 'gold' },
              ],
            },
          },
          {
            label: 'R3 Vững → S3 Hỗ trợ',
            config: {
              yAxis: 'Hành vi Hỗ trợ',
              yHigh: 'Cao',
              yLow: 'Thấp',
              xAxis: 'Hành vi Chỉ dẫn',
              xLow: 'Thấp',
              xHigh: 'Cao',
              cells: [
                { title: 'S3 · Hỗ trợ', value: 'R3 · Vững, e ngại', sub: 'Tham vấn, gỡ tâm lý', color: 'teal', active: true },
                { title: 'S2 · Huấn luyện', value: 'R2 · Đang học', sub: 'Làm mẫu + phản hồi', color: 'gold' },
                { title: 'S4 · Ủy quyền', value: 'R4 · Thuần thục', sub: 'Trao quyền tự quyết', color: 'gold' },
                { title: 'S1 · Chỉ dẫn', value: 'R1 · Mới vào', sub: 'Bước rõ, bám sát', color: 'gold' },
              ],
            },
          },
          {
            label: 'R4 Giỏi → S4 Ủy quyền',
            config: {
              yAxis: 'Hành vi Hỗ trợ',
              yHigh: 'Cao',
              yLow: 'Thấp',
              xAxis: 'Hành vi Chỉ dẫn',
              xLow: 'Thấp',
              xHigh: 'Cao',
              cells: [
                { title: 'S3 · Hỗ trợ', value: 'R3 · Vững, e ngại', sub: 'Tham vấn, khích lệ', color: 'gold' },
                { title: 'S2 · Huấn luyện', value: 'R2 · Đang học', sub: 'Làm mẫu + phản hồi', color: 'gold' },
                { title: 'S4 · Ủy quyền', value: 'R4 · Thuần thục', sub: 'Giao trọn mục tiêu', color: 'teal', active: true },
                { title: 'S1 · Chỉ dẫn', value: 'R1 · Mới vào', sub: 'Bước rõ, bám sát', color: 'gold' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Giao dịch vs Chuyển đổi',
        caption: 'Tổ chức bền vững luôn xếp tầng **4 I’s chuyển đổi** lên trên nền kỷ luật giao dịch.',
        type: 'compare',
        states: [
          {
            label: 'So sánh 2 phong cách',
            config: {
              layout: 'split',
              centerArrow: '+',
              left: {
                title: 'Lãnh đạo Giao dịch',
                badge: 'Nền kỷ luật ca',
                color: 'gold',
                rows: [
                  ['Mục tiêu', 'KPI rõ mỗi tuần'],
                  ['Thưởng phạt', 'Theo kết quả'],
                  ['Giám sát', 'Sửa lệch chuẩn'],
                  ['Vai trò', 'Giữ ổn định ca'],
                ],
              },
              right: {
                title: 'Lãnh đạo Chuyển đổi',
                badge: '4 I’s vượt chuẩn',
                color: 'teal',
                rows: [
                  ['Làm gương', 'Uy tín & đạo đức'],
                  ['Ý nghĩa', 'Truyền cảm hứng'],
                  ['Sáng tạo', 'Gợi ý cải tiến'],
                  ['Quan tâm', 'Kèm từng cá nhân'],
                ],
              },
            },
          },
          {
            label: 'Rủi ro nếu thiếu 1 tầng',
            config: {
              layout: 'split',
              centerArrow: 'vs',
              left: {
                title: 'Hô hào thiếu Giao dịch',
                badge: 'Mơ hồ thực thi',
                color: 'coral',
                rows: [
                  ['Tầm nhìn', 'Hô khẩu hiệu hay'],
                  ['Bảng kiểm', 'Thiếu bảng kiểm'],
                  ['Đãi ngộ', 'Không gắn đầu ra'],
                  ['Hệ quả', 'Vỡ quy trình lỗi'],
                ],
              },
              right: {
                title: 'Xếp tầng 2 lớp chuẩn',
                badge: 'Vững chuẩn & đổi mới',
                color: 'teal',
                rows: [
                  ['Bảng kiểm', 'Lỗi ≤ 1 ca/tuần'],
                  ['Thưởng', 'Thưởng đúng sức'],
                  ['Đồng thiết kế', '11 → 6 thao tác'],
                  ['Hệ quả', '96% khi vắng sếp'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: '5 nguồn quyền French–Raven',
        caption: 'Quyền vị trí và chế tài chỉ tạo tuân thủ đối phó; **chuyên môn và uy tín** tạo cam kết tự giác.',
        type: 'compare',
        states: [
          {
            label: 'Ưu tiên Chuyên môn & Uy tín',
            config: {
              layout: 'radar',
              axes: [
                { label: 'Vị trí', value: 55 },
                { label: 'Thưởng', value: 60 },
                { label: 'Chế tài', value: 15 },
                { label: 'Chuyên môn', value: 94 },
                { label: 'Uy tín', value: 90 },
              ],
              compareAxes: [90, 65, 95, 30, 25],
            },
          },
          {
            label: 'Chỉ dựa Vị trí & Chế tài',
            config: {
              layout: 'radar',
              axes: [
                { label: 'Vị trí', value: 90 },
                { label: 'Thưởng', value: 65 },
                { label: 'Chế tài', value: 95 },
                { label: 'Chuyên môn', value: 30 },
                { label: 'Uy tín', value: 25 },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Bộ mô phỏng Khớp Phong cách & Quyền lực (L20)',
      formulaIndex: 0,
      inputs: [
        { key: 'R', label: 'Độ sẵn sàng nhóm (R1–R4)', min: 1, max: 4, step: 1, value: 1, unit: '' },
        { key: 'dir', label: 'Mức độ chỉ dẫn (S1→S4)', min: 1, max: 10, step: 1, value: 2, unit: '/10' },
        { key: 'coercive', label: 'Áp lực chế tài / dọa phạt', min: 0, max: 10, step: 1, value: 7, unit: '/10' },
      ],
      compute(v) {
        const ideals = { 1: { s: 'S1 · Chỉ dẫn', d: 9 }, 2: { s: 'S2 · Huấn luyện', d: 7 }, 3: { s: 'S3 · Hỗ trợ', d: 4 }, 4: { s: 'S4 · Ủy quyền', d: 2 } }
        const target = ideals[v.R]
        const mismatch = Math.abs(v.dir - target.d)
        const fit = Math.max(15, 100 - mismatch * 11)
        const errors = Math.round(1 + mismatch * 1.6 + v.coercive * 0.4)
        const absentPass = Math.max(35, Math.min(98, Math.round(fit * 0.72 + (10 - v.coercive) * 2.8)))
        const tone = fit >= 80 && v.coercive <= 3 ? 'ok' : fit >= 60 ? 'warn' : 'bad'
        return {
          outputs: [
            { label: 'Phong cách chuẩn', value: target.s, tone: 'accent' },
            { label: 'Độ khớp hành vi', value: `${fit}%`, tone: fit >= 80 ? 'ok' : 'bad' },
            { label: 'Lỗi dự kiến/tuần', value: `${errors} lỗi`, tone: errors <= 3 ? 'ok' : 'bad' },
            { label: 'Đạt chuẩn khi vắng', value: `${absentPass}%`, tone: absentPass >= 85 ? 'ok' : 'warn' },
          ],
          bars: [
            { label: 'Độ khớp tình huống', value: fit, max: 100, display: `${fit}%`, color: fit >= 80 ? 'teal' : 'coral' },
            { label: 'Chuẩn khi vắng mặt', value: absentPass, max: 100, display: `${absentPass}%`, color: absentPass >= 85 ? 'teal' : 'gold' },
            { label: 'Quyền chuyên môn', value: Math.max(10, 100 - v.coercive * 8), max: 100, display: `${10 - v.coercive}/10`, color: 'violet' },
            { label: 'Áp lực chế tài', value: v.coercive * 10, max: 100, display: `${v.coercive}/10`, color: 'coral' },
          ],
          takeaway:
            fit < 75
              ? `Nhóm $R_${v.R}$ cần **${target.s}** (chỉ dẫn $\\approx ${target.d}/10$); lệch pha đang đẩy lỗi lên ${errors} ca/tuần.`
              : v.coercive > 4
                ? `Phong cách đã khớp nhưng chế tài cao (${v.coercive}/10) khiến chuẩn khi vắng mặt chỉ còn ${absentPass}%.`
                : `Khớp chuẩn **${target.s}** kèm chuyên môn & tham vấn giúp duy trì ${absentPass}% ngay cả khi vắng quản lý.`,
        }
      },
    },
    workedChips: [
      { label: 'EMR bàn giao', value: '18 → 11 phút' },
      { label: 'Lỗi dị ứng/tuần', value: '14 → 1 (-92,9%)' },
      { label: 'Chuẩn khi vắng', value: '64% → 96%' },
      { label: 'Thao tác nhập', value: '11 → 6 bước' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'split',
          centerArrow: '✗',
          left: {
            title: 'Điều dưỡng R1–R2',
            badge: 'Áp sai S4 (Ủy quyền)',
            color: 'coral',
            rows: [
              ['Hướng dẫn mẫu', 'Thiếu bảng kiểm'],
              ['Thao tác EMR', '18 phút/ca'],
              ['Lỗi dị ứng', '14 ca/tuần'],
              ['Tự tin nhóm mới', 'Sụt giảm mạnh'],
            ],
          },
          right: {
            title: 'Bác sĩ R4 kỳ cựu',
            badge: 'Dùng quyền Chế tài',
            color: 'coral',
            rows: [
              ['Chiến thuật', 'Dọa trừ thi đua'],
              ['Phản ứng', 'Tuân thủ đối phó'],
              ['Thao tác nhập', '11 bước rườm rà'],
              ['Khi vắng sếp', 'Chỉ đạt 64%'],
            ],
          },
        },
        {
          layout: 'bars',
          max: 20,
          items: [
            { label: 'EMR cũ (Tuần 1–2)', value: 18, display: '18,0 phút', color: 'coral' },
            { label: 'EMR mới (Tuần 5–6)', value: 11, display: '11,0 phút', color: 'teal' },
            { label: 'Lỗi dị ứng cũ', value: 14, display: '14 lỗi/tuần', color: 'coral' },
            { label: 'Lỗi dị ứng mới', value: 1, display: '1 lỗi/tuần', color: 'teal' },
          ],
        },
        {
          layout: 'bars',
          max: 100,
          threshold: { value: 90, label: 'Chuẩn bền 90%' },
          items: [
            { label: 'Vắng sếp (Chế tài)', value: 64, display: '64%', color: 'coral' },
            { label: 'Vắng sếp (Tham vấn)', value: 96, display: '96%', color: 'teal' },
            { label: 'Cắt bước bác sĩ', value: 55, display: '11 → 6 bước', color: 'gold' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Ủy quyền $S_4$ cho $R_1$ = tin tưởng',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Gây $14$ lỗi/tuần; phải làm mẫu $S_1 \\rightarrow S_2$',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Số liệu đẹp khi có mặt = cam kết',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Vắng mặt tụt $64\\%$; chỉ uy tín giữ $96\\%$',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ truyền cảm hứng là đủ',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải có nền bảng kiểm & thưởng giao dịch',
      },
    ],
    miniCaseChips: [
      { label: 'Độ sẵn sàng', value: 'R1–R2 (Mới 2 tuần)' },
      { label: 'Tỷ lệ hàng lỗi', value: '18% tháo sửa' },
      { label: 'Nguồn lực KTV', value: 'Expert power' },
      { label: 'Chuyển đổi', value: 'S2 + chuẩn máy' },
    ],
  },

  // ===========================================================================
  // BÀI 21 · NHÓM VÀ PHỐI HỢP LIÊN PHÒNG
  // ===========================================================================
  {
    scenes: [
      {
        shortTitle: 'Bùng nổ kênh liên lạc',
        caption: 'Số kênh phẳng tăng theo $n(n-1)/2$ (Định luật Brooks); chia **3 nhóm con** cắt mạnh chi phí họp.',
        type: 'curves',
        slider: { label: 'Số thành viên n', min: 2, max: 16, step: 1, value: 12, unit: 'người' },
        build(n) {
          const ptsFlat = []
          const ptsMod = []
          for (let x = 2; x <= 16; x++) {
            ptsFlat.push([x, (x * (x - 1)) / 2])
            ptsMod.push([x, modularChannels(x, 3).total])
          }
          return {
            xMin: 2,
            xMax: 16,
            yMin: 0,
            yMax: 120,
            cursorX: n,
            xLabel: 'Số thành viên (n)',
            yLabel: 'Số kênh giao tiếp',
            series: [
              { label: 'Phẳng 1 nhóm', color: 'coral', points: ptsFlat },
              { label: 'Chia 3 nhóm', color: 'teal', points: ptsMod },
            ],
            markers: n === 12 ? [{ x: 12, y: 66, label: 'n=12: 66 vs 21', color: 'gold' }] : [],
          }
        },
      },
      {
        shortTitle: 'Chu kỳ 5 bước Tuckman',
        caption: 'Khế ước nhóm rút ngắn **Xung đột**, nhưng thay người hay đổi phạm vi sẽ kéo nhóm thoái lui.',
        type: 'timeline',
        states: [
          {
            label: 'Tiến trình chuẩn 5 bước',
            config: {
              unit: 't',
              maxTime: 16,
              totalLabel: 'Charter rút Xung đột',
              tasks: [
                { label: '1. Hình thành', start: 0, end: 2, color: 'violet' },
                { label: '2. Xung đột', start: 2, end: 5, color: 'coral' },
                { label: '3. Chuẩn hóa', start: 5, end: 8, color: 'gold' },
                { label: '4. Thực hiện', start: 8, end: 14, color: 'teal' },
                { label: '5. Kết thúc', start: 14, end: 16, color: 'muted' },
              ],
            },
          },
          {
            label: 'Thay người → Hồi quy',
            config: {
              unit: 't',
              maxTime: 16,
              totalLabel: 'Đổi người → Storming',
              tasks: [
                { label: '1–3. Ổn định sớm', start: 0, end: 6, color: 'muted' },
                { label: '4. Thực hiện', start: 6, end: 9, color: 'teal' },
                { label: 'Thay nhân sự', start: 9, end: 10, critical: true },
                { label: '2. Lại Xung đột', start: 10, end: 13, critical: true },
                { label: '3. Chuẩn hóa lại', start: 13, end: 16, color: 'gold' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'An toàn & Trách nhiệm',
        caption: 'An toàn tâm lý cao thiếu chuẩn trách nhiệm chỉ tạo **vùng dễ dãi**; cần cả hai để vào vùng học hỏi.',
        type: 'matrix2x2',
        states: [
          {
            label: 'Mục tiêu: Vùng Học hỏi',
            config: {
              yAxis: 'An toàn tâm lý',
              yHigh: 'Cao',
              yLow: 'Thấp',
              xAxis: 'Trách nhiệm & Chuẩn',
              xLow: 'Thấp',
              xHigh: 'Cao',
              cells: [
                { title: 'Vùng Dễ dãi', value: 'Comfort Zone', sub: 'Ít áp lực, thiếu chuẩn', color: 'gold' },
                { title: 'Vùng Học hỏi', value: 'Learning Zone', sub: 'Báo lỗi + giữ chuẩn', color: 'teal', active: true },
                { title: 'Vùng Thờ ơ', value: 'Apathy Zone', sub: 'Im lặng, làm qua loa', color: 'muted' },
                { title: 'Vùng Lo âu', value: 'Anxiety Zone', sub: 'Sợ phạt nên giấu lỗi', color: 'coral' },
              ],
            },
          },
          {
            label: 'Rủi ro: Vùng Lo âu',
            config: {
              yAxis: 'An toàn tâm lý',
              yHigh: 'Cao',
              yLow: 'Thấp',
              xAxis: 'Trách nhiệm & Chuẩn',
              xLow: 'Thấp',
              xHigh: 'Cao',
              cells: [
                { title: 'Vùng Dễ dãi', value: 'Comfort Zone', sub: 'Ít áp lực, thiếu chuẩn', color: 'gold' },
                { title: 'Vùng Học hỏi', value: 'Learning Zone', sub: 'Báo lỗi + giữ chuẩn', color: 'teal' },
                { title: 'Vùng Thờ ơ', value: 'Apathy Zone', sub: 'Im lặng, làm qua loa', color: 'muted' },
                { title: 'Vùng Lo âu', value: 'Anxiety Zone', sub: 'Sếp chốt, giấu rủi ro', color: 'coral', active: true },
              ],
            },
          },
          {
            label: 'Bẫy: Vùng Dễ dãi',
            config: {
              yAxis: 'An toàn tâm lý',
              yHigh: 'Cao',
              yLow: 'Thấp',
              xAxis: 'Trách nhiệm & Chuẩn',
              xLow: 'Thấp',
              xHigh: 'Cao',
              cells: [
                { title: 'Vùng Dễ dãi', value: 'Comfort Zone', sub: 'Hòa khí, ỷ lại nhóm', color: 'gold', active: true },
                { title: 'Vùng Học hỏi', value: 'Learning Zone', sub: 'Báo lỗi + giữ chuẩn', color: 'teal' },
                { title: 'Vùng Thờ ơ', value: 'Apathy Zone', sub: 'Im lặng, làm qua loa', color: 'muted' },
                { title: 'Vùng Lo âu', value: 'Anxiety Zone', sub: 'Sợ phạt nên giấu lỗi', color: 'coral' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Bộ tính Tách mô-đun Kênh giao tiếp (L21)',
      formulaIndex: 1,
      inputs: [
        { key: 'n', label: 'Tổng số thành viên n', min: 4, max: 20, step: 1, value: 12, unit: 'người' },
        { key: 'k', label: 'Số nhóm con k', min: 1, max: 6, step: 1, value: 3, unit: 'nhóm' },
      ],
      compute(v) {
        const flat = (v.n * (v.n - 1)) / 2
        const mod = modularChannels(v.n, v.k)
        const cutPct = flat > 0 ? ((flat - mod.total) / flat) * 100 : 0
        const avgSize = v.n / mod.groups
        const tone = mod.groups === 1 ? 'bad' : avgSize < 3 ? 'warn' : 'ok'
        return {
          outputs: [
            { label: 'Kênh phẳng (k=1)', value: `${flat} kênh`, tone: flat > 45 ? 'bad' : 'accent' },
            { label: `Kênh ${mod.groups} nhóm`, value: `${mod.total} kênh`, tone },
            { label: 'Cắt giảm liên kết', value: `-${fmt(cutPct, 1)}%`, tone: cutPct >= 50 ? 'ok' : 'warn' },
            { label: 'Cỡ TB mỗi nhóm', value: `${fmt(avgSize, 1)} ng`, tone: avgSize < 3 ? 'warn' : 'ok' },
          ],
          bars: [
            { label: 'Kênh phẳng', value: flat, max: 190, display: `${flat} kênh`, color: 'coral' },
            { label: 'Nội bộ nhóm con', value: mod.internal, max: 190, display: `${mod.internal} kênh`, color: 'teal' },
            { label: 'Kênh đại diện', value: mod.rep, max: 190, display: `${mod.rep} kênh`, color: 'violet' },
            { label: 'Tổng mô-đun', value: mod.total, max: 190, display: `${mod.total} kênh`, color: 'gold' },
          ],
          takeaway:
            mod.groups === 1
              ? `Họp phẳng ${v.n} người tạo tới ${flat} cặp trao đổi; nên tách nhóm con theo cụm phụ thuộc hai chiều.`
              : avgSize < 3
                ? `Chia ${mod.groups} nhóm giảm còn ${mod.total} kênh (-${fmt(cutPct, 1)}%) nhưng nhóm quá nhỏ (${fmt(avgSize, 1)} ng) dễ cắt đứt cụm việc.`
                : `Chia ${mod.groups} nhóm cắt ${fmt(cutPct, 1)}% kênh (còn ${mod.internal} nội bộ + ${mod.rep} đại diện) mà vẫn gọn bàn giao.`,
        }
      },
    },
    workedChips: [
      { label: 'Đội ViệtPay', value: '12 thành viên' },
      { label: 'Phẳng (k=1)', value: '66 kênh' },
      { label: '3 nhóm × 4', value: '21 kênh (-68,2%)' },
      { label: 'Rủi ro tìm ra', value: '2 → 6 (ẩn danh)' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          max: 70,
          threshold: { value: 25, label: 'Mức gọn <= 25 kênh' },
          items: [
            { label: 'Phẳng 12 người', value: 66, display: '66 kênh', color: 'coral' },
            { label: 'Phản biện nhóm', value: 12, display: '2 rủi ro', color: 'coral' },
          ],
        },
        {
          layout: 'bars',
          max: 70,
          threshold: { value: 25, label: 'Mức gọn <= 25 kênh' },
          items: [
            { label: 'k = 1 (Phẳng)', value: 66, display: '66 (0%)', color: 'coral' },
            { label: 'k = 3 (Tối ưu cụm)', value: 21, display: '21 (-68,2%)', color: 'teal' },
            { label: 'k = 4 (Cắt cụm lõi)', value: 18, display: '18 (-72,7%)', color: 'gold' },
          ],
        },
        {
          layout: 'split',
          centerArrow: '→',
          left: {
            title: 'Cấu trúc phẳng cũ',
            badge: 'Quá tải & Neo ý kiến',
            color: 'coral',
            rows: [
              ['Tổng kênh', '66 cặp'],
              ['Họp chung', '12 người'],
              ['Rủi ro phát hiện', '2 rủi ro'],
              ['Chốt hướng', 'Sếp nói trước'],
            ],
          },
          right: {
            title: '3 cụm + Phiếu ẩn danh',
            badge: 'Giữ cụm phụ thuộc',
            color: 'teal',
            rows: [
              ['Tổng kênh', '21 (-68,2%)'],
              ['Cấu trúc', '18 + 3 đại diện'],
              ['Rủi ro phát hiện', '6 rủi ro'],
              ['Trách nhiệm', 'Rõ chủ theo dõi'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Người $+50\\%$ $\\Rightarrow$ tiến độ $+50\\%$',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '$8 \\rightarrow 12$ ng làm kênh vọt $+135{,}7\\%$',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'An toàn tâm lý = dễ dãi, nể nang',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'An toàn cao $\\times$ Trách nhiệm cao',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Nhóm Performing ổn định mãi mãi',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Thay người kích hoạt lại Storming',
      },
    ],
    miniCaseChips: [
      { label: 'Quy mô nhóm', value: '10 thành viên' },
      { label: 'Kênh phẳng', value: '45 cặp' },
      { label: '2 nhóm × 5', value: '21 cặp (-53,3%)' },
      { label: 'Chống neo sếp', value: 'Phiếu ẩn danh' },
    ],
  },

  // ===========================================================================
  // BÀI 22 · GIAO TIẾP VÀ ĐÀM PHÁN
  // ===========================================================================
  {
    scenes: [
      {
        shortTitle: 'Độ giàu kênh Daft–Lengel',
        caption: 'Vấn đề mơ hồ hay nhạy cảm cần **kênh trực tiếp giàu tín hiệu** trước khi chốt biên bản văn bản.',
        type: 'compare',
        states: [
          {
            label: 'Việc mơ hồ / nhạy cảm',
            config: {
              layout: 'bars',
              max: 100,
              threshold: { value: 75, label: 'Mơ hồ cần >= 75' },
              items: [
                { label: 'Gặp mặt trực tiếp', value: 95, display: '95 · Tối ưu', color: 'teal' },
                { label: 'Họp Video trực tuyến', value: 80, display: '80 · Tốt', color: 'teal' },
                { label: 'Gọi điện thoại', value: 60, display: '60 · Thiếu hình', color: 'gold' },
                { label: 'Email / Chat dài', value: 35, display: '35 · Dễ hiểu sai', color: 'coral' },
                { label: 'Thông báo một chiều', value: 15, display: '15 · Nhiễu cao', color: 'coral' },
              ],
            },
          },
          {
            label: 'Chốt biên bản & teach-back',
            config: {
              layout: 'bars',
              max: 100,
              items: [
                { label: '1. Trực tiếp tìm ý', value: 95, display: 'Mở lợi ích ẩn', color: 'teal' },
                { label: '2. Teach-back kiểm', value: 85, display: 'Diễn giải lại', color: 'gold' },
                { label: '3. Khóa bằng Email', value: 70, display: 'Chốt trách nhiệm', color: 'violet' },
                { label: 'Chỉ nói miệng suông', value: 25, display: 'Rủi ro tranh chấp', color: 'coral' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: '5 chế độ Thomas–Kilmann',
        caption: 'Ngoài 4 góc và **Thỏa hiệp** ở giữa, phong cách **Hợp tác** khai mở lợi ích ẩn để mở rộng giá trị chung.',
        type: 'matrix2x2',
        states: [
          {
            label: 'Hợp tác (Mở rộng ZOPA)',
            config: {
              yAxis: 'Mức Khẳng định',
              yHigh: 'Cao',
              yLow: 'Thấp',
              xAxis: 'Hợp tác · Thỏa hiệp',
              xLow: 'Thấp',
              xHigh: 'Cao',
              cells: [
                { title: 'Cạnh tranh', value: 'Thắng – Thua', sub: 'Khẩn cấp, bảo vệ chuẩn', color: 'coral' },
                { title: 'Hợp tác (Tích hợp)', value: 'Thắng – Thắng', sub: 'Giữa: Thỏa hiệp 50/50', color: 'teal', active: true },
                { title: 'Tránh né', value: 'Hoãn đối đầu', sub: 'Hoãn hoặc hạ nhiệt', color: 'muted' },
                { title: 'Nhượng bộ', value: 'Giữ quan hệ', sub: 'Việc nhẹ, giữ quan hệ', color: 'gold' },
              ],
            },
          },
          {
            label: 'Cạnh tranh vs Tránh né',
            config: {
              yAxis: 'Mức Khẳng định',
              yHigh: 'Cao',
              yLow: 'Thấp',
              xAxis: 'Hợp tác · Thỏa hiệp',
              xLow: 'Thấp',
              xHigh: 'Cao',
              cells: [
                { title: 'Cạnh tranh', value: 'Khẳng định cao', sub: 'Ép quá dễ vỡ ZOPA', color: 'coral', active: true },
                { title: 'Hợp tác (Tích hợp)', value: 'Thắng – Thắng', sub: 'Tìm lợi ích ẩn 2 bên', color: 'teal' },
                { title: 'Tránh né', value: 'Thụ động thấp', sub: 'Bỏ sót lỗi nhiệm vụ', color: 'gold', active: true },
                { title: 'Nhượng bộ', value: 'Giữ quan hệ', sub: 'Dễ hụt biên lợi nhuận', color: 'gold' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Vùng ZOPA & Thặng dư',
        caption: 'Thỏa thuận chỉ sống trong **ZOPA** $[230; 260]$ nơi $S_{\\text{mua}}$ và $S_{\\text{bán}}$ cùng không âm.',
        type: 'curves',
        slider: { label: 'Giá đề nghị P', min: 215, max: 275, step: 5, value: 245, unit: 'triệu' },
        build(P) {
          const inZopa = P >= 230 && P <= 260
          return {
            xMin: 215,
            xMax: 275,
            yMin: -20,
            yMax: 50,
            cursorX: P,
            xLabel: 'Giá chào P (triệu)',
            yLabel: 'Thặng dư (triệu)',
            shade: { fromX: 230, toX: 260, color: 'teal', label: 'ZOPA [230–260]' },
            series: [
              { label: 'S_mua (260-P)', color: 'gold', points: [[215, 45], [275, -15]] },
              { label: 'S_bán (P-230)', color: 'teal', points: [[215, -15], [275, 45]] },
              {
                label: 'S_chung',
                color: 'violet',
                dashed: true,
                points: [[215, 0], [229.9, 0], [230, 30], [260, 30], [260.1, 0], [275, 0]],
              },
            ],
            markers: inZopa ? [] : [{ x: P, y: 0, label: 'Vỡ giao dịch!', color: 'coral' }],
          }
        },
      },
    ],
    playground: {
      title: 'Bộ tính BATNA, ZOPA & Thặng dư đàm phán (L22)',
      formulaIndex: 1,
      inputs: [
        { key: 'P', label: 'Giá chào P', min: 220, max: 270, step: 1, value: 245, unit: 'tr' },
        { key: 'pMax', label: 'Giá trần mua (BATNA)', min: 245, max: 280, step: 5, value: 260, unit: 'tr' },
        { key: 'pMin', label: 'Giá sàn bên bán', min: 210, max: 245, step: 5, value: 230, unit: 'tr' },
      ],
      compute(v) {
        const zopaExists = v.pMax >= v.pMin
        const sBuy = v.pMax - v.P
        const sSell = v.P - v.pMin
        const valid = zopaExists && sBuy >= 0 && sSell >= 0
        const sTotal = valid ? sBuy + sSell : 0
        const zopaWidth = Math.max(0, v.pMax - v.pMin)
        return {
          outputs: [
            { label: 'Khoảng ZOPA', value: zopaExists ? `[${v.pMin}; ${v.pMax}] tr` : 'Không có ZOPA', tone: zopaExists ? 'accent' : 'bad' },
            { label: 'Thặng dư mua', value: `${fmt(sBuy, 1)} tr`, tone: sBuy >= 0 ? 'ok' : 'bad' },
            { label: 'Thặng dư bán', value: `${fmt(sSell, 1)} tr`, tone: sSell >= 0 ? 'ok' : 'bad' },
            { label: 'Tổng thặng dư', value: valid ? `${fmt(sTotal, 1)} tr` : '0 tr (Vỡ)', tone: valid ? 'ok' : 'bad' },
          ],
          bars: [
            { label: 'S_mua (P_max - P)', value: Math.max(0, sBuy), max: 60, display: `${fmt(sBuy, 1)} tr`, color: sBuy >= 0 ? 'gold' : 'coral' },
            { label: 'S_bán (P - P_min)', value: Math.max(0, sSell), max: 60, display: `${fmt(sSell, 1)} tr`, color: sSell >= 0 ? 'teal' : 'coral' },
            { label: 'Biên độ ZOPA', value: zopaWidth, max: 60, display: `${fmt(zopaWidth, 1)} tr`, color: 'violet' },
            { label: 'Tổng khớp lệnh', value: sTotal, max: 60, display: valid ? `${fmt(sTotal, 1)} tr` : 'Vỡ', color: valid ? 'teal' : 'coral' },
          ],
          takeaway: !zopaExists
            ? `Giá sàn bán (${v.pMin} tr) vượt trần mua (${v.pMax} tr): không thể chốt giá đơn thuần, cần thêm điều khoản tích hợp.`
            : !valid
              ? `Mức $P = ${v.P}$ tr nằm ngoài ZOPA $[${v.pMin}; ${v.pMax}]$ khiến một bên âm thặng dư và rút về BATNA.`
              : `Mức $P = ${v.P}$ tr nằm trong ZOPA, chia đều tổng lợi ích ${fmt(sTotal, 1)} tr (${fmt(sBuy, 1)} cho mua, ${fmt(sSell, 1)} cho bán).`,
        }
      },
    },
    workedChips: [
      { label: 'BATNA mua thật', value: '260 tr (245+15)' },
      { label: 'ZOPA gốc', value: '230–260 (30 tr)' },
      { label: 'Gói C tích hợp', value: '240 tr → 39,6 tr' },
      { label: 'Giá trị tăng thêm', value: '+9,6 tr (+32%)' },
    ],
    workedVisual: {
      type: 'waterfall',
      steps: [
        {
          unit: 'triệu đồng',
          items: [
            { label: 'Trần BATNA', value: 260, kind: 'start', color: 'gold' },
            { label: 'Sàn An Phát', value: -230, kind: 'delta', color: 'coral' },
            { label: 'ZOPA gốc', value: 30, kind: 'total', color: 'teal' },
          ],
        },
        {
          unit: 'triệu đồng',
          items: [
            { label: 'ZOPA gốc', value: 30, kind: 'start', color: 'gold' },
            { label: 'Bán lợi vốn', value: 6, kind: 'delta', color: 'teal' },
            { label: 'Mua mất vốn', value: -2.4, kind: 'delta', color: 'coral' },
            { label: 'Bán lợi xe', value: 8, kind: 'delta', color: 'teal' },
            { label: 'Mua lưu kho', value: -2, kind: 'delta', color: 'coral' },
            { label: 'S_chung C', value: 39.6, kind: 'total', color: 'teal' },
          ],
        },
        {
          unit: 'triệu đồng',
          items: [
            { label: 'S_mua Gói C', value: 15.6, kind: 'start', color: 'gold' },
            { label: 'S_bán Gói C', value: 24, kind: 'delta', color: 'teal' },
            { label: 'Tổng Gói C', value: 39.6, kind: 'total', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Lấy báo giá thô $245\\text{ tr}$ làm trần',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cộng $15\\text{ tr}$ đổi khuôn $\\Rightarrow 260\\text{ tr}$',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Ép $225\\text{ tr}$ dưới sàn bán để hời',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '$S_{\\text{bán}} = -5\\text{ tr} \\Rightarrow$ vỡ giao dịch',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chốt miệng tại họp rồi triển khai',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Mở ý trực tiếp + khóa văn bản',
      },
    ],
    miniCaseChips: [
      { label: 'BATNA thực', value: '1,28 tỷ (1,20+0,08)' },
      { label: 'ZOPA cũ', value: '1,18–1,28 (100 tr)' },
      { label: 'ZOPA tích hợp', value: '1,13–1,27 (140 tr)' },
      { label: 'Chốt 1,19 tỷ', value: 'Mua +80 · Bán +60' },
    ],
  },

  // ===========================================================================
  // BÀI 23 · HIỆU SUẤT, LƯƠNG THƯỞNG VÀ HỌC TẬP
  // ===========================================================================
  {
    scenes: [
      {
        shortTitle: 'Vòng hiệu chỉnh đánh giá',
        caption: 'Họp **hiệu chuẩn** và chuẩn hóa điểm $Z$ xóa bỏ thiên lệch gần đây, chấm quá dễ hoặc quá gắt.',
        type: 'loop',
        states: [
          {
            label: 'Đứt hiệu chuẩn (Thiên lệch)',
            config: {
              brokenIndex: 1,
              centerTitle: 'Sai lệch điểm',
              centerValue: 'Nhớ tháng cuối',
              centerTone: 'coral',
              nodes: [
                { label: '1. Giao KPI', sub: 'Thiếu neo hành vi', color: 'gold' },
                { label: '2. Quan sát', sub: 'Lỗi gần đây', color: 'coral', active: true },
                { label: '3. Tự chấm riêng', sub: 'Lệch dễ / gắt', color: 'coral', active: true },
                { label: '4. Trả thưởng', sub: 'Phá niềm tin I', color: 'coral' },
              ],
            },
          },
          {
            label: 'BARS + Hiệu chuẩn Z',
            config: {
              centerTitle: 'Chuẩn hóa điểm',
              centerValue: 'Z = (X - X̄) / s',
              centerTone: 'teal',
              nodes: [
                { label: '1. BARS chuẩn', sub: 'KPI + Hành vi', color: 'teal', active: true },
                { label: '2. Nhật ký đều', sub: 'Đủ cả chu kỳ', color: 'teal', active: true },
                { label: '3. Hiệu chuẩn Z', sub: 'So chéo quản lý', color: 'gold', active: true },
                { label: '4. Đãi ngộ đúng', sub: 'Giữ công bằng', color: 'teal', active: true },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Thưởng cá nhân vs Nhóm',
        caption: 'Thưởng sản lượng thuần dễ **chạy số cắt chuẩn**, còn thưởng nhóm chia đều dễ sinh **ỷ lại**.',
        type: 'compare',
        states: [
          {
            label: 'Hai cực đơn lẻ',
            config: {
              layout: 'split',
              centerArrow: 'vs',
              left: {
                title: 'Thưởng Cá nhân thuần',
                badge: 'Rủi ro biến dạng KPI',
                color: 'coral',
                rows: [
                  ['Động lực riêng', 'Rất rõ ràng'],
                  ['Rủi ro chính', 'Chạy số thuần'],
                  ['Chất lượng', 'Dễ cắt góc lỗi'],
                  ['Sửa lỗi', 'Thêm ngưỡng gác'],
                ],
              },
              right: {
                title: 'Thưởng Nhóm chia đều',
                badge: 'Rủi ro ỷ lại nhóm',
                color: 'gold',
                rows: [
                  ['Hỗ trợ nhau', 'Tăng chia sẻ'],
                  ['Rủi ro chính', 'Ỷ lại Ringelmann'],
                  ['Công bằng', 'Giỏi thấy thiệt'],
                  ['Sửa lỗi', 'Gắn KPI cá nhân'],
                ],
              },
            },
          },
          {
            label: 'Cơ chế lai có kiểm soát',
            config: {
              layout: 'split',
              centerArrow: '→',
              left: {
                title: 'Chấm thô dễ bị lách',
                badge: 'Thiếu lớp bảo vệ',
                color: 'coral',
                rows: [
                  ['Bán hàng', 'Ép ký, hủy đơn'],
                  ['Xưởng CNC', 'Tăng tốc, lỗi'],
                  ['Đánh giá', 'Quên quý đầu năm'],
                  ['Chi phí lỗi', 'COPQ tăng ngầm'],
                ],
              },
              right: {
                title: 'Đãi ngộ cân bằng',
                badge: 'Ngưỡng + Phối hợp',
                color: 'teal',
                rows: [
                  ['Lương cơ bản', 'Giá trị vị trí'],
                  ['Biến đổi cá nhân', 'Khóa ngưỡng lỗi'],
                  ['Thưởng phối hợp', 'Gắn kết đội ngũ'],
                  ['Phản hồi', 'Theo sự kiện'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: '4 cấp Kirkpatrick & ROI',
        caption: 'Hài lòng **Cấp 1 (94%)** không chứng minh lợi ích; cần đối chứng Cấp 4 và trừ đủ chi phí ở Cấp 5.',
        type: 'compare',
        states: [
          {
            label: '5 cấp chuẩn có đối chứng',
            config: {
              layout: 'funnel',
              stages: [
                { label: 'C1 Phản ứng', value: 100, pct: '94% tốt', color: 'gold' },
                { label: 'C2 Học tập', value: 90, pct: '88/100 đ', color: 'gold' },
                { label: 'C3 Hành vi', value: 80, pct: '90% chuẩn', color: 'teal' },
                { label: 'C4 Thuần', value: 70, pct: '-2,0% lỗi', color: 'teal' },
                { label: 'C5 Phillips', value: 62, pct: 'ROI 50%', color: 'teal' },
              ],
            },
          },
          {
            label: 'Bẫy ROI ảo (Bỏ đối chứng)',
            config: {
              layout: 'funnel',
              stages: [
                { label: 'C1 Phản ứng', value: 100, pct: '94% tốt', color: 'gold' },
                { label: 'C2 Học tập', value: 90, pct: '88/100 đ', color: 'gold' },
                { label: 'C3 Hành vi', value: 80, pct: 'Bỏ qua', color: 'coral' },
                { label: 'C4 Kết quả', value: 70, pct: 'Lẫn nền', color: 'coral' },
                { label: 'C5 ROI ảo', value: 62, pct: 'Hụt 36 tr', color: 'coral' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Máy tính Phillips Training ROI & BCR (L23)',
      formulaIndex: 0,
      inputs: [
        { key: 'direct', label: 'Chi phí trực tiếp', min: 20, max: 100, step: 4, value: 48, unit: 'tr' },
        { key: 'opp', label: 'Chi phí cơ hội ngừng máy', min: 0, max: 80, step: 4, value: 36, unit: 'tr' },
        { key: 'benefit', label: 'Lợi ích thuần tách nhiễu', min: 40, max: 240, step: 6, value: 126, unit: 'tr' },
      ],
      compute(v) {
        const totalC = v.direct + v.opp
        const net = v.benefit - totalC
        const bcr = v.benefit / totalC
        const roi = (net / totalC) * 100
        const tone = roi >= 25 ? 'ok' : roi >= 0 ? 'warn' : 'bad'
        return {
          outputs: [
            { label: 'Tổng chi đào tạo', value: `${fmt(totalC, 1)} tr`, tone: 'accent' },
            { label: 'Lãi ròng sau đào tạo', value: `${net >= 0 ? '+' : ''}${fmt(net, 1)} tr`, tone },
            { label: 'Tỷ số BCR', value: fmt(bcr, 2), tone },
            { label: 'Phillips ROI', value: `${fmt(roi, 1)}%`, tone },
          ],
          bars: [
            { label: 'Chi trực tiếp', value: v.direct, max: 240, display: `${fmt(v.direct, 1)} tr`, color: 'gold' },
            { label: 'Cơ hội giờ công', value: v.opp, max: 240, display: `${fmt(v.opp, 1)} tr`, color: 'violet' },
            { label: 'Tổng chi toàn phần', value: totalC, max: 240, display: `${fmt(totalC, 1)} tr`, color: 'coral' },
            { label: 'Lợi ích thuần', value: v.benefit, max: 240, display: `${fmt(v.benefit, 1)} tr`, color: 'teal' },
          ],
          takeaway:
            v.opp === 0
              ? `Đang bỏ qua chi phí cơ hội giờ công ($0$ tr), làm ROI bị phóng đại lên ${fmt(roi, 1)}% thay vì chi phí thực tế.`
              : roi < 0
                ? `Khi tính đủ ${fmt(totalC, 1)} tr chi phí toàn phần, khóa học đang lỗ ${fmt(Math.abs(net), 1)} tr (ROI ${fmt(roi, 1)}%).`
                : `Sau trừ chi phí cơ hội (${fmt(v.opp, 1)} tr) và tách nhiễu đối chứng, khóa học đạt $\\text{BCR} = ${fmt(bcr, 2)}$ và $\\text{ROI} = ${fmt(roi, 1)}\\%$.`,
        }
      },
    },
    workedChips: [
      { label: 'Chi phí đủ C', value: '84,0 tr (48+36)' },
      { label: 'Hiệu ứng thuần', value: '-2,0% (600 ct)' },
      { label: 'Lợi ích thuần', value: '126,0 triệu' },
      { label: 'BCR · ROI', value: '1,50 · 50,0%' },
    ],
    workedVisual: {
      type: 'waterfall',
      steps: [
        {
          unit: 'triệu đồng',
          items: [
            { label: 'Giảng viên', value: 30, kind: 'start', color: 'gold' },
            { label: 'Phôi thực tập', value: 18, kind: 'delta', color: 'gold' },
            { label: 'Ngừng máy CNC', value: 36, kind: 'delta', color: 'coral' },
            { label: 'Tổng chi C', value: 84, kind: 'total', color: 'coral' },
          ],
        },
        {
          unit: 'triệu đồng',
          items: [
            { label: 'Giảm thô 2,5%', value: 157.5, kind: 'start', color: 'gold' },
            { label: 'Trừ nền 0,5%', value: -31.5, kind: 'delta', color: 'coral' },
            { label: 'Lợi ích thuần', value: 126, kind: 'total', color: 'teal' },
          ],
        },
        {
          unit: 'triệu đồng',
          items: [
            { label: 'Lợi ích thuần', value: 126, kind: 'start', color: 'teal' },
            { label: 'Tổng chi C', value: -84, kind: 'delta', color: 'coral' },
            { label: 'Lãi ròng 50%', value: 42, kind: 'total', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Tính $48\\text{ tr}$ hóa đơn $\\Rightarrow$ ROI $163\\%$',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cộng $36\\text{ tr}$ ngừng máy $\\Rightarrow$ ROI $50\\%$',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Gộp toàn bộ $-2{,}5\\%$ cho khóa học',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trừ $0{,}5\\%$ đối chứng $\\Rightarrow$ thuần $2{,}0\\%$',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Thưởng sản lượng thô & nhớ gần đây',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Gắn ngưỡng lỗi & hiệu chuẩn cả năm',
      },
    ],
    miniCaseChips: [
      { label: 'Chi phí toàn phần', value: '100 tr (60+40)' },
      { label: 'Tách đối chứng', value: '180 - 30 = 150 tr' },
      { label: 'Phillips ROI', value: '50,0%' },
      { label: 'Kiểm soát thêm', value: 'Tỷ lệ hủy sau 90d' },
    ],
  },

  // ===========================================================================
  // BÀI 24 · QUAN HỆ LAO ĐỘNG VÀ SỨC KHỎE NGHỀ NGHIỆP
  // ===========================================================================
  {
    scenes: [
      {
        shortTitle: 'Khung quyền & Khiếu nại',
        caption: 'Giữ chân bền cần đủ **4 tầng quy định** và quy trình khiếu nại có đầu mối độc lập, chống trả đũa.',
        type: 'tree',
        states: [
          {
            label: '4 tầng quan hệ lao động',
            config: {
              root: { label: 'Quan hệ LĐ', value: '4 tầng nền' },
              branches: [
                { label: '1. Quyền theo luật', value: 'Giờ làm, nghỉ, an toàn', color: 'teal', active: true },
                { label: '2. Hợp đồng cá nhân', value: 'Lương, vị trí, KPI', color: 'gold', active: true },
                { label: '3. Thỏa ước tập thể', value: 'Lịch ca, phúc lợi', color: 'violet', active: true },
                { label: '4. Kỳ vọng ngầm', value: 'Tôn trọng & thăng tiến', color: 'gold' },
              ],
            },
          },
          {
            label: 'Quy trình khiếu nại chuẩn',
            config: {
              root: { label: 'Due Process', value: 'Khiếu nại chuẩn' },
              branches: [
                {
                  label: 'Đầu mối độc lập',
                  value: 'Ngoài cấp quản lý',
                  color: 'teal',
                  active: true,
                  children: [{ label: 'Tiếp nhận công tâm', value: 'Không bị bưng bít', color: 'teal', active: true }],
                },
                {
                  label: 'Hạn phản hồi rõ',
                  value: 'Mốc ngày xử lý',
                  color: 'gold',
                  active: true,
                  children: [{ label: 'Theo dõi minh bạch', value: 'Có bằng chứng đóng', color: 'gold', active: true }],
                },
                {
                  label: 'Bảo mật & Bảo vệ',
                  value: 'Cấm mọi trả đũa',
                  color: 'teal',
                  active: true,
                  children: [{ label: 'An toàn lên tiếng', value: 'Phát hiện rủi ro sớm', color: 'teal', active: true }],
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Cán cân kiệt sức JD-R',
        caption: 'Khi làm thêm kéo dài vượt nguồn lực đệm (đào tạo chéo, báo lịch sớm), **kiệt sức** kích hoạt nghỉ việc.',
        type: 'compare',
        slider: { label: 'Giờ làm thêm mỗi tuần', min: 0, max: 14, step: 1, value: 10, unit: 'giờ/tuần' },
        build(ot) {
          const demands = 30 + ot * 7
          const resources = 62
          const safe = resources >= demands
          return {
            layout: 'scale',
            left: {
              label: 'Đòi hỏi công việc',
              value: demands,
              display: `${ot} giờ OT/tuần`,
              color: safe ? 'gold' : 'coral',
            },
            right: {
              label: 'Nguồn lực bảo vệ',
              value: resources,
              display: 'Đào tạo chéo + Lịch',
              color: 'teal',
            },
            verdict: safe ? 'Ổn định JD-R · Ca 96%' : 'Quá tải → Kiệt sức',
          }
        },
      },
      {
        shortTitle: '5 lớp phí nghỉ việc',
        caption: 'Trống vị trí (tăng ca) và **3 tháng hụt năng suất** chiếm tới **70%** thiệt hại dù ẩn khỏi hóa đơn tuyển.',
        type: 'waterfall',
        states: [
          {
            label: '5 lớp của 1 ca nghỉ (80 tr)',
            config: {
              unit: 'triệu đồng',
              items: [
                { label: '1. Chia tay', value: 3, kind: 'start', color: 'gold' },
                { label: '2. Trống/OT', value: 20, kind: 'delta', color: 'coral' },
                { label: '3. Tuyển mới', value: 9, kind: 'delta', color: 'gold' },
                { label: '4. Đào tạo', value: 12, kind: 'delta', color: 'violet' },
                { label: '5. Hụt 3 thg', value: 36, kind: 'delta', color: 'coral' },
                { label: 'Tổng 1 ca', value: 80, kind: 'total', color: 'coral' },
              ],
            },
          },
          {
            label: 'Lộ mặt (30%) vs Ẩn (70%)',
            config: {
              unit: 'triệu đồng',
              items: [
                { label: 'Chi lộ (30%)', value: 24, kind: 'start', color: 'gold' },
                { label: 'Ẩn: Trống/OT', value: 20, kind: 'delta', color: 'coral' },
                { label: 'Ẩn: Hụt 3 thg', value: 36, kind: 'delta', color: 'coral' },
                { label: 'Tổng (70% ẩn)', value: 80, kind: 'total', color: 'coral' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Bộ tính Tỷ lệ nghỉ việc & Tổn thất thay thế (L24)',
      formulaIndex: 0,
      inputs: [
        { key: 'leave', label: 'Số ca nghỉ trong năm', min: 1, max: 20, step: 1, value: 9, unit: 'người' },
        { key: 'avg', label: 'Quân số bình quân N̄', min: 20, max: 120, step: 5, value: 60, unit: 'người' },
        { key: 'cost', label: 'Tổng chi phí 1 ca nghỉ', min: 40, max: 120, step: 5, value: 80, unit: 'tr' },
      ],
      compute(v) {
        const rate = (v.leave / v.avg) * 100
        const totalLoss = v.leave * v.cost
        const hiddenLoss = totalLoss * 0.7
        const visibleLoss = totalLoss * 0.3
        const saved5 = Math.min(v.leave, 5) * v.cost - 150
        const tone = rate <= 8 ? 'ok' : rate <= 14 ? 'warn' : 'bad'
        return {
          outputs: [
            { label: 'Tỷ lệ nghỉ việc', value: `${fmt(rate, 1)}%`, tone },
            { label: 'Tổng thiệt hại năm', value: `${fmt(totalLoss, 0)} tr`, tone: 'bad' },
            { label: 'Phần chi phí ẩn (70%)', value: `${fmt(hiddenLoss, 0)} tr`, tone: 'warn' },
            { label: 'Lãi ròng giữ 5 người', value: `${saved5 >= 0 ? '+' : ''}${fmt(saved5, 0)} tr`, tone: saved5 > 0 ? 'ok' : 'warn' },
          ],
          bars: [
            { label: 'Chi lộ (tuyển & đ.tạo)', value: visibleLoss, max: 1800, display: `${fmt(visibleLoss, 0)} tr`, color: 'gold' },
            { label: 'Chi ẩn (OT & hụt NS)', value: hiddenLoss, max: 1800, display: `${fmt(hiddenLoss, 0)} tr`, color: 'coral' },
            { label: 'Tổng thiệt hại năm', value: totalLoss, max: 1800, display: `${fmt(totalLoss, 0)} tr`, color: 'violet' },
            { label: 'Chi gói JD-R mẫu', value: 150, max: 1800, display: '150 tr', color: 'teal' },
          ],
          takeaway: `Tỷ lệ nghỉ ${fmt(rate, 1)}% làm mất ${fmt(totalLoss, 0)} tr/năm, trong đó ${fmt(hiddenLoss, 0)} tr là chi phí ẩn tăng ca và hụt năng suất.`,
        }
      },
    },
    workedChips: [
      { label: 'Quân số TB', value: '60 ((58+62)/2)' },
      { label: 'Tỷ lệ nghỉ', value: '15,0% (9 ca)' },
      { label: 'Chi 1 ca nghỉ', value: '80,0 tr (5×lương)' },
      { label: 'Lãi gói JD-R', value: '+250 tr/năm' },
    ],
    workedVisual: {
      type: 'waterfall',
      steps: [
        {
          unit: 'triệu / ca',
          items: [
            { label: '1. Chia tay', value: 3, kind: 'start', color: 'gold' },
            { label: '3. Tuyển mới', value: 9, kind: 'delta', color: 'gold' },
            { label: '4. Đào tạo', value: 12, kind: 'delta', color: 'violet' },
            { label: 'Chi lộ mặt', value: 24, kind: 'total', color: 'gold' },
          ],
        },
        {
          unit: 'triệu / ca',
          items: [
            { label: 'Chi lộ mặt', value: 24, kind: 'start', color: 'gold' },
            { label: '2. Trống/OT', value: 20, kind: 'delta', color: 'coral' },
            { label: '5. Hụt 3 thg', value: 36, kind: 'delta', color: 'coral' },
            { label: 'Tổng 1 ca', value: 80, kind: 'total', color: 'coral' },
          ],
        },
        {
          unit: 'triệu / năm',
          items: [
            { label: 'Cứu 5 ca ×80', value: 400, kind: 'start', color: 'teal' },
            { label: 'Đầu tư JD-R', value: -150, kind: 'delta', color: 'coral' },
            { label: 'Lãi ròng năm', value: 250, kind: 'total', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Tỷ lệ chung $15\\%$ là ổn',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Che lấp điểm nóng $40\\%$ ca đêm',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ tính phí tuyển $9$–$24\\text{ tr}$',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Tổng $80\\text{ tr}$ ($70\\%$ là tăng ca & hụt NS)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Trả phụ cấp độc hại / OT thay sửa gốc',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cắt mối nguy tại nguồn & tái thiết kế tải',
      },
    ],
    miniCaseChips: [
      { label: 'Quân số TB', value: '100 ((92+108)/2)' },
      { label: 'Nghỉ chung / Tự nguyện', value: '15,0% / 12,0%' },
      { label: 'Chi 1 ca kỹ sư', value: '100 tr (80 tr ẩn)' },
      { label: 'Tổn thất 12 ca', value: '1,2 tỷ đồng' },
    ],
  },
]
