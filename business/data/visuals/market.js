const fmtVi = (n, digits = 2) => {
  const v = Number(n)
  if (!Number.isFinite(v)) return '0'
  return Number((Math.abs(v) < 1e-6 ? 0 : v).toFixed(digits)).toLocaleString('vi-VN')
}

function normPdf(x, mean = 0, sd = 1) {
  const z = (x - mean) / (sd || 1)
  return Math.exp(-0.5 * z * z) / ((sd || 1) * Math.sqrt(2 * Math.PI))
}

function normCdf(x) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x))
  const d = 0.3989422804014327 * Math.exp((-x * x) / 2)
  const p =
    d *
    t *
    (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))))
  return x >= 0 ? 1 - p : p
}

function sampleCurve(xMin, xMax, count, fn) {
  const pts = []
  for (let i = 0; i <= count; i++) {
    const x = xMin + ((xMax - xMin) * i) / count
    pts.push([Number(x.toFixed(3)), Number(fn(x).toFixed(4))])
  }
  return pts
}

export default [
  // Bài 25 — Nghiên cứu thị trường (EXTRA VISUAL!)
  {
    scenes: [
      {
        shortTitle: 'Tháp nghiên cứu thiên lệch',
        caption:
          'Chỉ thí nghiệm ngẫu nhiên cùng kỳ mới tách được nhân quả thực; khảo sát người ở lại bỏ sót kẻ rời bỏ.',
        type: 'tree',
        states: [
          {
            label: '3 cấp độ nghiên cứu',
            config: {
              ariaLabel: 'Tháp ba cấp độ nghiên cứu thị trường',
              root: { label: 'Quyết định KD', value: 'Chọn đúng chuẩn' },
              branches: [
                {
                  label: '1. Khám phá',
                  value: 'Tìm giả thuyết',
                  color: 'gold',
                  children: [
                    { label: 'Phỏng vấn sâu', value: 'Hiểu động cơ gốc', color: 'gold' },
                    { label: 'Nhóm tập trung', value: 'Gợi ý hướng thử', color: 'gold' },
                  ],
                },
                {
                  label: '2. Mô tả',
                  value: 'Đo quy mô mẫu',
                  color: 'violet',
                  children: [
                    { label: 'Khảo sát chuẩn', value: 'Ước lượng tỷ lệ', color: 'violet' },
                    { label: 'Dữ liệu hành vi', value: 'Chưa tách nhiễu', color: 'violet' },
                  ],
                },
                {
                  label: '3. Nhân quả (A/B)',
                  value: 'Chia ngẫu nhiên',
                  color: 'teal',
                  active: true,
                  children: [
                    { label: 'Đối chứng cùng kỳ', value: 'Loại mùa vụ', color: 'teal', active: true },
                    { label: 'Đo E[Y|1] − E[Y|0]', value: 'Tác động thực', color: 'teal', active: true },
                  ],
                },
              ],
            },
          },
          {
            label: '3 thiên lệch sống sót',
            config: {
              ariaLabel: 'Kiểm soát sai lệch chọn mẫu, kẻ sống sót và không phản hồi',
              root: { label: 'Chất lượng mẫu', value: 'Chống méo mẫu' },
              branches: [
                {
                  label: 'Chọn mẫu lệch',
                  value: 'Khung mẫu hẹp',
                  color: 'coral',
                  children: [
                    { label: 'Chỉ hỏi khách quen', value: 'Sai tổng thể mới', color: 'coral' },
                    { label: 'Gom chung 2 thời kỳ', value: 'Trộn mùa vụ lễ', color: 'coral' },
                  ],
                },
                {
                  label: 'Kẻ sống sót',
                  value: 'Survivorship bias',
                  color: 'coral',
                  children: [
                    { label: 'Bỏ người đã rời đi', value: 'Ảo giác hài lòng', color: 'coral' },
                    { label: 'Khảo sát cả người bỏ', value: 'Phản ánh đủ rủi ro', color: 'gold' },
                  ],
                },
                {
                  label: 'Độc lập & phản hồi',
                  value: 'Gán theo User ID',
                  color: 'teal',
                  active: true,
                  children: [
                    { label: 'Giữ quan sát độc lập', value: 'Không trộn phiên', color: 'teal', active: true },
                    { label: 'Hỏi nhóm không đáp', value: 'Tránh thiên lệch', color: 'teal', active: true },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Đường chuẩn H0 vs H1',
        caption:
          'Cỡ mẫu càng lớn, phân phối H1 càng dịch khỏi H0 và vượt ngưỡng bác bỏ z = 1,96 vào vùng có ý nghĩa.',
        type: 'curves',
        slider: {
          label: 'Cỡ mẫu mỗi nhóm (n)',
          min: 500,
          max: 6000,
          step: 250,
          value: 4000,
          unit: 'người',
        },
        build(n) {
          // Baseline p1 = 5,0%, p2 = 6,4% (delta = +1,4 điểm %, pooled p = 5,7%)
          const se0 = Math.sqrt((2 * 0.057 * 0.943) / n)
          const zObs = 0.014 / se0
          const power = (1 - normCdf(1.96 - zObs)) * 100
          const passed = zObs >= 1.96
          return {
            ariaLabel: 'Phân phối chuẩn kiểm định Z hai tỷ lệ H0 và H1',
            xMin: -3.5,
            xMax: 6.5,
            yMin: 0,
            yMax: 0.54,
            xLabel: 'Thống kê z (ngưỡng bác bỏ z ≥ 1,96)',
            yLabel: 'Mật độ chuẩn',
            cursorX: Number(zObs.toFixed(2)),
            shade: {
              fromX: 1.96,
              toX: 6.5,
              color: 'coral',
              label: 'Vùng bác bỏ α=5%',
            },
            series: [
              {
                label: 'H0 (N(0,1))',
                color: 'gold',
                dashed: true,
                points: sampleCurve(-3.5, 6.5, 60, (x) => normPdf(x, 0, 1)),
              },
              {
                label: 'H1 (mẫu B)',
                color: passed ? 'teal' : 'violet',
                points: sampleCurve(-3.5, 6.5, 60, (x) => normPdf(x, zObs, 1)),
              },
            ],
            markers: [
              {
                x: 1.96,
                y: Number(normPdf(1.96, 0, 1).toFixed(4)),
                label: 'Ngưỡng z = 1,96',
                color: 'coral',
              },
              {
                x: Number(zObs.toFixed(2)),
                y: 0.3989,
                label: `${passed ? 'Bác bỏ H0' : 'Thiếu lực'} · Lực ${Math.round(power)}%`,
                color: passed ? 'teal' : 'gold',
              },
            ],
          }
        },
      },
      {
        shortTitle: 'Ma trận α/β & Power',
        caption:
          'Thiết kế chuẩn khóa α ở 5% và lực ≥ 80%; nhìn trộm dữ liệu để dừng sớm làm dương tính giả vọt trên 25%.',
        type: 'matrix2x2',
        states: [
          {
            label: 'Kỷ luật chuẩn (Chốt n)',
            config: {
              ariaLabel: 'Ma trận sai lầm loại I, loại II và lực thống kê',
              xAxis: 'Thực tế ngoài thị trường',
              xLow: 'H0 đúng',
              xHigh: 'H1 đúng',
              yAxis: 'Quyết định kiểm định',
              yHigh: 'Bác bỏ H0',
              yLow: 'Giữ H0',
              cells: [
                {
                  title: 'Sai lầm Loại I (α)',
                  value: '5% (Chuẩn)',
                  sub: 'Dương tính giả · Chốt nhầm',
                  color: 'coral',
                },
                {
                  title: 'Lực thống kê (1 − β)',
                  value: '≥ 80%',
                  sub: 'Phát hiện đúng hiệu ứng ≥ MDE',
                  color: 'teal',
                  active: true,
                },
                {
                  title: 'Quyết định đúng (1 − α)',
                  value: '95%',
                  sub: 'Giữ chuẩn cũ khi không hơn',
                  color: 'teal',
                },
                {
                  title: 'Sai lầm Loại II (β)',
                  value: '≤ 20%',
                  sub: 'Âm tính giả do thiếu cỡ mẫu',
                  color: 'gold',
                },
              ],
            },
          },
          {
            label: 'Bẫy nhìn trộm (Peeking)',
            config: {
              ariaLabel: 'Rủi ro dừng sớm đẩy sai lầm loại I vượt 25%',
              xAxis: 'Thực tế ngoài thị trường',
              xLow: 'H0 đúng',
              xHigh: 'H1 đúng',
              yAxis: 'Quyết định kiểm định',
              yHigh: 'Bác bỏ H0',
              yLow: 'Giữ H0',
              cells: [
                {
                  title: 'Sai lầm Loại I (α thực)',
                  value: '> 25–30%!',
                  sub: 'Dừng sớm đẩy dương tính giả',
                  color: 'coral',
                  active: true,
                },
                {
                  title: 'Lực bị méo (1 − β)',
                  value: 'Ảo giác thắng',
                  sub: 'Thổi phồng hiệu ứng quan sát',
                  color: 'gold',
                },
                {
                  title: 'Độ tin cậy 1 − α',
                  value: 'Tụt < 75%',
                  sub: 'Mất chuẩn kiểm soát sai số',
                  color: 'muted',
                },
                {
                  title: 'Sai lầm Loại II (β)',
                  value: 'Bất định',
                  sub: 'Mức MDE không được đảm bảo',
                  color: 'violet',
                },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Máy tính kiểm định Z hai tỷ lệ & MDE',
      formulaIndex: 0,
      inputs: [
        { key: 'p1', label: 'Tỷ lệ nhóm A (p1)', min: 1, max: 20, step: 0.2, value: 5.0, unit: '%' },
        { key: 'p2', label: 'Tỷ lệ nhóm B (p2)', min: 1, max: 20, step: 0.2, value: 6.4, unit: '%' },
        { key: 'n', label: 'Cỡ mẫu mỗi nhóm (n)', min: 500, max: 10000, step: 250, value: 4000, unit: 'người' },
      ],
      compute(v) {
        const p1 = v.p1 / 100
        const p2 = v.p2 / 100
        const n = v.n
        const pPool = (p1 + p2) / 2
        const se0 = Math.sqrt(pPool * (1 - pPool) * (2 / n))
        const diff = p2 - p1
        const z = diff / (se0 || 1e-9)
        const pVal = 2 * (1 - normCdf(Math.abs(z)))
        const seCi = Math.sqrt((p1 * (1 - p1)) / n + (p2 * (1 - p2)) / n)
        const ciLo = (diff - 1.96 * seCi) * 100
        const ciHi = (diff + 1.96 * seCi) * 100
        const mdePct = 2.8 * se0 * 100
        const power = (1 - normCdf(1.96 - Math.abs(z))) * 100
        const sig = Math.abs(z) >= 1.96
        const verdict = sig ? (z > 0 ? 'B thắng (p ≤ 0,05)' : 'A thắng (p ≤ 0,05)') : 'Chưa bác bỏ H0'

        return {
          outputs: [
            { label: 'Thống kê z', value: fmtVi(z, 2), tone: sig ? 'ok' : 'warn' },
            {
              label: 'p-value hai phía',
              value: pVal < 0.0001 ? '< 0,0001' : fmtVi(pVal, 4),
              tone: sig ? 'ok' : 'bad',
            },
            { label: 'Kết luận α = 5%', value: verdict, tone: sig ? (z > 0 ? 'ok' : 'bad') : 'warn' },
            { label: 'MDE (lực 80%)', value: `±${fmtVi(mdePct, 2)}%`, tone: 'accent' },
          ],
          bars: [
            {
              label: '|z| so ngưỡng 1,96',
              value: Math.min(4.5, Math.abs(z)),
              max: 4.5,
              display: `${fmtVi(Math.abs(z), 2)} / 1,96`,
              color: sig ? 'teal' : 'coral',
            },
            {
              label: '|Δp| so với MDE',
              value: Math.min(5, Math.abs(diff * 100)),
              max: Math.max(5, mdePct),
              display: `${fmtVi(Math.abs(diff * 100), 2)}% vs ${fmtVi(mdePct, 2)}%`,
              color: Math.abs(diff * 100) >= mdePct ? 'teal' : 'gold',
            },
            {
              label: 'Lực phát hiện thực',
              value: Math.max(0, Math.min(100, power)),
              max: 100,
              display: `${fmtVi(power, 0)}%`,
              color: power >= 80 ? 'teal' : 'violet',
            },
          ],
          takeaway: sig
            ? `Với **n = ${fmtVi(n, 0)}** mỗi nhóm, **|z| = ${fmtVi(Math.abs(z), 2)} ≥ 1,96** ($p = ${pVal < 0.0001 ? '<0,0001' : fmtVi(pVal, 4)}$) và **CI 95% = [${fmtVi(ciLo, 2)}%; ${fmtVi(ciHi, 2)}%]** không chứa 0.`
            : `Chênh lệch **${fmtVi(diff * 100, 2)} điểm %** mới đạt **|z| = ${fmtVi(Math.abs(z), 2)} < 1,96** ($p = ${fmtVi(pVal, 3)}$), thấp hơn **MDE = ${fmtVi(mdePct, 2)}%** ở lực 80% nên chưa đủ cơ sở bác bỏ $H_0$.`,
        }
      },
    },
    workedChips: [
      { label: 'Cỡ mẫu VinaHome', value: '4.000 / nhóm' },
      { label: 'Chênh chuyển đổi', value: '+1,40% (5% → 6,4%)' },
      { label: 'Kiểm định Z', value: 'z = 2,70 (p = 0,0069)' },
      { label: 'CI 95% · Lãi cận dưới', value: '[+0,38%; +2,42%] · +57,1 tr' },
    ],
    workedVisual: {
      type: 'curves',
      steps: [
        {
          ariaLabel: 'Bước 1: Sai số chuẩn gộp trên phân phối chênh lệch tỷ lệ',
          xMin: -1.5,
          xMax: 3.5,
          yMin: 0,
          yMax: 0.98,
          xLabel: 'Chênh lệch Δp (%) · SE0 = 0,5184%',
          yLabel: 'Mật độ',
          cursorX: 1.4,
          series: [
            {
              label: 'H0 (Δp=0%)',
              color: 'gold',
              dashed: true,
              points: sampleCurve(-1.5, 3.5, 60, (x) => normPdf(x, 0, 0.5184)),
            },
            {
              label: 'H1 (mẫu B)',
              color: 'teal',
              points: sampleCurve(-1.5, 3.5, 60, (x) => normPdf(x, 1.4, 0.5184)),
            },
          ],
          markers: [
            { x: 0, y: 0.7695, label: 'Kỳ vọng H0 = 0%', color: 'gold' },
            { x: 1.4, y: 0.7695, label: 'Mẫu Δp = +1,40%', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 2: So sánh z = 2,70 với ngưỡng bác bỏ 1,96',
          xMin: -1.5,
          xMax: 3.5,
          yMin: 0,
          yMax: 0.98,
          xLabel: 'Chênh lệch Δp (%) · Bác bỏ ≥ +1,02%',
          yLabel: 'Mật độ',
          cursorX: 1.4,
          shade: { fromX: 1.02, toX: 3.5, color: 'coral', label: 'Vùng bác bỏ α=5%' },
          series: [
            {
              label: 'H0 (Δp=0%)',
              color: 'gold',
              dashed: true,
              points: sampleCurve(-1.5, 3.5, 60, (x) => normPdf(x, 0, 0.5184)),
            },
            {
              label: 'H1 (mẫu B)',
              color: 'teal',
              points: sampleCurve(-1.5, 3.5, 60, (x) => normPdf(x, 1.4, 0.5184)),
            },
          ],
          markers: [
            { x: 1.02, y: 0.112, label: 'Ngưỡng 1,02% (z=1,96)', color: 'coral' },
            { x: 1.4, y: 0.7695, label: 'z = 2,70 (p=0,0069)', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 3: Khoảng tin cậy 95% nằm trọn trên 0%',
          xMin: -1.5,
          xMax: 3.5,
          yMin: 0,
          yMax: 0.98,
          xLabel: 'Chênh Δp (%) · Hủy đơn ổn định',
          yLabel: 'Mật độ',
          cursorX: 1.4,
          shade: { fromX: 0.38, toX: 2.42, color: 'teal', label: 'CI 95%: 0,38..2,42' },
          series: [
            {
              label: 'H0 (Δp=0%)',
              color: 'gold',
              dashed: true,
              points: sampleCurve(-1.5, 3.5, 60, (x) => normPdf(x, 0, 0.5184)),
            },
            {
              label: 'H1 (mẫu B)',
              color: 'teal',
              points: sampleCurve(-1.5, 3.5, 60, (x) => normPdf(x, 1.4, 0.5184)),
            },
          ],
          markers: [
            { x: 0, y: 0.7695, label: '0% nằm ngoài CI 95%', color: 'coral' },
            { x: 0.38, y: 0.112, label: 'Cận dưới +0,38%', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 4: Cận dưới CI vẫn vượt xa điểm hòa vốn phí API',
          xMin: -1.5,
          xMax: 3.5,
          yMin: 0,
          yMax: 0.98,
          xLabel: 'Cận dưới +0,38% vượt hòa vốn +0,12%',
          yLabel: 'Mật độ',
          cursorX: 1.4,
          shade: { fromX: 0.38, toX: 2.42, color: 'teal', label: 'Lãi cận dưới +57tr' },
          series: [
            {
              label: 'H0 (Δp=0%)',
              color: 'gold',
              dashed: true,
              points: sampleCurve(-1.5, 3.5, 60, (x) => normPdf(x, 0, 0.5184)),
            },
            {
              label: 'H1 (mẫu B)',
              color: 'teal',
              points: sampleCurve(-1.5, 3.5, 60, (x) => normPdf(x, 1.4, 0.5184)),
            },
          ],
          markers: [
            { x: 0.12, y: 0.75, label: 'Hòa vốn API +0,12%', color: 'gold' },
            { x: 0.38, y: 0.112, label: 'Cận dưới +57,08 tr', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'p = 0,03 ⇒ 97% chắc B tốt hơn A',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'P(dữ liệu ≥ mẫu | H₀ đúng) = 3%',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Xem mỗi ngày, thấy p < 0,05 là chốt',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Dương tính giả vọt >25% nếu nhìn trộm',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'p < 0,01 trên mẫu lớn = đáng triển khai',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cận dưới CI phải lãi ròng sau phí & hủy',
      },
    ],
    miniCaseChips: [
      { label: 'Cỡ mẫu hiện tại', value: '2.000 / nhánh' },
      { label: 'Chênh quan sát', value: '+1,40% (5% → 6,4%)' },
      { label: 'Kiểm định hiện tại', value: 'z = 1,91 (p = 0,056)' },
      { label: 'Cỡ mẫu đủ lực 80%', value: '3.746 / nhánh' },
    ],
  },

  // Bài 26 — Hành vi khách hàng cá nhân và tổ chức
  {
    scenes: [
      {
        shortTitle: 'Hành trình 5 bước B2C',
        caption:
          'Khách hàng neo vào giá tham chiếu ở bước tìm kiếm và chịu nỗi đau phí ẩn nặng gấp đôi mức giảm giá.',
        type: 'pipeline',
        states: [
          {
            label: 'Hành trình & Tâm lý giá',
            config: {
              ariaLabel: 'Năm bước hành trình B2C và tâm lý giá tham chiếu',
              header: '5 bước B2C · Tham gia cao + Khác biệt lớn = Mua phức tạp',
              stages: [
                { label: '1. Nhu cầu', cap: 'Nhận vấn đề', color: 'gold' },
                { label: '2. Tìm kiếm', cap: 'Neo giá đầu', color: 'gold' },
                { label: '3. So sánh', cap: 'Sợ mất 2×', bottleneck: true, wip: 3 },
                { label: '4. Mua', cap: 'Tách quỹ tâm lý', color: 'teal' },
                { label: '5. Hậu mua', cap: 'Giảm bất hòa', color: 'teal' },
              ],
              throughput: 'Sợ mất mát nặng gấp 2× giảm giá',
              throughputTone: 'coral',
            },
          },
          {
            label: 'Mua thói quen vs Phức tạp',
            config: {
              ariaLabel: 'So sánh ma trận Assael mua phức tạp và thói quen',
              header: 'Khách chỉ đổi thói quen khi lợi ích vượt xa chi phí chuyển',
              stages: [
                { label: '1. Nhu cầu', cap: 'Kích hoạt lại', color: 'teal' },
                { label: '2. Tìm kiếm', cap: 'Bỏ qua ngắn', color: 'teal' },
                { label: '3. So sánh', cap: 'Ít cân nhắc', color: 'teal', wip: 1 },
                { label: '4. Mua', cap: 'Lặp trực tiếp', color: 'gold' },
                { label: '5. Hậu mua', cap: 'Củng cố quen', color: 'gold' },
              ],
              throughput: 'Tham gia thấp → mua lặp lại',
              throughputTone: 'teal',
            },
          },
        ],
      },
      {
        shortTitle: '6 vai trò mua B2B',
        caption:
          'Báo giá rẻ vẫn bị loại nếu không đáp ứng quyền phủ quyết SLA của người dùng và bộ phận ảnh hưởng kỹ thuật.',
        type: 'compare',
        states: [
          {
            label: 'Phủ đủ 6 vai trò (kèm SLA)',
            config: {
              ariaLabel: 'Biểu đồ radar 6 vai trò trong trung tâm mua B2B',
              layout: 'radar',
              axes: [
                { label: 'Người dùng', value: 85 },
                { label: 'KT Ảnh hưởng', value: 92 },
                { label: 'Gác cổng', value: 78 },
                { label: 'Mua hàng', value: 82 },
                { label: 'Quyết định', value: 88 },
                { label: 'Ngân sách', value: 80 },
              ],
              compareAxes: [30, 25, 45, 92, 40, 55],
            },
          },
          {
            label: 'Chỉ đàm phán phòng Mua',
            config: {
              ariaLabel: 'Rủi ro bị loại khi chỉ thuyết phục phòng mua hàng',
              layout: 'radar',
              axes: [
                { label: 'Người dùng', value: 30 },
                { label: 'KT Ảnh hưởng', value: 25 },
                { label: 'Gác cổng', value: 45 },
                { label: 'Mua hàng', value: 92 },
                { label: 'Quyết định', value: 40 },
                { label: 'Ngân sách', value: 55 },
              ],
              compareAxes: [85, 92, 78, 82, 88, 80],
            },
          },
        ],
      },
      {
        shortTitle: 'Thác TCO trọn vòng đời',
        caption:
          'Thiệt hại giờ ngừng máy chiết khấu nhanh chóng xóa sạch khoản tiết kiệm giá mua hóa đơn ban đầu.',
        type: 'waterfall',
        states: [
          {
            label: 'NCC Alpha (Giá rẻ · Lỗi SLA)',
            config: {
              ariaLabel: 'Thác nước TCO 3 năm của nhà cung cấp Alpha',
              unit: 'triệu đồng (hiện giá r = 10%)',
              items: [
                { label: 'Giá mua', value: 520, kind: 'start', color: 'gold' },
                { label: 'Triển khai', value: 80, kind: 'delta', color: 'gold' },
                { label: 'PV Bảo trì', value: 149, kind: 'delta', color: 'coral' },
                { label: 'Ngừng máy', value: 448, kind: 'delta', color: 'coral' },
                { label: 'Thu hồi', value: -75, kind: 'delta', color: 'teal' },
                { label: 'TCO Alpha', value: 1122, kind: 'total', color: 'coral' },
              ],
            },
          },
          {
            label: 'NCC Beta (Tại chỗ · Đạt SLA)',
            config: {
              ariaLabel: 'Thác nước TCO 3 năm của nhà cung cấp Beta',
              unit: 'triệu đồng (hiện giá r = 10%)',
              items: [
                { label: 'Giá mua', value: 660, kind: 'start', color: 'gold' },
                { label: 'Triển khai', value: 100, kind: 'delta', color: 'gold' },
                { label: 'PV Bảo trì', value: 174, kind: 'delta', color: 'gold' },
                { label: 'Ngừng máy', value: 149, kind: 'delta', color: 'coral' },
                { label: 'Thu hồi', value: -98, kind: 'delta', color: 'teal' },
                { label: 'TCO Beta', value: 985, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Chiết khấu TCO 3 năm & rủi ro ngừng máy',
      formulaIndex: 0,
      inputs: [
        { key: 'i0', label: 'Vốn mua & lắp đặt (I0)', min: 400, max: 1000, step: 20, value: 760, unit: 'triệu' },
        { key: 'downHours', label: 'Giờ ngừng máy / năm', min: 5, max: 60, step: 5, value: 15, unit: 'giờ' },
        { key: 'r', label: 'Chi phí vốn (r)', min: 5, max: 20, step: 1, value: 10, unit: '%/năm' },
      ],
      compute(v) {
        const rate = v.r / 100
        const pvaf = 1 / (1 + rate) + 1 / (1 + rate) ** 2 + 1 / (1 + rate) ** 3
        const pvEnd = 1 / (1 + rate) ** 3
        const pvMaint = 70 * pvaf
        const dtAnnual = v.downHours * 4 // 4 triệu/giờ như MediViet
        const pvDown = dtAnnual * pvaf
        const pvSalvage = 130 * pvEnd
        const tco = v.i0 + pvMaint + pvDown - pvSalvage
        const alphaRef = 1121.71
        const diff = tco - alphaRef
        const slaOk = v.downHours <= 36 // <= 3 sự cố x 12 giờ = 36 giờ/năm

        return {
          outputs: [
            { label: 'TCO hiện giá 3 năm', value: `${fmtVi(tco, 1)} tr`, tone: tco < alphaRef ? 'ok' : 'bad' },
            { label: 'PV Ngừng máy', value: `${fmtVi(pvDown, 1)} tr`, tone: pvDown < 200 ? 'ok' : 'warn' },
            {
              label: 'So với Alpha (1.121,7)',
              value: `${diff >= 0 ? '+' : '−'}${fmtVi(Math.abs(diff), 1)} tr`,
              tone: diff <= 0 ? 'ok' : 'bad',
            },
            { label: 'Chuẩn SLA ≤ 36h/năm', value: slaOk ? 'Đạt chuẩn' : 'Vượt trần', tone: slaOk ? 'ok' : 'bad' },
          ],
          bars: [
            {
              label: 'Vốn ban đầu (I0)',
              value: v.i0,
              max: 1600,
              display: `${fmtVi(v.i0, 0)} tr`,
              color: 'gold',
            },
            {
              label: 'PV Bảo trì & Thu hồi ròng',
              value: Math.max(0, pvMaint - pvSalvage),
              max: 1600,
              display: `${fmtVi(pvMaint - pvSalvage, 1)} tr`,
              color: 'violet',
            },
            {
              label: 'PV Thiệt hại ngừng máy',
              value: pvDown,
              max: 1600,
              display: `${fmtVi(pvDown, 1)} tr`,
              color: 'coral',
            },
          ],
          takeaway:
            diff <= 0
              ? `Tổng TCO đạt **${fmtVi(tco, 1)} triệu**, rẻ hơn Alpha **${fmtVi(Math.abs(diff), 1)} triệu** nhờ khống chế tổn thất ngừng máy ở **${fmtVi(pvDown, 1)} triệu**.`
              : `Giờ ngừng máy cao đẩy **PV ngừng máy lên ${fmtVi(pvDown, 1)} triệu**, làm tổng TCO đạt **${fmtVi(tco, 1)} triệu** (đắt hơn Alpha ${fmtVi(diff, 1)} triệu).`,
        }
      },
    },
    workedChips: [
      { label: 'Trần SLA MediViet', value: '≤ 12 giờ/sự cố' },
      { label: 'Hệ số PVAF (10%, 3y)', value: '2,4869' },
      { label: 'TCO Alpha (vi phạm SLA)', value: '1.121,71 triệu' },
      { label: 'TCO Beta (tiết kiệm ròng)', value: '985,62 triệu (−136,1 tr)' },
    ],
    workedVisual: {
      type: 'waterfall',
      steps: [
        {
          ariaLabel: 'Bước 1: Thiệt hại ngừng máy hằng năm của Alpha và Beta',
          unit: 'triệu đồng/năm',
          items: [
            { label: 'BT Alpha', value: 60, kind: 'start', color: 'gold' },
            { label: 'Ngừng Alpha', value: 180, kind: 'delta', color: 'coral' },
            { label: 'Chi/năm A', value: 240, kind: 'total', color: 'coral' },
            { label: 'BT Beta', value: 70, kind: 'start', color: 'gold' },
            { label: 'Ngừng Beta', value: 60, kind: 'delta', color: 'teal' },
            { label: 'Chi/năm B', value: 130, kind: 'total', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Chiết khấu 180 triệu/năm ngừng máy của Alpha về hiện giá',
          unit: 'triệu đồng (r = 10%/năm)',
          items: [
            { label: 'PV Năm 1', value: 163.64, kind: 'start', color: 'coral' },
            { label: 'PV Năm 2', value: 148.76, kind: 'delta', color: 'coral' },
            { label: 'PV Năm 3', value: 135.24, kind: 'delta', color: 'coral' },
            { label: 'PV Ngừng A', value: 447.63, kind: 'total', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 3: Tổng hợp TCO chiết khấu 3 năm của NCC Beta',
          unit: 'triệu đồng (hiện giá)',
          items: [
            { label: 'Vốn I0 Beta', value: 760, kind: 'start', color: 'gold' },
            { label: 'PV Bảo trì', value: 174.08, kind: 'delta', color: 'gold' },
            { label: 'PV Ngừng B', value: 149.21, kind: 'delta', color: 'coral' },
            { label: 'PV Thu hồi', value: -97.67, kind: 'delta', color: 'teal' },
            { label: 'TCO Beta', value: 985.62, kind: 'total', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Giá thấp nhất thắng ở phòng mua',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Ngừng 15h > trần 12h ⇒ bị kỹ thuật loại',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Alpha rẻ hơn 160 tr lúc mua máy',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'TCO Beta rẻ hơn 136,1 tr sau 3 năm',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Cộng thẳng 3 năm không cần chiết khấu',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '100 tr thu năm 3 chỉ đáng 75,1 tr hôm nay',
      },
    ],
    miniCaseChips: [
      { label: 'Trần SLA kho NovaTech', value: '≤ 8 giờ/sự cố' },
      { label: 'PVAF (10%, 2 năm)', value: '1,7355' },
      { label: 'TCO Gói X (10h · loại)', value: '396,20 triệu' },
      { label: 'TCO Gói Y (4h · chọn)', value: '382,40 triệu' },
    ],
  },

  // Bài 27 — Phân khúc, lựa chọn và định vị
  {
    scenes: [
      {
        shortTitle: '5 tiêu chí phân khúc',
        caption:
          'Phân khúc chỉ có giá trị khi năm tiêu chí khả thi đều đạt ngưỡng, đặc biệt là phản ứng khác biệt với giá.',
        type: 'compare',
        states: [
          {
            label: 'Nhóm Công sở (Đạt 5/5)',
            config: {
              ariaLabel: 'Đánh giá năm tiêu chí phân khúc mục tiêu',
              layout: 'bars',
              max: 10,
              threshold: { value: 6, label: 'Ngưỡng khả thi 6/10' },
              items: [
                { label: 'Đo lường được', value: 9.0, display: '9,0 / 10', color: 'teal' },
                { label: 'Tiếp cận được', value: 8.5, display: '8,5 / 10', color: 'teal' },
                { label: 'Đủ lớn sinh lời', value: 8.0, display: '8,0 / 10', color: 'gold' },
                { label: 'Phản ứng khác biệt', value: 9.0, display: '9,0 / 10', color: 'teal' },
                { label: 'Khớp năng lực', value: 8.5, display: '8,5 / 10', color: 'teal' },
              ],
            },
          },
          {
            label: 'Nhân khẩu học hình thức',
            config: {
              ariaLabel: 'Cảnh báo phân khúc nhân khẩu học có phản ứng giống nhau',
              layout: 'bars',
              max: 10,
              threshold: { value: 6, label: 'Ngưỡng khả thi 6/10' },
              items: [
                { label: 'Đo lường được', value: 8.0, display: '8,0 / 10', color: 'gold' },
                { label: 'Tiếp cận được', value: 6.5, display: '6,5 / 10', color: 'gold' },
                { label: 'Đủ lớn sinh lời', value: 7.0, display: '7,0 / 10', color: 'gold' },
                { label: 'Phản ứng khác biệt', value: 2.5, display: '2,5 / 10!', color: 'coral' },
                { label: 'Khớp năng lực', value: 5.0, display: '5,0 / 10', color: 'coral' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Phễu thị trường TAM–SAM–SOM',
        caption:
          'Mục tiêu từ trên xuống dễ ảo tưởng; chỉ phễu kênh và trần công suất từ dưới lên mới xác định SOM thật.',
        type: 'compare',
        states: [
          {
            label: 'Chuẩn Bottom-up (Trần công suất)',
            config: {
              ariaLabel: 'Phễu đồng tâm TAM SAM SOM chuẩn bottom-up tại LinguaPro',
              layout: 'concentric',
              rings: [
                { label: 'TAM · Học trực tuyến', value: '6.000 tỷ đ/năm', color: 'violet' },
                { label: 'SAM · Tiếng Anh công sở', value: '1.500 tỷ đ (25% TAM)', color: 'gold' },
                { label: 'SOM · Chặn trần 4.000 HV', value: 'min(27; 24) = 24 tỷ đ', color: 'teal' },
              ],
            },
          },
          {
            label: 'Bẫy Top-down (Đếm % SAM)',
            config: {
              ariaLabel: 'Nguy cơ đặt mục tiêu phần trăm SAM vượt quá công suất thực',
              layout: 'concentric',
              rings: [
                { label: 'TAM · Học trực tuyến', value: '6.000 tỷ đ/năm', color: 'violet' },
                { label: 'SAM · Tiếng Anh công sở', value: '1.500 tỷ đ (25% TAM)', color: 'gold' },
                { label: 'Mục tiêu 4% SAM (Ảo)', value: '60 tỷ đ (Vượt 2,5× trần)', color: 'coral' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Bản đồ nhận thức 2×2',
        caption:
          'Định vị sắc bén dồn lực vào khoảng trống giá trị cốt lõi thay vì ôm đồm ưu điểm mâu thuẫn nhau.',
        type: 'matrix2x2',
        states: [
          {
            label: 'Khoảng trống định vị',
            config: {
              ariaLabel: 'Bản đồ nhận thức thương hiệu 2 trục của LinguaPro',
              xAxis: 'Độ sát tình huống công việc',
              xLow: 'Tổng quát',
              xHigh: 'Sát công việc',
              yAxis: 'Tính linh hoạt lịch học',
              yHigh: 'Linh hoạt',
              yLow: 'Cố định',
              cells: [
                {
                  title: 'App Đại trà A',
                  value: '6,00 điểm',
                  sub: 'Linh hoạt 9,0 · Sát việc 4,5',
                  color: 'gold',
                },
                {
                  title: 'LinguaPro (Khoảng trống)',
                  value: '8,00 điểm',
                  sub: 'Sát việc 8,5 · Linh hoạt 8,0',
                  color: 'teal',
                  active: true,
                },
                {
                  title: 'Vùng định vị mờ nhạt',
                  value: 'Thiếu POD',
                  sub: 'Không có lợi thế cạnh tranh',
                  color: 'coral',
                },
                {
                  title: 'Trung tâm truyền thống B',
                  value: '6,08 điểm',
                  sub: 'Sát việc 7,5 · Linh hoạt 3,5',
                  color: 'violet',
                },
              ],
            },
          },
          {
            label: 'Cân bằng POP & POD',
            config: {
              ariaLabel: 'Điểm tương đồng POP và điểm khác biệt POD',
              xAxis: 'Độ sát tình huống công việc',
              xLow: 'Tổng quát',
              xHigh: 'Sát công việc',
              yAxis: 'Tính linh hoạt lịch học',
              yHigh: 'Linh hoạt',
              yLow: 'Cố định',
              cells: [
                {
                  title: 'Đạt POP (Điểm tương đồng)',
                  value: 'Đủ chuẩn ngành',
                  sub: 'App dễ dùng, chi phí hợp lý',
                  color: 'gold',
                },
                {
                  title: 'Khóa 1–2 POD sắc bén',
                  value: '65% trọng số lõi',
                  sub: 'Công việc + 15′ + Báo cáo NS',
                  color: 'teal',
                  active: true,
                },
                {
                  title: 'Bẫy ôm đồm mọi cực',
                  value: 'Mất niềm tin',
                  sub: 'Vừa rẻ nhất vừa kèm riêng 1-1',
                  color: 'coral',
                },
                {
                  title: 'Thiệt điểm linh hoạt',
                  value: 'Giảm 25% trọng số',
                  sub: 'Khách công sở khó học cố định',
                  color: 'violet',
                },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Đối chiếu SOM từ dưới lên (Bottom-up)',
      formulaIndex: 0,
      inputs: [
        { key: 'reach', label: 'Tiếp cận kênh (nghìn lượt)', min: 50, max: 400, step: 10, value: 180, unit: 'nghìn' },
        { key: 'cr', label: 'Tỷ lệ chuyển đổi (CR)', min: 1.0, max: 5.0, step: 0.2, value: 2.5, unit: '%' },
        { key: 'qmax', label: 'Trần công suất (Q max)', min: 1500, max: 8000, step: 250, value: 4000, unit: 'HV' },
      ],
      compute(v) {
        const custDemand = v.reach * 1000 * (v.cr / 100)
        const demandRev = (custDemand * 6) / 1000 // 6 triệu/HV/năm -> tỷ đồng
        const capRev = (v.qmax * 6) / 1000
        const som = Math.min(demandRev, capRev)
        const samPct = (som / 1500) * 100
        const capBound = capRev < demandRev

        return {
          outputs: [
            { label: 'SOM khả thi', value: `${fmtVi(som, 1)} tỷ`, tone: 'ok' },
            { label: 'Cầu theo phễu kênh', value: `${fmtVi(demandRev, 1)} tỷ`, tone: capBound ? 'warn' : 'accent' },
            { label: 'Trần công suất', value: `${fmtVi(capRev, 1)} tỷ`, tone: capBound ? 'bad' : 'ok' },
            { label: 'Thị phần thực / SAM', value: `${fmtVi(samPct, 2)}%`, tone: 'accent' },
          ],
          bars: [
            {
              label: 'Cầu từ phễu kênh',
              value: demandRev,
              max: 72,
              display: `${fmtVi(demandRev, 1)} tỷ`,
              color: capBound ? 'gold' : 'teal',
            },
            {
              label: 'Trần công suất giảng viên',
              value: capRev,
              max: 72,
              display: `${fmtVi(capRev, 1)} tỷ`,
              color: capBound ? 'coral' : 'gold',
            },
            {
              label: 'SOM (min hai giới hạn)',
              value: som,
              max: 72,
              display: `${fmtVi(som, 1)} tỷ`,
              color: 'teal',
            },
          ],
          takeaway: capBound
            ? `**Trần công suất ${fmtVi(v.qmax, 0)} HV** chặn SOM còn **${fmtVi(som, 1)} tỷ** (${fmtVi(samPct, 2)}% SAM), thấp hơn cầu phễu ${fmtVi(demandRev, 1)} tỷ.`
            : `**Phễu tiếp cận kênh** đang là điểm chặn ở **${fmtVi(som, 1)} tỷ** (${fmtVi(samPct, 2)}% SAM), dưới trần công suất ${fmtVi(capRev, 1)} tỷ.`,
        }
      },
    },
    workedChips: [
      { label: 'TAM / SAM', value: '6.000 / 1.500 tỷ' },
      { label: 'Cầu theo phễu', value: '27 tỷ (4.500 HV)' },
      { label: 'Trần công suất (SOM)', value: '24 tỷ (4.000 HV)' },
      { label: 'Điểm nhận thức Sj', value: '8,00 / 10 (Dẫn đầu)' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1: Đối chiếu TAM, SAM và SOM từ dưới lên tại LinguaPro',
          layout: 'concentric',
          rings: [
            { label: 'TAM · Học trực tuyến', value: '6.000 tỷ đ/năm', color: 'violet' },
            { label: 'SAM · Công sở (25%)', value: '1.500 tỷ đ/năm', color: 'gold' },
            { label: 'Mục tiêu 4% SAM (Cũ)', value: '60 tỷ (Không khả thi)', color: 'coral' },
            { label: 'SOM chuẩn = min(27; 24)', value: '24 tỷ (Trần 4.000 HV)', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Trọng số khảo sát 400 khách hàng mục tiêu',
          layout: 'bars',
          max: 50,
          items: [
            { label: 'Tình huống công việc', value: 40, display: '40% (w1)', color: 'teal' },
            { label: 'Linh hoạt 15 phút', value: 25, display: '25% (w2)', color: 'teal' },
            { label: 'Báo cáo nhân sự', value: 20, display: '20% (w3)', color: 'gold' },
            { label: 'Chi phí hợp lý', value: 15, display: '15% (w4)', color: 'violet' },
          ],
        },
        {
          ariaLabel: 'Bước 3: Điểm nhận thức tổng hợp Sj so với đối thủ',
          layout: 'bars',
          max: 10,
          threshold: { value: 6.08, label: 'Đối thủ cao (6,08)' },
          items: [
            { label: 'LinguaPro', value: 8.0, display: '8,00 điểm', color: 'teal' },
            { label: 'Trung tâm B', value: 6.08, display: '6,08 điểm', color: 'gold' },
            { label: 'App Đại trà A', value: 6.0, display: '6,00 điểm', color: 'coral' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ cần chiếm 1–4% SAM = 60 tỷ',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chặn phễu & công suất ⇒ SOM 24 tỷ',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Phân khúc theo tuổi & vùng địa lý',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Gom nhóm theo lợi ích & độ nhạy giá',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Quảng cáo vừa rẻ nhất vừa cao cấp nhất',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Đủ POP + bảo vệ 1–2 POD sắc nét',
      },
    ],
    miniCaseChips: [
      { label: 'TAM / SAM AnLành', value: '20.000 / 2.000 tỷ' },
      { label: 'Sức phủ 250 nhà thuốc', value: '18,0 tỷ (60k chai)' },
      { label: 'Trần dây chuyền', value: '16,5 tỷ (55k chai)' },
      { label: 'SOM khả thi', value: '16,5 tỷ (0,825% SAM)' },
    ],
  },

  // Bài 28 — Sản phẩm, thương hiệu và dịch vụ
  {
    scenes: [
      {
        shortTitle: 'Ba tầng sản phẩm',
        caption:
          'Khách mua trọn gói từ lợi ích lõi tới bảo hành bổ sung; mở rộng quá xa làm mờ lời hứa thương hiệu gốc.',
        type: 'compare',
        states: [
          {
            label: 'Cấu trúc 3 tầng sản phẩm',
            config: {
              ariaLabel: 'Ba tầng sản phẩm đồng tâm từ lõi đến bổ sung',
              layout: 'concentric',
              rings: [
                { label: 'Tầng 3 · Phần bổ sung', value: 'Lắp đặt, bảo hành, đổi', color: 'violet' },
                { label: 'Tầng 2 · Sản phẩm thực', value: 'Chất lượng, bao bì, hiệu', color: 'gold' },
                { label: 'Tầng 1 · Lợi ích lõi', value: 'Giải quyết nhu cầu gốc', color: 'teal' },
              ],
            },
          },
          {
            label: 'Rủi ro mở rộng thương hiệu',
            config: {
              ariaLabel: 'Tác động khi mở rộng biến thể và hạng mục không tương thích',
              layout: 'concentric',
              rings: [
                { label: 'Hạng mục xa lõi (Rủi ro)', value: 'Làm nhòa uy tín gốc', color: 'coral' },
                { label: 'Biến thể quá gần nhau', value: 'Gây tự ăn thịt doanh số', color: 'gold' },
                { label: 'Lõi thương hiệu (Equity)', value: 'Giữ biên giá, giảm KM', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Thác tự ăn thịt SP',
        caption:
          'Đóng góp tăng thêm thực tế bằng lãi sản phẩm mới trừ phần mất từ món cũ bị thay thế và phí ra mắt.',
        type: 'waterfall',
        slider: {
          label: 'Tỷ lệ tự ăn thịt (Q mất / Q mới)',
          min: 0,
          max: 85,
          step: 5,
          value: 30,
          unit: '%',
        },
        build(cannPct) {
          // NutriVita Không Đường (50.000 hộp mới, cm mới = 13k => 650tr, cm cũ = 14k, F = 120tr)
          const qLostK = 50 * (cannPct / 100)
          const lostOld = qLostK * 14
          const netCm = 650 - lostOld - 120
          return {
            ariaLabel: 'Thác nước tự ăn thịt danh mục khi tung sản phẩm mới',
            unit: 'triệu đồng (Q mới = 50.000 hộp)',
            items: [
              { label: 'Gộp SP mới', value: 650, kind: 'start', color: 'teal' },
              { label: 'Mất món cũ', value: -lostOld, kind: 'delta', color: 'coral' },
              { label: 'Phí ra mắt', value: -120, kind: 'delta', color: 'gold' },
              { label: 'ΔCM danh mục', value: netCm, kind: 'total' },
            ],
          }
        },
      },
      {
        shortTitle: 'Bản vẽ Service Blueprint',
        caption:
          'Tách rõ tuyến đầu và hậu trường qua đường ranh giới tầm nhìn để tìm đúng điểm nghẽn làm khách chờ lâu.',
        type: 'pipeline',
        states: [
          {
            label: 'Tuyến đầu ↔ Hậu trường',
            config: {
              ariaLabel: 'Bản thiết kế dịch vụ Service Blueprint tách tuyến đầu và hậu trường',
              header: '7Ps: Thêm Con người, Quy trình & Bằng chứng hữu hình',
              stages: [
                { label: '1. Khách hàng', cap: 'Đặt & dùng DV', color: 'gold' },
                { label: '2. Tuyến đầu', cap: 'Frontstage gặp', color: 'teal' },
                { label: '3. Hậu trường', cap: 'Backstage xử lý', color: 'violet', wip: 2 },
                { label: '4. Hỗ trợ', cap: 'Kho & hệ thống', color: 'teal' },
              ],
              throughput: 'Tầm nhìn tách Front & Backstage',
              throughputTone: 'teal',
            },
          },
          {
            label: 'Điểm gãy ẩn ở Hậu trường',
            config: {
              ariaLabel: 'Độ trễ ở tầng hậu trường phá vỡ trải nghiệm tuyến đầu',
              header: 'Nhân viên tuyến đầu niềm nở vẫn thất bại nếu hậu trường tắc',
              stages: [
                { label: '1. Khách hàng', cap: 'Chờ đợi kéo dài', color: 'coral' },
                { label: '2. Tuyến đầu', cap: 'Xin lỗi khách', color: 'gold' },
                { label: '3. Hậu trường', cap: 'Hậu trường tắc', bottleneck: true, wip: 7 },
                { label: '4. Hỗ trợ', cap: 'Dữ liệu rời rạc', color: 'coral' },
              ],
              throughput: 'Gỡ nghẽn từ tầng hậu trường',
              throughputTone: 'coral',
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Đóng góp ròng danh mục & ngưỡng tự ăn thịt',
      formulaIndex: 0,
      inputs: [
        { key: 'cmNew', label: 'Đóng góp SP mới (cm mới)', min: 8, max: 20, step: 1, value: 13, unit: 'nghìn' },
        { key: 'cannPct', label: 'Tỷ lệ tự ăn thịt', min: 0, max: 90, step: 5, value: 30, unit: '%' },
        { key: 'fLaunch', label: 'Phí ra mắt (F ra mắt)', min: 0, max: 300, step: 20, value: 120, unit: 'triệu' },
      ],
      compute(v) {
        const qNewK = 50 // 50 nghìn hộp (NutriVita)
        const cmOld = 14 // 14 nghìn/hộp
        const grossNew = qNewK * v.cmNew
        const lostOld = qNewK * (v.cannPct / 100) * cmOld
        const netCm = grossNew - lostOld - v.fLaunch
        const maxCann = Math.max(0, (v.cmNew / cmOld - v.fLaunch / (qNewK * cmOld)) * 100)
        const ok = netCm > 0

        return {
          outputs: [
            { label: 'Gộp SP mới', value: `${fmtVi(grossNew, 0)} tr`, tone: 'accent' },
            { label: 'Mất từ món cũ', value: `−${fmtVi(lostOld, 0)} tr`, tone: lostOld > 350 ? 'bad' : 'warn' },
            {
              label: 'Đóng góp ròng (ΔCM)',
              value: `${netCm >= 0 ? '+' : '−'}${fmtVi(Math.abs(netCm), 0)} tr`,
              tone: ok ? 'ok' : 'bad',
            },
            { label: 'Ngưỡng ăn thịt tối đa', value: `${fmtVi(maxCann, 1)}%`, tone: v.cannPct <= maxCann ? 'ok' : 'bad' },
          ],
          bars: [
            {
              label: 'Đóng góp gộp SP mới',
              value: grossNew,
              max: 1000,
              display: `+${fmtVi(grossNew, 0)} tr`,
              color: 'teal',
            },
            {
              label: 'Mất cũ + Phí ra mắt',
              value: lostOld + v.fLaunch,
              max: 1000,
              display: `−${fmtVi(lostOld + v.fLaunch, 0)} tr`,
              color: 'coral',
            },
            {
              label: 'Tỷ lệ ăn thịt vs Ngưỡng',
              value: v.cannPct,
              max: 100,
              display: `${fmtVi(v.cannPct, 0)}% / ${fmtVi(maxCann, 1)}%`,
              color: v.cannPct <= maxCann ? 'gold' : 'coral',
            },
          ],
          takeaway: ok
            ? `Tỷ lệ chuyển dịch **${fmtVi(v.cannPct, 0)}% ≤ ngưỡng hòa vốn ${fmtVi(maxCann, 1)}%** giúp danh mục lãi ròng **+${fmtVi(netCm, 0)} triệu đồng**.`
            : `Tỷ lệ tự ăn thịt **${fmtVi(v.cannPct, 0)}% vượt trần ${fmtVi(maxCann, 1)}%**, khiến danh mục lỗ ròng **−${fmtVi(Math.abs(netCm), 0)} triệu đồng** dù bán hết 50.000 hộp mới.`,
        }
      },
    },
    workedChips: [
      { label: 'Sản lượng mới', value: '50.000 hộp' },
      { label: 'cm cũ · Phí ra mắt', value: '14k/hộp · 120 triệu' },
      { label: 'PA 1 Đại trà (60%)', value: 'ΔCM = +10 triệu' },
      { label: 'PA 2 Thể thao (30%)', value: 'ΔCM = +320 triệu' },
    ],
    workedVisual: {
      type: 'waterfall',
      steps: [
        {
          ariaLabel: 'Bước 1: Đóng góp gộp sản phẩm mới của PA1 và PA2',
          unit: 'triệu đồng',
          items: [
            { label: 'PA1 Gộp mới', value: 550, kind: 'start', color: 'gold' },
            { label: 'PA2 Gộp mới', value: 650, kind: 'start', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Trừ phần đóng góp cũ bị tự ăn thịt',
          unit: 'triệu đồng',
          items: [
            { label: 'PA1 Gộp', value: 550, kind: 'start', color: 'gold' },
            { label: 'PA1 Mất cũ', value: -420, kind: 'delta', color: 'coral' },
            { label: 'PA1 Còn lại', value: 130, kind: 'total', color: 'gold' },
            { label: 'PA2 Gộp', value: 650, kind: 'start', color: 'teal' },
            { label: 'PA2 Mất cũ', value: -210, kind: 'delta', color: 'coral' },
            { label: 'PA2 Còn lại', value: 440, kind: 'total', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 3: Trừ phí ra mắt 120 triệu ra đóng góp ròng ΔCM',
          unit: 'triệu đồng',
          items: [
            { label: 'PA1 Sau mất', value: 130, kind: 'start', color: 'gold' },
            { label: 'PA1 Phí', value: -120, kind: 'delta', color: 'coral' },
            { label: 'PA1 ΔCM', value: 10, kind: 'total', color: 'gold' },
            { label: 'PA2 Sau mất', value: 440, kind: 'start', color: 'teal' },
            { label: 'PA2 Phí', value: -120, kind: 'delta', color: 'coral' },
            { label: 'PA2 ΔCM', value: 320, kind: 'total', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Doanh số SP mới cao = thành công',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Đo ΔCM toàn danh mục sau tự ăn thịt',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Gắn tên nổi tiếng bán mọi món khác loại',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Thiếu tương đồng làm nhòa thương hiệu gốc',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ rèn nhân viên quầy tiếp khách',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Độ trễ thường phát sinh ở hậu trường',
      },
    ],
    miniCaseChips: [
      { label: 'Bản Lite (1.000 máy)', value: '1.200 tr đóng góp' },
      { label: 'Mất từ Pro (50%)', value: '−1.000 tr (500 máy)' },
      { label: 'Phí ra mắt · Trần ăn thịt', value: '300 tr · Tối đa 45%' },
      { label: 'Đóng góp ròng ΔCM', value: '−100 triệu đồng' },
    ],
  },

  // Bài 29 — Định giá và độ co giãn
  {
    scenes: [
      {
        shortTitle: 'Bẫy Markup vs Margin',
        caption:
          'Cộng lãi trên vốn (Markup) luôn lớn hơn biên gộp trên giá bán (GM); giảm giá bằng Markup sẽ gây lỗ.',
        type: 'compare',
        states: [
          {
            label: 'Giá vốn 100 · Cộng lời 25%',
            config: {
              ariaLabel: 'So sánh Markup 25% và Gross Margin 20% trên giá 125',
              layout: 'bars',
              max: 30,
              threshold: { value: 20, label: 'Trần hòa vốn GM 20%' },
              items: [
                { label: 'Markup (P−C)/C', value: 25, display: '25,0%', color: 'gold' },
                { label: 'Gross Margin (P−C)/P', value: 20, display: '20,0%', color: 'teal' },
                { label: 'Giảm 20% (còn 100)', value: 20, display: 'Lãi = 0!', color: 'coral' },
                { label: 'Giảm 25% (còn 93,8)', value: 25, display: 'Lỗ 6,25đ!', color: 'coral' },
              ],
            },
          },
          {
            label: 'PharmWell (240k → 400k)',
            config: {
              ariaLabel: 'Đối chiếu Markup 66,7% và Gross Margin 40% tại PharmWell',
              layout: 'bars',
              max: 80,
              threshold: { value: 40, label: 'Trần hòa vốn GM 40%' },
              items: [
                { label: 'Markup (160/240)', value: 66.7, display: '66,7%', color: 'gold' },
                { label: 'Biên gộp (160/400)', value: 40, display: '40,0%', color: 'teal' },
                { label: 'Giảm 10% (còn 360k)', value: 33.3, display: 'GM tụt 33,3%', color: 'coral' },
                { label: 'Tăng 10% (lên 440k)', value: 45.45, display: 'GM lên 45,5%', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Đỉnh Doanh thu vs Lerner',
        caption:
          'Đỉnh doanh thu nằm ở giá thấp hơn đỉnh đóng góp; quy tắc Lerner tối ưu lợi nhuận tại (P*−MC)/P* = −1/Ed.',
        type: 'curves',
        slider: {
          label: 'Đơn giá bán P',
          min: 260,
          max: 560,
          step: 10,
          value: 440,
          unit: 'nghìn',
        },
        build(p) {
          // PharmWell: Q(P) = 6400 - 10P, MC = 240 nghìn
          const rev = (x) => (x * Math.max(0, 6400 - 10 * x)) / 1000
          const cm = (x) => ((x - 240) * Math.max(0, 6400 - 10 * x)) / 1000
          const curQ = Math.max(0, 6400 - 10 * p)
          const ed = (-10 * p) / (curQ || 1)
          const gm = ((p - 240) / p) * 100
          const atPeak = p === 440

          return {
            ariaLabel: 'Đường doanh thu và tổng đóng góp theo giá bán PharmWell',
            xMin: 260,
            xMax: 560,
            yMin: 0,
            yMax: 1180,
            xLabel: `Giá P = ${fmtVi(p, 0)}k · Ed = ${fmtVi(ed, 2)} · GM = ${fmtVi(gm, 1)}%`,
            yLabel: 'Triệu đồng/tháng',
            cursorX: p,
            shade: {
              fromX: 320,
              toX: 440,
              color: 'violet',
              label: 'Vùng tách R ≠ CM',
            },
            series: [
              {
                label: 'Doanh thu',
                color: 'gold',
                points: sampleCurve(260, 560, 30, rev),
              },
              {
                label: 'Tổng đóng góp',
                color: 'teal',
                points: sampleCurve(260, 560, 30, cm),
              },
            ],
            markers: [
              { x: 320, y: 1024, label: 'Đỉnh Doanh thu (320k)', color: 'gold' },
              {
                x: 440,
                y: 400,
                label: atPeak ? 'Đỉnh Lerner P*=440k!' : 'Lerner P*=440k',
                color: 'teal',
              },
            ],
          }
        },
      },
      {
        shortTitle: 'Hòa vốn khi giảm giá',
        caption:
          'Giảm giá cắt biên ngay trên từng đơn cũ, nên cần mức tăng sản lượng vượt %ΔQ hòa vốn mới có lãi.',
        type: 'waterfall',
        states: [
          {
            label: 'Giảm 10% (400 → 360k · Lỗ −48 tr)',
            config: {
              ariaLabel: 'Tác động giảm giá xuống 360 nghìn đến tổng đóng góp',
              unit: 'triệu đồng/tháng',
              items: [
                { label: 'CM ban đầu', value: 384, kind: 'start', color: 'gold' },
                { label: 'Mất biên', value: -96, kind: 'delta', color: 'coral' },
                { label: 'Thêm +400 hộp', value: 48, kind: 'delta', color: 'teal' },
                { label: 'CM mới (−48)', value: 336, kind: 'total', color: 'coral' },
              ],
            },
          },
          {
            label: 'Tăng 10% (400 → 440k · Đạt 400 tr)',
            config: {
              ariaLabel: 'Tác động tăng giá lên 440 nghìn đạt đỉnh Lerner',
              unit: 'triệu đồng/tháng',
              items: [
                { label: 'CM ban đầu', value: 384, kind: 'start', color: 'gold' },
                { label: 'Tăng biên', value: 80, kind: 'delta', color: 'teal' },
                { label: 'Mất 400 hộp', value: -64, kind: 'delta', color: 'coral' },
                { label: 'CM mới (+16)', value: 400, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Sản lượng hòa vốn %ΔQ_BE khi thay đổi giá',
      formulaIndex: 2,
      inputs: [
        { key: 'gm0', label: 'Biên gộp ban đầu (GM0)', min: 20, max: 65, step: 5, value: 40, unit: '%' },
        { key: 'dpPct', label: 'Thay đổi giá (ΔP%)', min: -15, max: 20, step: 1, value: -10, unit: '%' },
        { key: 'dqPct', label: 'Thay đổi lượng dự kiến', min: -30, max: 60, step: 2, value: 16, unit: '%' },
      ],
      compute(v) {
        const gm0 = v.gm0
        const dp = v.dpPct
        const dq = v.dqPct
        const gmNew = ((gm0 + dp) / (100 + dp)) * 100
        const bePct = (-dp / (gm0 + dp)) * 100
        const profitChgPct = (((gm0 + dp) * (100 + dq)) / (gm0 * 100) - 1) * 100
        const ok = profitChgPct >= 0
        const edImplied = dp !== 0 ? dq / dp : 0

        return {
          outputs: [
            { label: 'Biên gộp mới (GM1)', value: `${fmtVi(gmNew, 1)}%`, tone: gmNew >= gm0 ? 'ok' : 'warn' },
            {
              label: 'Ngưỡng hòa vốn %ΔQ_BE',
              value: `${bePct >= 0 ? '+' : ''}${fmtVi(bePct, 1)}%`,
              tone: 'accent',
            },
            {
              label: 'Đổi tổng đóng góp',
              value: `${profitChgPct >= 0 ? '+' : ''}${fmtVi(profitChgPct, 1)}%`,
              tone: ok ? 'ok' : 'bad',
            },
            {
              label: 'Co giãn hàm ý (Ed)',
              value: dp === 0 ? '—' : fmtVi(edImplied, 2),
              tone: 'accent',
            },
          ],
          bars: [
            {
              label: 'Dự kiến %ΔQ',
              value: Math.max(0, dq + 30),
              max: 90,
              display: `${dq >= 0 ? '+' : ''}${fmtVi(dq, 0)}%`,
              color: dq >= bePct ? 'teal' : 'coral',
            },
            {
              label: 'Ngưỡng hòa vốn %ΔQ_BE',
              value: Math.max(0, Math.min(90, bePct + 30)),
              max: 90,
              display: `${bePct >= 0 ? '+' : ''}${fmtVi(bePct, 1)}%`,
              color: 'gold',
            },
            {
              label: 'Biên gộp mới GM1',
              value: Math.max(0, gmNew),
              max: 80,
              display: `${fmtVi(gmNew, 1)}%`,
              color: 'violet',
            },
          ],
          takeaway:
            dp <= 0
              ? `Giảm giá **${fmtVi(Math.abs(dp), 0)}%** cần tăng ít nhất **+${fmtVi(bePct, 1)}%** sản lượng mới hòa vốn; mức tăng dự kiến **${dq >= 0 ? '+' : ''}${fmtVi(dq, 0)}%** làm tổng đóng góp ${ok ? `tăng +${fmtVi(profitChgPct, 1)}%` : `giảm ${fmtVi(profitChgPct, 1)}%`}.`
              : `Tăng giá **+${fmtVi(dp, 0)}%** chịu được tối đa **${fmtVi(bePct, 1)}%** mất sản lượng; mức đổi **${dq >= 0 ? '+' : ''}${fmtVi(dq, 0)}%** giúp tổng đóng góp ${ok ? `tăng +${fmtVi(profitChgPct, 1)}%` : `giảm ${fmtVi(profitChgPct, 1)}%`}.`,
        }
      },
    },
    workedChips: [
      { label: 'Cầu PharmWell', value: 'Q = 6.400 − 10P' },
      { label: 'MC · Trần kho', value: '240k · 2.800 hộp' },
      { label: 'Giảm 360k (DT đỉnh)', value: '1.008 tr · Lãi 336 tr' },
      { label: 'Tăng 440k (Lerner)', value: '880 tr · Lãi 400 tr' },
    ],
    workedVisual: {
      type: 'curves',
      steps: [
        {
          ariaLabel: 'Bước 1: Giảm xuống 360 nghìn đẩy doanh thu lên nhưng lãi tụt xuống 336 triệu',
          xMin: 260,
          xMax: 520,
          yMin: 0,
          yMax: 1150,
          xLabel: 'Giá P = 360k · Trần kho 2.800 hộp',
          yLabel: 'Triệu đồng',
          cursorX: 360,
          series: [
            {
              label: 'Doanh thu',
              color: 'gold',
              points: sampleCurve(260, 520, 26, (p) => (p * (6400 - 10 * p)) / 1000),
            },
            {
              label: 'Đóng góp',
              color: 'teal',
              points: sampleCurve(260, 520, 26, (p) => ((p - 240) * (6400 - 10 * p)) / 1000),
            },
          ],
          markers: [
            { x: 360, y: 1008, label: 'DT 1.008 tr (P=360)', color: 'gold' },
            { x: 360, y: 336, label: 'CM tụt 336 tr (−48)', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Tăng lên 440 nghìn nâng đóng góp lên 400 triệu',
          xMin: 260,
          xMax: 520,
          yMin: 0,
          yMax: 1150,
          xLabel: 'Giá P = 440k · Mất lượng < ngưỡng 20%',
          yLabel: 'Triệu đồng',
          cursorX: 440,
          series: [
            {
              label: 'Doanh thu',
              color: 'gold',
              points: sampleCurve(260, 520, 26, (p) => (p * (6400 - 10 * p)) / 1000),
            },
            {
              label: 'Đóng góp',
              color: 'teal',
              points: sampleCurve(260, 520, 26, (p) => ((p - 240) * (6400 - 10 * p)) / 1000),
            },
          ],
          markers: [
            { x: 400, y: 384, label: 'P0=400 (384 tr)', color: 'gold' },
            { x: 440, y: 400, label: 'Tăng lên 400 tr (+16)', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 3: Kiểm chứng điều kiện tối ưu Lerner tại P* = 440 nghìn',
          xMin: 260,
          xMax: 520,
          yMin: 0,
          yMax: 1150,
          xLabel: 'P* = 440k: GM 45,45% khớp −1/Ed',
          yLabel: 'Triệu đồng',
          cursorX: 440,
          shade: { fromX: 320, toX: 440, color: 'violet', label: 'DT giảm · Lãi tăng' },
          series: [
            {
              label: 'Doanh thu',
              color: 'gold',
              points: sampleCurve(260, 520, 26, (p) => (p * (6400 - 10 * p)) / 1000),
            },
            {
              label: 'Đóng góp',
              color: 'teal',
              points: sampleCurve(260, 520, 26, (p) => ((p - 240) * (6400 - 10 * p)) / 1000),
            },
          ],
          markers: [
            { x: 320, y: 1024, label: 'Đỉnh DT (320k)', color: 'gold' },
            { x: 440, y: 400, label: 'Đỉnh Lerner P*=440k', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Cộng lời 25% ⇒ giảm 25% vẫn hòa',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Markup 25% = GM 20%; giảm 25% là lỗ',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: '|Ed| > 1 thì giảm giá luôn tăng lãi',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chỉ tăng DT; lãi cần |Ed| > 1 / GM',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Khuyến mãi lúc dây chuyền kín chỗ',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Không tăng lượng, chỉ cắt biên có sẵn',
      },
    ],
    miniCaseChips: [
      { label: 'GM0 AquaPure (6 → 4 tr)', value: '33,33% (CM 2,0 tr)' },
      { label: 'Sau giảm 10% (5,4 tr)', value: 'CM còn 1,4 tr (−30%)' },
      { label: 'Ngưỡng hòa vốn %ΔQ_BE', value: '+42,86% (1.429 máy)' },
      { label: 'Kịch bản +30% (1.300 máy)', value: 'Giảm 180 tr lãi' },
    ],
  },

  // Bài 30 — Kênh phân phối và bán lẻ
  {
    scenes: [
      {
        shortTitle: 'Tiếp xúc M×N vs M+N',
        caption:
          'Trung gian gom lô giúp cắt hàng nghìn tuyến giao dịch rời rạc, dù chức năng kho và giao lẻ vẫn tồn tại.',
        type: 'compare',
        states: [
          {
            label: '4 NSX × 1.000 điểm bán',
            config: {
              ariaLabel: 'So sánh điểm tiếp xúc trực tiếp M×N và qua trung gian M+N',
              layout: 'split',
              centerArrow: '→',
              left: {
                title: 'Trực tiếp (M × N)',
                badge: 'Không có trung gian',
                color: 'coral',
                rows: [
                  ['Số tuyến kết nối', '4.000 giao dịch'],
                  ['Chia nhỏ lô hàng', 'Tự chia 4.000×'],
                  ['Tín dụng & thu', '4.000 đầu mối'],
                  ['Áp lực vận hành', 'Rất cao'],
                ],
              },
              right: {
                title: 'Qua 1 Nhà PP (M + N)',
                badge: 'Tập trung qua đầu mối',
                color: 'teal',
                rows: [
                  ['Số tuyến kết nối', '1.004 (−74,9%)'],
                  ['Chia nhỏ lô hàng', 'Gom lô tập trung'],
                  ['Tín dụng & tồn kho', 'Nhà PP điều phối'],
                  ['Tiết kiệm tuyến', 'Giảm 2.996 tuyến'],
                ],
              },
            },
          },
          {
            label: '10 NSX × 2.000 điểm bán',
            config: {
              ariaLabel: 'Quy mô mở rộng làm chênh lệch M×N và M+N tăng vọt',
              layout: 'split',
              centerArrow: '→',
              left: {
                title: 'Trực tiếp (M × N)',
                badge: '10 nhà máy tự giao',
                color: 'coral',
                rows: [
                  ['Số tuyến kết nối', '20.000 giao dịch'],
                  ['Lưu kho phân mảnh', '10 kho giao lẻ'],
                  ['Chi phí phục vụ', 'Tăng theo tích'],
                  ['Rủi ro trễ hàng', 'Khó kiểm soát'],
                ],
              },
              right: {
                title: 'Qua 1 Nhà PP (M + N)',
                badge: 'Tối ưu mạng lưới',
                color: 'teal',
                rows: [
                  ['Số tuyến kết nối', '2.010 (−90,0%)'],
                  ['Chia lô trung tâm', '1 điểm gom tổng'],
                  ['Chi phí chức năng', 'Gom lô rẻ hơn'],
                  ['Tiết kiệm tuyến', '−17.990 tuyến'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: 'Sell-in vs Sell-through kênh',
        caption:
          'Ép đại lý nhập cuối quý làm sell-in vượt sell-through, khiến tồn kho kênh phình to và gây phá giá kỳ sau.',
        type: 'pipeline',
        states: [
          {
            label: 'Cân bằng (Sell-in = Sell-through)',
            config: {
              ariaLabel: 'Luồng hàng cân bằng từ nhà máy qua kho đại lý tới điểm bán',
              header: 'Sell-in 15k = Sell-through 15k · Tồn kho ổn định 4.000 thùng',
              stages: [
                { label: '1. Nhà máy', cap: 'Giao 15.000/quý', color: 'teal' },
                { label: '2. Kho đại lý', cap: 'Tồn ổn 4.000', color: 'gold', wip: 3 },
                { label: '3. Bán lẻ', cap: 'Bán thực 15.000', color: 'teal' },
              ],
              throughput: 'Tồn cuối 4.000 · Kênh khỏe mạnh',
              throughputTone: 'teal',
            },
          },
          {
            label: 'Bẫy dồn kênh (Channel Stuffing)',
            config: {
              ariaLabel: 'Cảnh báo tồn kho phình to khi sell-in lớn hơn sell-through',
              header: 'Sell-in 18k > Sell-through 13k · Tồn kho tăng gấp 2,25 lần!',
              stages: [
                { label: '1. Nhà máy', cap: 'Ép giao 18.000', color: 'gold' },
                { label: '2. Kho đại lý', cap: 'Tồn vọt 9.000!', bottleneck: true, wip: 9 },
                { label: '3. Bán lẻ', cap: 'Bán thực 13.000', color: 'coral' },
              ],
              throughput: 'Tồn +5k thùng → Nguy cơ phá giá',
              throughputTone: 'coral',
            },
          },
        ],
      },
      {
        shortTitle: 'Thác biên lợi nhuận kênh',
        caption:
          'Bóc tách đủ voucher, phí sàn, hoàn trả và quảng cáo nội sàn thường khiến biên ròng sàn thấp hơn D2C.',
        type: 'waterfall',
        states: [
          {
            label: 'Sàn TMĐT (Còn 380k · 21,1%)',
            config: {
              ariaLabel: 'Thác nước biên đơn vị trên Sàn TMĐT của SmartClean',
              unit: 'nghìn đồng/máy',
              items: [
                { label: 'Niêm yết', value: 2000, kind: 'start', color: 'gold' },
                { label: 'Voucher', value: -200, kind: 'delta', color: 'coral' },
                { label: 'Giá vốn', value: -900, kind: 'delta', color: 'coral' },
                { label: 'Phí sàn', value: -216, kind: 'delta', color: 'coral' },
                { label: 'Giao hoàn', value: -94, kind: 'delta', color: 'coral' },
                { label: 'QC nội sàn', value: -210, kind: 'delta', color: 'coral' },
                { label: 'Biên sàn', value: 380, kind: 'total', color: 'gold' },
              ],
            },
          },
          {
            label: 'Website D2C (Còn 660k · 34,7%)',
            config: {
              ariaLabel: 'Thác nước biên đơn vị trên Website D2C của SmartClean',
              unit: 'nghìn đồng/máy',
              items: [
                { label: 'Niêm yết', value: 2000, kind: 'start', color: 'gold' },
                { label: 'Mã giảm', value: -100, kind: 'delta', color: 'coral' },
                { label: 'Giá vốn', value: -900, kind: 'delta', color: 'coral' },
                { label: 'Phí sàn', value: 0, kind: 'delta', color: 'teal' },
                { label: 'Giao hoàn', value: -80, kind: 'delta', color: 'coral' },
                { label: 'QC D2C', value: -260, kind: 'delta', color: 'coral' },
                { label: 'Biên D2C', value: 660, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Thác nước biên đơn vị kênh & rủi ro dịch chuyển',
      formulaIndex: 1,
      inputs: [
        { key: 'discount', label: 'Voucher / Chiết khấu', min: 0, max: 600, step: 50, value: 200, unit: 'nghìn' },
        { key: 'feePct', label: 'Phí sàn trên DT thuần', min: 0, max: 25, step: 1, value: 12, unit: '%' },
        { key: 'adServ', label: 'Giao hoàn & QC nội sàn', min: 50, max: 500, step: 20, value: 304, unit: 'nghìn' },
      ],
      compute(v) {
        const listPrice = 2000
        const cogs = 900
        const netRev = listPrice - v.discount
        const fee = (netRev * v.feePct) / 100
        const cm = netRev - cogs - fee - v.adServ
        const marginPct = (cm / (netRev || 1)) * 100
        const shiftLoss200 = ((660 - cm) * 200) / 1000 // mất nếu 200 đơn chuyển từ D2C (660k) sang kênh này

        return {
          outputs: [
            { label: 'Doanh thu thuần/đơn', value: `${fmtVi(netRev, 0)}k`, tone: 'accent' },
            { label: 'Biên ròng đơn vị (cm)', value: `${fmtVi(cm, 0)}k`, tone: cm >= 440 ? 'ok' : cm > 0 ? 'warn' : 'bad' },
            { label: 'Tỷ lệ biên thuần', value: `${fmtVi(marginPct, 1)}%`, tone: marginPct >= 30 ? 'ok' : 'warn' },
            {
              label: 'Lệch nếu hút 200 D2C',
              value: `${shiftLoss200 >= 0 ? '−' : '+'}${fmtVi(Math.abs(shiftLoss200), 1)} tr`,
              tone: shiftLoss200 > 0 ? 'bad' : 'ok',
            },
          ],
          bars: [
            { label: 'Giá vốn (COGS)', value: cogs, max: 2000, display: `${fmtVi(cogs, 0)}k`, color: 'gold' },
            {
              label: 'Voucher + Phí + QC/Giao',
              value: v.discount + fee + v.adServ,
              max: 2000,
              display: `${fmtVi(v.discount + fee + v.adServ, 0)}k`,
              color: 'coral',
            },
            {
              label: 'Biên ròng đơn vị cm',
              value: Math.max(0, cm),
              max: 2000,
              display: `${fmtVi(cm, 0)}k`,
              color: cm >= 440 ? 'teal' : 'violet',
            },
          ],
          takeaway:
            cm > 0
              ? `Sau chiết khấu, phí sàn (${fmtVi(fee, 0)}k) và phục vụ, mỗi đơn còn **${fmtVi(cm, 0)}k (${fmtVi(marginPct, 1)}%)**; mỗi 200 đơn hút từ D2C làm ${shiftLoss200 >= 0 ? `mất **${fmtVi(shiftLoss200, 1)} triệu**` : `tăng **${fmtVi(-shiftLoss200, 1)} triệu**`}.`
              : `Tổng chi phí kênh vượt doanh thu thuần, khiến mỗi đơn giao đi **lỗ ròng ${fmtVi(Math.abs(cm), 0)} nghìn đồng**.`,
        }
      },
    },
    workedChips: [
      { label: 'Niêm yết / Giá vốn', value: '2.000k / 900k' },
      { label: 'D2C (600 máy)', value: '660k/đơn · 396 tr' },
      { label: 'Chuỗi lẻ (1.100 máy)', value: '440k/đơn · 484 tr' },
      { label: 'Sàn TMĐT (1.500 máy)', value: '380k/đơn · 570 tr' },
    ],
    workedVisual: {
      type: 'waterfall',
      steps: [
        {
          ariaLabel: 'Bước 1: Thác nước biên đơn vị Website D2C SmartClean',
          unit: 'nghìn đồng/đơn (D2C)',
          items: [
            { label: 'Niêm yết', value: 2000, kind: 'start', color: 'gold' },
            { label: 'Mã giảm', value: -100, kind: 'delta', color: 'coral' },
            { label: 'Giá vốn', value: -900, kind: 'delta', color: 'coral' },
            { label: 'Giao hoàn', value: -80, kind: 'delta', color: 'coral' },
            { label: 'Quảng cáo', value: -260, kind: 'delta', color: 'coral' },
            { label: 'cm D2C', value: 660, kind: 'total', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Thác nước biên đơn vị Chuỗi bán lẻ đối tác',
          unit: 'nghìn đồng/đơn (Chuỗi bán lẻ)',
          items: [
            { label: 'Niêm yết', value: 2000, kind: 'start', color: 'gold' },
            { label: 'CK 30%', value: -600, kind: 'delta', color: 'coral' },
            { label: 'Giá vốn', value: -900, kind: 'delta', color: 'coral' },
            { label: 'Trưng bày', value: -60, kind: 'delta', color: 'coral' },
            { label: 'cm Bán lẻ', value: 440, kind: 'total', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 3: Thác nước biên đơn vị Sàn TMĐT SmartClean',
          unit: 'nghìn đồng/đơn (Sàn TMĐT)',
          items: [
            { label: 'Niêm yết', value: 2000, kind: 'start', color: 'gold' },
            { label: 'Voucher', value: -200, kind: 'delta', color: 'coral' },
            { label: 'Giá vốn', value: -900, kind: 'delta', color: 'coral' },
            { label: 'Phí 12%', value: -216, kind: 'delta', color: 'coral' },
            { label: 'Giao hoàn', value: -94, kind: 'delta', color: 'coral' },
            { label: 'QC sàn', value: -210, kind: 'delta', color: 'coral' },
            { label: 'cm Sàn', value: 380, kind: 'total', color: 'gold' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Sell-in 18.000 thùng = tăng trưởng',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Sell-through 13k ⇒ tồn kho vọt 9.000',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Bán online rẻ hơn trên cùng mã hàng',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Showrooming khiến đại lý ngừng đẩy hàng',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Phí sàn niêm yết chỉ 10–12%',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cộng voucher, QC & hoàn lên 25–35%',
      },
    ],
    miniCaseChips: [
      { label: 'Tồn đầu / Sell-in', value: '4.000 / 18.000 thùng' },
      { label: 'Sell-through thực', value: '13.000 thùng' },
      { label: 'Tồn cuối kỳ', value: '9.000 thùng (2,25×)' },
      { label: 'Biên ròng sàn', value: '20k/thùng (8%)' },
    ],
  },

  // Bài 31 — Truyền thông và tăng trưởng số
  {
    scenes: [
      {
        shortTitle: 'Phối hợp kênh PESO',
        caption:
          'Truyền thông tích hợp cân bằng Paid, Earned, Shared và Owned để vừa mở phủ vừa giữ dữ liệu gốc.',
        type: 'compare',
        states: [
          {
            label: 'IMC cân bằng (PESO)',
            config: {
              ariaLabel: 'Phân bổ ngân sách và vai trò bốn trụ PESO trong IMC',
              layout: 'bars',
              max: 100,
              threshold: { value: 25, label: 'Trọng tâm đa kênh' },
              items: [
                { label: 'Paid (Phủ nhanh)', value: 35, display: '35% · Kích cầu', color: 'gold' },
                { label: 'Owned (Web/App/CRM)', value: 25, display: '25% · Dữ liệu gốc', color: 'teal' },
                { label: 'Earned (PR / WOM)', value: 20, display: '20% · Bảo chứng', color: 'teal' },
                { label: 'Shared (Cộng đồng)', value: 20, display: '20% · Lan tỏa', color: 'violet' },
              ],
            },
          },
          {
            label: 'Phụ thuộc Paid đơn lẻ',
            config: {
              ariaLabel: 'Rủi ro phụ thuộc hoàn toàn vào quảng cáo trả phí',
              layout: 'bars',
              max: 100,
              threshold: { value: 25, label: 'Ngưỡng đa dạng kênh' },
              items: [
                { label: 'Paid (Đấu giá đắt)', value: 85, display: '85% · Lệ thuộc', color: 'coral' },
                { label: 'Owned (Dữ liệu gốc)', value: 7, display: '7% · Bỏ ngỏ', color: 'gold' },
                { label: 'Earned (Uy tín)', value: 4, display: '4% · Yếu', color: 'coral' },
                { label: 'Shared (Cộng đồng)', value: 4, display: '4% · Yếu', color: 'coral' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Phễu số: CPA vs CAC',
        caption:
          'CPA chia trên tổng đơn sẽ rẻ giả tạo khi trộn nhiều khách cũ; CAC chuẩn chỉ chia cho khách mới.',
        type: 'compare',
        states: [
          {
            label: 'Phễu chuẩn (Tách khách mới)',
            config: {
              ariaLabel: 'Phễu chuyển đổi số từ hiển thị đến khách hàng mới',
              layout: 'funnel',
              stages: [
                { label: 'Hiển thị quảng cáo', value: 100, pct: '50.000 lượt', color: 'violet' },
                { label: 'Nhấp chuột (CTR 3%)', value: 72, pct: '1.500 nhấp', color: 'gold' },
                { label: 'Tổng đơn (CPA 188k)', value: 48, pct: '320 đơn', color: 'gold' },
                { label: 'Khách mới (CAC 240k)', value: 30, pct: '250 mới', color: 'teal' },
              ],
            },
          },
          {
            label: 'Bẫy trộn 50% khách cũ',
            config: {
              ariaLabel: 'Ảo giác CPA thấp khi một nửa đơn là khách cũ quay lại',
              layout: 'funnel',
              stages: [
                { label: 'Hiển thị bám đuổi', value: 100, pct: '50.000 lượt', color: 'violet' },
                { label: 'Nhấp (CTR 4%)', value: 74, pct: '2.000 nhấp', color: 'gold' },
                { label: 'Tổng đơn (CPA 150k)', value: 52, pct: '400 đơn', color: 'coral' },
                { label: 'Khách mới (CAC 300k!)', value: 24, pct: '200 mới (×2)', color: 'coral' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Last-Click ROAS vs Holdout',
        caption:
          'Nhóm giữ lại ngẫu nhiên tách lượng đơn tự nhiên, vạch trần chiến dịch Last-Click cao nhưng lỗ ròng.',
        type: 'compare',
        states: [
          {
            label: 'Brand Retargeting (Lỗ −24 tr)',
            config: {
              ariaLabel: 'Đối chiếu Last-Click ROAS và Holdout iROAS của Brand Retargeting',
              layout: 'split',
              centerArrow: '→',
              left: {
                title: 'Last-Click (Ảo)',
                badge: 'Gộp 500 khách tự mua',
                color: 'coral',
                rows: [
                  ['Đơn quy kết', '600 đơn'],
                  ['ROAS báo cáo', '8,00×'],
                  ['Đơn đối chứng nền', 'Bỏ qua!'],
                  ['Bẫy ngân sách', 'Tăng tiền nhầm'],
                ],
              },
              right: {
                title: 'Holdout Đối chứng',
                badge: 'Chi 60 tr · Hòa vốn 2,22×',
                color: 'teal',
                rows: [
                  ['Đơn tăng thêm ΔQ', '100 đơn'],
                  ['iROAS nhân quả', '1,33× (< 2,22)'],
                  ['Lãi tăng thêm ΔL', '−24,0 triệu'],
                  ['Quyết định chuẩn', 'Cắt giảm ngay'],
                ],
              },
            },
          },
          {
            label: 'Prospecting Video (Lãi +30 tr)',
            config: {
              ariaLabel: 'Đối chiếu Last-Click và Holdout iROAS của Prospecting Video',
              layout: 'split',
              centerArrow: '→',
              left: {
                title: 'Last-Click (Bị chê)',
                badge: 'Chỉ tính lần nhấp cuối',
                color: 'gold',
                rows: [
                  ['Đơn quy kết', '320 đơn'],
                  ['ROAS báo cáo', '4,27×'],
                  ['Đơn đối chứng nền', 'Chỉ 70 đơn'],
                  ['Bẫy ngân sách', 'Bị cắt nhầm'],
                ],
              },
              right: {
                title: 'Holdout Đối chứng',
                badge: 'Chi 60 tr · Hòa vốn 2,22×',
                color: 'teal',
                rows: [
                  ['Đơn tăng thêm ΔQ', '250 đơn'],
                  ['iROAS nhân quả', '3,33× (> 2,22)'],
                  ['Lãi tăng thêm ΔL', '+30,0 triệu'],
                  ['Quyết định chuẩn', 'Mở rộng kênh'],
                ],
              },
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Holdout iROAS & lợi nhuận tăng thêm thực',
      formulaIndex: 1,
      inputs: [
        { key: 'qHoldout', label: 'Đơn nền đối chứng', min: 0, max: 580, step: 20, value: 500, unit: 'đơn' },
        { key: 'adSpend', label: 'Chi quảng cáo (C QC)', min: 20, max: 120, step: 5, value: 60, unit: 'triệu' },
        { key: 'gmPct', label: 'Biên trước QC (GM%)', min: 25, max: 65, step: 5, value: 45, unit: '%' },
      ],
      compute(v) {
        const qTreated = 600
        const aov = 0.8 // 800 nghìn/đơn (UrbanWear)
        const cmUnit = aov * (v.gmPct / 100)
        const dQ = qTreated - v.qHoldout
        const dR = dQ * aov
        const roasLastClick = (qTreated * aov) / v.adSpend
        const iRoas = dR / v.adSpend
        const beRoas = 100 / v.gmPct
        const dL = dQ * cmUnit - v.adSpend
        const ok = dL >= 0

        return {
          outputs: [
            { label: 'Đơn tăng thêm (ΔQ)', value: `${fmtVi(dQ, 0)} đơn`, tone: dQ >= 200 ? 'ok' : 'warn' },
            { label: 'ROAS Last-Click (Ảo)', value: `${fmtVi(roasLastClick, 2)}×`, tone: 'accent' },
            { label: 'iROAS nhân quả', value: `${fmtVi(iRoas, 2)}×`, tone: iRoas >= beRoas ? 'ok' : 'bad' },
            {
              label: 'Lãi tăng thêm (ΔL)',
              value: `${dL >= 0 ? '+' : '−'}${fmtVi(Math.abs(dL), 1)} tr`,
              tone: ok ? 'ok' : 'bad',
            },
          ],
          bars: [
            {
              label: 'ROAS Last-Click (gộp nền)',
              value: Math.min(12, roasLastClick),
              max: 12,
              display: `${fmtVi(roasLastClick, 2)}×`,
              color: 'gold',
            },
            {
              label: 'iROAS thực vs Hòa vốn',
              value: Math.min(12, iRoas),
              max: 12,
              display: `${fmtVi(iRoas, 2)}× / ${fmtVi(beRoas, 2)}×`,
              color: iRoas >= beRoas ? 'teal' : 'coral',
            },
            {
              label: 'Tỷ lệ đơn thực sự mới',
              value: (dQ / qTreated) * 100,
              max: 100,
              display: `${fmtVi((dQ / qTreated) * 100, 0)}%`,
              color: 'violet',
            },
          ],
          takeaway: ok
            ? `Sau trừ **${fmtVi(v.qHoldout, 0)} đơn nền**, chiến dịch tạo **${fmtVi(dQ, 0)} đơn tăng thêm** với **iROAS = ${fmtVi(iRoas, 2)}× ≥ hòa vốn ${fmtVi(beRoas, 2)}×**, lãi ròng **+${fmtVi(dL, 1)} triệu**.`
            : `Dù Last-Click đạt **${fmtVi(roasLastClick, 2)}×**, trừ **${fmtVi(v.qHoldout, 0)} đơn đối chứng** chỉ còn **iROAS = ${fmtVi(iRoas, 2)}× < ${fmtVi(beRoas, 2)}×**, lỗ ròng **−${fmtVi(Math.abs(dL), 1)} triệu**.`,
        }
      },
    },
    workedChips: [
      { label: 'Chi QC mỗi chiến dịch', value: '60 triệu/tháng' },
      { label: 'ROAS hòa vốn (GM 45%)', value: '2,22×' },
      { label: 'Brand Retargeting', value: 'iROAS 1,33 (−24 tr)' },
      { label: 'Prospecting Video', value: 'iROAS 3,33 (+30 tr)' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1: Báo cáo quy kết Last-Click làm lệch đánh giá hai chiến dịch',
          layout: 'bars',
          max: 9,
          threshold: { value: 2.22, label: 'Hòa vốn ROAS 2,22×' },
          items: [
            { label: 'Brand Retargeting', value: 8.0, display: '8,00× (600 đơn)', color: 'coral' },
            { label: 'Prospecting Video', value: 4.27, display: '4,27× (320 đơn)', color: 'gold' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Trừ đơn nền đối chứng ngẫu nhiên của hai chiến dịch',
          layout: 'split',
          centerArrow: 'vs',
          left: {
            title: 'Brand Retargeting',
            badge: 'Đơn nền quá cao',
            color: 'coral',
            rows: [
              ['Đơn Last-Click', '600 đơn'],
              ['Đơn đối chứng', '−500 đơn'],
              ['Tăng thêm ΔQ', '100 đơn'],
              ['Doanh thu ΔR', '80 triệu'],
            ],
          },
          right: {
            title: 'Prospecting Video',
            badge: 'Hút khách mới thật',
            color: 'teal',
            rows: [
              ['Đơn Last-Click', '320 đơn'],
              ['Đơn đối chứng', '−70 đơn'],
              ['Tăng thêm ΔQ', '250 đơn'],
              ['Doanh thu ΔR', '200 triệu'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 3: Kết luận iROAS và lãi tăng thêm kỳ đầu',
          layout: 'scale',
          left: { label: 'Brand Retargeting', value: 1.33, display: '1,33× (−24tr)', color: 'coral' },
          right: { label: 'Prospecting Video', value: 3.33, display: '3,33× (+30tr)', color: 'teal' },
          verdict: 'Hòa vốn iROAS 2,22× · Prospecting thắng!',
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'ROAS = 2,00 > 1 ⇒ chiến dịch có lãi',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'GM 40% cần ROAS ≥ 2,50 mới hòa vốn',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Retargeting Last-Click 8,00 thắng lớn',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trừ 500 đơn nền ⇒ iROAS 1,33 (lỗ −24 tr)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Lấy CPA tổng đơn làm CAC khách mới',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '50% khách cũ ⇒ CAC gấp đôi CPA',
      },
    ],
    miniCaseChips: [
      { label: 'Chi QC / Last-Click', value: '40 tr / 400 lượt (5,00×)' },
      { label: 'Đơn nền đối chứng', value: '240 lượt (ΔQ = 160)' },
      { label: 'iROAS (hòa vốn 2,50)', value: '2,00×' },
      { label: 'Lãi tăng thêm ΔL', value: '−8 triệu đồng' },
    ],
  },

  // Bài 32 — Bán hàng, CRM và giá trị vòng đời
  {
    scenes: [
      {
        shortTitle: '4 đòn bẩy Sales Velocity',
        caption:
          'Doanh thu ký mới/tháng tăng theo số cơ hội, giá trị đơn, tỷ lệ thắng và tỷ lệ nghịch với chu kỳ bán.',
        type: 'pipeline',
        states: [
          {
            label: 'Hiện tại (Chu kỳ 2,5 tháng)',
            config: {
              ariaLabel: 'Bốn đòn bẩy tốc độ bán hàng CRM của CloudHR',
              header: 'V_tháng = (N cơ hội × D trung bình × W tỷ lệ thắng) / T chu kỳ',
              stages: [
                { label: '1. Cơ hội (N)', cap: '40 cơ hội chuẩn', color: 'gold' },
                { label: '2. Đơn vị (D)', cap: '50 tr / HĐ', color: 'gold' },
                { label: '3. Thắng (W)', cap: '25% chốt đơn', color: 'teal' },
                { label: '4. Chu kỳ (T)', cap: '2,5 tháng chốt', bottleneck: true, wip: 5 },
              ],
              throughput: 'Sales Velocity = 200 triệu/tháng',
              throughputTone: 'gold',
            },
          },
          {
            label: 'Rút chu kỳ còn 2,0 tháng (−20%)',
            config: {
              ariaLabel: 'Tăng 25% tốc độ bán hàng khi rút ngắn chu kỳ CRM',
              header: 'Lọc cơ hội ảo & chuẩn hóa demo rút T từ 2,5 → 2,0 tháng',
              stages: [
                { label: '1. Cơ hội (N)', cap: '40 cơ hội chuẩn', color: 'gold' },
                { label: '2. Đơn vị (D)', cap: '50 tr / HĐ', color: 'gold' },
                { label: '3. Thắng (W)', cap: '25% chốt đơn', color: 'teal' },
                { label: '4. Chu kỳ (T)', cap: '2,0 th (−20%)', color: 'teal', wip: 2 },
              ],
              throughput: 'Sales Velocity = 250 tr/th (+25%)',
              throughputTone: 'teal',
            },
          },
        ],
      },
      {
        shortTitle: 'Đường Cohort & NDR',
        caption:
          'Khi tỷ lệ rời bỏ xuống dưới mức mở rộng gói từ khách cũ, NDR vượt 100% giúp cohort tự tăng trưởng.',
        type: 'curves',
        slider: {
          label: 'Tỷ lệ rời bỏ tháng (c)',
          min: 1,
          max: 12,
          step: 1,
          value: 4,
          unit: '%/tháng',
        },
        build(churnPct) {
          // Cohort retention = 100 * (1 - c)^t; NDR assumes +2%/month expansion from upsell
          const retRate = 1 - churnPct / 100
          const ndrStep = 1 - churnPct / 100 + 0.02
          const ret12 = 100 * retRate ** 12
          const ndr12 = 100 * ndrStep ** 12
          const growing = ndr12 >= 100

          return {
            ariaLabel: 'Đường giữ chân Cohort và giữ doanh thu ròng NDR qua 12 tháng',
            xMin: 0,
            xMax: 12,
            yMin: 0,
            yMax: 125,
            xLabel: `Tháng (t) · Rời ${churnPct}% · Mở rộng +2%`,
            yLabel: '% so với tháng 0',
            shade: growing
              ? { fromX: 0, toX: 12, color: 'teal', label: 'Vùng NDR > 100%' }
              : undefined,
            series: [
              {
                label: 'Mốc NDR 100%',
                color: 'coral',
                dashed: true,
                points: [
                  [0, 100],
                  [12, 100],
                ],
              },
              {
                label: `Giữ chân (${Math.round(ret12)}%)`,
                color: 'gold',
                points: sampleCurve(0, 12, 24, (t) => 100 * retRate ** t),
              },
              {
                label: `NDR (${Math.round(ndr12)}%)`,
                color: 'teal',
                points: sampleCurve(0, 12, 24, (t) => 100 * ndrStep ** t),
              },
            ],
            markers: [
              { x: 12, y: Number(ret12.toFixed(1)), label: `Cohort T12: ${fmtVi(ret12, 0)}%`, color: 'gold' },
              {
                x: 12,
                y: Number(ndr12.toFixed(1)),
                label: `NDR T12: ${fmtVi(ndr12, 0)}%`,
                color: growing ? 'teal' : 'violet',
              },
            ],
          }
        },
      },
      {
        shortTitle: 'CLV chiết khấu & CAC',
        caption:
          'Giữ chân cao nhân dài dòng đóng góp tương lai sau chiết khấu, bù đắp CAC lớn và rút ngắn hoàn vốn.',
        type: 'waterfall',
        states: [
          {
            label: 'Mid-Market (LTV/CAC 3,60× · 15 tháng)',
            config: {
              ariaLabel: 'Thác nước CLV chiết khấu và hoàn vốn CAC của nhóm Mid-Market CloudHR',
              unit: 'triệu đồng (d = 10%/năm, r = 90%)',
              items: [
                { label: 'PV Năm 1', value: 29.45, kind: 'start', color: 'teal' },
                { label: 'PV Năm 2', value: 24.1, kind: 'delta', color: 'teal' },
                { label: 'PV Năm 3+', value: 108.45, kind: 'delta', color: 'teal' },
                { label: 'Trừ CAC', value: -45, kind: 'delta', color: 'coral' },
                { label: 'CLV ròng', value: 117, kind: 'total', color: 'teal' },
              ],
            },
          },
          {
            label: 'SME (LTV/CAC 1,43× · 18 tháng)',
            config: {
              ariaLabel: 'Thác nước CLV chiết khấu và hoàn vốn CAC của nhóm SME CloudHR',
              unit: 'triệu đồng (d = 10%/năm, r = 75%)',
              items: [
                { label: 'PV Năm 1', value: 8.18, kind: 'start', color: 'gold' },
                { label: 'PV Năm 2', value: 5.58, kind: 'delta', color: 'gold' },
                { label: 'PV Năm 3+', value: 11.95, kind: 'delta', color: 'gold' },
                { label: 'Trừ CAC', value: -18, kind: 'delta', color: 'coral' },
                { label: 'CLV ròng', value: 7.71, kind: 'total', color: 'gold' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Định giá vòng đời Discounted CLV & hoàn vốn CAC',
      formulaIndex: 2,
      inputs: [
        { key: 'm', label: 'Biên đóng góp năm (m)', min: 6, max: 60, step: 2, value: 36, unit: 'triệu/năm' },
        { key: 'rPct', label: 'Tỷ lệ giữ chân năm (r)', min: 50, max: 95, step: 5, value: 90, unit: '%' },
        { key: 'cac', label: 'Chi phí thu hút (CAC)', min: 10, max: 80, step: 2, value: 45, unit: 'triệu' },
      ],
      compute(v) {
        const d = 0.1 // Suất chiết khấu chuẩn 10%/năm
        const r = v.rPct / 100
        const mult = r / (1 + d - r)
        const ltv = v.m * mult
        const clv = ltv - v.cac
        const ratio = ltv / (v.cac || 1)
        const mMonth = v.m / 12
        const paybackMonths = v.cac / (mMonth || 1e-6)
        const healthy = ratio >= 3 && paybackMonths <= 18

        return {
          outputs: [
            { label: 'LTV chiết khấu (d=10%)', value: `${fmtVi(ltv, 1)} tr`, tone: 'accent' },
            {
              label: 'CLV ròng sau CAC',
              value: `${clv >= 0 ? '+' : '−'}${fmtVi(Math.abs(clv), 1)} tr`,
              tone: clv > 0 ? 'ok' : 'bad',
            },
            { label: 'Tỷ số LTV / CAC', value: `${fmtVi(ratio, 2)}×`, tone: ratio >= 3 ? 'ok' : ratio >= 1 ? 'warn' : 'bad' },
            {
              label: 'Hoàn vốn CAC',
              value: `${fmtVi(paybackMonths, 1)} tháng`,
              tone: paybackMonths <= 15 ? 'ok' : paybackMonths <= 24 ? 'warn' : 'bad',
            },
          ],
          bars: [
            {
              label: 'LTV chiết khấu',
              value: Math.min(350, ltv),
              max: 350,
              display: `${fmtVi(ltv, 1)} tr`,
              color: 'teal',
            },
            {
              label: 'Chi phí thu hút (CAC)',
              value: v.cac,
              max: 350,
              display: `${fmtVi(v.cac, 0)} tr`,
              color: 'coral',
            },
            {
              label: 'Tỷ số LTV/CAC (Chuẩn 3×)',
              value: Math.min(8, ratio),
              max: 8,
              display: `${fmtVi(ratio, 2)}×`,
              color: ratio >= 3 ? 'gold' : 'violet',
            },
          ],
          takeaway: healthy
            ? `Hệ số nhân **${fmtVi(mult, 2)}** đưa **CLV ròng đạt +${fmtVi(clv, 1)} triệu (${fmtVi(ratio, 2)}× CAC)** và thu hồi vốn trong **${fmtVi(paybackMonths, 1)} tháng**.`
            : `Mức **LTV/CAC = ${fmtVi(ratio, 2)}×** với **hoàn vốn ${fmtVi(paybackMonths, 1)} tháng** ${clv < 0 ? 'đang lỗ ròng sau CAC' : 'chưa đạt chuẩn mở rộng mạnh (≥ 3,0× và thu hồi nhanh)'}.`,
        }
      },
    },
    workedChips: [
      { label: 'CLV SME (r=75%)', value: '+7,71 tr (1,43×)' },
      { label: 'CLV Mid-Market (r=90%)', value: '+117,00 tr (3,60×)' },
      { label: 'Hoàn vốn Mid-Market', value: '15 tháng (NDR 112%)' },
      { label: 'Sales Velocity', value: '200 → 250 tr/tháng' },
    ],
    workedVisual: {
      type: 'curves',
      steps: [
        {
          ariaLabel: 'Bước 1: Dòng tiền tích lũy chiết khấu phân khúc SME CloudHR',
          xMin: 0,
          xMax: 5,
          yMin: -50,
          yMax: 70,
          xLabel: 'Năm (t) · SME hoàn vốn (~18 tháng)',
          yLabel: 'CLV lũy kế (triệu)',
          series: [
            {
              label: 'SME (r=75%, CAC18)',
              color: 'gold',
              points: [
                [0, -18],
                [1, -9.82],
                [2, -4.24],
                [3, -0.44],
                [4, 2.15],
                [5, 3.92],
              ],
            },
          ],
          markers: [
            { x: 0, y: -18, label: 'Đầu tư CAC = −18 tr', color: 'coral' },
            { x: 5, y: 3.92, label: 'Tiệm cận CLV +7,71 tr', color: 'gold' },
          ],
        },
        {
          ariaLabel: 'Bước 2: So sánh dòng tiền tích lũy SME và Mid-Market CloudHR',
          xMin: 0,
          xMax: 5,
          yMin: -50,
          yMax: 70,
          xLabel: 'Năm (t) · Mid-Market gấp 15× CLV SME',
          yLabel: 'CLV lũy kế (triệu)',
          series: [
            {
              label: 'SME (CLV +7,71)',
              color: 'gold',
              points: [
                [0, -18],
                [1, -9.82],
                [2, -4.24],
                [3, -0.44],
                [4, 2.15],
                [5, 3.92],
              ],
            },
            {
              label: 'Mid-Mkt (+117 tr)',
              color: 'teal',
              points: [
                [0, -45],
                [1, -15.55],
                [2, 8.55],
                [3, 28.27],
                [4, 44.4],
                [5, 57.6],
              ],
            },
          ],
          markers: [
            { x: 2, y: 8.55, label: 'Mid-Market dương sớm', color: 'teal' },
            { x: 5, y: 57.6, label: 'Hướng tới +117 tr', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 3: Tốc độ bán hàng V_tháng tăng phi tuyến khi rút chu kỳ T',
          xMin: 1.5,
          xMax: 4.0,
          yMin: 100,
          yMax: 360,
          xLabel: 'Chu kỳ T (tháng) · V = 500 / T',
          yLabel: 'Triệu/tháng',
          cursorX: 2.0,
          series: [
            {
              label: 'Sales Velocity',
              color: 'teal',
              points: sampleCurve(1.5, 4.0, 25, (t) => 500 / t),
            },
          ],
          markers: [
            { x: 2.5, y: 200, label: 'T=2,5th → 200 tr/th', color: 'gold' },
            { x: 2.0, y: 250, label: 'T=2,0th → 250 tr/th', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Tính CLV theo doanh thu gộp mỗi năm',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trừ COGS, hạ tầng & CSKH ra biên ròng',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'LTV/CAC = 4× thì cứ dốc hết tiền thu hút',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Hoàn vốn 36 tháng làm cạn dòng tiền ngay',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Churn gộp 5% nhờ tuyển khách mới đông',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải tách Cohort xem nhóm cũ rụng nhanh',
      },
    ],
    miniCaseChips: [
      { label: 'LTV chiết khấu (r=80%)', value: '32,0 triệu (d=10%)' },
      { label: 'CLV ròng (−CAC 24 tr)', value: '+8,0 triệu (1,33×)' },
      { label: 'Hoàn vốn CAC', value: '24 tháng (1,0 tr/th)' },
      { label: 'Sales Velocity', value: '120 triệu/tháng' },
    ],
  },
]
