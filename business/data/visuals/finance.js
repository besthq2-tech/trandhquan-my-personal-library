const fmtVi = (n, d = 1) =>
  Number((Math.abs(n) < 1e-6 ? 0 : n).toFixed(d)).toLocaleString('vi-VN')

const npv2Y = (cf0, cf1, cf2, rPct) => {
  const r = rPct / 100
  return cf0 + cf1 / (1 + r) + cf2 / (1 + r) ** 2
}

const sampleCurve = (fn, xs) => xs.map((x) => [x, Number(fn(x).toFixed(2))])

export default [
  // =========================================================================
  // BÀI 41: Đọc báo cáo tài chính (3-Statement Financial Linkage — EXTRA VISUAL)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Liên kết 3 báo cáo',
        caption:
          'Lãi ròng từ KQKD chảy vào Vốn chủ và LCTT; số dư Tiền cuối kỳ 20 tỷ khóa khớp Bảng cân đối 153 = 153.',
        type: 'statements3',
        states: [
          {
            label: 'Đầu kỳ (t = 0)',
            config: {
              ariaLabel: 'Bảng cân đối đầu kỳ Cơ khí Tân Tiến',
              is: {
                title: 'KQKD (Mở sổ)',
                rows: [
                  ['Doanh thu', '—'],
                  ['Chi phí & Dep', '—'],
                  ['Lãi vay & Thuế', '—'],
                  ['Lãi ròng (NI)', 'Chờ chốt'],
                ],
                highlight: 'Chưa kết chuyển',
              },
              cf: {
                title: 'LCTT (Đầu kỳ)',
                rows: [
                  ['Tiền đầu kỳ', '15 tỷ'],
                  ['CFO kinh doanh', '0 tỷ'],
                  ['CFI đầu tư', '0 tỷ'],
                  ['CFF tài trợ', '0 tỷ'],
                ],
                highlight: 'Tiền đầu kỳ = 15 tỷ',
              },
              bs: {
                title: 'CĐKT (t = 0)',
                rows: [
                  ['Tiền+AR+Inv', '60 tỷ'],
                  ['TSCĐ ròng', '60 tỷ'],
                  ['Nợ phải trả', '70 tỷ'],
                  ['Vốn chủ (0)', '50 tỷ'],
                ],
                highlight: '120 = 120 tỷ',
              },
              links: [{ label: '0' }, { label: 'Tiền 15' }],
            },
          },
          {
            label: 'Chốt sổ kỳ (t = 1)',
            config: {
              ariaLabel: 'Liên kết 3 báo cáo cuối năm 1 Cơ khí Tân Tiến',
              is: {
                title: '1. KQKD (Năm 1)',
                rows: [
                  ['Doanh thu', '150 tỷ'],
                  ['GV & BHQL', '-110 tỷ'],
                  ['Dep 10 & Lãi 5', '-15 tỷ'],
                  ['Thuế (20%)', '-5 tỷ'],
                ],
                highlight: 'Lãi ròng NI = +20',
              },
              cf: {
                title: '2. LCTT (Năm 1)',
                rows: [
                  ['Tiền đầu kỳ', '15 tỷ'],
                  ['CFO kinh doanh', '+14 tỷ'],
                  ['CFI (CapEx)', '-18 tỷ'],
                  ['CFF (Vay−CT)', '+9 tỷ'],
                ],
                highlight: 'Tiền cuối = 20 tỷ',
              },
              bs: {
                title: '3. CĐKT (t = 1)',
                rows: [
                  ['Tiền+AR+Inv', '85 tỷ'],
                  ['TSCĐ ròng', '68 tỷ'],
                  ['Nợ (24 + 65)', '89 tỷ'],
                  ['Vốn chủ (+14)', '64 tỷ'],
                ],
                highlight: '153 = 153 tỷ (Khớp!)',
              },
              links: [{ label: 'NI +20' }, { label: 'Tiền 20' }],
            },
          },
        ],
      },
      {
        shortTitle: 'Cầu nối NI → CFO',
        caption:
          'Lãi ròng 20 tỷ cộng ngược khấu hao 10 tỷ, nhưng tăng phải thu và tồn kho hút tiền ròng 16 tỷ khiến CFO chỉ còn 14 tỷ.',
        type: 'waterfall',
        states: [
          {
            label: 'Cầu nối CFO chuẩn',
            config: {
              ariaLabel: 'Cầu nối Lãi ròng sang CFO gián tiếp',
              unit: 'tỷ đồng',
              items: [
                { label: 'Lãi ròng NI', value: 20, kind: 'start', color: 'gold' },
                { label: '+Khấu hao', value: 10, kind: 'delta', color: 'teal' },
                { label: '−Tăng AR', value: -12, kind: 'delta', color: 'coral' },
                { label: '−Tăng Tồn', value: -8, kind: 'delta', color: 'coral' },
                { label: '+Tăng AP', value: 4, kind: 'delta', color: 'teal' },
                { label: 'CFO thực', value: 14, kind: 'total', color: 'teal' },
              ],
            },
          },
          {
            label: 'Tính tắt NI + Dep (Sai)',
            config: {
              ariaLabel: 'Lỗi bỏ quên vốn lưu động khi tính CFO',
              unit: 'tỷ đồng',
              items: [
                { label: 'Lãi ròng NI', value: 20, kind: 'start', color: 'gold' },
                { label: '+Khấu hao', value: 10, kind: 'delta', color: 'teal' },
                { label: 'Ước tính sai', value: 30, kind: 'total', color: 'coral' },
                { label: 'NWC bị sót', value: -16, kind: 'delta', color: 'coral' },
                { label: 'CFO thực', value: 14, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Bẫy EBITDA vs FCF',
        caption:
          'EBITDA 40 tỷ vẫn có thể âm dòng tiền tự do FCF = -4 tỷ khi phải thu, tồn kho và chi đầu tư tăng cùng lúc.',
        type: 'compare',
        states: [
          {
            label: 'Tân Tiến (NWC +16 tỷ)',
            config: {
              layout: 'split',
              ariaLabel: 'So sánh EBITDA và dòng tiền tự do FCF của Tân Tiến',
              centerArrow: '≠',
              left: {
                title: 'Lãi sổ sách (EBITDA)',
                badge: 'Ảo giác dồi dào tiền',
                color: 'gold',
                rows: [
                  ['Doanh thu', '150 tỷ'],
                  ['EBITDA', '+40 tỷ'],
                  ['Lãi vay & Thuế', '-10 tỷ'],
                  ['Lãi ròng (NI)', '+20 tỷ'],
                ],
              },
              right: {
                title: 'Tiền thực tế (FCF)',
                badge: 'Kiệt tiền do NWC & CapEx',
                color: 'coral',
                rows: [
                  ['NI + Khấu hao', '+30 tỷ'],
                  ['Hút tiền AR & Inv', '-20 tỷ'],
                  ['AP (+4) − CapEx', '-14 tỷ'],
                  ['FCF tự do', '-4 tỷ'],
                ],
              },
            },
          },
          {
            label: 'Nếu giữ chặt NWC = 0',
            config: {
              layout: 'split',
              ariaLabel: 'Kịch bản thu tiền kịp thời giúp FCF dương',
              centerArrow: '→',
              left: {
                title: 'Lãi sổ sách (EBITDA)',
                badge: 'Doanh thu giữ nguyên',
                color: 'gold',
                rows: [
                  ['Doanh thu', '150 tỷ'],
                  ['EBITDA', '+40 tỷ'],
                  ['Lãi vay & Thuế', '-10 tỷ'],
                  ['Lãi ròng (NI)', '+20 tỷ'],
                ],
              },
              right: {
                title: 'Tiền thực tế (FCF)',
                badge: 'Thu nợ nhanh, FCF dương',
                color: 'teal',
                rows: [
                  ['NI + Khấu hao', '+30 tỷ'],
                  ['Biến động NWC', '0 tỷ'],
                  ['Chi đầu tư CapEx', '-18 tỷ'],
                  ['FCF tự do', '+12 tỷ'],
                ],
              },
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Cầu nối Lãi ròng → CFO, FCF & Tiền cuối kỳ',
      formulaIndex: 1,
      inputs: [
        { key: 'ni', label: 'Lãi ròng (NI)', min: 0, max: 50, step: 2, value: 20, unit: 'tỷ' },
        { key: 'nwcOut', label: 'Tăng AR + Tồn kho', min: 0, max: 40, step: 2, value: 20, unit: 'tỷ' },
        { key: 'capex', label: 'Đầu tư TSCĐ (CapEx)', min: 0, max: 35, step: 2, value: 18, unit: 'tỷ' },
      ],
      compute(v) {
        const dep = 10
        const dAp = 4
        const cash0 = 15
        const cff = 9
        const cfo = v.ni + dep - v.nwcOut + dAp
        const fcf = cfo - v.capex
        const cash1 = cash0 + cfo - v.capex + cff
        const quality = v.ni > 0 ? cfo / v.ni : 0
        return {
          outputs: [
            { label: 'CFO (Kinh doanh)', value: `${fmtVi(cfo)} tỷ`, tone: cfo >= 15 ? 'ok' : cfo >= 0 ? 'warn' : 'bad' },
            { label: 'FCF (Tự do)', value: `${fmtVi(fcf)} tỷ`, tone: fcf >= 0 ? 'ok' : 'bad' },
            { label: 'Tiền cuối kỳ', value: `${fmtVi(cash1)} tỷ`, tone: cash1 >= 15 ? 'ok' : cash1 >= 0 ? 'warn' : 'bad' },
            { label: 'CFO / Lãi ròng', value: `${fmtVi(quality, 2)}×`, tone: quality >= 1 ? 'ok' : quality >= 0.5 ? 'warn' : 'bad' },
          ],
          bars: [
            { label: 'NI + Khấu hao', value: v.ni + dep, max: 60, display: `${fmtVi(v.ni + dep)} tỷ`, color: 'gold' },
            { label: 'Hút tiền AR & Inv', value: v.nwcOut, max: 40, display: `-${fmtVi(v.nwcOut)} tỷ`, color: 'coral' },
            { label: 'CFO kinh doanh', value: Math.max(0, cfo), max: 60, display: `${fmtVi(cfo)} tỷ`, color: 'teal' },
            { label: 'Tiền cuối kỳ', value: Math.max(0, cash1), max: 70, display: `${fmtVi(cash1)} tỷ`, color: 'violet' },
          ],
          takeaway:
            cfo < 0
              ? `Cảnh báo: tăng AR và tồn kho (${fmtVi(v.nwcOut)} tỷ) hút cạn tiền mặt khiến CFO âm ${fmtVi(cfo)} tỷ dù vẫn có lãi.`
              : fcf < 0
                ? `CFO đạt +${fmtVi(cfo)} tỷ nhưng sau CapEx ${fmtVi(v.capex)} tỷ, dòng tiền tự do FCF còn ${fmtVi(fcf)} tỷ (cần tài trợ).`
                : `Chất lượng tiền khỏe: CFO đạt +${fmtVi(cfo)} tỷ và vẫn dương +${fmtVi(fcf)} tỷ FCF sau khi trừ CapEx.`,
        }
      },
    },
    workedChips: [
      { label: 'EBITDA', value: '40 tỷ' },
      { label: 'Lãi ròng (NI)', value: '20 tỷ' },
      { label: 'CFO kinh doanh', value: '+14 tỷ' },
      { label: 'FCF tự do', value: '-4 tỷ' },
      { label: 'Khớp CĐKT', value: '153 = 153 tỷ' },
    ],
    workedVisual: {
      type: 'statements3',
      steps: [
        {
          ariaLabel: 'Bước 1 KQKD Cơ khí Tân Tiến',
          is: {
            title: '1. KQKD (Năm 1)',
            rows: [
              ['Doanh thu', '150 tỷ'],
              ['GV & BHQL', '-110 tỷ'],
              ['Dep 10 & Lãi 5', '-15 tỷ'],
              ['Thuế (20%)', '-5 tỷ'],
            ],
            highlight: 'Lãi ròng NI = +20',
          },
          cf: {
            title: '2. LCTT (Chờ)',
            rows: [
              ['Tiền đầu kỳ', '15 tỷ'],
              ['NI kết chuyển', '+20 tỷ'],
              ['Điều chỉnh NWC', 'Bước 2'],
              ['CFI & CFF', 'Bước 2'],
            ],
            highlight: 'Đang tính CFO',
          },
          bs: {
            title: '3. CĐKT (t = 0)',
            rows: [
              ['Tiền+AR+Inv', '60 tỷ'],
              ['TSCĐ ròng', '60 tỷ'],
              ['Nợ phải trả', '70 tỷ'],
              ['Vốn chủ (0)', '50 tỷ'],
            ],
            highlight: 'Đầu kỳ 120 = 120',
          },
          links: [{ label: 'NI +20' }, { label: 'Chờ' }],
        },
        {
          ariaLabel: 'Bước 2 Lưu chuyển tiền tệ Cơ khí Tân Tiến',
          is: {
            title: '1. KQKD (Xong)',
            rows: [
              ['EBITDA', '40 tỷ'],
              ['EBIT', '30 tỷ'],
              ['EBT', '25 tỷ'],
              ['Lãi ròng (NI)', '+20 tỷ'],
            ],
            highlight: 'NI = +20 tỷ',
          },
          cf: {
            title: '2. LCTT (Năm 1)',
            rows: [
              ['NI+Dep−NWC', '+14 (CFO)'],
              ['CapEx mới', '-18 (CFI)'],
              ['Vay15−CT6', '+9 (CFF)'],
              ['Tiền đầu kỳ', '15 tỷ'],
            ],
            highlight: 'Tiền cuối = 20 tỷ',
          },
          bs: {
            title: '3. CĐKT (Đang khóa)',
            rows: [
              ['Tiền cuối kỳ', '20 tỷ'],
              ['AR 32 + Inv 33', '65 tỷ'],
              ['TSCĐ mới', 'Bước 3'],
              ['LN giữ lại', '10+20−6'],
            ],
            highlight: 'Chờ khóa 2 vế',
          },
          links: [{ label: 'NI +20' }, { label: 'Tiền 20' }],
        },
        {
          ariaLabel: 'Bước 3 Khóa bảng cân đối kế toán 153 bằng 153',
          is: {
            title: '1. KQKD (Năm 1)',
            rows: [
              ['Doanh thu', '150 tỷ'],
              ['EBITDA', '40 tỷ'],
              ['EBIT / EBT', '30 / 25'],
              ['Lãi ròng (NI)', '+20 tỷ'],
            ],
            highlight: 'NI = +20 tỷ',
          },
          cf: {
            title: '2. LCTT (Năm 1)',
            rows: [
              ['Tiền đầu kỳ', '15 tỷ'],
              ['CFO kinh doanh', '+14 tỷ'],
              ['CFI đầu tư', '-18 tỷ'],
              ['CFF tài trợ', '+9 tỷ'],
            ],
            highlight: 'Tiền cuối = 20 tỷ',
          },
          bs: {
            title: '3. CĐKT (t = 1)',
            rows: [
              ['Tiền+AR+Inv', '85 tỷ'],
              ['TSCĐ ròng', '68 tỷ'],
              ['Nợ (24 + 65)', '89 tỷ'],
              ['Vốn chủ (+14)', '64 tỷ'],
            ],
            highlight: '153 = 153 tỷ (Khớp!)',
          },
          links: [{ label: 'NI +20' }, { label: 'Tiền 20' }],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'EBITDA = +40 tỷ → Tưởng dư tiền trả nợ',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'CFO = +14 tỷ · FCF = -4 tỷ (hụt tiền mặt)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Nhận tiền ứng trước → Ghi ngay Doanh thu',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '+Tiền & +Nợ hợp đồng · Doanh thu chỉ ghi khi giao',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'NI + Dep = 20 + 10 = +30 tỷ tiền về két',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trừ NWC tăng thêm (-16 tỷ) → CFO thực = +14 tỷ',
      },
    ],
    miniCaseChips: [
      { label: 'NI + Khấu hao', value: '+24 tỷ' },
      { label: 'Hút tiền NWC', value: '-22 tỷ' },
      { label: 'CFO thực', value: '+2 tỷ' },
      { label: 'Tiền cuối kỳ', value: '18 tỷ' },
    ],
  },

  // =========================================================================
  // BÀI 42: Chi phí, hòa vốn và quyết định (Multi-product CVP & DOL)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Đồ thị hòa vốn CVP',
        caption:
          'Doanh thu vượt Tổng chi phí sau điểm hòa vốn Q_BE = 20 nghìn hộp; kéo Q lên 30 nghìn hộp tạo biên an toàn 33,3%.',
        type: 'curves',
        slider: { label: 'Sản lượng Q', min: 0, max: 35, step: 1, value: 30, unit: 'k hộp' },
        build(q) {
          return {
            ariaLabel: 'Đồ thị hòa vốn đa sản phẩm Nhựa Trường Phát',
            xMin: 0,
            xMax: 35,
            yMin: 0,
            yMax: 2200,
            xLabel: 'Sản lượng Q (nghìn hộp · 60A/40B)',
            yLabel: 'Triệu đồng',
            cursorX: q,
            shade:
              q > 20
                ? { fromX: 20, toX: q, color: 'teal', label: 'Vùng lãi' }
                : q < 20
                  ? { fromX: q, toX: 20, color: 'coral', label: 'Vùng lỗ' }
                  : undefined,
            series: [
              { label: 'Doanh thu R', color: 'teal', points: [[0, 0], [35, 2170]] },
              { label: 'Tổng chi phí', color: 'coral', points: [[0, 520], [35, 1780]] },
              { label: 'Định phí FC', color: 'gold', dashed: true, points: [[0, 520], [35, 520]] },
            ],
            markers: [{ x: 20, y: 1240, label: 'Hòa vốn Q=20k', color: 'gold' }],
          }
        },
      },
      {
        shortTitle: 'Đòn bẩy hoạt động DOL',
        caption:
          'Với DOL = 3,0 tại mốc 30 nghìn hộp, doanh thu đổi ±20% làm EBIT nhảy vọt ±60% vì định phí 520 triệu đứng yên.',
        type: 'compare',
        states: [
          {
            label: 'Doanh thu +20% (EBIT +60%)',
            config: {
              layout: 'bars',
              ariaLabel: 'Đòn bẩy hoạt động DOL khi doanh thu tăng 20 phần trăm',
              max: 180,
              threshold: { value: 100, label: 'Mức gốc (100%)' },
              items: [
                { label: 'Doanh thu (+20%)', value: 120, display: '2.232 (+20%)', color: 'gold' },
                { label: 'Định phí FC (đứng)', value: 100, display: '520 tr (0%)', color: 'violet' },
                { label: 'EBIT (+60% !)', value: 160, display: '416 tr (+60%)', color: 'teal' },
              ],
            },
          },
          {
            label: 'Doanh thu -20% (EBIT -60%)',
            config: {
              layout: 'bars',
              ariaLabel: 'Đòn bẩy hoạt động DOL khi doanh thu giảm 20 phần trăm',
              max: 180,
              threshold: { value: 100, label: 'Mức gốc (100%)' },
              items: [
                { label: 'Doanh thu (-20%)', value: 80, display: '1.488 (-20%)', color: 'gold' },
                { label: 'Định phí FC (đứng)', value: 100, display: '520 tr (0%)', color: 'violet' },
                { label: 'EBIT (-60% !)', value: 40, display: '104 tr (-60%)', color: 'coral' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Chi phí thích hợp',
        caption:
          'Loại bỏ định phí chìm; chỉ tính biến phí tăng thêm, khuôn riêng và chi phí cơ hội khi nhà máy chạm trần công suất.',
        type: 'compare',
        states: [
          {
            label: 'Chuẩn: Chi phí thích hợp',
            config: {
              layout: 'split',
              ariaLabel: 'Phân tích đơn đặc biệt 2000 công suất dư vs 4000 quá trần',
              centerArrow: 'vs',
              left: {
                title: 'Chỉ nhận 2.000 sp dư',
                badge: 'Không mất đơn bán lẻ',
                color: 'teal',
                rows: [
                  ['Thu (2k × 42k)', '+84 triệu'],
                  ['Biến phí 2k × 30k', '-60 triệu'],
                  ['Khuôn riêng mới', '-10 triệu'],
                  ['ΔEBIT ròng', '+14 tr (Chốt!)'],
                ],
              },
              right: {
                title: 'Nhận đủ 4.000 sp',
                badge: 'Phải cắt 2.000 bán lẻ',
                color: 'coral',
                rows: [
                  ['Lãi gộp 4k (42−30)', '+48 triệu'],
                  ['Khuôn riêng mới', '-10 triệu'],
                  ['CP cơ hội 2k×20k', '-40 triệu'],
                  ['ΔEBIT ròng', '-2 tr (Lỗ!)'],
                ],
              },
            },
          },
          {
            label: 'Bẫy: Giá thành đầy đủ',
            config: {
              layout: 'split',
              ariaLabel: 'Sai lầm dùng giá thành đầy đủ cộng định phí chìm',
              centerArrow: '✗',
              left: {
                title: 'Giá thành kế toán',
                badge: 'Cộng cả định phí chìm',
                color: 'coral',
                rows: [
                  ['Biến phí hộp A', '30,00k'],
                  ['Định phí phân bổ', '+17,33k'],
                  ['Giá thành đầy đủ', '47,33k'],
                  ['So giá chào 42k', 'Tưởng lỗ -5,33k'],
                ],
              },
              right: {
                title: 'Chi phí thích hợp',
                badge: 'Loại định phí phân bổ',
                color: 'teal',
                rows: [
                  ['Định phí 520 tr', 'Không đổi (Chìm)'],
                  ['Biến phí tăng thêm', '30,00k'],
                  ['Giá chào 42k − 30k', '+12k/hộp'],
                  ['Công suất dư 2.000', 'Bỏ lỡ +14 triệu!'],
                ],
              },
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Máy tính Hòa vốn đa sản phẩm, Biên an toàn & DOL',
      formulaIndex: 0,
      inputs: [
        { key: 'q', label: 'Sản lượng bán Q', min: 15, max: 35, step: 1, value: 30, unit: 'k hộp' },
        { key: 'p', label: 'Giá bán bình quân', min: 50, max: 75, step: 1, value: 62, unit: 'k/hộp' },
        { key: 'fc', label: 'Định phí kỳ (FC)', min: 350, max: 700, step: 10, value: 520, unit: 'triệu' },
      ],
      compute(v) {
        const vc = 36
        const cm = v.p - vc
        const qbe = cm > 0 ? v.fc / cm : 999
        const totCm = v.q * cm
        const ebit = totCm - v.fc
        const mos = v.q > 0 && cm > 0 ? ((v.q - qbe) / v.q) * 100 : -100
        const dol = ebit > 0 ? totCm / ebit : null
        return {
          outputs: [
            { label: 'Điểm hòa vốn Q_BE', value: `${fmtVi(qbe, 1)}k hộp`, tone: qbe <= v.q ? 'ok' : 'bad' },
            { label: 'Lợi nhuận EBIT', value: `${fmtVi(ebit, 0)} triệu`, tone: ebit > 0 ? 'ok' : 'bad' },
            { label: 'Biên an toàn (MOS)', value: `${fmtVi(mos, 1)}%`, tone: mos >= 25 ? 'ok' : mos > 0 ? 'warn' : 'bad' },
            { label: 'Độ bẩy DOL', value: dol !== null ? `${fmtVi(dol, 2)}×` : 'Dưới hòa vốn', tone: dol && dol <= 3.5 ? 'accent' : 'warn' },
          ],
          bars: [
            { label: 'Tổng số dư CM', value: Math.max(0, totCm), max: 1400, display: `${fmtVi(totCm, 0)} tr`, color: 'gold' },
            { label: 'Định phí FC', value: v.fc, max: 1400, display: `${fmtVi(v.fc, 0)} tr`, color: 'coral' },
            { label: 'Lợi nhuận EBIT', value: Math.max(0, ebit), max: 900, display: `${fmtVi(ebit, 0)} tr`, color: 'teal' },
          ],
          takeaway:
            ebit <= 0
              ? `Sản lượng ${fmtVi(v.q, 0)}k chưa vượt mốc hòa vốn ${fmtVi(qbe, 1)}k hộp nên EBIT đang ở mức ${fmtVi(ebit, 0)} triệu.`
              : `Biên an toàn đạt ${fmtVi(mos, 1)}% trên điểm hòa vốn; với DOL = ${fmtVi(dol, 2)}×, tăng 10% doanh thu kéo EBIT tăng ${fmtVi(dol * 10, 1)}%.`,
        }
      },
    },
    workedChips: [
      { label: 'CM bình quân', value: '26k/hộp' },
      { label: 'Hòa vốn Q_BE', value: '20.000 hộp' },
      { label: 'DOL (tại 30k)', value: '3,0×' },
      { label: 'Nhận 4k hộp', value: '-2 tr EBIT' },
      { label: 'Nhận 2k dư', value: '+14 tr EBIT' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'bars',
          ariaLabel: 'Bước 1 Điểm hòa vốn 20 nghìn hộp Nhựa Trường Phát',
          max: 35,
          threshold: { value: 20, label: 'Hòa vốn Q_BE = 20k' },
          items: [
            { label: 'Hòa vốn Q_BE', value: 20, display: '20k (12A+8B)', color: 'gold' },
            { label: 'Bán hiện tại', value: 30, display: '30.000 hộp', color: 'teal' },
            { label: 'Trần công suất', value: 32, display: '32k (dư 2k)', color: 'violet' },
          ],
        },
        {
          layout: 'bars',
          ariaLabel: 'Bước 2 Biên an toàn và DOL ở 30 nghìn hộp',
          max: 820,
          threshold: { value: 520, label: 'Định phí 520 tr' },
          items: [
            { label: 'Tổng CM (30k × 26k)', value: 780, display: '780 triệu', color: 'gold' },
            { label: 'Định phí nhà máy', value: 520, display: '520 triệu', color: 'coral' },
            { label: 'Lợi nhuận EBIT', value: 260, display: '260 tr (3,0×)', color: 'teal' },
          ],
        },
        {
          layout: 'split',
          ariaLabel: 'Bước 3 So sánh phương án nhận đơn đặc biệt Trường Phát',
          centerArrow: 'vs',
          left: {
            title: 'Nhận đủ 4.000 hộp',
            badge: 'Cắt 2.000 hộp A bán lẻ',
            color: 'coral',
            rows: [
              ['Đóng góp bán lẻ', '740 triệu'],
              ['Đơn đặc biệt', '+48 triệu'],
              ['Định phí + Khuôn', '-530 triệu'],
              ['EBIT kết quả', '258 tr (-2 tr)'],
            ],
          },
          right: {
            title: 'Đề xuất: 2.000 hộp dư',
            badge: 'Giữ nguyên toàn bộ đơn lẻ',
            color: 'teal',
            rows: [
              ['Đóng góp bán lẻ', '780 triệu'],
              ['Đơn đặc biệt', '+24 triệu'],
              ['Định phí + Khuôn', '-530 triệu'],
              ['EBIT kết quả', '274 tr (+14 tr)'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Giá 42k < Giá thành đầy đủ 47,33k → Tưởng lỗ',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Giá 42k > Biến phí 30k → Lãi +14 triệu từ máy dư',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ tính +48 − 10 khuôn = +38 triệu lời',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trừ CP cơ hội 40 tr bị cắt → Lỗ thực -2 triệu',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Coi DOL = 3,0 cố định ở mọi mức sản lượng',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'DOL vọt cao sát hòa vốn & gãy khi định phí nhảy bậc',
      },
    ],
    miniCaseChips: [
      { label: 'Mua ngoài (10k)', value: '920 triệu' },
      { label: 'Tự làm tránh được', value: '850 triệu' },
      { label: 'CP cơ hội mặt bằng', value: '+100 triệu' },
      { label: 'Thuê ngoài lợi hơn', value: '+30 triệu/quý' },
    ],
  },

  // =========================================================================
  // BÀI 43: Ngân sách và phân tích sai lệch (Flexible Budget & Variance Bridge)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Thác ngân sách tổng thể',
        caption:
          'Ngân sách tổng thể đi từ dự báo tiêu thụ qua tồn kho và định mức sản xuất, rồi loại khấu hao để lập ngân sách tiền mặt.',
        type: 'pipeline',
        states: [
          {
            label: 'Dự toán chuẩn (10k áo)',
            config: {
              ariaLabel: 'Chuỗi ngân sách tổng thể ở mức kế hoạch 10000 áo',
              header: 'Chuỗi Ngân sách tổng thể — Bình An (Kế hoạch 10.000 áo)',
              stages: [
                { label: '1. Tiêu thụ', cap: '10.000 áo', color: 'gold' },
                { label: '2. Sản xuất', cap: '+Tồn mục tiêu', color: 'teal' },
                { label: '3. CP Đầu vào', cap: '15.000 m vải', color: 'violet' },
                { label: '4. Tiền mặt', cap: 'Loại khấu hao', color: 'teal' },
              ],
              throughput: 'EBIT Tĩnh = 300 tr · Đủ dòng tiền',
              throughputTone: 'teal',
            },
          },
          {
            label: 'Đơn tăng 20% (12k áo)',
            config: {
              ariaLabel: 'Áp lực vật tư và tiền mặt khi sản lượng tăng 20 phần trăm',
              header: 'Đơn thực 12.000 áo — Khóa ngân sách tĩnh sẽ thiếu vật tư',
              stages: [
                { label: '1. Tiêu thụ', cap: '12.000 áo', color: 'gold' },
                { label: '2. Sản xuất', cap: '+20% công suất', color: 'teal' },
                { label: '3. CP Đầu vào', cap: '18.000 m chuẩn', bottleneck: true },
                { label: '4. Tiền mặt', cap: 'Cần hạn mức', color: 'coral' },
              ],
              throughput: 'Cần Ngân sách linh hoạt (+240 tr)',
              throughputTone: 'gold',
            },
          },
        ],
      },
      {
        shortTitle: 'Cầu nối 3 cấp độ',
        caption:
          'Ngân sách linh hoạt 460 triệu tách công tăng sản lượng (+160) khỏi sai lệch hiệu suất (-10) để ra EBIT thực tế 450 triệu.',
        type: 'waterfall',
        states: [
          {
            label: 'Cầu nối Linh hoạt 3 cấp',
            config: {
              ariaLabel: 'Cầu nối lợi nhuận từ Ngân sách tĩnh sang Thực tế',
              unit: 'triệu đồng',
              items: [
                { label: 'EBIT Tĩnh', value: 300, kind: 'start', color: 'gold' },
                { label: 'Sản lượng', value: 160, kind: 'delta', color: 'teal' },
                { label: 'Linh hoạt', value: 460, kind: 'total', color: 'violet' },
                { label: 'Lệch Cấp 2-3', value: -10, kind: 'delta', color: 'coral' },
                { label: 'Thực tế', value: 450, kind: 'total', color: 'teal' },
              ],
            },
          },
          {
            label: 'Chỉ nhìn Cấp 1 (Bị mờ)',
            config: {
              ariaLabel: 'So sánh trực tiếp Thực tế với Ngân sách tĩnh ở Cấp 1',
              unit: 'triệu đồng',
              items: [
                { label: 'EBIT Tĩnh', value: 300, kind: 'start', color: 'gold' },
                { label: 'Gộp chung', value: 150, kind: 'delta', color: 'teal' },
                { label: 'Thực tế', value: 450, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Nghịch lý Giá − Lượng',
        caption:
          'Mua vải rẻ tiết kiệm 96 triệu (F) nhưng gây hao hụt 1.200 m ở xưởng làm mất đúng 96 triệu (U), triệt tiêu nhau ở Cấp 2.',
        type: 'compare',
        states: [
          {
            label: 'Cấp 2 triệt tiêu (Tổng = 0)',
            config: {
              layout: 'scale',
              ariaLabel: 'Cân bằng giả tạo giữa sai lệch Giá thuận lợi và Lượng bất lợi',
              left: { label: 'Lệch Giá (Thu mua)', value: 96, display: '-96 tr (F)', color: 'teal' },
              right: { label: 'Lệch Lượng (Xưởng)', value: 96, display: '+96 tr (U)', color: 'coral' },
              verdict: 'Tổng lệch = 0 → Che giấu 1.200 m vải hao hụt!',
            },
          },
          {
            label: 'Đúng định mức chất lượng',
            config: {
              layout: 'scale',
              ariaLabel: 'Tình huống giữ đúng chất lượng nguyên liệu đầu vào',
              left: { label: 'Mua đúng giá SP', value: 0, display: '0 tr (SP=80k)', color: 'gold' },
              right: { label: 'Không hao hụt', value: 96, display: 'Tiết kiệm 1.200m', color: 'teal' },
              verdict: 'Gắn KPI chất lượng đầu vào tránh tối ưu cục bộ',
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Máy tách Sai lệch Giá mua & Lượng tiêu hao (Cấp 3)',
      formulaIndex: 1,
      inputs: [
        { key: 'qOut', label: 'Sản lượng thực (áo)', min: 8000, max: 15000, step: 500, value: 12000, unit: 'áo' },
        { key: 'ap', label: 'Đơn giá vải thực AP', min: 65, max: 95, step: 1, value: 75, unit: 'k/m' },
        { key: 'aq', label: 'Lượng vải dùng thực AQ', min: 14000, max: 23000, step: 200, value: 19200, unit: 'm' },
      ],
      compute(v) {
        const sp = 80
        const sq = v.qOut * 1.5
        const priceVar = (v.aq * (v.ap - sp)) / 1000
        const qtyVar = (sp * (v.aq - sq)) / 1000
        const totalVar = priceVar + qtyVar
        const fmtVar = (x) =>
          Math.abs(x) < 1e-6 ? '0 tr' : `${x > 0 ? '+' : ''}${fmtVi(x, 1)} tr (${x < 0 ? 'F' : 'U'})`
        return {
          outputs: [
            { label: 'Lượng chuẩn SQ', value: `${fmtVi(sq, 0)} m`, tone: 'accent' },
            { label: 'Sai lệch Giá (Mua)', value: fmtVar(priceVar), tone: priceVar <= 0 ? 'ok' : 'bad' },
            { label: 'Sai lệch Lượng (Xưởng)', value: fmtVar(qtyVar), tone: qtyVar <= 0 ? 'ok' : 'bad' },
            { label: 'Tổng lệch Cấp 2', value: fmtVar(totalVar), tone: totalVar < 0 ? 'ok' : totalVar === 0 ? 'warn' : 'bad' },
          ],
          bars: [
            { label: 'Chuẩn linh hoạt (SQ×SP)', value: (sq * sp) / 1000, max: 2200, display: `${fmtVi((sq * sp) / 1000, 0)} tr`, color: 'gold' },
            { label: 'Chi phí thực (AQ×AP)', value: (v.aq * v.ap) / 1000, max: 2200, display: `${fmtVi((v.aq * v.ap) / 1000, 0)} tr`, color: totalVar <= 0 ? 'teal' : 'coral' },
            { label: '|Sai lệch Giá|', value: Math.abs(priceVar), max: 400, display: fmtVar(priceVar), color: priceVar <= 0 ? 'teal' : 'coral' },
            { label: '|Sai lệch Lượng|', value: Math.abs(qtyVar), max: 400, display: fmtVar(qtyVar), color: qtyVar <= 0 ? 'teal' : 'coral' },
          ],
          takeaway:
            priceVar < 0 && qtyVar > 0
              ? `Nghịch lý vải rẻ: Thu mua thuận lợi ${fmtVi(Math.abs(priceVar), 1)} tr (F) nhưng xưởng tiêu hao thêm ${fmtVi(v.aq - sq, 0)} m làm mất ${fmtVi(qtyVar, 1)} tr (U).`
              : `Tổng sai lệch Cấp 2 là ${fmtVar(totalVar)} so với định mức linh hoạt ${fmtVi(sq, 0)} m tại ${fmtVi(v.qOut, 0)} áo.`,
        }
      },
    },
    workedChips: [
      { label: 'EBIT Tĩnh (10k)', value: '300 triệu' },
      { label: 'Linh hoạt (12k)', value: '460 triệu' },
      { label: 'Lệch Giá vải', value: '-96 tr (F)' },
      { label: 'Lệch Lượng vải', value: '+96 tr (U)' },
      { label: 'EBIT Thực tế', value: '450 triệu' },
    ],
    workedVisual: {
      type: 'waterfall',
      steps: [
        {
          ariaLabel: 'Bước 1 Dựng ngân sách linh hoạt 460 triệu',
          unit: 'triệu đồng',
          items: [
            { label: 'EBIT Tĩnh', value: 300, kind: 'start', color: 'gold' },
            { label: 'SL +2k áo', value: 160, kind: 'delta', color: 'teal' },
            { label: 'Linh hoạt', value: 460, kind: 'total', color: 'violet' },
          ],
        },
        {
          ariaLabel: 'Bước 2 Tách sai lệch Cấp 3 nguyên liệu vải',
          unit: 'triệu đồng',
          items: [
            { label: 'EBIT Tĩnh', value: 300, kind: 'start', color: 'gold' },
            { label: 'SL +2k áo', value: 160, kind: 'delta', color: 'teal' },
            { label: 'Linh hoạt', value: 460, kind: 'total', color: 'violet' },
            { label: 'Giá vải (F)', value: 96, kind: 'delta', color: 'teal' },
            { label: 'Lượng (U)', value: -96, kind: 'delta', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 3 Hoàn tất cầu nối sang lợi nhuận thực tế 450 triệu',
          unit: 'triệu đồng',
          items: [
            { label: 'Tĩnh', value: 300, kind: 'start', color: 'gold' },
            { label: '+2k áo', value: 160, kind: 'delta', color: 'teal' },
            { label: 'Linh hoạt', value: 460, kind: 'total', color: 'violet' },
            { label: 'Giá (F)', value: 96, kind: 'delta', color: 'teal' },
            { label: 'Lượng (U)', value: -96, kind: 'delta', color: 'coral' },
            { label: 'Định phí', value: -10, kind: 'delta', color: 'coral' },
            { label: 'Thực tế', value: 450, kind: 'total', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chi vải 1.440 = Linh hoạt 1.440 → 0 lỗi',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Giá -96 (F) che lấp hao hụt +96 (U) · 1.200 m vải',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Vượt chi 25 vs Tĩnh 20 → Phạt vượt +5 triệu',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'So Linh hoạt 24 tr → Thực vượt chỉ +1 triệu',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Báo thấp doanh thu, thổi cao định mức để dễ đạt',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Tách dự báo khỏi thưởng & dùng Rolling Forecast',
      },
    ],
    miniCaseChips: [
      { label: 'Định mức SQ', value: '10.000 kg' },
      { label: 'Thực dùng AQ', value: '10.600 kg' },
      { label: 'Sai lệch Giá', value: '-21,2 tr (F)' },
      { label: 'Sai lệch Lượng', value: '+15,0 tr (U)' },
    ],
  },

  // =========================================================================
  // BÀI 44: Vốn lưu động và thanh khoản (Working Capital, CCC & 2/10 net 30)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Chu kỳ tiền mặt CCC',
        caption:
          'Kéo giảm Ngày tồn kho (DIO) làm thu hẹp Chu kỳ chuyển đổi tiền mặt CCC và giải phóng vốn bị giam.',
        type: 'timeline',
        slider: { label: 'Ngày tồn kho (DIO)', min: 20, max: 80, step: 5, value: 60, unit: 'ngày' },
        build(dio) {
          return {
            ariaLabel: 'Mô phỏng co giãn Chu kỳ chuyển đổi tiền mặt CCC theo DIO',
            mode: 'ccc',
            dio,
            dso: 55,
            dpo: 30,
          }
        },
      },
      {
        shortTitle: 'Thanh khoản tĩnh vs thực',
        caption:
          'Tỷ số hiện hành 2,2× trông an toàn nhưng khi loại tồn kho và nợ khó đòi, tỷ số nhanh thực tụt dưới ngưỡng 1,0×.',
        type: 'compare',
        states: [
          {
            label: 'Trên sổ sách cuối kỳ',
            config: {
              layout: 'bars',
              ariaLabel: 'So sánh Tỷ số hiện hành và Tỷ số nhanh trên sổ sách',
              max: 2.5,
              threshold: { value: 1.0, label: 'Ngưỡng an toàn 1,0×' },
              items: [
                { label: 'Tỷ số hiện hành', value: 2.2, display: '2,20× (Có Inv)', color: 'gold' },
                { label: 'Tỷ số nhanh (QR)', value: 1.1, display: '1,10× (Bỏ Inv)', color: 'teal' },
                { label: 'Tiền / Nợ ngắn hạn', value: 0.35, display: '0,35× (Tiền)', color: 'violet' },
              ],
            },
          },
          {
            label: 'Loại tồn ế & nợ khó đòi',
            config: {
              layout: 'bars',
              ariaLabel: 'Thanh khoản thực sau khi loại hàng ế và nợ phải thu quá hạn',
              max: 2.5,
              threshold: { value: 1.0, label: 'Ngưỡng an toàn 1,0×' },
              items: [
                { label: 'Hiện hành điều chỉnh', value: 1.45, display: '1,45×', color: 'gold' },
                { label: 'Tỷ số nhanh thực', value: 0.78, display: '0,78× (Thiếu)', color: 'coral' },
                { label: 'Tiền / Nợ ngắn hạn', value: 0.35, display: '0,35×', color: 'coral' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Chi phí bỏ chiết khấu',
        caption:
          'Từ bỏ chiết khấu 2/10 net 30 để trả chậm thêm 20 ngày tốn 44,6%/năm — đắt gấp gần 5 lần lãi vay ngân hàng 9%/năm.',
        type: 'compare',
        states: [
          {
            label: 'Điều khoản 2/10 net 30',
            config: {
              layout: 'bars',
              ariaLabel: 'So sánh lãi vay ngân hàng 9% với chi phí bỏ chiết khấu 2/10 net 30',
              max: 50,
              threshold: { value: 9, label: 'Hạn mức NH 9%' },
              items: [
                { label: 'Bỏ 2/10 net 30', value: 44.59, display: '44,6%/năm', color: 'coral' },
                { label: 'Xấp xỉ lãi đơn', value: 37.24, display: '37,2%/năm', color: 'gold' },
                { label: 'Vay hạn mức NH', value: 9, display: '9,0%/năm', color: 'teal' },
              ],
            },
          },
          {
            label: 'Điều khoản 3/15 net 45',
            config: {
              layout: 'bars',
              ariaLabel: 'So sánh lãi vay ngân hàng 9% với chi phí bỏ chiết khấu 3/15 net 45',
              max: 50,
              threshold: { value: 9, label: 'Hạn mức NH 9%' },
              items: [
                { label: 'Bỏ 3/15 net 45', value: 44.87, display: '44,9%/năm', color: 'coral' },
                { label: 'Xấp xỉ lãi đơn', value: 37.63, display: '37,6%/năm', color: 'gold' },
                { label: 'Vay hạn mức NH', value: 9, display: '9,0%/năm', color: 'teal' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Máy tính Chu kỳ tiền (CCC) & Lượng tiền giải phóng',
      formulaIndex: 1,
      inputs: [
        { key: 'dio', label: 'Ngày tồn kho (DIO)', min: 20, max: 75, step: 1, value: 45, unit: 'ngày' },
        { key: 'dso', label: 'Ngày thu nợ (DSO)', min: 15, max: 70, step: 1, value: 40, unit: 'ngày' },
        { key: 'dpo', label: 'Ngày trả NCC (DPO)', min: 15, max: 60, step: 1, value: 30, unit: 'ngày' },
      ],
      compute(v) {
        const ccc = v.dio + v.dso - v.dpo
        const nwc = v.dio * 0.8 + v.dso * 1.0 - v.dpo * 0.8
        const released = 79 - nwc
        return {
          outputs: [
            { label: 'Chu kỳ tiền CCC', value: `${fmtVi(ccc, 0)} ngày`, tone: ccc <= 55 ? 'ok' : ccc <= 80 ? 'warn' : 'bad' },
            { label: 'Vốn lưu động NWC', value: `${fmtVi(nwc, 1)} tỷ`, tone: nwc <= 55 ? 'ok' : 'warn' },
            { label: 'Tiền giải phóng vs gốc', value: `${released >= 0 ? '+' : ''}${fmtVi(released, 1)} tỷ`, tone: released >= 0 ? 'ok' : 'bad' },
          ],
          bars: [
            { label: 'Tồn kho (0,8 tỷ/ngày)', value: v.dio * 0.8, max: 70, display: `${fmtVi(v.dio * 0.8, 1)} tỷ`, color: 'gold' },
            { label: 'Phải thu (1,0 tỷ/ngày)', value: v.dso * 1.0, max: 70, display: `${fmtVi(v.dso * 1.0, 1)} tỷ`, color: 'violet' },
            { label: 'Phải trả (0,8 tỷ/ngày)', value: v.dpo * 0.8, max: 70, display: `${fmtVi(v.dpo * 0.8, 1)} tỷ`, color: 'teal' },
          ],
          takeaway:
            released >= 0
              ? `So với hiện trạng Minh An (CCC 85 ngày, NWC 79 tỷ), cấu hình mới giải phóng +${fmtVi(released, 1)} tỷ tiền mặt.`
              : `CCC kéo dài lên ${fmtVi(ccc, 0)} ngày khiến doanh nghiệp phải bơm thêm ${fmtVi(-released, 1)} tỷ nuôi vốn lưu động.`,
        }
      },
    },
    workedChips: [
      { label: 'CCC ban đầu', value: '85 ngày' },
      { label: 'CCC sau tối ưu', value: '55 ngày' },
      { label: 'Tiền giải phóng', value: '+27 tỷ đồng' },
      { label: 'Bỏ 2/10 net 30', value: '44,59%/năm' },
      { label: 'Lãi hạn mức NH', value: '8,5%/năm' },
    ],
    workedVisual: {
      type: 'timeline',
      steps: [
        {
          ariaLabel: 'Bước 1 Chu kỳ tiền hiện tại 85 ngày của Minh An',
          mode: 'ccc',
          dio: 60,
          dso: 55,
          dpo: 30,
        },
        {
          ariaLabel: 'Bước 2 Nén DIO và DSO đưa CCC xuống 55 ngày, giải phóng 27 tỷ',
          mode: 'ccc',
          dio: 45,
          dso: 40,
          dpo: 30,
        },
        {
          ariaLabel: 'Bước 3 Trả ngày 10 hưởng chiết khấu 2% đưa CCC thành 75 ngày',
          mode: 'ccc',
          dio: 45,
          dso: 40,
          dpo: 10,
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Trả chậm thêm 20 ngày = Vốn miễn phí',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Bỏ 2/10 net 30 tốn 44,59%/năm (> 5× lãi NH)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Current Ratio > 2,0 → Không lo thiếu tiền',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Tồn kho lỗi thời & AR quá hạn → Tỷ số nhanh < 1',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Nhân chung ΔCCC với 1 tỷ/ngày = 30 tỷ',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Tách 15d×0,8 + 15d×1,0 = 27 tỷ chính xác',
      },
    ],
    miniCaseChips: [
      { label: 'Điều khoản', value: '3/15 net 45' },
      { label: 'Lãi kỳ 30 ngày', value: '3,09%' },
      { label: 'Chi phí quy năm', value: '44,87%/năm' },
      { label: 'Rút hạn mức NH', value: '9,0%/năm (Lợi lớn)' },
    ],
  },

  // =========================================================================
  // BÀI 45: Tiền tệ, ngân hàng và nguồn vốn (Capital Structure, WACC & EPS–EBIT)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Sơ cấp vs Thứ cấp',
        caption:
          'Thị trường sơ cấp đưa vốn mới thẳng vào két doanh nghiệp; thị trường thứ cấp chỉ chuyển nhượng cổ phiếu giữa các nhà đầu tư.',
        type: 'compare',
        states: [
          {
            label: 'Sơ cấp vs Thứ cấp',
            config: {
              layout: 'split',
              ariaLabel: 'So sánh Thị trường Sơ cấp và Thị trường Thứ cấp',
              centerArrow: '≠',
              left: {
                title: 'Thị trường Sơ cấp',
                badge: 'Doanh nghiệp phát hành',
                color: 'teal',
                rows: [
                  ['Bên bán', 'Doanh nghiệp'],
                  ['Tiền chảy vào', 'Két công ty (+)'],
                  ['Tác động BCTC', 'Tăng Nợ / VCSH'],
                  ['Ví dụ', 'IPO, Trái phiếu'],
                ],
              },
              right: {
                title: 'Thị trường Thứ cấp',
                badge: 'Giao dịch trên sàn',
                color: 'gold',
                rows: [
                  ['Bên bán', 'Cổ đông cũ'],
                  ['Tiền chảy vào', 'Nhà đầu tư (+)'],
                  ['Tiền vào công ty', '0 đồng!'],
                  ['Vai trò chính', 'Tạo thanh khoản'],
                ],
              },
            },
          },
          {
            label: 'Khớp kỳ hạn nguồn vốn',
            config: {
              layout: 'split',
              ariaLabel: 'Nguyên tắc khớp kỳ hạn nguồn vốn ngắn hạn và dài hạn',
              centerArrow: '⇄',
              left: {
                title: 'Vốn ngắn hạn (≤1 năm)',
                badge: 'Hạn mức tín dụng NH',
                color: 'gold',
                rows: [
                  ['Tài sản tài trợ', 'Tồn & Phải thu'],
                  ['Chi phí vốn', 'Thấp, linh hoạt'],
                  ['Rủi ro lệch kỳ', 'Căng khi đảo nợ'],
                  ['Áp dụng', 'Vốn lưu động'],
                ],
              },
              right: {
                title: 'Vốn dài hạn (>1 năm)',
                badge: 'Trái phiếu & Cổ phần',
                color: 'violet',
                rows: [
                  ['Tài sản tài trợ', 'Nhà xưởng, Máy'],
                  ['Chi phí vốn', 'WACC dài hạn'],
                  ['Đánh đổi cấu trúc', 'Thuế vs Kiệt quệ'],
                  ['Áp dụng', 'Mở rộng dài hạn'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: 'Giao cắt EPS – EBIT',
        caption:
          'Vượt ngưỡng giao cắt EBIT* = 100 tỷ, vay 40% nợ khuếch đại EPS vượt vốn chủ; dưới ngưỡng đó lãi vay bào mòn cổ đông.',
        type: 'curves',
        slider: { label: 'Lợi nhuận EBIT', min: 40, max: 180, step: 10, value: 100, unit: 'tỷ' },
        build(ebit) {
          return {
            ariaLabel: 'Đường EPS theo EBIT của Logistics Đông Hải',
            xMin: 40,
            xMax: 180,
            yMin: 0,
            yMax: 3800,
            xLabel: 'EBIT (tỷ đồng)',
            yLabel: 'EPS (đồng/cp)',
            cursorX: ebit,
            shade:
              ebit > 100
                ? { fromX: 100, toX: ebit, color: 'teal', label: 'Vay nợ thắng' }
                : ebit < 100
                  ? { fromX: ebit, toX: 100, color: 'coral', label: 'Vốn chủ thắng' }
                  : undefined,
            series: [
              { label: 'PA1 (100% Vốn)', color: 'gold', points: [[40, 640], [180, 2880]] },
              { label: 'PA2 (Vay 40%)', color: 'teal', points: [[40, 0], [180, 3733.33]] },
            ],
            markers: [{ x: 100, y: 1600, label: 'EBIT* = 100 tỷ', color: 'violet' }],
          }
        },
      },
      {
        shortTitle: 'Đánh đổi WACC chữ U',
        caption:
          'Nợ vay giúp hạ WACC ban đầu nhờ lá chắn thuế, nhưng vượt ngưỡng tối ưu sẽ làm chi phí kiệt quệ tài chính kéo WACC tăng vọt.',
        type: 'curves',
        states: [
          {
            label: 'Dòng tiền ổn định (Đông Hải)',
            config: {
              ariaLabel: 'Đường cong WACC hình chữ U theo lý thuyết đánh đổi',
              xMin: 0,
              xMax: 80,
              yMin: 8,
              yMax: 16,
              xLabel: 'Tỷ lệ Nợ / Tổng vốn (D/V %)',
              yLabel: 'Chi phí vốn (%)',
              shade: { fromX: 30, toX: 50, color: 'teal', label: 'Vùng tối ưu' },
              series: [
                {
                  label: 'WACC Trade-off',
                  color: 'teal',
                  points: [[0, 12.3], [15, 11.45], [30, 10.85], [40, 10.58], [50, 10.75], [65, 11.9], [80, 14.2]],
                },
                {
                  label: 'MM + Lá chắn thuế',
                  color: 'gold',
                  dashed: true,
                  points: [[0, 12.3], [20, 11.4], [40, 10.58], [60, 9.8], [80, 9.0]],
                },
              ],
              markers: [{ x: 40, y: 10.58, label: 'Tối ưu 40% (10,58%)', color: 'teal' }],
            },
          },
          {
            label: 'Rủi ro biến động cao',
            config: {
              ariaLabel: 'Công ty rủi ro cao có ngưỡng nợ tối ưu thấp hơn',
              xMin: 0,
              xMax: 80,
              yMin: 8,
              yMax: 18,
              xLabel: 'Tỷ lệ Nợ / Tổng vốn (D/V %)',
              yLabel: 'Chi phí vốn (%)',
              shade: { fromX: 10, toX: 30, color: 'gold', label: 'Trần nợ hẹp' },
              series: [
                {
                  label: 'WACC Kiệt quệ',
                  color: 'coral',
                  points: [[0, 13.5], [10, 12.9], [20, 12.6], [30, 12.95], [45, 14.1], [60, 15.7], [80, 17.6]],
                },
                {
                  label: 'Chỉ tính thuế',
                  color: 'gold',
                  dashed: true,
                  points: [[0, 13.5], [40, 12.0], [80, 10.5]],
                },
              ],
              markers: [{ x: 20, y: 12.6, label: 'Tối ưu 20% (12,6%)', color: 'coral' }],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Máy tính WACC, Đòn bẩy nợ & Điểm giao cắt EPS–EBIT',
      formulaIndex: 1,
      inputs: [
        { key: 'dPct', label: 'Tỷ trọng Nợ vay (D/V)', min: 0, max: 70, step: 5, value: 40, unit: '%' },
        { key: 'ebit', label: 'EBIT dự kiến năm', min: 40, max: 200, step: 10, value: 160, unit: 'tỷ' },
        { key: 'rd', label: 'Lãi suất nợ Rd', min: 6, max: 14, step: 0.5, value: 10, unit: '%' },
      ],
      compute(v) {
        const d = v.dPct
        const debt = 1000 * (d / 100)
        const eq = 1000 - debt
        const shares = eq / 20
        const interest = debt * (v.rd / 100)
        const re = 12.3 + Math.max(0, d - 40) * 0.15
        const rdAfter = (v.rd + Math.max(0, d - 50) * 0.2) * 0.8
        const wacc = (1 - d / 100) * re + (d / 100) * rdAfter
        const epsNoDebt = (v.ebit * 0.8 * 1000) / 50
        const epsDebt = ((v.ebit - interest) * 0.8 * 1000) / shares
        const ebitStar = 10 * v.rd
        return {
          outputs: [
            { label: 'WACC cấu trúc', value: `${fmtVi(wacc, 2)}%`, tone: wacc <= 11 ? 'ok' : wacc <= 12 ? 'warn' : 'bad' },
            { label: 'EPS (100% Vốn chủ)', value: `${fmtVi(epsNoDebt, 0)} đ`, tone: 'accent' },
            { label: `EPS (${d}% Nợ vay)`, value: `${fmtVi(epsDebt, 0)} đ`, tone: epsDebt >= epsNoDebt ? 'ok' : epsDebt > 0 ? 'warn' : 'bad' },
            { label: 'Giao cắt EBIT*', value: d > 0 ? `${fmtVi(ebitStar, 0)} tỷ` : 'Không vay', tone: 'accent' },
          ],
          bars: [
            { label: 'EPS 100% Vốn chủ', value: Math.max(0, epsNoDebt), max: 4500, display: `${fmtVi(epsNoDebt, 0)} đ`, color: 'gold' },
            { label: `EPS (${d}% Nợ)`, value: Math.max(0, epsDebt), max: 4500, display: `${fmtVi(epsDebt, 0)} đ`, color: epsDebt >= epsNoDebt ? 'teal' : 'coral' },
            { label: 'Lãi vay hàng năm', value: interest, max: 100, display: `${fmtVi(interest, 1)} tỷ`, color: 'violet' },
          ],
          takeaway:
            d === 0
              ? `Không vay nợ giữ EPS an toàn ở ${fmtVi(epsNoDebt, 0)} đ nhưng bỏ lỡ lá chắn thuế của nợ.`
              : v.ebit > ebitStar
                ? `Vì EBIT ${fmtVi(v.ebit, 0)} tỷ vượt ngưỡng ${fmtVi(ebitStar, 0)} tỷ, đòn bẩy ${d}% nâng EPS lên ${fmtVi(epsDebt, 0)} đ (WACC ${fmtVi(wacc, 2)}%).`
                : `Cẩn trọng: EBIT ${fmtVi(v.ebit, 0)} tỷ thấp hơn ngưỡng ${fmtVi(ebitStar, 0)} tỷ khiến lãi vay ${fmtVi(interest, 1)} tỷ kéo EPS tụt xuống ${fmtVi(epsDebt, 0)} đ.`,
        }
      },
    },
    workedChips: [
      { label: 'CAPM R_e', value: '12,3%' },
      { label: 'Nợ sau thuế', value: '8,0%' },
      { label: 'WACC (60/40)', value: '10,58%' },
      { label: 'Giao cắt EBIT*', value: '100 tỷ' },
      { label: 'EPS tại EBIT*', value: '1.600 đ' },
    ],
    workedVisual: {
      type: 'curves',
      steps: [
        {
          ariaLabel: 'Bước 1 CAPM và WACC tại cấu trúc 40% nợ Đông Hải',
          xMin: 0,
          xMax: 70,
          yMin: 6,
          yMax: 16,
          xLabel: 'Tỷ trọng Nợ D/V (%)',
          yLabel: 'Chi phí vốn (%)',
          cursorX: 40,
          series: [
            { label: 'R_e (CAPM)', color: 'gold', points: [[0, 12.3], [40, 12.3], [70, 15.0]] },
            { label: 'WACC mục tiêu', color: 'teal', points: [[0, 12.3], [20, 11.44], [40, 10.58], [55, 10.9], [70, 12.2]] },
            { label: 'R_d(1−T)', color: 'violet', dashed: true, points: [[0, 8.0], [70, 8.0]] },
          ],
          markers: [{ x: 40, y: 10.58, label: 'WACC = 10,58%', color: 'teal' }],
        },
        {
          ariaLabel: 'Bước 2 Điểm giao cắt EPS EBIT bằng 100 tỷ',
          xMin: 40,
          xMax: 180,
          yMin: 0,
          yMax: 3800,
          xLabel: 'EBIT (tỷ đồng)',
          yLabel: 'EPS (đồng/cp)',
          cursorX: 100,
          series: [
            { label: 'PA1 (100% Vốn)', color: 'gold', points: [[40, 640], [180, 2880]] },
            { label: 'PA2 (400 tỷ Nợ)', color: 'teal', points: [[40, 0], [180, 3733.33]] },
          ],
          markers: [{ x: 100, y: 1600, label: 'EBIT* 100 tỷ (1.600đ)', color: 'violet' }],
        },
        {
          ariaLabel: 'Bước 3 Đối chiếu độ nhạy EPS ở mức suy yếu 40 tỷ và thuận lợi 160 tỷ',
          xMin: 40,
          xMax: 180,
          yMin: 0,
          yMax: 3800,
          xLabel: 'EBIT (tỷ đồng)',
          yLabel: 'EPS (đồng/cp)',
          cursorX: 160,
          shade: { fromX: 100, toX: 160, color: 'teal', label: 'Vùng lợi thế Nợ' },
          series: [
            { label: 'PA1 (100% Vốn)', color: 'gold', points: [[40, 640], [180, 2880]] },
            { label: 'PA2 (400 tỷ Nợ)', color: 'teal', points: [[40, 0], [180, 3733.33]] },
          ],
          markers: [
            { x: 40, y: 0, label: 'EBIT 40 → EPS 0đ', color: 'coral' },
            { x: 100, y: 1600, label: 'EBIT* 100 tỷ', color: 'violet' },
            { x: 160, y: 3200, label: 'EBIT 160 → 3.200đ', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Không trả lãi vay → Chi phí vốn chủ = 0%',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cổ đông đòi R_e = 12,3% (> Nợ sau thuế 8,0%)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Dùng trọng số sổ sách & quên nhân (1 − T)',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trọng số giá thị trường & R_d(1−T) = 8,0%',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Cổ phiếu tăng giá trên sàn → Công ty có thêm tiền',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Thị trường thứ cấp chỉ chuyển tiền giữa NĐT',
      },
    ],
    miniCaseChips: [
      { label: 'CAPM R_e', value: '11,5%' },
      { label: 'Nợ sau thuế', value: '7,2%' },
      { label: 'WACC (60/40)', value: '9,78%' },
      { label: 'IRR vs WACC', value: '9,5% < 9,78% (Từ chối)' },
    ],
  },

  // =========================================================================
  // BÀI 46: Thẩm định đầu tư (NPV, IRR, Tax Shield & An Gia Pilot — EXTRA VISUAL)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'NPV, IRR & Giao nhau',
        caption:
          'Kéo suất chiết khấu r: dưới 6,25% Máy B thắng; trên 6,25% Máy A dẫn trước và cắt trục 0 tại IRR = 17,1%.',
        type: 'curves',
        slider: { label: 'Suất chiết khấu r', min: 0, max: 35, step: 0.5, value: 10, unit: '%' },
        build(rPct) {
          const xs = [0, 2.5, 5, 6.25, 10, 12.96, 15, 17.08, 20, 25, 30, 35]
          const ptsA = sampleCurve((r) => npv2Y(-100, 100, 20, r), xs)
          const ptsB = sampleCurve((r) => npv2Y(-100, 20, 105, r), xs)
          return {
            ariaLabel: 'Đường NPV theo suất chiết khấu r của Máy A và Máy B',
            xMin: 0,
            xMax: 35,
            yMin: -30,
            yMax: 28,
            xLabel: 'Chiết khấu r (% · IRR B 13%, A 17,1%)',
            yLabel: 'NPV (triệu)',
            cursorX: rPct,
            shade:
              rPct < 6.25
                ? { fromX: 0, toX: 6.25, color: 'gold', label: 'Máy B thắng' }
                : rPct <= 17.08
                  ? { fromX: 6.25, toX: 17.08, color: 'teal', label: 'Máy A thắng' }
                  : { fromX: 17.08, toX: 35, color: 'coral', label: 'Cả 2 NPV âm' },
            series: [
              { label: 'Máy A (100/20)', color: 'teal', points: ptsA },
              { label: 'Máy B (20/105)', color: 'gold', points: ptsB },
            ],
            markers: [
              { x: 6.25, y: 11.83, label: 'Giao nhau 6,25%', color: 'violet' },
              { x: 17.08, y: 0, label: 'IRR_A = 17,1%', color: 'teal' },
            ],
          }
        },
      },
      {
        shortTitle: 'Dòng tiền tự do FCF',
        caption:
          'Khấu hao 300 triệu không chi tiền giúp giảm thuế 60 triệu (lá chắn D×T), nâng FCF từ 400 lên 460 triệu/năm.',
        type: 'waterfall',
        states: [
          {
            label: 'Thác FCF Minh Phát',
            config: {
              ariaLabel: 'Thác tính Dòng tiền tự do FCF của Bao bì Minh Phát',
              unit: 'triệu đồng/năm',
              items: [
                { label: 'EBITDA', value: 500, kind: 'start', color: 'gold' },
                { label: 'Khấu hao', value: -300, kind: 'delta', color: 'muted' },
                { label: 'EBIT', value: 200, kind: 'total', color: 'violet' },
                { label: 'Thuế 20%', value: -40, kind: 'delta', color: 'coral' },
                { label: 'NOPAT', value: 160, kind: 'total', color: 'gold' },
                { label: '+Khấu hao', value: 300, kind: 'delta', color: 'teal' },
                { label: 'FCF năm', value: 460, kind: 'total', color: 'teal' },
              ],
            },
          },
          {
            label: 'Công thức lá chắn D×T',
            config: {
              ariaLabel: 'Tách trực tiếp lá chắn thuế khấu hao 60 triệu',
              unit: 'triệu đồng/năm',
              items: [
                { label: 'EBITDA(1−T)', value: 400, kind: 'start', color: 'gold' },
                { label: 'Lá chắn D×T', value: 60, kind: 'delta', color: 'teal' },
                { label: 'FCF năm', value: 460, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Quy mô IRR vs NPV',
        caption:
          'Dự án nhỏ IRR 50% chỉ tạo 36,4 triệu NPV; dự án lớn IRR 30% đem về 181,8 triệu — chọn theo IRR mất 145,4 triệu giá trị.',
        type: 'compare',
        states: [
          {
            label: 'Dự án X nhỏ vs Y lớn',
            config: {
              layout: 'split',
              ariaLabel: 'So sánh dự án loại trừ nhau khác quy mô X và Y',
              centerArrow: 'vs',
              left: {
                title: 'Dự án nhỏ (X)',
                badge: 'IRR 50% nhưng quy mô bé',
                color: 'gold',
                rows: [
                  ['Vốn đầu tư I0', '100 triệu'],
                  ['Thu cuối Năm 1', '150 triệu'],
                  ['IRR nội bộ', '50,0% (Cao!)'],
                  ['NPV (r = 10%)', '+36,4 triệu'],
                ],
              },
              right: {
                title: 'Dự án lớn (Y)',
                badge: 'Tối đa hóa giá trị ròng',
                color: 'teal',
                rows: [
                  ['Vốn đầu tư I0', '1.000 triệu'],
                  ['Thu cuối Năm 1', '1.300 triệu'],
                  ['IRR nội bộ', '30,0%'],
                  ['NPV (r = 10%)', '+181,8 tr (Chọn)'],
                ],
              },
            },
          },
          {
            label: 'An Gia: Cửa hàng vs Kho',
            config: {
              layout: 'split',
              ariaLabel: 'So sánh hai phương án loại trừ nhau của Chuỗi bán lẻ An Gia',
              centerArrow: 'vs',
              left: {
                title: 'PA1: Cửa hàng nhỏ',
                badge: 'IRR cao, bỏ qua 100 tr Sunk',
                color: 'gold',
                rows: [
                  ['Vốn I0 thích hợp', '500 triệu'],
                  ['Thu Năm 1', '+672 triệu'],
                  ['IRR nội bộ', '34,4%'],
                  ['NPV (r = 12%)', '+100,0 triệu'],
                ],
              },
              right: {
                title: 'PA2: Kho trung tâm',
                badge: 'NPV cao nhất tại r = 12%',
                color: 'teal',
                rows: [
                  ['Vốn I0 thích hợp', '2.000 triệu'],
                  ['Thu N1 / N2', '1.200 / 1.344'],
                  ['IRR nội bộ', '17,3%'],
                  ['NPV (r = 12%)', '+142,86 tr ★'],
                ],
              },
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Máy thẩm định NPV, FCF, Hoàn vốn & Lá chắn thuế (3 năm)',
      formulaIndex: 0,
      inputs: [
        { key: 'ebitda', label: 'EBITDA tiết kiệm/năm', min: 300, max: 800, step: 20, value: 500, unit: 'triệu' },
        { key: 'r', label: 'Chi phí vốn WACC (r)', min: 4, max: 28, step: 1, value: 10, unit: '%' },
        { key: 'i0', label: 'Vốn đầu tư CapEx (I0)', min: 600, max: 1500, step: 50, value: 900, unit: 'triệu' },
      ],
      compute(v) {
        const dep = v.i0 / 3
        const taxRate = 0.2
        const taxShield = dep * taxRate
        const fcf = v.ebitda * (1 - taxRate) + taxShield
        const r = v.r / 100
        const pv = fcf / (1 + r) + fcf / (1 + r) ** 2 + fcf / (1 + r) ** 3
        const npv = pv - v.i0
        const payback = fcf > 0 ? v.i0 / fcf : 99
        return {
          outputs: [
            { label: 'FCF mỗi năm', value: `${fmtVi(fcf, 1)} tr`, tone: 'ok' },
            { label: 'Lá chắn thuế D×T', value: `+${fmtVi(taxShield, 1)} tr/năm`, tone: 'accent' },
            { label: 'Giá trị NPV', value: `${npv >= 0 ? '+' : ''}${fmtVi(npv, 2)} tr`, tone: npv > 0 ? 'ok' : 'bad' },
            { label: 'Hoàn vốn thô', value: payback <= 3 ? `${fmtVi(payback, 2)} năm` : '> 3 năm', tone: payback <= 2.3 ? 'ok' : payback <= 3 ? 'warn' : 'bad' },
          ],
          bars: [
            { label: 'Vốn đầu tư I0', value: v.i0, max: 1500, display: `${fmtVi(v.i0, 0)} tr`, color: 'coral' },
            { label: 'Hiện giá dòng tiền PV', value: Math.max(0, pv), max: 1800, display: `${fmtVi(pv, 1)} tr`, color: 'teal' },
            { label: 'Lá chắn thuế 3 năm', value: taxShield * 3, max: 400, display: `+${fmtVi(taxShield * 3, 1)} tr`, color: 'gold' },
            { label: 'NPV ròng tạo thêm', value: Math.max(0, npv), max: 900, display: `${npv >= 0 ? '+' : ''}${fmtVi(npv, 1)} tr`, color: 'violet' },
          ],
          takeaway:
            npv > 0
              ? `Đạt chuẩn phê duyệt: NPV = +${fmtVi(npv, 2)} triệu (gồm lá chắn thuế +${fmtVi(taxShield, 1)} tr/năm), hoàn vốn sau ${fmtVi(payback, 2)} năm.`
              : `Không đạt chuẩn: tại WACC ${fmtVi(v.r, 0)}%, hiện giá PV (${fmtVi(pv, 1)} tr) thấp hơn vốn I0 (${fmtVi(v.i0, 0)} tr) nên NPV âm ${fmtVi(npv, 2)} triệu.`,
        }
      },
    },
    workedChips: [
      { label: 'CapEx (I0)', value: '900 triệu' },
      { label: 'FCF mỗi năm', value: '460 triệu' },
      { label: 'Lá chắn thuế', value: '+60 tr/năm' },
      { label: 'NPV (10%)', value: '+243,95 tr' },
      { label: 'IRR dự án', value: '≈ 24,8%' },
    ],
    workedVisual: {
      type: 'waterfall',
      steps: [
        {
          ariaLabel: 'Bước 1 Tính EBIT, thuế và NOPAT của Minh Phát',
          unit: 'triệu đồng/năm',
          items: [
            { label: 'EBITDA', value: 500, kind: 'start', color: 'gold' },
            { label: 'Khấu hao', value: -300, kind: 'delta', color: 'muted' },
            { label: 'EBIT', value: 200, kind: 'total', color: 'violet' },
            { label: 'Thuế 20%', value: -40, kind: 'delta', color: 'coral' },
            { label: 'NOPAT', value: 160, kind: 'total', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 2 Cộng ngược khấu hao cho FCF 460 triệu và lá chắn thuế 60 triệu',
          unit: 'triệu đồng/năm',
          items: [
            { label: 'NOPAT', value: 160, kind: 'start', color: 'gold' },
            { label: '+Khấu hao', value: 300, kind: 'delta', color: 'teal' },
            { label: 'FCF năm', value: 460, kind: 'total', color: 'teal' },
            { label: 'Lá chắn D×T', value: 60, kind: 'total', color: 'violet' },
          ],
        },
        {
          ariaLabel: 'Bước 3 Chiết khấu dòng tiền về NPV +243,95 triệu đồng',
          unit: 'triệu đồng',
          items: [
            { label: 'Năm 0 (I0)', value: -900, kind: 'start', color: 'coral' },
            { label: 'PV Năm 1', value: 418.18, kind: 'delta', color: 'teal' },
            { label: 'PV Năm 2', value: 380.17, kind: 'delta', color: 'teal' },
            { label: 'PV Năm 3', value: 345.6, kind: 'delta', color: 'teal' },
            { label: 'NPV (10%)', value: 243.95, kind: 'total', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chọn dự án X vì IRR 50% > Y 30%',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'NPV_Y = 181,8 tr > NPV_X = 36,4 tr (lợi +145,4 tr)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Cộng 50 tr khảo sát đã chi vào I0',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Loại bỏ hoàn toàn chi phí chìm khỏi dòng tiền',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Coi kho có sẵn là miễn phí (CP = 0)',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trừ 80 tr/năm chi phí cơ hội tiền cho thuê mất đi',
      },
    ],
    miniCaseChips: [
      { label: 'Chiết khấu r', value: '12%' },
      { label: 'Chi phí chìm', value: '100 tr (Loại)' },
      { label: 'PA1 (Cửa hàng)', value: 'NPV +100 tr' },
      { label: 'PA2 (Kho TT)', value: 'NPV +142,86 tr' },
    ],
  },

  // =========================================================================
  // BÀI 47: Phân tích hiệu quả và phân bổ vốn (5-Factor DuPont, EVA & TP)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'DuPont 5 nhân tố',
        caption:
          'Cùng ROE 18%, Khối A đến từ vòng quay tài sản 1,2× và không nợ; Khối B phải gồng đòn bẩy 3,125× và mất 40% EBIT trả lãi.',
        type: 'tree',
        states: [
          {
            label: 'Khối A (Vận hành bền)',
            config: {
              ariaLabel: 'Phân rã DuPont 5 nhân tố của Khối Thiết bị A',
              root: { label: 'ROE Khối A', value: '18,0%' },
              branches: [
                { label: '1. Thuế (NI/EBT)', value: '0,80 (Thuế 20%)', color: 'gold', active: true },
                { label: '2. Lãi vay (EBT/EBIT)', value: '1,00 (Không nợ)', color: 'teal', active: true },
                { label: '3. Biên EBIT (EBIT/R)', value: '15,0%', color: 'gold', active: true },
                { label: '4. Vòng quay (R/TA)', value: '1,20 vòng (Nhanh!)', color: 'teal', active: true },
                { label: '5. Đòn bẩy (TA/E)', value: '1,25× (An toàn)', color: 'teal', active: true },
              ],
            },
          },
          {
            label: 'Khối B (Đòn bẩy nặng)',
            config: {
              ariaLabel: 'Phân rã DuPont 5 nhân tố của Khối Vật tư B',
              root: { label: 'ROE Khối B', value: '18,0%' },
              branches: [
                { label: '1. Thuế (NI/EBT)', value: '0,80 (Thuế 20%)', color: 'gold' },
                { label: '2. Lãi vay (EBT/EBIT)', value: '0,60 (Mất 40% lãi!)', color: 'coral', active: true },
                { label: '3. Biên EBIT (EBIT/R)', value: '15,0%', color: 'gold' },
                { label: '4. Vòng quay (R/TA)', value: '0,80 vòng (Chậm)', color: 'coral', active: true },
                { label: '5. Đòn bẩy (TA/E)', value: '3,125× (Rủi ro cao)', color: 'violet', active: true },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'ROI bình quân vs EVA',
        caption:
          'Dự án mới lãi 14% kéo ROI bình quân của Khối A từ 18% xuống 17,2%, nhưng vượt WACC 11% nên nâng EVA thêm +3 tỷ.',
        type: 'compare',
        states: [
          {
            label: 'So sánh EVA (tỷ đồng)',
            config: {
              layout: 'bars',
              ariaLabel: 'So sánh Lợi nhuận thặng dư EVA giữa Bộ phận A và B',
              max: 35,
              items: [
                { label: 'EVA Khối A + Dự án', value: 31, display: '+31,0 tỷ (+3)', color: 'teal' },
                { label: 'EVA Khối A gốc', value: 28, display: '+28,0 tỷ', color: 'gold' },
                { label: 'EVA Khối B gốc', value: 4, display: '+4,0 tỷ', color: 'coral' },
              ],
            },
          },
          {
            label: 'So sánh ROIC vs WACC (%)',
            config: {
              layout: 'bars',
              ariaLabel: 'So sánh tỷ suất sinh lời ROIC của Khối A, dự án mới và Khối B',
              max: 22,
              threshold: { value: 11, label: 'WACC = 11%' },
              items: [
                { label: 'ROIC Khối A gốc', value: 18, display: '18,0% (Cao)', color: 'teal' },
                { label: 'Dự án mới (Khối A)', value: 14, display: '14,0% (Nhận)', color: 'violet' },
                { label: 'ROIC Khối B gốc', value: 12, display: '12,0% (Sát)', color: 'gold' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Giá chuyển nội bộ TP_min',
        caption:
          'Khi kín công suất, sàn chuyển giao nội bộ bằng biến phí 320k cộng 160k chi phí cơ hội thành 480k (> 470k mua ngoài).',
        type: 'compare',
        states: [
          {
            label: 'Kín 100% công suất (Hoàng Gia)',
            config: {
              layout: 'scale',
              ariaLabel: 'Cân bằng Giá chuyển giao tối thiểu 480k so với mua ngoài 470k',
              left: { label: 'TP_min (320+160)', value: 480, display: '480k/chiếc', color: 'coral' },
              right: { label: 'Giá mua ngoài', value: 470, display: '470k/chiếc', color: 'teal' },
              verdict: '480k > 470k → Mua ngoài lợi cho tập đoàn +50 tr',
            },
          },
          {
            label: 'Còn công suất dư (CP cơ hội = 0)',
            config: {
              layout: 'scale',
              ariaLabel: 'Giá chuyển giao khi bên bán còn dư công suất',
              left: { label: 'TP_min (MC)', value: 320, display: '320k/chiếc', color: 'teal' },
              right: { label: 'Giá mua ngoài', value: 470, display: '470k/chiếc', color: 'gold' },
              verdict: '320k < 470k → Chuyển giao nội bộ giữ +150k/chiếc',
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Máy thử Xung đột ROI bình quân vs Lợi nhuận thặng dư EVA',
      formulaIndex: 1,
      inputs: [
        { key: 'nopatNew', label: 'NOPAT dự án mới', min: 6, max: 24, step: 1, value: 14, unit: 'tỷ' },
        { key: 'capNew', label: 'Vốn đầu tư dự án', min: 50, max: 200, step: 25, value: 100, unit: 'tỷ' },
        { key: 'wacc', label: 'Chi phí vốn WACC', min: 8, max: 16, step: 0.5, value: 11, unit: '%' },
      ],
      compute(v) {
        const baseNopat = 72
        const baseCap = 400
        const rate = v.wacc / 100
        const roiProj = (v.nopatNew / v.capNew) * 100
        const roiNew = ((baseNopat + v.nopatNew) / (baseCap + v.capNew)) * 100
        const evaBase = baseNopat - rate * baseCap
        const evaProj = v.nopatNew - rate * v.capNew
        const evaTotal = evaBase + evaProj
        return {
          outputs: [
            { label: 'ROIC dự án mới', value: `${fmtVi(roiProj, 1)}%`, tone: roiProj > v.wacc ? 'ok' : 'bad' },
            { label: 'ROIC gộp Khối A', value: `${fmtVi(roiNew, 1)}%`, tone: roiNew >= 18 ? 'ok' : 'warn' },
            { label: 'EVA dự án tăng thêm', value: `${evaProj >= 0 ? '+' : ''}${fmtVi(evaProj, 1)} tỷ`, tone: evaProj > 0 ? 'ok' : 'bad' },
            { label: 'Tổng EVA mới', value: `${evaTotal >= 0 ? '+' : ''}${fmtVi(evaTotal, 1)} tỷ`, tone: evaTotal > 0 ? 'ok' : 'bad' },
          ],
          bars: [
            { label: 'ROIC dự án (%)', value: roiProj, max: 30, display: `${fmtVi(roiProj, 1)}%`, color: roiProj > v.wacc ? 'teal' : 'coral' },
            { label: 'ROIC gộp sau nhận', value: roiNew, max: 30, display: `${fmtVi(roiNew, 1)}%`, color: 'gold' },
            { label: 'Chi phí vốn WACC', value: v.wacc, max: 30, display: `${fmtVi(v.wacc, 1)}%`, color: 'violet' },
          ],
          takeaway:
            roiProj > v.wacc && roiProj < 18
              ? `Xung đột thưởng ROI: Dự án kéo ROIC gộp từ 18% xuống ${fmtVi(roiNew, 1)}%, nhưng tạo thêm +${fmtVi(evaProj, 1)} tỷ EVA — phải chấp thuận!`
              : roiProj <= v.wacc
                ? `Dự án chỉ sinh ${fmtVi(roiProj, 1)}% ≤ WACC ${fmtVi(v.wacc, 1)}%, làm hao hụt ${fmtVi(evaProj, 1)} tỷ EVA nên cần từ chối.`
                : `Đồng thuận hoàn toàn: ROIC dự án ${fmtVi(roiProj, 1)}% vừa nâng ROIC gộp lên ${fmtVi(roiNew, 1)}% vừa tăng EVA +${fmtVi(evaProj, 1)} tỷ.`,
        }
      },
    },
    workedChips: [
      { label: 'ROE A vs B', value: '18,0% = 18,0%' },
      { label: 'Đòn bẩy A vs B', value: '1,25× vs 3,125×' },
      { label: 'EVA Khối A', value: '+28,0 tỷ' },
      { label: 'EVA Khối B', value: '+4,0 tỷ' },
      { label: 'A + Dự án mới', value: 'EVA +31,0 tỷ' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          layout: 'split',
          ariaLabel: 'Bước 1 So sánh DuPont 5 nhân tố Khối A và Khối B',
          centerArrow: 'vs',
          left: {
            title: 'Khối Thiết bị A',
            badge: 'ROE 18% từ hiệu suất tài sản',
            color: 'teal',
            rows: [
              ['Thuế × Lãi vay', '0,80 × 1,00'],
              ['Biên EBIT', '15,0%'],
              ['Vòng quay TS', '1,20 vòng (Tốt)'],
              ['Đòn bẩy VCSH', '1,25× → 18,0%'],
            ],
          },
          right: {
            title: 'Khối Vật tư B',
            badge: 'ROE 18% nhờ gồng đòn bẩy',
            color: 'coral',
            rows: [
              ['Thuế × Lãi vay', '0,80 × 0,60'],
              ['Biên EBIT', '15,0%'],
              ['Vòng quay TS', '0,80 vòng (Chậm)'],
              ['Đòn bẩy VCSH', '3,125× → 18,0%'],
            ],
          },
        },
        {
          layout: 'bars',
          ariaLabel: 'Bước 2 ROIC và EVA trên cùng 400 tỷ vốn đầu tư',
          max: 48,
          items: [
            { label: 'CP vốn (11% × 400)', value: 44, display: '44,0 tỷ', color: 'muted' },
            { label: 'EVA Khối A (18%)', value: 28, display: '+28,0 tỷ (7×)', color: 'teal' },
            { label: 'EVA Khối B (12%)', value: 4, display: '+4,0 tỷ', color: 'coral' },
          ],
        },
        {
          layout: 'split',
          ariaLabel: 'Bước 3 Kiểm tra dự án mới 14% tại Khối A',
          centerArrow: '→',
          left: {
            title: 'Thước đo ROI bình quân',
            badge: 'Dễ gây từ chối nhầm dự án tốt',
            color: 'coral',
            rows: [
              ['ROIC Khối A gốc', '18,0%'],
              ['Dự án mới (14/100)', '14,0% (>11%)'],
              ['ROIC gộp mới', '17,2% (Giảm!)'],
              ['Động cơ lệch', 'Dễ bị gạt bỏ!'],
            ],
          },
          right: {
            title: 'Thước đo EVA thặng dư',
            badge: 'Đồng thuận 100% với cổ đông',
            color: 'teal',
            rows: [
              ['EVA Khối A gốc', '+28,0 tỷ'],
              ['EVA dự án (+14−11)', '+3,0 tỷ'],
              ['EVA Khối A mới', '+31,0 tỷ (Tăng!)'],
              ['Quyết định chuẩn', 'Phê duyệt ngay'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'ROE A = ROE B = 18% → Hai khối giỏi ngang nhau',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Khối B gồng nợ 3,125× & chỉ tạo +4 tỷ EVA vs +28 tỷ',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Gạt dự án 14% vì kéo ROI 18% xuống 17,2%',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '14% > WACC 11% → Tạo thêm +3,0 tỷ EVA ròng',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Cộng định phí phân bổ 100k vào giá chuyển giao',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Khi dư công suất, TP_min chỉ bằng biến phí 320k',
      },
    ],
    miniCaseChips: [
      { label: 'Biến phí (MC)', value: '320k/chiếc' },
      { label: 'Đóng góp mất đi', value: '160k/chiếc' },
      { label: 'TP_min (100% CS)', value: '480k/chiếc' },
      { label: 'Mua ngoài 470k', value: 'Lợi +50 triệu' },
    ],
  },

  // =========================================================================
  // BÀI 48: Rủi ro và điều hành tích hợp (ERM, Tail Risk & Real Options)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Ma trận rủi ro ERM',
        caption:
          'Sự cố xác suất thấp nhưng tác động sống còn thuộc vùng Rủi ro đuôi: cần đệm thanh khoản thay vì chỉ nhìn trung bình.',
        type: 'matrix2x2',
        states: [
          {
            label: 'Rủi ro tiềm ẩn (Trước kiểm soát)',
            config: {
              ariaLabel: 'Ma trận rủi ro Tác động và Xác suất trong ERM',
              xAxis: 'Xác suất xảy ra (p)',
              xLow: 'Thấp (<5%)',
              xHigh: 'Cao (>30%)',
              yAxis: 'Tác động tài chính',
              yLow: 'Nhẹ',
              yHigh: 'Sống còn',
              cells: [
                {
                  title: 'Rủi ro đuôi (Chia sẻ)',
                  value: 'Đứt cung / Cháy kho',
                  sub: 'Giữ đệm tiền mặt & bảo hiểm',
                  color: 'coral',
                  active: true,
                },
                {
                  title: 'Khủng hoảng (Tránh)',
                  value: 'Cạn tiền + Suy cầu',
                  sub: 'Cắt mở rộng, phân kỳ đầu tư',
                  color: 'coral',
                },
                {
                  title: 'Sự cố nhỏ (Chấp nhận)',
                  value: 'Hỏng vặt thiết bị',
                  sub: 'Theo dõi định kỳ',
                  color: 'muted',
                },
                {
                  title: 'Thường xuyên (Giảm)',
                  value: 'Hao hụt / Trễ đơn',
                  sub: 'Chuẩn hóa quy trình & KPI',
                  color: 'gold',
                },
              ],
            },
          },
          {
            label: 'Rủi ro còn lại (Sau kiểm soát)',
            config: {
              ariaLabel: 'Ma trận rủi ro còn lại sau khi áp dụng quyền chọn và kiểm soát',
              xAxis: 'Xác suất xảy ra (p)',
              xLow: 'Thấp (<5%)',
              xHigh: 'Cao (>30%)',
              yAxis: 'Tác động tài chính',
              yLow: 'Nhẹ',
              yHigh: 'Sống còn',
              cells: [
                {
                  title: 'Đứt cung (Đã chia sẻ)',
                  value: '2 NCC + Bảo hiểm',
                  sub: 'Hạ đáy lỗ trong sức chịu đựng',
                  color: 'teal',
                  active: true,
                },
                {
                  title: 'Lỗ mở rộng (Đã giảm)',
                  value: 'Chia pha thử nghiệm',
                  sub: 'Giảm 65% lỗ đáy nhờ quyền chọn',
                  color: 'teal',
                },
                {
                  title: 'Biến động nhỏ',
                  value: 'Trong biên dự phòng',
                  sub: 'Chấp nhận theo ngưỡng',
                  color: 'muted',
                },
                {
                  title: 'Chậm thu nợ (DSO)',
                  value: 'Đặt cọc + Khóa >40d',
                  sub: 'Giữ vững DSO ≤ 25 ngày',
                  color: 'gold',
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Tổn thất EL vs Đuôi',
        caption:
          'Biến cố 2% gây lỗ -2.000 triệu chỉ có tổn thất kỳ vọng 40 triệu; nếu chỉ dự phòng 40 triệu, doanh nghiệp vỡ thanh khoản ngay.',
        type: 'compare',
        states: [
          {
            label: 'Rủi ro đuôi (-2.000 tr vs EL 40 tr)',
            config: {
              layout: 'split',
              ariaLabel: 'So sánh Tổn thất kỳ vọng 40 triệu với Kịch bản đuôi âm 2000 triệu',
              centerArrow: '≠',
              left: {
                title: 'Tổn thất kỳ vọng (EL)',
                badge: 'Trung bình p × L (Đánh lừa)',
                color: 'gold',
                rows: [
                  ['Xác suất sự cố (p)', '2% / năm'],
                  ['Lỗ nếu xảy ra', '-2.000 triệu'],
                  ['Tổn thất kỳ vọng', '40 tr / năm'],
                  ['Giữ quỹ chỉ 40 tr', 'Vỡ nợ ngay!'],
                ],
              },
              right: {
                title: 'Sức chịu đựng đuôi',
                badge: 'Kiểm tra đáy dòng tiền xấu',
                color: 'coral',
                rows: [
                  ['Cú sốc thực tế (L)', '-2.000 triệu'],
                  ['Hạn mức + Bảo hiểm', '1.500 triệu'],
                  ['Đệm tiền tối thiểu', '≥ 500 triệu'],
                  ['Khả năng sống còn', 'Vượt qua đáy sốc'],
                ],
              },
            },
          },
          {
            label: 'Quán Mộc (Mở 2 vs Mở 1 + Quyền)',
            config: {
              layout: 'split',
              ariaLabel: 'So sánh ràng buộc thanh khoản 30 triệu của Quán Mộc',
              centerArrow: '✓',
              left: {
                title: 'Mở đồng thời 2 điểm',
                badge: 'Lãi kỳ vọng cao nhưng gãy tiền',
                color: 'coral',
                rows: [
                  ['Lãi kỳ vọng 6T', '+230 triệu'],
                  ['Tiền mặt thấp nhất', '-45 triệu'],
                  ['Ngưỡng sống còn', '≥ +30 triệu'],
                  ['Kết luận', 'Loại (Vỡ tiền)'],
                ],
              },
              right: {
                title: 'Mở 1 + Quyền thuê',
                badge: 'Giữ an toàn tiền mặt sống còn',
                color: 'teal',
                rows: [
                  ['Lãi kỳ vọng 6T', '+170 triệu'],
                  ['Tiền mặt thấp nhất', '+42 triệu'],
                  ['Ngưỡng sống còn', '≥ +30 triệu'],
                  ['Kết luận', 'Chọn (An toàn!)'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: 'Cây quyền chọn Hoàng Liên',
        caption:
          'Chi 50 triệu giữ quyền phân kỳ nâng NPV kỳ vọng của Hoàng Liên từ 0 lên +100 triệu (+100 ROV) và cắt 65% lỗ đáy.',
        type: 'tree',
        states: [
          {
            label: 'Chiến lược Quyền chọn (+100 ROV)',
            config: {
              ariaLabel: 'Cây quyết định Quyền chọn Thực của Dược mỹ phẩm Hoàng Liên',
              root: { label: 'Hoàng Liên', value: 'ROV = +100 tr' },
              branches: [
                {
                  label: 'Thử nghiệm 1.150',
                  value: 'NPV kỳ vọng +100',
                  color: 'teal',
                  active: true,
                  children: [
                    { label: 'Cao 50% (Mở rộng)', value: 'NPV = +550 tr', color: 'teal', active: true },
                    { label: 'Thấp 50% (Dừng)', value: 'NPV = -350 tr', color: 'gold', active: true },
                  ],
                },
                {
                  label: 'Lắp ngay 2.000 tr',
                  value: 'NPV kỳ vọng = 0',
                  color: 'muted',
                  children: [
                    { label: 'Cao 50% (2 dây)', value: 'NPV = +1.000 tr', color: 'gold' },
                    { label: 'Thấp 50% (Kẹt)', value: 'NPV = -1.000 tr', color: 'coral' },
                  ],
                },
              ],
            },
          },
          {
            label: 'Ngưỡng kích hoạt ngày 90',
            config: {
              ariaLabel: 'Ngưỡng đảo quyết định tại ngày 90 của Hoàng Liên',
              root: { label: 'Mốc ngày 90', value: 'Tái đặt hàng' },
              branches: [
                {
                  label: 'Tái đặt ≥ 45%',
                  value: 'Mở dây chuyền 2',
                  color: 'teal',
                  active: true,
                  children: [
                    { label: 'Chi thêm (t=1)', value: '-1.100 triệu', color: 'gold', active: true },
                    { label: 'Thu thêm (t=2)', value: '+1.815 tr (+500 PV)', color: 'teal', active: true },
                  ],
                },
                {
                  label: 'Tái đặt < 25%',
                  value: 'Hủy mở rộng',
                  color: 'coral',
                  active: true,
                  children: [
                    { label: 'Tránh kẹt vốn', value: 'Giữ 1.100 triệu', color: 'teal', active: true },
                    { label: 'Siết DSO đại lý', value: 'Đặt cọc, DSO ≤ 25d', color: 'violet', active: true },
                  ],
                },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Máy định giá Quyền chọn Thực (ROV) & Đáy chịu sốc',
      formulaIndex: 1,
      inputs: [
        { key: 'pHigh', label: 'Xác suất Nhu cầu Cao', min: 20, max: 80, step: 5, value: 50, unit: '%' },
        { key: 'fee', label: 'Phí giữ quyền (t=0)', min: 0, max: 180, step: 10, value: 50, unit: 'triệu' },
        { key: 'r', label: 'Chi phí vốn WACC (r)', min: 5, max: 20, step: 1, value: 10, unit: '%' },
      ],
      compute(v) {
        const p = v.pHigh / 100
        const rate = v.r / 100
        const npvStatHi = 3300 / (1 + rate) - 2000
        const npvStatLo = 1100 / (1 + rate) - 2000
        const npvStat = p * npvStatHi + (1 - p) * npvStatLo
        const expPv0 = Math.max(0, (-1100 + 1815 / (1 + rate)) / (1 + rate))
        const npvFlexHi = 1320 / (1 + rate) + expPv0 - (1100 + v.fee)
        const npvFlexLo = 880 / (1 + rate) - (1100 + v.fee)
        const npvFlex = p * npvFlexHi + (1 - p) * npvFlexLo
        const rov = npvFlex - npvStat
        return {
          outputs: [
            { label: 'NPV Tĩnh (Ồ ạt)', value: `${npvStat >= 0 ? '+' : ''}${fmtVi(npvStat, 0)} tr`, tone: npvStat > 0 ? 'ok' : npvStat === 0 ? 'warn' : 'bad' },
            { label: 'NPV Quyền chọn', value: `${npvFlex >= 0 ? '+' : ''}${fmtVi(npvFlex, 0)} tr`, tone: npvFlex > 0 ? 'ok' : 'bad' },
            { label: 'Giá trị quyền chọn ROV', value: `${rov >= 0 ? '+' : ''}${fmtVi(rov, 0)} tr`, tone: rov > 0 ? 'ok' : 'bad' },
            { label: 'Đáy lỗ (Chọn vs Tĩnh)', value: `${fmtVi(npvFlexLo, 0)} vs ${fmtVi(npvStatLo, 0)}`, tone: 'accent' },
          ],
          bars: [
            { label: 'NPV Tĩnh (nếu dương)', value: Math.max(0, npvStat), max: 1000, display: `${fmtVi(npvStat, 0)} tr`, color: 'gold' },
            { label: 'NPV Quyền chọn', value: Math.max(0, npvFlex), max: 1000, display: `${fmtVi(npvFlex, 0)} tr`, color: 'teal' },
            { label: 'Giá trị ROV tạo thêm', value: Math.max(0, rov), max: 400, display: `${rov >= 0 ? '+' : ''}${fmtVi(rov, 0)} tr`, color: 'violet' },
            { label: '|Đáy lỗ nhánh Thấp|', value: Math.abs(npvFlexLo), max: 1400, display: `${fmtVi(npvFlexLo, 0)} tr`, color: 'coral' },
          ],
          takeaway:
            rov > 0
              ? `Chi ${fmtVi(v.fee, 0)} triệu giữ quyền phân kỳ tạo ra ROV = +${fmtVi(rov, 0)} triệu và thu hẹp đáy lỗ từ ${fmtVi(npvStatLo, 0)} xuống còn ${fmtVi(npvFlexLo, 0)} triệu.`
              : `Phí giữ quyền ${fmtVi(v.fee, 0)} triệu vượt giá trị linh hoạt (ROV = ${fmtVi(rov, 0)} tr) ở xác suất Cao ${v.pHigh}%; cân nhắc triển khai tĩnh hoặc giảm phí cọc.`,
        }
      },
    },
    workedChips: [
      { label: 'Vốn Tĩnh vs Pha 1', value: '2.000 vs 1.150 tr' },
      { label: 'NPV Tĩnh', value: '0 triệu' },
      { label: 'NPV Quyền chọn', value: '+100 triệu' },
      { label: 'Giá trị ROV', value: '+100 triệu' },
      { label: 'Thu hẹp lỗ đáy', value: '-1.000 → -350 tr' },
    ],
    workedVisual: {
      type: 'tree',
      steps: [
        {
          ariaLabel: 'Bước 1 Đánh giá Chiến lược Tĩnh Hoàng Liên',
          root: { label: 'Chiến lược Tĩnh', value: 'Vốn 2.000 tr' },
          branches: [
            { label: 'Nhu cầu Cao (50%)', value: 'NPV = +1.000 tr', color: 'teal', active: true },
            { label: 'Nhu cầu Thấp (50%)', value: 'NPV = -1.000 tr', color: 'coral', active: true },
            { label: 'Kỳ vọng NPV_tĩnh', value: '0 tr (Đáy -1.000)', color: 'gold', active: true },
          ],
        },
        {
          ariaLabel: 'Bước 2 Cây Quyền chọn Thực và giá trị ROV +100 triệu',
          root: { label: 'Phân kỳ 1.150 tr', value: 'ROV = +100 tr' },
          branches: [
            {
              label: 'Cao 50% (Mở rộng)',
              value: 'NPV = +550 tr',
              color: 'teal',
              active: true,
              children: [
                { label: 'Pha 1 (PV=1.200)', value: 'Thu 1.320 (t=1)', color: 'teal', active: true },
                { label: 'Pha 2 (NPV=+500)', value: '-1.100 → +1.815', color: 'teal', active: true },
              ],
            },
            {
              label: 'Thấp 50% (Dừng)',
              value: 'NPV = -350 tr',
              color: 'gold',
              active: true,
              children: [
                { label: 'Pha 1 (PV=800)', value: 'Thu 880 (t=1)', color: 'gold', active: true },
                { label: 'Hủy mở rộng', value: 'Giảm 65% đáy lỗ', color: 'violet', active: true },
              ],
            },
          ],
        },
        {
          ariaLabel: 'Bước 3 Bản ghi nhớ điều hành tích hợp 4 chức năng Hoàng Liên',
          root: { label: 'Tích hợp 4 khối', value: 'Mốc ngày 90' },
          branches: [
            { label: 'Bài 29 · Marketing', value: 'Giữ giá đo tái mua', color: 'gold', active: true },
            { label: 'Bài 33 · Vận hành', value: 'Khóa 1 dây chuyền', color: 'teal', active: true },
            { label: 'Bài 44 · Vốn LĐ', value: 'Đặt cọc giữ DSO ≤ 25d', color: 'violet', active: true },
            { label: 'Bài 46 · Đầu tư', value: '≥45% mở · <25% dừng', color: 'coral', active: true },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: '2% × 5 tỷ = 100 tr → Giữ quỹ đúng 100 tr',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Xảy ra 1 lần là mất 5 tỷ → Quỹ 100 tr phá sản',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Phí thí điểm cao hơn → Lắp 2 dây chuyền ngay',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Quyền cắt lỗ tạo +100 tr ROV & giảm 65% đáy',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Thử nghiệm mở nhưng không chốt ngưỡng dừng',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chốt sẵn KPI: tái đặt < 25% dừng, DSO > 40d siết',
      },
    ],
    miniCaseChips: [
      { label: 'Giới hạn lỗ tối đa', value: '≥ -250 triệu' },
      { label: 'PA Tĩnh (5 năm)', value: '+200 (Đáy -400!)' },
      { label: 'PA Quyền chọn', value: '+180 (Đáy -150)' },
      { label: 'Quyết định', value: 'Chọn Quyền chọn' },
    ],
  },
]
