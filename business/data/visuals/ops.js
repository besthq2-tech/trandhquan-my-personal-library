const fmt = (n, d = 1) =>
  Number((Math.abs(n) < 1e-9 ? 0 : n).toFixed(d)).toLocaleString('vi-VN')

const fmt2 = (n) => fmt(n, 2)

export default [
  // =========================================================================
  // L33 — Quy trình, công suất và điểm nghẽn
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Điểm nghẽn & WIP',
        caption:
          'Thông lượng dây chuyền bị khóa bởi trạm chậm nhất; nâng trạm trước điểm nghẽn chỉ dồn ứ bán thành phẩm.',
        type: 'pipeline',
        slider: {
          label: 'Công suất Trạm Pha',
          min: 40,
          max: 110,
          step: 5,
          value: 60,
          unit: 'ly/giờ',
        },
        build(brew) {
          const recv = 90
          const cap = 80
          const demand = 85
          const minCap = Math.min(recv, brew, cap)
          const th = Math.min(demand, minCap)
          const bnIsBrew = brew <= cap && brew <= recv
          const bnIsCap = !bnIsBrew && cap <= recv
          const wipRecv = bnIsBrew
            ? Math.min(10, Math.max(1, Math.round((recv - brew) / 5)))
            : bnIsCap
              ? 2
              : 0
          const wipBrew = bnIsCap
            ? Math.min(10, Math.max(1, Math.round((brew - cap) / 4)))
            : 0
          return {
            ariaLabel: 'Mô phỏng dòng chảy và bán thành phẩm ứ đọng trước điểm nghẽn',
            header:
              brew > 80
                ? 'Pha vượt 80 ly/h → Điểm nghẽn nhảy sang Đóng nắp (80 ly/h)'
                : 'Cầu 85 ly/h · Ô vàng là WIP dồn trước điểm nghẽn',
            stages: [
              {
                label: '1. Nhận đơn',
                cap: '90 ly/giờ',
                util: Math.round((th / recv) * 100),
                wip: wipRecv,
                bottleneck: false,
                color: 'gold',
              },
              {
                label: '2. Pha chế',
                cap: `${fmt(brew, 0)} ly/giờ`,
                util: Math.round((th / brew) * 100),
                wip: wipBrew,
                bottleneck: bnIsBrew,
                color: bnIsBrew ? 'coral' : 'teal',
              },
              {
                label: '3. Đóng nắp',
                cap: '80 ly/giờ',
                util: Math.round((th / cap) * 100),
                wip: 0,
                bottleneck: bnIsCap,
                color: bnIsCap ? 'coral' : 'teal',
              },
            ],
            throughput: `Thông lượng giao: ${fmt(th, 0)} / ${demand} ly/giờ`,
            throughputTone: th >= 80 ? 'teal' : th >= 60 ? 'gold' : 'coral',
          }
        },
      },
      {
        shortTitle: 'Hữu hiệu & OEE',
        caption:
          'Công suất hữu hiệu thực tế bằng Thiết kế nhân OEE = A × P × Q; lỗi tại điểm nghẽn mất thẳng đơn bán.',
        type: 'compare',
        states: [
          {
            label: 'Hiện trạng (OEE 64,8%)',
            config: {
              ariaLabel: 'So sánh công suất thiết kế và công suất hữu hiệu OEE 64,8%',
              layout: 'bars',
              max: 105,
              threshold: { value: 75, label: 'Mục tiêu 75 ly/h' },
              items: [
                { label: 'Thiết kế lý thuyết', value: 100, display: '100 ly/h', color: 'gold' },
                { label: 'Sẵn sàng (A = 90%)', value: 90, display: '90,0 ly/h', color: 'violet' },
                { label: 'Tốc độ (× P = 90%)', value: 81, display: '81,0 ly/h', color: 'teal' },
                { label: 'Hữu hiệu (× Q = 80%)', value: 64.8, display: '64,8 ly/h', color: 'coral' },
              ],
            },
          },
          {
            label: 'Giảm phế phẩm (Q = 95%)',
            config: {
              ariaLabel: 'Cải thiện chất lượng Q lên 95% giúp OEE vượt ngưỡng mục tiêu',
              layout: 'bars',
              max: 105,
              threshold: { value: 75, label: 'Mục tiêu 75 ly/h' },
              items: [
                { label: 'Thiết kế lý thuyết', value: 100, display: '100 ly/h', color: 'gold' },
                { label: 'Sẵn sàng (A = 90%)', value: 90, display: '90,0 ly/h', color: 'violet' },
                { label: 'Tốc độ (× P = 90%)', value: 81, display: '81,0 ly/h', color: 'teal' },
                { label: 'Hữu hiệu (× Q = 95%)', value: 77.0, display: '77,0 ly/h', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'TOC: CM/phút nghẽn',
        caption:
          'Dưới một ràng buộc duy nhất, phải xếp sản phẩm theo số dư đảm phí mỗi phút máy nghẽn thay vì mỗi cái.',
        type: 'compare',
        config: {
          ariaLabel: 'So sánh xếp cơ cấu theo CM trên đơn vị và CM trên phút nút cổ chai',
          layout: 'split',
          centerArrow: 'vs',
          left: {
            title: 'Theo CM/đơn vị (Sai)',
            badge: 'Chọn M2 trước (600k/sp)',
            color: 'coral',
            rows: [
              ['Thứ tự ưu tiên', 'M2 > M1 > M3'],
              ['Cơ cấu 2.400′', '180 M2 · 100 M1'],
              ['CM mỗi phút SMT', '63,8 nghìn/phút'],
              ['Tổng CM tuần', '153 triệu đồng'],
            ],
          },
          right: {
            title: 'Theo CM/phút (Chuẩn)',
            badge: 'Chọn M3 trước (80k/phút)',
            color: 'teal',
            rows: [
              ['Thứ tự ưu tiên', 'M3 > M1 > M2'],
              ['Cơ cấu 2.400′', '150·200·60 cái'],
              ['CM mỗi phút SMT', '72,5 nghìn/phút'],
              ['Tổng CM tuần', '174 tr (+21tr)'],
            ],
          },
        },
      },
    ],
    playground: {
      title: 'Takt Time & Thông lượng dây chuyền ba trạm',
      formulaIndex: 0,
      inputs: [
        { key: 'brew', label: 'Công suất Trạm Pha', min: 40, max: 110, step: 5, value: 60, unit: 'ly/giờ' },
        { key: 'cap', label: 'Công suất Đóng nắp', min: 50, max: 110, step: 5, value: 80, unit: 'ly/giờ' },
        { key: 'demand', label: 'Nhu cầu khách (D)', min: 50, max: 110, step: 5, value: 85, unit: 'ly/giờ' },
      ],
      compute(v) {
        const recv = 90
        const minCap = Math.min(recv, v.brew, v.cap)
        const th = Math.min(v.demand, minCap)
        const miss = Math.max(0, v.demand - th)
        const takt = 60 / v.demand
        const ct = 60 / minCap
        const bn = v.brew <= v.cap && v.brew <= recv ? 'Trạm Pha' : v.cap <= recv ? 'Đóng nắp' : 'Nhận đơn'
        return {
          outputs: [
            { label: 'Thông lượng (TH)', value: `${fmt(th, 0)} ly/giờ`, tone: miss === 0 ? 'ok' : miss <= 5 ? 'warn' : 'bad' },
            { label: 'Giao thiếu', value: `${fmt(miss, 0)} ly/giờ`, tone: miss === 0 ? 'ok' : 'bad' },
            { label: 'Takt vs Chu kỳ CT', value: `${fmt2(takt)}′ vs ${fmt2(ct)}′`, tone: ct <= takt ? 'ok' : 'warn' },
            { label: 'Điểm nghẽn', value: bn, tone: 'accent' },
          ],
          bars: [
            { label: '1. Nhận đơn', value: recv, max: 110, display: '90 ly/h', color: 'gold' },
            { label: '2. Pha chế', value: v.brew, max: 110, display: `${fmt(v.brew, 0)} ly/h`, color: bn === 'Trạm Pha' ? 'coral' : 'teal' },
            { label: '3. Đóng nắp', value: v.cap, max: 110, display: `${fmt(v.cap, 0)} ly/h`, color: bn === 'Đóng nắp' ? 'coral' : 'teal' },
            { label: 'Đầu ra thực tế', value: th, max: 110, display: `${fmt(th, 0)} / ${v.demand}`, color: 'violet' },
          ],
          takeaway:
            miss === 0
              ? `Chu kỳ **${fmt2(ct)} phút/ly** nhỏ hơn nhịp cầu **${fmt2(takt)} phút/ly** nên đáp ứng trọn **${v.demand} ly/giờ**.`
              : `**${bn}** đang khóa thông lượng ở **${fmt(minCap, 0)} ly/giờ** (CT = ${fmt2(ct)}′ > TT = ${fmt2(takt)}′), gây thiếu **${fmt(miss, 0)} ly/giờ**.`,
        }
      },
    },
    workedChips: [
      { label: 'Quỹ máy SMT', value: '2.400 phút/tuần' },
      { label: 'Cầu vượt quỹ', value: '3.600 phút (+1.200′)' },
      { label: 'Ưu tiên số 1', value: 'M3 (80k/phút)' },
      { label: 'CM tối ưu', value: '174 triệu (+21tr)' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1: Tính số dư đảm phí mỗi phút máy SMT',
          layout: 'bars',
          max: 95,
          items: [
            { label: 'M3 (320k / 4′)', value: 80, display: '80k / phút', color: 'teal' },
            { label: 'M1 (450k / 6′)', value: 75, display: '75k / phút', color: 'gold' },
            { label: 'M2 (600k / 10′)', value: 60, display: '60k / phút', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 2: So sánh xếp hạng sai và xếp hạng chuẩn TOC',
          layout: 'split',
          centerArrow: '→',
          left: {
            title: 'Nhìn CM/sản phẩm',
            badge: 'Đánh lừa bởi đơn vị lớn',
            color: 'coral',
            rows: [
              ['Hạng 1', 'M2 (600 nghìn)'],
              ['Hạng 2', 'M1 (450 nghìn)'],
              ['Hạng 3', 'M3 (320 nghìn)'],
            ],
          },
          right: {
            title: 'Xếp theo CM/phút',
            badge: 'Chuẩn Goldratt TOC',
            color: 'teal',
            rows: [
              ['Ưu tiên 1', 'M3 (80k/phút)'],
              ['Ưu tiên 2', 'M1 (75k/phút)'],
              ['Ưu tiên 3', 'M2 (60k/phút)'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 3: Phân bổ hết 2.400 phút máy SMT',
          layout: 'bars',
          max: 1400,
          items: [
            { label: 'M3 (150 cái)', value: 600, display: '600′ (48tr)', color: 'teal' },
            { label: 'M1 (200 cái)', value: 1200, display: '1.200′ (90tr)', color: 'gold' },
            { label: 'M2 (60 cái cuối)', value: 600, display: '600′ (36tr)', color: 'violet' },
          ],
        },
        {
          ariaLabel: 'Bước 4: Đối chiếu tổng đóng góp tuần',
          layout: 'bars',
          max: 200,
          threshold: { value: 174, label: 'Tối ưu 174tr (+21tr)' },
          items: [
            { label: 'Chuẩn CM/phút', value: 174, display: '174 triệu', color: 'teal' },
            { label: 'Nhầm theo CM/sp', value: 153, display: '153 triệu', color: 'coral' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Ép trạm không nghẽn chạy **100%** để hạ giá thành',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chỉ sinh **WIP chất đống**, giam vốn & chật xưởng',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Lập lịch theo **100%** công suất thiết kế lý thuyết',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải dùng **công suất hữu hiệu** qua **OEE = A × P × Q**',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Ưu tiên mã lãi cao nhất (**M2: 600k/sp → 153tr**)',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Ưu tiên theo **CM/phút nghẽn** (**M3: 80k/′ → 174tr**)',
      },
    ],
    miniCaseChips: [
      { label: 'Điểm nghẽn', value: 'Mài tinh (25 cái/giờ)' },
      { label: 'Quỹ ca máy', value: '480 phút/ca' },
      { label: 'Trục X', value: '240k · 3′ (cầu 100)' },
      { label: 'Trục Y', value: '300k · 5′ (cầu 80)' },
    ],
  },

  // =========================================================================
  // L34 — Dự báo và kế hoạch tổng hợp
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Cầu bị kiểm duyệt',
        caption:
          'Dữ liệu bán bị cắt ngọn tại trần tồn kho khi hết hàng sẽ kéo tụt dự báo nếu không khôi phục cầu thật.',
        type: 'curves',
        states: [
          {
            label: 'Dữ liệu bán thô (Bị cắt ngọn)',
            config: {
              ariaLabel: 'Doanh số ghi nhận bị cắt ngọn tại mức tồn kho 140 khi hết hàng',
              xMin: 1,
              xMax: 8,
              yMin: 80,
              yMax: 230,
              xLabel: 'Tuần quan sát',
              yLabel: 'Thùng/tuần',
              shade: { fromX: 3, toX: 5.5, color: 'coral', label: 'Hết hàng (cắt)' },
              series: [
                {
                  label: 'Cầu thật (ẩn)',
                  color: 'gold',
                  dashed: true,
                  points: [
                    [1, 105],
                    [2, 120],
                    [3, 145],
                    [4, 190],
                    [5, 215],
                    [6, 175],
                    [7, 145],
                    [8, 160],
                  ],
                },
                {
                  label: 'Bán ghi nhận',
                  color: 'coral',
                  points: [
                    [1, 105],
                    [2, 120],
                    [3, 140],
                    [4, 140],
                    [5, 140],
                    [6, 165],
                    [7, 145],
                    [8, 160],
                  ],
                },
              ],
              markers: [{ x: 4.5, y: 140, label: 'Kẹt trần kho 140', color: 'coral' }],
            },
          },
          {
            label: 'Khôi phục tín hiệu + mùa vụ',
            config: {
              ariaLabel: 'Khôi phục cầu bị kiểm duyệt giúp dự báo bám đúng đỉnh mùa vụ',
              xMin: 1,
              xMax: 8,
              yMin: 80,
              yMax: 230,
              xLabel: 'Tuần quan sát',
              yLabel: 'Thùng/tuần',
              shade: { fromX: 3.5, toX: 5.5, color: 'teal', label: 'Khôi phục mùa vụ' },
              series: [
                {
                  label: 'Cầu khôi phục',
                  color: 'teal',
                  points: [
                    [1, 105],
                    [2, 120],
                    [3, 145],
                    [4, 190],
                    [5, 215],
                    [6, 175],
                    [7, 145],
                    [8, 160],
                  ],
                },
                {
                  label: 'Dự báo hiệu chỉnh',
                  color: 'gold',
                  dashed: true,
                  points: [
                    [1, 105],
                    [2, 118],
                    [3, 142],
                    [4, 180],
                    [5, 206],
                    [6, 182],
                    [7, 150],
                    [8, 162],
                  ],
                },
              ],
              markers: [{ x: 5, y: 215, label: 'Đỉnh mùa vụ 215', color: 'teal' }],
            },
          },
        ],
      },
      {
        shortTitle: 'San bằng mũ (α)',
        caption:
          'Hệ số α lớn giúp đường SES bám nhanh cú nhảy nhu cầu, nhưng α nhỏ lọc nhiễu ngẫu nhiên tốt hơn.',
        type: 'curves',
        slider: {
          label: 'Hệ số làm mượt α',
          min: 0.1,
          max: 0.9,
          step: 0.1,
          value: 0.3,
          unit: '',
        },
        build(alpha) {
          const actual = [100, 102, 98, 100, 150, 152, 148, 151, 150, 152]
          const ses = [100]
          for (let i = 0; i < actual.length - 1; i++) {
            ses.push(alpha * actual[i] + (1 - alpha) * ses[i])
          }
          const ma4 = [100, 100, 100, 100, 112.5, 125, 137.5, 150.25, 150.25, 150.25]
          const f6 = ses[5]
          return {
            ariaLabel: 'Đường san bằng mũ SES bám theo cú sốc nhu cầu theo hệ số alpha',
            xMin: 1,
            xMax: 10,
            yMin: 85,
            yMax: 165,
            xLabel: 'Kỳ quan sát (Cú sốc tại kỳ 5)',
            yLabel: 'Thùng',
            cursorX: 6,
            shade: { fromX: 4.5, toX: 7.5, color: 'gold', label: 'Vùng bám cú sốc' },
            series: [
              {
                label: 'Thực tế',
                color: 'gold',
                points: actual.map((y, i) => [i + 1, y]),
              },
              {
                label: `SES (α=${fmt(alpha, 1)})`,
                color: 'teal',
                points: ses.map((y, i) => [i + 1, y]),
              },
              {
                label: 'MA-4 kỳ',
                color: 'violet',
                dashed: true,
                points: ma4.map((y, i) => [i + 1, y]),
              },
            ],
            markers: [
              {
                x: 6,
                y: f6,
                label: `Kỳ 6: F=${fmt(f6, 1)}`,
                color: f6 >= 135 ? 'teal' : 'coral',
              },
            ],
          }
        },
      },
      {
        shortTitle: 'S&OP: Level–Chase–Hybrid',
        caption:
          'Chiến lược Hybrid giữ đội ngũ lõi, đệm kho vừa phải và thuê ngoài mùa đỉnh để tối thiểu hóa tổng chi S&OP.',
        type: 'compare',
        states: [
          {
            label: 'Tổng chi S&OP năm (Mekong)',
            config: {
              ariaLabel: 'So sánh tổng chi phí năm của ba phương án S&OP Level, Chase và Hybrid',
              layout: 'bars',
              max: 2600,
              threshold: { value: 2280, label: 'Thấp nhất 2.280 tr' },
              items: [
                { label: 'Level (25 người)', value: 2410, display: '2.410 triệu', color: 'coral' },
                { label: 'Chase (18–34 người)', value: 2310, display: '2.310 triệu', color: 'gold' },
                { label: 'Hybrid (20 + ngoài)', value: 2280, display: '2.280 triệu', color: 'teal' },
              ],
            },
          },
          {
            label: 'Phí lưu kho & tuyển/sa thải',
            config: {
              ariaLabel: 'So sánh chi phí phát sinh do lưu kho lạnh và biến động nhân sự',
              layout: 'bars',
              max: 450,
              items: [
                { label: 'Level: Kho + Tuyển', value: 410, display: '360 + 50 tr', color: 'coral' },
                { label: 'Chase: Tuyển/sa thải', value: 310, display: '310 tr', color: 'gold' },
                { label: 'Hybrid: Kho lạnh', value: 40, display: '40 tr (+640 ngoài)', color: 'teal' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Cập nhật dự báo San bằng mũ đơn (SES)',
      formulaIndex: 0,
      inputs: [
        { key: 'alpha', label: 'Hệ số làm mượt α', min: 0.1, max: 0.9, step: 0.1, value: 0.4, unit: '' },
        { key: 'ft', label: 'Dự báo kỳ hiện tại (Ft)', min: 80, max: 180, step: 5, value: 120, unit: 'thùng' },
        { key: 'at', label: 'Thực tế kỳ hiện tại (At)', min: 80, max: 200, step: 5, value: 150, unit: 'thùng' },
      ],
      compute(v) {
        const err = v.at - v.ft
        const fNext = v.ft + v.alpha * err
        const ape = (Math.abs(err) / v.at) * 100
        return {
          outputs: [
            { label: 'Dự báo kỳ tới F(t+1)', value: `${fmt(fNext, 1)} thùng`, tone: 'accent' },
            { label: 'Sai số e_t = At − Ft', value: `${err > 0 ? '+' : ''}${fmt(err, 0)} thùng`, tone: err === 0 ? 'ok' : Math.abs(err) <= 15 ? 'warn' : 'bad' },
            { label: 'Sai lệch % kỳ này', value: `${fmt(ape, 1)}%`, tone: ape <= 10 ? 'ok' : ape <= 20 ? 'warn' : 'bad' },
          ],
          bars: [
            { label: 'Dự báo cũ (Ft)', value: v.ft, max: 210, display: `${fmt(v.ft, 0)} thùng`, color: 'gold' },
            { label: 'Thực tế (At)', value: v.at, max: 210, display: `${fmt(v.at, 0)} thùng`, color: 'violet' },
            { label: 'Dự báo mới F(t+1)', value: fNext, max: 210, display: `${fmt(fNext, 1)} thùng`, color: 'teal' },
          ],
          takeaway:
            err === 0
              ? `Dự báo khớp đúng thực tế **${v.at} thùng** nên $F_{t+1}$ giữ nguyên.`
              : `Với $\\alpha = ${fmt(v.alpha, 1)}$, mô hình hiệu chỉnh **${fmt(v.alpha * 100, 0)}%** sai số (${err > 0 ? '+' : ''}${fmt(v.alpha * err, 1)} thùng) để tiến về thực tế.`,
        }
      },
    },
    workedChips: [
      { label: 'Mẫu đánh giá', value: '4 quý (Nam Việt)' },
      { label: 'Thiên lệch MFE', value: '+5 nghìn/quý' },
      { label: 'MAE vs RMSE', value: '17 vs 18 nghìn' },
      { label: 'MAPE bình quân', value: '11%' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1: Độ lớn sai số từng quý của Nam Việt',
          layout: 'bars',
          max: 28,
          items: [
            { label: 'Quý 1 (e₁ = +8)', value: 8, display: '+8 nghìn (8%)', color: 'teal' },
            { label: 'Quý 2 (e₂ = +16)', value: 16, display: '+16 nghìn (10%)', color: 'gold' },
            { label: 'Quý 3 (e₃ = +20)', value: 20, display: '+20 nghìn (10%)', color: 'gold' },
            { label: 'Quý 4 (e₄ = -24)', value: 24, display: '-24 nghìn (16%)', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Đối chiếu thiên lệch có dấu MFE và sai số tuyệt đối MAE',
          layout: 'split',
          centerArrow: 'vs',
          left: {
            title: 'Thiên lệch MFE',
            badge: 'Giữ nguyên dấu (+ / -)',
            color: 'coral',
            rows: [
              ['Tổng e₁..e₄', '+8+16+20-24'],
              ['Tổng có dấu', '+20 nghìn'],
              ['MFE = +20 / 4', '+5 nghìn/quý'],
              ['Chẩn đoán', 'Thiếu hệ thống'],
            ],
          },
          right: {
            title: 'Độ lớn MAE',
            badge: 'Lấy trị tuyệt đối |e_t|',
            color: 'gold',
            rows: [
              ['Tổng |e₁|..|e₄|', '8+16+20+24'],
              ['Tổng tuyệt đối', '68 nghìn'],
              ['MAE = 68 / 4', '17 nghìn/quý'],
              ['Chẩn đoán', 'Lệch TB mỗi quý'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 3: RMSE lớn hơn MAE do phạt nặng sai số đột biến Quý 4',
          layout: 'bars',
          max: 26,
          threshold: { value: 17, label: 'MAE = 17' },
          items: [
            { label: 'MAE (TB tuyệt đối)', value: 17, display: '17 nghìn', color: 'gold' },
            { label: 'RMSE (√1.296 / 4)', value: 18, display: '18 nghìn', color: 'coral' },
            { label: 'Đỉnh lỗi Quý 4', value: 24, display: '24 nghìn', color: 'violet' },
          ],
        },
        {
          ariaLabel: 'Bước 4: Sai số phần trăm MAPE qua 4 quý',
          layout: 'bars',
          max: 20,
          threshold: { value: 11, label: 'MAPE = 11%' },
          items: [
            { label: 'Quý 1 (8/100)', value: 8, display: '8%', color: 'teal' },
            { label: 'Quý 2 (16/160)', value: 10, display: '10%', color: 'teal' },
            { label: 'Quý 3 (20/200)', value: 10, display: '10%', color: 'teal' },
            { label: 'Quý 4 (24/150)', value: 16, display: '16% (Vọt)', color: 'coral' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Lấy số bán **140 thùng** lúc hết kho làm cầu thật',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Loại ngày cạn kho (**cầu thật 190–215**) trước khi dự báo',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ nhìn **MAPE** hoặc mô hình khớp đẹp trong mẫu',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Đánh giá **ngoài mẫu** cùng **MFE, RMSE, WAPE**',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Kinh doanh tự đẩy khuyến mãi ngoài kế hoạch **S&OP**',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Đồng bộ lịch bán – tồn kho – ca kíp trên **1 bộ số**',
      },
    ],
    miniCaseChips: [
      { label: 'Cầu Q1–Q4', value: '180·220·340·260 tấn' },
      { label: 'Tổng cầu năm', value: '1.000 tấn (20 lõi)' },
      { label: 'Tuyển / Sa thải', value: '10tr / 15tr/người' },
      { label: 'Kho lạnh / Ngoài', value: '2tr/tấn · 3,2tr/tấn' },
    ],
  },

  // =========================================================================
  // L35 — Hàng đợi và thiết kế dịch vụ (EXTRA VISUAL)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Định luật Little',
        caption:
          'Little L = λW đúng với mọi hệ ổn định miễn đồng nhất ranh giới đo giữa toàn hệ (L, W) và hàng chờ (Lq, Wq).',
        type: 'pipeline',
        states: [
          {
            label: 'Toàn hệ thống (L = λW)',
            config: {
              ariaLabel: 'Định luật Little trên toàn hệ thống L = lambda nhân W',
              header: 'Toàn hệ: λ = 36/giờ, W = 10 phút (1/6h) → L = 6 khách',
              stages: [
                { label: '1. Dòng đến', cap: 'λ = 36 / giờ', color: 'gold' },
                { label: '2. Đang chờ', cap: 'Lq = 4,5 khách', util: 60, wip: 5, color: 'violet' },
                { label: '3. Phục vụ', cap: 'Ls = 1,5 khách', util: 75, color: 'teal' },
                { label: '4. Hoàn tất', cap: 'λ = 36 / giờ', color: 'teal' },
              ],
              throughput: 'L = 36 × (10/60) = 6,0 khách',
              throughputTone: 'teal',
            },
          },
          {
            label: 'Chỉ hàng chờ (Lq = λWq)',
            config: {
              ariaLabel: 'Định luật Little chỉ xét riêng vùng hàng chờ Lq = lambda nhân Wq',
              header: 'Ranh giới hàng chờ: Wq = 7,5 phút (0,125h) → Lq = 4,5 khách',
              stages: [
                { label: '1. Vào hàng', cap: 'λ = 36 / giờ', color: 'gold' },
                { label: '2. Vùng chờ', cap: 'Wq = 7,5 phút', util: 75, wip: 5, color: 'gold' },
                { label: '3. Rời hàng', cap: 'Vào quầy xử lý', color: 'teal' },
              ],
              throughput: 'Lq = 36 × 0,125 = 4,5 khách chờ',
              throughputTone: 'gold',
            },
          },
          {
            label: 'Ép tải 95% (Bùng nổ)',
            config: {
              ariaLabel: 'Khi mức tải lên 95%, hàng chờ phình to gấp 8 lần theo định luật Little',
              header: 'Tải ρ = 95% (λ = 22,8/quầy, μ = 24) → W vọt lên 50 phút!',
              stages: [
                { label: '1. Dòng đến', cap: 'λ = 45,6 / giờ', wip: 6, color: 'gold' },
                { label: '2. Hàng chờ', cap: 'Lq = 36,1 khách', util: 95, wip: 10, color: 'coral' },
                { label: '3. Quầy mẫu', cap: 'μ = 48 / giờ', util: 95, bottleneck: true, color: 'coral' },
              ],
              throughput: 'L = 45,6 × (50/60) = 38 khách kẹt hệ',
              throughputTone: 'coral',
            },
          },
        ],
      },
      {
        shortTitle: 'Bùng nổ khi ρ → 1',
        caption:
          'Thời gian trong hệ W dựng đứng phi tuyến theo hệ số 1/(1 − ρ) khi công suất quầy bị ép quá 85%.',
        type: 'curves',
        slider: {
          label: 'Mức sử dụng công suất ρ = λ/μ',
          min: 30,
          max: 96,
          step: 2,
          value: 76,
          unit: '%',
        },
        build(rhoPct) {
          const rho = rhoPct / 100
          const wNow = 1 / (1 - rho)
          const ptsW = []
          const ptsWq = []
          for (let r = 30; r <= 96; r += 2) {
            const p = r / 100
            ptsW.push([r, 1 / (1 - p)])
            ptsWq.push([r, p / (1 - p)])
          }
          return {
            ariaLabel: 'Đường cong thời gian trong hệ M/M/1 bùng nổ phi tuyến khi rho tiến sát 100%',
            xMin: 30,
            xMax: 96,
            yMin: 0,
            yMax: 26,
            xLabel: 'Mức tải ρ = λ/μ (%) · μ = 60/giờ',
            yLabel: 'Thời gian (phút)',
            cursorX: rhoPct,
            shade: { fromX: 85, toX: 96, color: 'coral', label: 'Vùng quá tải >85%' },
            series: [
              { label: 'Trong hệ W', color: 'coral', points: ptsW },
              { label: 'Chờ thuần Wq', color: 'gold', dashed: true, points: ptsWq },
              {
                label: 'Phục vụ 1/μ',
                color: 'teal',
                points: [
                  [30, 1],
                  [96, 1],
                ],
              },
            ],
            markers: [
              {
                x: rhoPct,
                y: wNow,
                label: `W=${fmt(wNow, 1)}′ (${fmt(wNow, 1)}× gốc)`,
                color: rhoPct >= 85 ? 'coral' : rhoPct >= 75 ? 'gold' : 'teal',
              },
            ],
          }
        },
      },
      {
        shortTitle: 'Gộp hàng M/M/2',
        caption:
          'Gộp 2 hàng riêng thành 1 hàng chung M/M/2 xóa cảnh quầy trống quầy kẹt, cắt 57% thời gian xếp hàng.',
        type: 'compare',
        states: [
          {
            label: '2 Hàng riêng vs 1 Hàng chung',
            config: {
              ariaLabel: 'So sánh 2 hàng tách biệt M/M/1 và 1 hàng chung M/M/2 ở cùng tải 75%',
              layout: 'split',
              centerArrow: 'vs',
              left: {
                title: '2 Hàng riêng (2×M/M/1)',
                badge: 'λ=18/quầy · μ=24 (ρ=75%)',
                color: 'coral',
                rows: [
                  ['Chờ thuần Wq', '7,50 phút'],
                  ['Trong hệ W', '10,00 phút'],
                  ['Khách chờ Lq', '4,50 người'],
                  ['Hiện tượng', 'Quầy trống & kẹt'],
                ],
              },
              right: {
                title: '1 Hàng chung (M/M/2)',
                badge: 'λ=36 chung · 2 quầy (ρ=75%)',
                color: 'teal',
                rows: [
                  ['Chờ thuần Wq', '3,21 phút (-57%)'],
                  ['Trong hệ W', '5,71 phút'],
                  ['Khách chờ Lq', '1,93 người'],
                  ['Hiệu quả', '0 thêm nhân sự'],
                ],
              },
            },
          },
          {
            label: 'Kiểm soát đuôi P90 & Lịch hẹn',
            config: {
              ariaLabel: 'Kiểm soát phân vị đuôi P90 bằng đặt lịch hẹn và tách luồng ca',
              layout: 'split',
              centerArrow: '→',
              left: {
                title: 'Chỉ theo dõi trung bình',
                badge: 'Bỏ quên biến động & P90',
                color: 'coral',
                rows: [
                  ['Trung bình W', '10,00 phút'],
                  ['Đuôi P90 (2,3×W)', '23,03 phút'],
                  ['10% khách cuối', 'Chờ lâu, bỏ đi'],
                  ['Nguyên nhân', 'Đến dồn, ca lệch'],
                ],
              },
              right: {
                title: 'Đặt hẹn & Phân luồng',
                badge: 'Giảm CV² đến & xử lý',
                color: 'teal',
                rows: [
                  ['Đặt lịch khung giờ', 'San phẳng khách'],
                  ['Tách ca nhanh/lâu', 'Giảm phương sai'],
                  ['Cam kết SLA', 'Đo cả W & P90'],
                  ['Dư địa mục tiêu', 'Giữ tải ρ ≤ 80%'],
                ],
              },
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Phòng thí nghiệm M/M/1 & Phân vị đuôi P90',
      formulaIndex: 1,
      inputs: [
        { key: 'lambda', label: 'Tốc độ khách đến (λ)', min: 10, max: 48, step: 1, value: 45, unit: 'khách/giờ' },
        { key: 'mu', label: 'Tốc độ phục vụ (μ)', min: 50, max: 80, step: 2, value: 60, unit: 'khách/giờ' },
      ],
      compute(v) {
        const rho = v.lambda / v.mu
        const wMin = 60 / (v.mu - v.lambda)
        const wqMin = (rho * 60) / (v.mu - v.lambda)
        const lSys = rho / (1 - rho)
        const p90 = wMin * Math.log(10)
        const rhoPct = rho * 100
        return {
          outputs: [
            { label: 'Mức dùng công suất (ρ)', value: `${fmt(rhoPct, 1)}%`, tone: rhoPct >= 85 ? 'bad' : rhoPct >= 75 ? 'warn' : 'ok' },
            { label: 'Trong hệ (W)', value: `${fmt(wMin, 1)} phút`, tone: wMin <= 5 ? 'ok' : wMin <= 12 ? 'warn' : 'bad' },
            { label: 'Phân vị P90', value: `${fmt(p90, 1)} phút`, tone: p90 <= 12 ? 'ok' : 'bad' },
            { label: 'Khách trong hệ (L)', value: `${fmt(lSys, 1)} khách`, tone: 'accent' },
          ],
          bars: [
            { label: 'Mức tải ρ (%)', value: rhoPct, max: 100, display: `${fmt(rhoPct, 1)}%`, color: rhoPct >= 85 ? 'coral' : 'gold' },
            { label: 'Chờ thuần Wq', value: wqMin, max: 60, display: `${fmt(wqMin, 1)} phút`, color: 'violet' },
            { label: 'Trong hệ W', value: wMin, max: 60, display: `${fmt(wMin, 1)} phút`, color: wMin <= 5 ? 'teal' : 'coral' },
            { label: 'Đuôi P90', value: p90, max: 140, display: `${fmt(p90, 1)} phút`, color: 'coral' },
          ],
          takeaway:
            rhoPct >= 85
              ? `Cảnh báo vùng quá tải (**ρ = ${fmt(rhoPct, 1)}%**): khách phải chờ tới **${fmt(wMin, 1)} phút** và 10% khách chậm nhất vượt **${fmt(p90, 1)} phút**.`
              : `Dư địa công suất **${fmt(100 - rhoPct, 1)}%** giúp giữ $W = ${fmt(wMin, 1)}$ phút ($L = ${fmt(lSys, 1)}$ khách trong hệ).`,
        }
      },
    },
    workedChips: [
      { label: '2 điều dưỡng', value: 'μ = 24 người/h/quầy' },
      { label: 'Cầu bình thường', value: 'λ = 36 người/h (75%)' },
      { label: 'Gộp 1 hàng M/M/2', value: 'Wq giảm 57% (3,21′)' },
      { label: 'Khi ρ = 95%', value: 'W vọt 50′ · Lq = 36,1' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1: Hai hàng tách biệt M/M/1 ở tải 75%',
          layout: 'bars',
          max: 26,
          items: [
            { label: 'Lấy mẫu thực (1/μ)', value: 2.5, display: '2,50 phút', color: 'teal' },
            { label: 'Chờ thuần Wq', value: 7.5, display: '7,50 phút', color: 'gold' },
            { label: 'Tổng trong hệ W', value: 10.0, display: '10,00 phút', color: 'gold' },
            { label: 'Đuôi P90 (10% trễ)', value: 23.03, display: '23,03 phút', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Thông số hàng đợi khi gộp thành M/M/2 ở tải 75%',
          layout: 'split',
          centerArrow: '→',
          left: {
            title: '2 × M/M/1 tách biệt',
            badge: 'Mỗi hàng 18 người/giờ',
            color: 'coral',
            rows: [
              ['Xác suất phải chờ', '75,0%'],
              ['Số người chờ Lq', '4,50 khách'],
              ['Thời gian chờ Wq', '7,50 phút'],
            ],
          },
          right: {
            title: '1 Hàng chung M/M/2',
            badge: 'Chung 36 người/giờ (a=1,5)',
            color: 'teal',
            rows: [
              ['Xác suất phải chờ', '64,3% (9/14)'],
              ['Số người chờ Lq', '1,93 khách'],
              ['Thời gian chờ Wq', '3,21 phút'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 3: Mức cắt giảm thời gian nhờ gộp hàng M/M/2',
          layout: 'bars',
          max: 12,
          items: [
            { label: 'Wq: 2 hàng riêng', value: 7.5, display: '7,50 phút', color: 'coral' },
            { label: 'Wq: 1 hàng M/M/2', value: 3.21, display: '3,21′ (-57%)', color: 'teal' },
            { label: 'W: 2 hàng riêng', value: 10.0, display: '10,00 phút', color: 'gold' },
            { label: 'W: 1 hàng M/M/2', value: 5.71, display: '5,71 phút', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 4: So sánh số khách chờ Lq khi tải leo lên 95%',
          layout: 'bars',
          max: 40,
          items: [
            { label: 'M/M/2 (tải 75%)', value: 1.93, display: '1,93 người', color: 'teal' },
            { label: '2×M/M/1 (tải 75%)', value: 4.5, display: '4,50 người', color: 'gold' },
            { label: '2×M/M/1 (tải 95%)', value: 36.1, display: '36,10 người!', color: 'coral' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: '**μ = 50 > λ = 45** nên không bao giờ có hàng đợi',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Tải **90%** đẩy **W = 12′** (gấp **10×** thời gian pha)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Gộp nhiều quầy vẫn lắp thẳng công thức **M/M/1**',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Hàng chung nhiều quầy dùng **M/M/s** (cắt chờ **-57%**)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ báo cáo trung bình **W = 5 phút** để đánh giá SLA',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '**10%** khách chậm nhất chờ quá **11,5 phút** (**P90 = 2,3×W**)',
      },
    ],
    miniCaseChips: [
      { label: 'Công suất trực', value: 'μ = 12 cuộc/giờ' },
      { label: 'Trước chiến dịch', value: 'λ = 9 cuộc/h (75%)' },
      { label: 'Sau chiến dịch', value: 'λ = 11 cuộc/h (91,7%)' },
      { label: 'Mô hình', value: 'M/M/1 ổn định' },
    ],
  },

  // =========================================================================
  // L36 — Quản trị tồn kho (EOQ, ROP & Ma trận ABC-XYZ)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Đáy phẳng EOQ',
        caption:
          'Tại Q* chi phí đặt bằng chi phí giữ; quanh Q* ±25% tổng chi chỉ tăng ~2,5% nên dễ làm tròn theo pallet.',
        type: 'curves',
        slider: {
          label: 'Cỡ lô mỗi lần đặt Q',
          min: 80,
          max: 600,
          step: 10,
          value: 200,
          unit: 'túi',
        },
        build(q) {
          const d = 3600
          const s = 0.1
          const h = 0.02
          const ptsTc = []
          const ptsOrd = []
          const ptsHold = []
          for (let x = 80; x <= 600; x += 20) {
            const ord = (d / x) * s
            const hold = (x / 2) * h
            ptsOrd.push([x, ord])
            ptsHold.push([x, hold])
            ptsTc.push([x, ord + hold])
          }
          const tcNow = (d / q) * s + (q / 2) * h
          return {
            ariaLabel: 'Đồ thị chi phí đặt, chi phí giữ và đường tổng chi đáy phẳng quanh EOQ',
            xMin: 80,
            xMax: 600,
            yMin: 0,
            yMax: 7,
            xLabel: 'Cỡ lô đặt hàng Q (túi/đơn)',
            yLabel: 'Triệu đ/năm',
            cursorX: q,
            shade: { fromX: 145, toX: 240, color: 'teal', label: 'Đáy phẳng ±25%' },
            series: [
              { label: 'Tổng chi TC', color: 'teal', points: ptsTc },
              { label: 'Chi giữ QH/2', color: 'gold', dashed: true, points: ptsHold },
              { label: 'Chi đặt DS/Q', color: 'violet', dashed: true, points: ptsOrd },
            ],
            markers: [
              { x: 190, y: 3.795, label: 'EOQ Q* ≈ 190', color: 'gold' },
              {
                x: q,
                y: tcNow,
                label: `TC = ${fmt2(tcNow)} tr`,
                color: q >= 145 && q <= 240 ? 'teal' : 'coral',
              },
            ],
          }
        },
      },
      {
        shortTitle: 'Răng cưa ROP & Đệm',
        caption:
          'Đặt lại ngay khi vị thế tồn kho chạm ROP = d̄L + zσ_LT để đệm an toàn hấp thụ biến động giao hàng.',
        type: 'curves',
        states: [
          {
            label: 'L cố định 4d (SS = 50 kg)',
            config: {
              ariaLabel: 'Biểu đồ răng cưa tồn kho với điểm đặt lại ROP 290 kg và đệm SS 50 kg',
              xMin: 0,
              xMax: 30,
              yMin: 0,
              yMax: 1050,
              xLabel: 'Ngày vận hành',
              yLabel: 'Tồn kho (kg)',
              shade: { fromX: 11, toX: 15, color: 'gold', label: 'Chờ giao L=4d' },
              series: [
                {
                  label: 'Tồn trên kệ',
                  color: 'teal',
                  points: [
                    [0, 950],
                    [11, 290],
                    [15, 50],
                    [15.05, 950],
                    [26, 290],
                    [30, 50],
                  ],
                },
                {
                  label: 'Điểm ROP (290)',
                  color: 'gold',
                  dashed: true,
                  points: [
                    [0, 290],
                    [30, 290],
                  ],
                },
                {
                  label: 'Đệm SS (50)',
                  color: 'coral',
                  dashed: true,
                  points: [
                    [0, 50],
                    [30, 50],
                  ],
                },
              ],
              markers: [
                { x: 11, y: 290, label: 'Chạm ROP → Đặt lô', color: 'gold' },
                { x: 15, y: 50, label: 'Về đúng đáy đệm', color: 'teal' },
              ],
            },
          },
          {
            label: 'L dao động σ_L=1d (SS = 111)',
            config: {
              ariaLabel: 'Khi thời gian giao dao động cần nâng tồn an toàn lên 111 kg và ROP lên 351 kg',
              xMin: 0,
              xMax: 30,
              yMin: 0,
              yMax: 1080,
              xLabel: 'Ngày vận hành',
              yLabel: 'Tồn kho (kg)',
              shade: { fromX: 10, toX: 15.5, color: 'coral', label: 'Trễ giao +1,5d' },
              series: [
                {
                  label: 'Tồn thực tế',
                  color: 'teal',
                  points: [
                    [0, 950],
                    [10, 351],
                    [15.5, 21],
                    [15.55, 921],
                    [25, 351],
                    [29, 111],
                  ],
                },
                {
                  label: 'ROP mới (351)',
                  color: 'gold',
                  dashed: true,
                  points: [
                    [0, 351],
                    [30, 351],
                  ],
                },
                {
                  label: 'Đệm SS (111)',
                  color: 'coral',
                  dashed: true,
                  points: [
                    [0, 111],
                    [30, 111],
                  ],
                },
              ],
              markers: [
                { x: 10, y: 351, label: 'Đặt sớm tại 351 kg', color: 'gold' },
                { x: 15.5, y: 21, label: 'Đệm 111 cứu đứt kho', color: 'coral' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Ma trận ABC × XYZ',
        caption:
          'Kết hợp giá trị tiêu thụ (ABC) và độ ổn định cầu (XYZ) để dồn vốn kiểm soát vào nhóm trọng yếu.',
        type: 'matrix2x2',
        config: {
          ariaLabel: 'Ma trận phân tầng tồn kho ABC kết hợp XYZ',
          yAxis: 'Giá trị tiêu thụ (ABC)',
          yHigh: 'Nhóm A',
          yLow: 'Nhóm C',
          xAxis: 'Biến động cầu (X đều → Z bất ổn)',
          xLow: 'X (Đều đặn)',
          xHigh: 'Z (Bất ổn)',
          cells: [
            {
              title: 'AX · Giá trị cao, đều',
              value: 'JIT / Lô nhỏ đều',
              sub: 'Kiểm soát chặt, đệm tối thiểu',
              color: 'teal',
              active: true,
            },
            {
              title: 'AZ · Giá trị cao, bất ổn',
              value: 'Rà thủ công / Theo đơn',
              sub: 'Đặt sát lịch, rút ngắn L',
              color: 'coral',
            },
            {
              title: 'CX · Rẻ, cầu ổn định',
              value: 'Hai thùng (Two-bin)',
              sub: 'Tự động đặt lô lớn, giảm công',
              color: 'gold',
            },
            {
              title: 'CZ · Rẻ, cầu thất thường',
              value: 'Đặt khi có nhu cầu',
              sub: 'Tránh ôm kho hàng chết vốn',
              color: 'violet',
            },
          ],
        },
      },
    ],
    playground: {
      title: 'Cỡ lô kinh tế EOQ & Tổng chi phí liên quan',
      formulaIndex: 0,
      inputs: [
        { key: 'd', label: 'Nhu cầu năm (D)', min: 1200, max: 7200, step: 200, value: 3600, unit: 'túi/năm' },
        { key: 's', label: 'Phí đặt mỗi lần (S)', min: 40, max: 300, step: 10, value: 100, unit: 'nghìn đ' },
        { key: 'h', label: 'Phí giữ 1 túi/năm (H)', min: 10, max: 50, step: 2, value: 20, unit: 'nghìn đ' },
      ],
      compute(v) {
        const qStar = Math.sqrt((2 * v.d * v.s) / v.h)
        const orders = v.d / qStar
        const orderCost = ((v.d / qStar) * v.s) / 1000
        const holdCost = ((qStar / 2) * v.h) / 1000
        const totalCost = orderCost + holdCost
        const barMax = Math.max(8, Math.ceil(totalCost * 1.2))
        return {
          outputs: [
            { label: 'Cỡ lô tối ưu (Q*)', value: `${fmt(qStar, 0)} túi`, tone: 'ok' },
            { label: 'Số đơn mỗi năm', value: `${fmt(orders, 1)} lần`, tone: 'accent' },
            { label: 'Tổng chi tối thiểu', value: `${fmt2(totalCost)} triệu/năm`, tone: 'ok' },
          ],
          bars: [
            { label: 'Chi đặt (DS/Q)', value: orderCost, max: barMax, display: `${fmt2(orderCost)} tr`, color: 'violet' },
            { label: 'Chi giữ (QH/2)', value: holdCost, max: barMax, display: `${fmt2(holdCost)} tr`, color: 'gold' },
            { label: 'Tổng chi TC(Q*)', value: totalCost, max: barMax, display: `${fmt2(totalCost)} tr`, color: 'teal' },
          ],
          takeaway: `Tại $Q^* \\approx ${fmt(qStar, 0)}$ túi, **chi đặt (${fmt2(orderCost)}tr) bằng đúng chi giữ (${fmt2(holdCost)}tr)**; làm tròn $\\pm 20\\%$ theo thùng vẫn sát đáy.`,
        }
      },
    },
    workedChips: [
      { label: 'EOQ lý thuyết', value: 'Q* = 900 kg (36,0tr)' },
      { label: 'Chuẩn pallet', value: '1.000 kg (+0,56%)' },
      { label: 'ROP (L cố định)', value: '290 kg (SS = 50)' },
      { label: 'ROP (σ_L = 1 ngày)', value: '351 kg (SS = 111)' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1: Đáy phẳng EOQ cho phép làm tròn pallet 1.000 kg chỉ tốn thêm 0,56%',
          layout: 'bars',
          max: 50,
          threshold: { value: 36, label: 'Đáy 36,0 tr' },
          items: [
            { label: 'EOQ chuẩn (900 kg)', value: 36.0, display: '36,0 triệu', color: 'teal' },
            { label: 'Pallet (1.000 kg)', value: 36.2, display: '36,2 tr (+0,56%)', color: 'gold' },
            { label: 'Lô lớn (1.800 kg)', value: 45.0, display: '45,0 tr (+25%)', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Điểm đặt lại ROP khi thời gian giao cố định 4 ngày',
          layout: 'bars',
          max: 340,
          items: [
            { label: 'Cầu 4 ngày (d̄×L)', value: 240, display: '240 kg', color: 'gold' },
            { label: 'Đệm SS (zσ√L)', value: 50, display: '50 kg', color: 'teal' },
            { label: 'Tổng ROP chuẩn', value: 290, display: '290 kg', color: 'violet' },
          ],
        },
        {
          ariaLabel: 'Bước 3: So sánh tồn an toàn khi thời gian giao biến động σ_L = 1 ngày',
          layout: 'split',
          centerArrow: '→',
          left: {
            title: 'L cố định (σ_L = 0)',
            badge: 'Chỉ biến động cầu ngày',
            color: 'gold',
            rows: [
              ['Độ lệch σ_LT', '30,0 kg'],
              ['Tồn an toàn SS', '50 kg'],
              ['Điểm đặt ROP', '290 kg'],
            ],
          },
          right: {
            title: 'L biến động (σ_L = 1d)',
            badge: 'Cộng thêm d̄² × σ_L²',
            color: 'coral',
            rows: [
              ['Độ lệch σ_LT', '67,08 kg'],
              ['Tồn an toàn SS', '111 kg (+61 kg)'],
              ['Điểm đặt ROP', '351 kg'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 4: Kiểm tra vị thế tồn kho gồm hàng đang đi đường',
          layout: 'bars',
          max: 1200,
          threshold: { value: 351, label: 'ROP = 351 kg' },
          items: [
            { label: 'Tồn trên kệ', value: 220, display: '220 kg (< ROP)', color: 'gold' },
            { label: 'Hàng đang đi đường', value: 900, display: '+900 kg', color: 'violet' },
            { label: 'Vị thế tồn kho (IP)', value: 1120, display: '1.120 kg (Không đặt)', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Kệ còn **220 kg < 351 kg** → Đặt thêm đơn ngay',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Vị thế **220 + 900 = 1.120 > 351** (Chưa đặt)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Nhân tồn đệm với **$L$** hoặc bỏ quên **$\\sigma_L$**',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Dùng **$\\sqrt{L}$** và gộp **$\\bar{d}^2\\sigma_L^2$** khi trễ giao',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Gom lô gấp đôi (**1.800 kg**) để giảm lần đặt hàng',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chi giữ vọt lên làm tổng chi tăng **+25%** (**45tr vs 36tr**)',
      },
    ],
    miniCaseChips: [
      { label: 'Cầu ngày', value: '25 bộ/ngày (σ = 6)' },
      { label: 'Lead time L', value: '9 ngày (CSL 95%)' },
      { label: 'Trên kệ / Nợ', value: '180 bộ / nợ 20 bộ' },
      { label: 'Đang đi đường', value: '200 bộ' },
    ],
  },

  // =========================================================================
  // L37 — Chuỗi cung ứng và mua hàng
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Hiệu ứng roi da',
        caption:
          'Biến động nhỏ ±5% ở khách cuối khuếch đại qua nhiều tầng thành bão đơn ±40% tại nhà máy do trễ tin và gom lô.',
        type: 'pipeline',
        states: [
          {
            label: 'Truyền tin mù (Roi da ±40%)',
            config: {
              ariaLabel: 'Hiệu ứng roi da khuếch đại dao động đơn hàng từ ±5% lên ±40%',
              header: 'Sóng dao động đặt hàng dội ngược: Khách ±5% → Nhà máy ±40%',
              stages: [
                { label: '1. Khách cuối', cap: '±5% nhu cầu', util: 45, wip: 1, color: 'teal' },
                { label: '2. Bán lẻ', cap: '±15% đơn đặt', util: 65, wip: 3, color: 'gold' },
                { label: '3. Kho vùng', cap: '±25% dự trữ', util: 82, wip: 6, color: 'gold' },
                { label: '4. Nhà máy', cap: '±40% công suất', util: 100, bottleneck: true, color: 'coral' },
              ],
              throughput: 'Var(Q)/Var(D) tăng mạnh theo L²',
              throughputTone: 'coral',
            },
          },
          {
            label: 'Chia sẻ POS / VMI (Dập roi da)',
            config: {
              ariaLabel: 'Chia sẻ dữ liệu bán thực POS và VMI giúp dập tắt hiệu ứng roi da',
              header: 'Chia sẻ POS thời gian thực + ổn định giá + rút ngắn L',
              stages: [
                { label: '1. Khách cuối', cap: '±5% nhu cầu', util: 60, wip: 1, color: 'teal' },
                { label: '2. Bán lẻ POS', cap: '±7% đồng bộ', util: 64, wip: 1, color: 'teal' },
                { label: '3. Kho vùng', cap: '±8% bổ sung', util: 68, wip: 1, color: 'teal' },
                { label: '4. Nhà máy', cap: '±9% ổn định', util: 72, color: 'teal' },
              ],
              throughput: 'Giảm >75% dao động · Tồn kho gọn',
              throughputTone: 'teal',
            },
          },
        ],
      },
      {
        shortTitle: '1 nguồn vs 2 nguồn',
        caption:
          'Đơn giá FOB thấp che giấu cước chữa cháy, lỗi và rủi ro sập tuyến; đa nguồn độc lập giúp hạ TLC và phục hồi nhanh.',
        type: 'compare',
        states: [
          {
            label: 'So Tổng chi tiếp nhận (TLC)',
            config: {
              ariaLabel: 'So sánh Tổng chi phí tiếp nhận TLC giữa Một nguồn FOB rẻ và Đa nguồn 70/30',
              layout: 'split',
              centerArrow: 'vs',
              left: {
                title: '1 Nguồn xa (FOB 800k)',
                badge: 'Bẫy giá rẻ cổng nhà máy',
                color: 'coral',
                rows: [
                  ['Giá xuất xưởng', '800 nghìn/bộ'],
                  ['Cước & thuế nhập', '+120 nghìn/bộ'],
                  ['Chữa cháy & lỗi', '+90 nghìn/bộ'],
                  ['Tổng TLC', '1.010 nghìn/bộ'],
                ],
              },
              right: {
                title: 'Đa nguồn 70/30',
                badge: '70% nguồn A + 30% nội địa B',
                color: 'teal',
                rows: [
                  ['Nhánh A (70%)', '990 nghìn/bộ'],
                  ['Nhánh B (30%)', '970 nghìn/bộ'],
                  ['Tiết kiệm trễ A', '-20 nghìn/bộ'],
                  ['TLC bình quân', '984k (-26tr/th)'],
                ],
              },
            },
          },
          {
            label: 'Rủi ro đứt tuyến (TTS vs TTR)',
            config: {
              ariaLabel: 'So sánh khả năng sống sót TTS và phục hồi TTR giữa 1 nguồn và 2 nguồn độc lập',
              layout: 'split',
              centerArrow: 'vs',
              left: {
                title: '1 Nguồn / Chung cấp 2',
                badge: 'Chung cấp 2 hoặc cùng cảng',
                color: 'coral',
                rows: [
                  ['Độ đúng đủ OTIF', '88% (Không đạt)'],
                  ['Sức chịu TTS', '14 ngày tồn đệm'],
                  ['Phục hồi TTR', '35 ngày (Chậm)'],
                  ['Rủi ro sập kép', 'Rất cao khi tắc'],
                ],
              },
              right: {
                title: '2 Nguồn khác tuyến',
                badge: 'Tách cảng & tách nhà máy cấp 2',
                color: 'teal',
                rows: [
                  ['Độ đúng đủ OTIF', '97% (Đạt ≥ 95%)'],
                  ['Sức chịu TTS', '28 ngày (Đủ đệm)'],
                  ['Phục hồi TTR', '3–10d (TTS≥TTR)'],
                  ['Ứng cứu linh hoạt', 'Chuyển sang B'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: 'Hoạch định lùi MRP',
        caption:
          'MRP trừ tồn sẵn có và hàng sắp về, giữ đệm an toàn rồi lùi lịch phát lệnh đúng bằng thời gian chờ L.',
        type: 'timeline',
        states: [
          {
            label: 'Nhu cầu ròng tuần 4–6',
            config: {
              ariaLabel: 'Lịch nhu cầu ròng HEPA-Pro phát sinh từ tuần 4 đến tuần 6',
              mode: 'gantt',
              maxTime: 7,
              unit: 'w',
              tasks: [
                { label: 'Phủ T1–T3 (Kho)', start: 0, end: 3, color: 'teal' },
                { label: 'Cần Lô 1 (350)', start: 3, end: 4, color: 'gold' },
                { label: 'Cần Lô 2 (500)', start: 4, end: 5, color: 'violet' },
                { label: 'Cần Lô 3 (700)', start: 5, end: 6, color: 'coral' },
              ],
              totalLabel: 'T1–T3 đủ dùng (dư 350 bộ) · Thiếu từ Tuần 4 trở đi',
            },
          },
          {
            label: 'Lùi phát lệnh L = 2 tuần',
            config: {
              ariaLabel: 'Hoạch định lùi MRP trừ 2 tuần Lead Time để phát lệnh từ Tuần 2',
              mode: 'gantt',
              maxTime: 7,
              unit: 'w',
              tasks: [
                { label: 'Phủ T1–T3 (750)', start: 0, end: 3, color: 'teal' },
                { label: 'Đặt T2→T4 (350)', start: 1, end: 4, critical: true },
                { label: 'Đặt T3→T5 (500)', start: 2, end: 5, color: 'gold' },
                { label: 'Đặt T4→T6 (700)', start: 3, end: 6, color: 'violet' },
              ],
              totalLabel: 'Đặt 350 bộ ngay Tuần 2 (trước L=2w) cho Tuần 4 ★',
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Cận dưới hệ số khuếch đại Bullwhip theo độ trễ L',
      formulaIndex: 1,
      inputs: [
        { key: 'l', label: 'Thời gian chờ giao hàng (L)', min: 1, max: 8, step: 1, value: 3, unit: 'tuần' },
        { key: 'p', label: 'Cửa sổ trung bình trượt (p)', min: 2, max: 12, step: 1, value: 4, unit: 'tuần' },
        { key: 'tiers', label: 'Số tầng truyền đơn độc lập', min: 1, max: 4, step: 1, value: 3, unit: 'tầng' },
      ],
      compute(v) {
        const b1 = 1 + (2 * v.l) / v.p + (2 * v.l * v.l) / (v.p * v.p)
        const bChain = Math.pow(b1, v.tiers)
        const barMax = Math.max(15, Math.ceil(bChain * 1.15))
        return {
          outputs: [
            { label: 'Khuếch đại 1 tầng (B₁)', value: `${fmt2(b1)}×`, tone: b1 <= 2 ? 'ok' : b1 <= 4 ? 'warn' : 'bad' },
            { label: `Khuếch đại ${v.tiers} tầng`, value: `${fmt(bChain, 1)}×`, tone: bChain <= 4 ? 'ok' : bChain <= 12 ? 'warn' : 'bad' },
            { label: 'Biên độ sóng (√B)', value: `±${fmt(Math.sqrt(bChain) * 5, 1)}%`, tone: 'accent' },
          ],
          bars: [
            { label: 'Cầu người mua cuối', value: 1, max: barMax, display: '1,0× (±5%)', color: 'teal' },
            { label: `Sau 1 tầng (L=${v.l})`, value: b1, max: barMax, display: `${fmt2(b1)}×`, color: 'gold' },
            { label: `Qua ${v.tiers} tầng mù`, value: bChain, max: barMax, display: `${fmt(bChain, 1)}×`, color: 'coral' },
          ],
          takeaway: `Với $L = ${v.l}$ tuần và $p = ${v.p}$, mỗi tầng nhân phương sai lên **${fmt2(b1)} lần**; qua ${v.tiers} tầng dao động ±5% biến thành **±${fmt(Math.sqrt(bChain) * 5, 1)}%**.`,
        }
      },
    },
    workedChips: [
      { label: 'Định mức BOM', value: '2 bộ lọc / máy' },
      { label: 'Tồn đầu + Sắp về', value: '350 + 400 bộ (T3)' },
      { label: 'Đệm SS / Lead time', value: '100 bộ · L = 2 tuần' },
      { label: 'Lệnh đặt T2–T4', value: '350 · 500 · 700 bộ' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1: Nổ nhu cầu gộp bộ lọc HEPA-Pro từ lịch MPS',
          layout: 'bars',
          max: 800,
          items: [
            { label: 'Tuần 1–2 (MPS = 0)', value: 0, display: '0 bộ', color: 'gold' },
            { label: 'Tuần 3 (200 × 2)', value: 400, display: '400 bộ', color: 'teal' },
            { label: 'Tuần 4 (300 × 2)', value: 600, display: '600 bộ', color: 'gold' },
            { label: 'Tuần 5–6 (250·350×2)', value: 700, display: '500 · 700 bộ', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Đối trừ tồn đầu 350 và hàng sắp về 400 ở Tuần 3',
          layout: 'split',
          centerArrow: '→',
          left: {
            title: 'Khả dụng Tuần 3',
            badge: 'Không cần đặt thêm',
            color: 'teal',
            rows: [
              ['Tồn đầu T1–T3', '350 bộ'],
              ['Đơn cũ sắp về T3', '+400 bộ'],
              ['Tổng nguồn có', '750 bộ'],
              ['Xuất lắp ráp T3', '-400 bộ'],
            ],
          },
          right: {
            title: 'Chốt cuối Tuần 3',
            badge: 'Vẫn vượt đệm SS = 100',
            color: 'gold',
            rows: [
              ['Tồn cuối T3', '350 bộ'],
              ['Đệm yêu cầu SS', '100 bộ'],
              ['Dư dùng cho T4', '250 bộ'],
              ['Nhu cầu ròng T3', '0 bộ'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 3: Nhu cầu ròng phát sinh ở Tuần 4, 5, 6 khi giữ SS = 100',
          layout: 'bars',
          max: 800,
          items: [
            { label: 'Tuần 3 (Dư tồn)', value: 0, display: '0 bộ', color: 'teal' },
            { label: 'Tuần 4 (600+100-350)', value: 350, display: '350 bộ', color: 'gold' },
            { label: 'Tuần 5 (500+100-100)', value: 500, display: '500 bộ', color: 'violet' },
            { label: 'Tuần 6 (700+100-100)', value: 700, display: '700 bộ', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 4: Lùi ngày phát lệnh đặt hàng trước 2 tuần',
          layout: 'bars',
          max: 800,
          items: [
            { label: 'Tuần 2 (Đặt cho T4)', value: 350, display: '350 bộ ★', color: 'coral' },
            { label: 'Tuần 3 (Đặt cho T5)', value: 500, display: '500 bộ', color: 'gold' },
            { label: 'Tuần 4 (Đặt cho T6)', value: 700, display: '700 bộ', color: 'teal' },
            { label: 'Tuần 5–6', value: 0, display: '0 bộ (Đã đặt)', color: 'violet' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chọn nguồn A vì giá FOB **800k < 960k** nội địa',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cộng cước, thuế, lỗi, trễ → **TLC_A = 1.010k > 984k**',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Ký **2 nhà cung cấp cấp 1** là hết rủi ro đứt gãy',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Soi **cấp 2 & cảng chung** để bảo đảm **$TTS \\ge TTR$**',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Đặt đúng **nhu cầu gộp** hoặc phát lệnh đúng tuần cần',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải trừ tồn + sắp về, giữ **SS** và **lùi $L$ tuần**',
      },
    ],
    miniCaseChips: [
      { label: 'Cầu tháng', value: '1.000 át-tô-mát' },
      { label: 'Nguồn A (100%)', value: 'FOB 800 + 210k ẩn' },
      { label: 'Đa nguồn 70/30', value: '70% A (giảm trễ) + 30% B' },
      { label: 'Nội địa B', value: '960k + 10k lỗi (3d)' },
    ],
  },

  // =========================================================================
  // L38 — Chất lượng và cải tiến liên tục
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Chi phí chất lượng PAF',
        caption:
          'Đầu tư sớm vào phòng ngừa (Poka-Yoke) giúp cắt mạnh sai hỏng nội bộ và sai hỏng bên ngoài tốn kém nhất.',
        type: 'waterfall',
        states: [
          {
            label: 'Thụ động: Kiểm tra cuối (300tr)',
            config: {
              ariaLabel: 'Thác chi phí chất lượng PAF khi chỉ kiểm tra cuối chuyền đạt tổng 300 triệu',
              unit: 'triệu đ/quý',
              items: [
                { label: 'Phòng ngừa P', value: 15, kind: 'start', color: 'teal' },
                { label: 'Thẩm định A', value: 45, kind: 'delta', color: 'gold' },
                { label: 'Hỏng nội bộ', value: 90, kind: 'delta', color: 'coral' },
                { label: 'Hỏng ngoài EF', value: 150, kind: 'delta', color: 'coral' },
                { label: 'Tổng PAF cũ', value: 300, kind: 'total', color: 'coral' },
              ],
            },
          },
          {
            label: 'Phòng ngừa tại nguồn (120tr)',
            config: {
              ariaLabel: 'Đầu tư phòng ngừa tại nguồn giảm tổng chi phí chất lượng xuống 120 triệu',
              unit: 'triệu đ/quý',
              items: [
                { label: 'Phòng ngừa P', value: 55, kind: 'start', color: 'teal' },
                { label: 'Thẩm định A', value: 25, kind: 'delta', color: 'gold' },
                { label: 'Hỏng nội bộ', value: 20, kind: 'delta', color: 'violet' },
                { label: 'Hỏng ngoài EF', value: 20, kind: 'delta', color: 'violet' },
                { label: 'Tổng PAF mới', value: 120, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'DMAIC & Poka-Yoke',
        caption:
          'Lean xóa 7 lãng phí và khóa sai bằng Poka-Yoke, còn Six Sigma nén biến động theo vòng lặp DMAIC 5 bước.',
        type: 'loop',
        states: [
          {
            label: 'Vòng chuẩn DMAIC',
            config: {
              ariaLabel: 'Chu trình DMAIC năm bước của Lean Six Sigma',
              centerTitle: 'Lean – Six Sigma',
              centerValue: 'Chu trình DMAIC',
              centerTone: 'teal',
              nodes: [
                { label: '1. Define', sub: 'Xác định CTQ', color: 'gold' },
                { label: '2. Measure', sub: 'Đo SPC & Lỗi', color: 'teal' },
                { label: '3. Analyze', sub: 'Pareto & 5 Whys', color: 'violet' },
                { label: '4. Improve', sub: 'Poka-Yoke tại nguồn', color: 'teal', active: true },
                { label: '5. Control', sub: 'Khóa chuẩn (SPC)', color: 'gold' },
              ],
            },
          },
          {
            label: 'Khóa lỗi bằng Poka-Yoke',
            config: {
              ariaLabel: 'Khóa sai sót bằng khay định hình và mã màu Poka-Yoke trong bước Improve và Control',
              centerTitle: 'Cơ cấu chống sai',
              centerValue: 'Poka-Yoke + Lean',
              centerTone: 'gold',
              nodes: [
                { label: '1. Define', sub: 'Mục tiêu < 15 lỗi', color: 'gold' },
                { label: '2. Measure', sub: 'Tách lỗi chọn cốc', color: 'teal' },
                { label: '3. Analyze', sub: 'Tìm gốc thao tác', color: 'violet' },
                { label: '4. Improve', sub: 'Khay định hình·màu', color: 'teal', active: true },
                { label: '5. Control', sub: 'Giảm xuống 8 lỗi', color: 'teal', active: true },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Năng lực Cp vs Cpk',
        caption:
          'Cp đo tiềm năng độ phân tán nên giữ nguyên, nhưng Cpk sụt mạnh ngay khi trung bình μ lệch khỏi tâm chuẩn.',
        type: 'curves',
        slider: {
          label: 'Trung bình quy trình μ',
          min: 492,
          max: 508,
          step: 0.5,
          value: 505,
          unit: 'mg',
        },
        build(mu) {
          const lsl = 488
          const usl = 512
          const sigma = 2.5
          const cp = (usl - lsl) / (6 * sigma)
          const cpkAt = (x) => Math.min((usl - x) / (3 * sigma), (x - lsl) / (3 * sigma))
          const cpkNow = cpkAt(mu)
          const ptsCpk = []
          for (let x = 488; x <= 512; x += 1) {
            ptsCpk.push([x, cpkAt(x)])
          }
          return {
            ariaLabel: 'So sánh chỉ số Cp không đổi và Cpk sụt giảm khi trung bình quy trình lệch tâm',
            xMin: 488,
            xMax: 512,
            yMin: 0,
            yMax: 1.9,
            xLabel: 'Trung bình μ giữa LSL 488 – USL 512',
            yLabel: 'Chỉ số Cp / Cpk',
            cursorX: mu,
            shade: { fromX: 498, toX: 502, color: 'teal', label: 'Vùng Cpk ≥ 1,33' },
            series: [
              {
                label: 'Cp (không đổi)',
                color: 'gold',
                points: [
                  [488, cp],
                  [512, cp],
                ],
              },
              { label: 'Cpk (thực tế)', color: 'teal', points: ptsCpk },
              {
                label: 'Chuẩn 1,33',
                color: 'coral',
                dashed: true,
                points: [
                  [488, 1.33],
                  [512, 1.33],
                ],
              },
            ],
            markers: [
              {
                x: mu,
                y: cpkNow,
                label: `Cpk = ${fmt2(cpkNow)} ${cpkNow >= 1.33 ? '✓' : '✗'}`,
                color: cpkNow >= 1.33 ? 'teal' : 'coral',
              },
            ],
          }
        },
      },
    ],
    playground: {
      title: 'Kiểm định năng lực thực tế Cp & Cpk (Chuẩn 488–512 mg)',
      formulaIndex: 2,
      inputs: [
        { key: 'mu', label: 'Trung bình quy trình (μ)', min: 492, max: 508, step: 0.5, value: 505, unit: 'mg' },
        { key: 'sigma', label: 'Độ lệch chuẩn (σ)', min: 1.5, max: 4.5, step: 0.25, value: 2.5, unit: 'mg' },
      ],
      compute(v) {
        const lsl = 488
        const usl = 512
        const cp = (usl - lsl) / (6 * v.sigma)
        const cpu = (usl - v.mu) / (3 * v.sigma)
        const cpl = (v.mu - lsl) / (3 * v.sigma)
        const cpk = Math.min(cpu, cpl)
        const off = Math.abs(v.mu - 500)
        return {
          outputs: [
            { label: 'Tiềm năng Cp', value: fmt2(cp), tone: cp >= 1.33 ? 'ok' : 'bad' },
            { label: 'Thực tế Cpk', value: fmt2(cpk), tone: cpk >= 1.33 ? 'ok' : cpk >= 1.0 ? 'warn' : 'bad' },
            { label: 'Độ lệch tâm |μ−500|', value: `${fmt(off, 1)} mg`, tone: off <= 2 ? 'ok' : 'warn' },
          ],
          bars: [
            { label: 'Cp (đúng tâm 500)', value: cp, max: 2.8, display: fmt2(cp), color: 'gold' },
            { label: 'Nhánh trên (USL−μ)/3σ', value: cpu, max: 2.8, display: fmt2(cpu), color: cpu < 1.33 ? 'coral' : 'violet' },
            { label: 'Nhánh dưới (μ−LSL)/3σ', value: cpl, max: 2.8, display: fmt2(cpl), color: cpl < 1.33 ? 'coral' : 'violet' },
            { label: 'Cpk = min hai nhánh', value: cpk, max: 2.8, display: `${fmt2(cpk)} (≥1,33)`, color: cpk >= 1.33 ? 'teal' : 'coral' },
          ],
          takeaway:
            cp >= 1.33 && cpk < 1.33
              ? `Máy đủ chính xác ($C_p = ${fmt2(cp)}$), nhưng **lệch tâm ${fmt(off, 1)} mg** kéo $C_{pk}$ tụt còn **${fmt2(cpk)} < 1,33** — chỉ cần chỉnh tâm về 500 mg.`
              : cpk >= 1.33
                ? `Đạt chuẩn GMP ($C_{pk} = ${fmt2(cpk)} \\ge 1,33$): quy trình vừa ổn định vừa nằm an toàn trong dải 488–512 mg.`
                : `Độ phân tán $\\sigma = ${fmt2(v.sigma)}$ quá rộng ($C_p = ${fmt2(cp)} < 1,33$), cần chạy DMAIC nén biến động chứ chỉnh tâm thôi chưa đủ.`,
        }
      },
    },
    workedChips: [
      { label: 'Chuẩn kỹ thuật', value: '488 – 512 mg (500±12)' },
      { label: 'Dải SPC (n = 4)', value: '501,25 – 508,75 mg' },
      { label: 'Trước chỉnh tâm', value: 'Cp = 1,60 · Cpk = 0,93' },
      { label: 'Sau chỉnh 500 mg', value: 'Cpk = 1,60 (< 2 ppm)' },
    ],
    workedVisual: {
      type: 'curves',
      steps: [
        {
          ariaLabel: 'Bước 1: Biểu đồ X-bar hoàn toàn ổn định trong UCL/LCL quanh mức 505 mg',
          xMin: 1,
          xMax: 10,
          yMin: 498,
          yMax: 512,
          xLabel: 'Lần lấy mẫu kiểm tra (n = 4 viên)',
          yLabel: 'Khối lượng TB (mg)',
          shade: { fromX: 1, toX: 10, color: 'teal', label: 'Ổn định trong SPC' },
          series: [
            {
              label: 'UCL = 508,75',
              color: 'coral',
              dashed: true,
              points: [
                [1, 508.75],
                [10, 508.75],
              ],
            },
            {
              label: 'Trung bình mẫu',
              color: 'teal',
              points: [
                [1, 504.2],
                [2, 505.5],
                [3, 504.8],
                [4, 506.0],
                [5, 504.6],
                [6, 505.3],
                [7, 504.9],
                [8, 505.7],
                [9, 504.5],
                [10, 505.1],
              ],
            },
            {
              label: 'LCL = 501,25',
              color: 'coral',
              dashed: true,
              points: [
                [1, 501.25],
                [10, 501.25],
              ],
            },
          ],
          markers: [{ x: 5, y: 504.6, label: 'Đều nằm trong dải SPC', color: 'gold' }],
        },
        {
          ariaLabel: 'Bước 2: Tiềm năng cơ khí Cp đạt 1,60 vượt ngưỡng 1,33',
          xMin: 488,
          xMax: 512,
          yMin: 0,
          yMax: 1.9,
          xLabel: 'Vị trí μ (LSL = 488 · USL = 512)',
          yLabel: 'Chỉ số năng lực',
          shade: { fromX: 492.5, toX: 507.5, color: 'teal', label: '6σ = 15 mg < 24 mg' },
          series: [
            {
              label: 'Cp = 1,60',
              color: 'teal',
              points: [
                [488, 1.6],
                [512, 1.6],
              ],
            },
            {
              label: 'Chuẩn GMP 1,33',
              color: 'gold',
              dashed: true,
              points: [
                [488, 1.33],
                [512, 1.33],
              ],
            },
          ],
          markers: [{ x: 500, y: 1.6, label: 'Tiềm năng Cp = 1,60 ✓', color: 'teal' }],
        },
        {
          ariaLabel: 'Bước 3: Tại μ = 505 mg, Cpk rớt xuống 0,93 gây ~2.600 ppm lỗi',
          xMin: 488,
          xMax: 512,
          yMin: 0,
          yMax: 1.9,
          xLabel: 'Lệch tâm μ = 505 mg (cách USL 2,8σ)',
          yLabel: 'Chỉ số năng lực',
          cursorX: 505,
          shade: { fromX: 505, toX: 512, color: 'coral', label: '~2.600 ppm lỗi' },
          series: [
            {
              label: 'Cp (tiềm năng)',
              color: 'gold',
              points: [
                [488, 1.6],
                [512, 1.6],
              ],
            },
            {
              label: 'Cpk (thực tế)',
              color: 'coral',
              points: [
                [488, 0],
                [500, 1.6],
                [512, 0],
              ],
            },
            {
              label: 'Chuẩn 1,33',
              color: 'violet',
              dashed: true,
              points: [
                [488, 1.33],
                [512, 1.33],
              ],
            },
          ],
          markers: [{ x: 505, y: 0.933, label: 'Cpk = 0,93 < 1,33!', color: 'coral' }],
        },
        {
          ariaLabel: 'Bước 4: Chỉnh tâm khuôn về 500 mg đưa Cpk lên bằng Cp = 1,60',
          xMin: 488,
          xMax: 512,
          yMin: 0,
          yMax: 1.9,
          xLabel: 'Sau hiệu chỉnh tâm khuôn về μ = 500 mg',
          yLabel: 'Chỉ số năng lực',
          cursorX: 500,
          shade: { fromX: 498, toX: 502, color: 'teal', label: 'Đạt GMP (< 2 ppm)' },
          series: [
            {
              label: 'Cp = 1,60',
              color: 'gold',
              points: [
                [488, 1.6],
                [512, 1.6],
              ],
            },
            {
              label: 'Cpk (thực tế)',
              color: 'teal',
              points: [
                [488, 0],
                [500, 1.6],
                [512, 0],
              ],
            },
            {
              label: 'Chuẩn 1,33',
              color: 'violet',
              dashed: true,
              points: [
                [488, 1.33],
                [512, 1.33],
              ],
            },
          ],
          markers: [{ x: 500, y: 1.6, label: 'Tâm 500: Cpk=1,60 ✓', color: 'teal' }],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Nằm gọn trong **UCL/LCL** nên kết luận đạt chuẩn kỹ thuật',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Ổn định ở **505 mg** vẫn phát sinh **~2.600 ppm** lỗi (**Cpk=0,93**)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉnh máy liên tục mỗi lần thấy mẫu hơi lệch tự nhiên',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '**Tampering** trong vùng kiểm soát làm **$\\sigma^2$** tăng gấp **2 lần**',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ báo cáo **$C_p = 1,60$** để che giấu vấn đề lệch tâm',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải kiểm tra **$C_{pk} \\ge 1,33$** gắn với chuẩn khách hàng',
      },
    ],
    miniCaseChips: [
      { label: 'Chuẩn đường kính', value: '11,80 – 12,20 mm' },
      { label: 'Trung bình đo', value: 'μ = 12,08 mm' },
      { label: 'Độ lệch chuẩn', value: 'σ = 0,04 mm (n = 100)' },
      { label: 'Chuẩn ngành', value: 'Cpk ≥ 1,33' },
    ],
  },

  // =========================================================================
  // L39 — Quản trị dự án (WBS, CPM Crashing, EVM & Agile)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Cây WBS & Phạm vi',
        caption:
          'WBS phân rã 100% gói việc bàn giao ngay từ đầu giúp khóa chặt phạm vi và chặn trượt phạm vi (Scope Creep).',
        type: 'tree',
        states: [
          {
            label: 'WBS chuẩn (Quy tắc 100%)',
            config: {
              ariaLabel: 'Cây phân rã công việc WBS theo quy tắc 100% cho dự án điện mái',
              root: { label: 'Dự án Điện mái', value: '100% phạm vi' },
              branches: [
                {
                  label: '1. Chuẩn bị·Khung',
                  value: 'A + B (12 ngày)',
                  color: 'gold',
                  active: true,
                  children: [
                    { label: 'A: Khảo sát đấu', value: '4 ngày', color: 'gold', active: true },
                    { label: 'B: Gia công khung', value: '8 ngày', color: 'coral', active: true },
                  ],
                },
                {
                  label: '2. Thiết bị chính',
                  value: 'C (7 ngày)',
                  color: 'teal',
                  children: [{ label: 'C: Nhập biến tần', value: '7 ngày', color: 'teal' }],
                },
                {
                  label: '3. Lắp & Đóng điện',
                  value: 'D + E (8 ngày)',
                  color: 'violet',
                  active: true,
                  children: [
                    { label: 'D: Lắp đặt đấu nối', value: '6 ngày', color: 'coral', active: true },
                    { label: 'E: Kiểm định điện', value: '2 ngày', color: 'violet', active: true },
                  ],
                },
              ],
            },
          },
          {
            label: 'Nguy cơ trượt phạm vi',
            config: {
              ariaLabel: 'Trượt phạm vi Scope Creep bổ sung hạng mục ngoài WBS làm đội chi và trễ hạn',
              root: { label: 'Dự án Điện mái', value: 'Trượt +25% việc' },
              branches: [
                {
                  label: '1. Chuẩn bị·Khung',
                  value: 'Chốt theo điều lệ',
                  color: 'teal',
                  children: [
                    { label: 'A: Khảo sát đấu', value: '4 ngày', color: 'teal' },
                    { label: 'B: Khung mái', value: '8 ngày', color: 'teal' },
                  ],
                },
                {
                  label: '2. Phát sinh thêm',
                  value: 'Chưa duyệt găng!',
                  color: 'coral',
                  active: true,
                  children: [{ label: '+ Hệ thống giám sát', value: 'Đội vốn & trễ 5d', color: 'coral', active: true }],
                },
                {
                  label: '3. Đóng điện',
                  value: 'Chờ nghiệm thu',
                  color: 'gold',
                  children: [
                    { label: 'D: Lắp đặt', value: '6 ngày', color: 'gold' },
                    { label: 'E: Đóng điện', value: '2 ngày', color: 'gold' },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Đường găng CPM',
        caption:
          'Chỉ rút ngắn các việc trên đường găng (đỏ) mới đẩy sớm được hạn cuối; rút việc có slack (vàng) chỉ tốn tiền.',
        type: 'timeline',
        states: [
          {
            label: 'Gốc (10d · A–B–D găng)',
            config: {
              ariaLabel: 'Lịch CPM gốc dài 10 ngày với đường găng A-B-D và việc C có slack 2 ngày',
              mode: 'gantt',
              maxTime: 12.5,
              unit: 'd',
              tasks: [
                { label: 'A: Chuẩn bị', start: 0, end: 2, critical: true },
                { label: 'B: Thi công', start: 2, end: 8, critical: true },
                { label: 'C: Thiết kế', start: 2, end: 6, slack: 2, color: 'teal' },
                { label: 'D: Nghiệm thu', start: 8, end: 10, critical: true },
              ],
              totalLabel: 'Đường găng A-B-D = 10 ngày ★ · C có dự trữ +2 ngày',
            },
          },
          {
            label: 'Rút C (Vẫn 10 ngày!)',
            config: {
              ariaLabel: 'Rút việc C ngoài đường găng xuống 3 ngày không làm giảm tổng tiến độ 10 ngày',
              mode: 'gantt',
              maxTime: 12.5,
              unit: 'd',
              tasks: [
                { label: 'A: Chuẩn bị', start: 0, end: 2, critical: true },
                { label: 'B: Thi công', start: 2, end: 8, critical: true },
                { label: 'C: Thiết kế', start: 2, end: 5, slack: 3, color: 'gold' },
                { label: 'D: Nghiệm thu', start: 8, end: 10, critical: true },
              ],
              totalLabel: 'Rút C (Slack > 0) → Nghiệm thu D vẫn phải chờ B (10d)',
            },
          },
          {
            label: 'Rút B (Còn 9 ngày ✓)',
            config: {
              ariaLabel: 'Rút việc B trên đường găng từ 6 xuống 5 ngày đưa dự án về đúng 9 ngày',
              mode: 'gantt',
              maxTime: 12.5,
              unit: 'd',
              tasks: [
                { label: 'A: Chuẩn bị', start: 0, end: 2, critical: true },
                { label: 'B: Thi công', start: 2, end: 7, critical: true },
                { label: 'C: Thiết kế', start: 2, end: 6, slack: 1, color: 'teal' },
                { label: 'D: Nghiệm thu', start: 7, end: 9, critical: true },
              ],
              totalLabel: 'Rút B 1 ngày trên đường găng → Hoàn tất đúng 9 ngày ✓',
            },
          },
        ],
      },
      {
        shortTitle: 'Waterfall vs Agile',
        caption:
          'Waterfall hợp dự án chốt cứng phạm vi, Agile lặp theo Sprint khi yêu cầu đổi, còn EVM đo CPI & SPI so với EV.',
        type: 'compare',
        states: [
          {
            label: 'Waterfall vs Agile Scrum',
            config: {
              ariaLabel: 'So sánh mô hình quản trị dự án Waterfall và Agile Scrum',
              layout: 'split',
              centerArrow: 'vs',
              left: {
                title: 'Waterfall (Tuần tự)',
                badge: 'Phạm vi chốt trước khi làm',
                color: 'gold',
                rows: [
                  ['Chu kỳ giao hàng', '1 lần cuối dự án'],
                  ['Đón nhận đổi ý', 'Khó & tốn kém'],
                  ['Công cụ chính', 'WBS · CPM · EVM'],
                  ['Phù hợp nhất', 'Xây lắp, hạ tầng'],
                ],
              },
              right: {
                title: 'Agile (Tăng trưởng)',
                badge: 'Lặp Sprint 2–4 tuần',
                color: 'teal',
                rows: [
                  ['Chu kỳ giao hàng', 'Mỗi Sprint 2–4w'],
                  ['Đón nhận đổi ý', 'Đón nhận đổi mới'],
                  ['Công cụ chính', 'Sprint · Backlog'],
                  ['Phù hợp nhất', 'Phần mềm, R&D'],
                ],
              },
            },
          },
          {
            label: 'Quản trị giá trị thu được EVM',
            config: {
              ariaLabel: 'Phân biệt bẫy so AC với PV và chuẩn EVM so AC với giá trị thu được EV',
              layout: 'split',
              centerArrow: '→',
              left: {
                title: 'Nhìn nhầm AC < PV',
                badge: 'Bẫy kế toán phổ biến',
                color: 'coral',
                rows: [
                  ['Kế hoạch PV', '600 triệu (50%)'],
                  ['Thực chi AC', '576 triệu'],
                  ['Ảo tưởng', 'Tưởng lãi 24tr'],
                  ['Mù thông tin', 'Thiếu đo EV'],
                ],
              },
              right: {
                title: 'Chuẩn EVM (EV = 480tr)',
                badge: 'So với EV = 480tr (40%)',
                color: 'teal',
                rows: [
                  ['SPI = EV / PV', '0,800 (Trễ 20%)'],
                  ['CPI = EV / AC', '0,833 (Đội 20%)'],
                  ['Lỗ chi phí CV', '-96 triệu đồng'],
                  ['Dự báo EAC', '1.440tr (+240tr)'],
                ],
              },
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Kiểm soát dự án bằng EVM (Ngân sách BAC = 1.200 triệu)',
      formulaIndex: 2,
      inputs: [
        { key: 'evPct', label: 'Khối lượng hoàn thành thực (EV%)', min: 15, max: 80, step: 5, value: 40, unit: '%' },
        { key: 'pvPct', label: 'Khối lượng theo kế hoạch (PV%)', min: 20, max: 80, step: 5, value: 50, unit: '%' },
        { key: 'ac', label: 'Chi phí thực tế đã giải ngân (AC)', min: 250, max: 900, step: 25, value: 576, unit: 'triệu' },
      ],
      compute(v) {
        const bac = 1200
        const ev = (v.evPct / 100) * bac
        const pv = (v.pvPct / 100) * bac
        const spi = ev / pv
        const cpi = ev / v.ac
        const eac = bac / cpi
        const barMax = Math.max(1500, Math.ceil(eac * 1.1))
        return {
          outputs: [
            { label: 'Tiến độ SPI = EV/PV', value: fmt(spi, 3), tone: spi >= 1 ? 'ok' : spi >= 0.85 ? 'warn' : 'bad' },
            { label: 'Chi phí CPI = EV/AC', value: fmt(cpi, 3), tone: cpi >= 1 ? 'ok' : cpi >= 0.85 ? 'warn' : 'bad' },
            { label: 'Dự báo tổng chi EAC', value: `${fmt(eac, 0)} triệu`, tone: eac <= bac ? 'ok' : 'bad' },
          ],
          bars: [
            { label: 'Giá trị làm được (EV)', value: ev, max: barMax, display: `${fmt(ev, 0)} tr`, color: 'teal' },
            { label: 'Kế hoạch (PV)', value: pv, max: barMax, display: `${fmt(pv, 0)} tr`, color: 'gold' },
            { label: 'Thực chi (AC)', value: v.ac, max: barMax, display: `${fmt(v.ac, 0)} tr`, color: v.ac <= ev ? 'teal' : 'coral' },
            { label: 'Dự báo cuối (EAC)', value: eac, max: barMax, display: `${fmt(eac, 0)} tr`, color: eac <= bac ? 'violet' : 'coral' },
          ],
          takeaway:
            v.ac < pv && v.ac > ev
              ? `Cẩn thận bẫy EVM: $AC (${v.ac}) < PV (${fmt(pv, 0)})$ trông như tiết kiệm, nhưng thực chất mới làm được $EV = ${fmt(ev, 0)}$ nên đang đội vốn lên **${fmt(eac, 0)} triệu**.`
              : cpi >= 1 && spi >= 1
                ? `Dự án vừa **vượt tiến độ** ($SPI = ${fmt2(spi)}$) vừa **tiết kiệm chi** ($CPI = ${fmt2(cpi)}$), dự báo chốt ở **${fmt(eac, 0)} triệu**.`
                : `Với $SPI = ${fmt2(spi)}$ và $CPI = ${fmt2(cpi)}$, dự án có nguy cơ chạm mức chi **${fmt(eac, 0)} triệu** (ngân sách gốc 1.200 triệu).`,
        }
      },
    },
    workedChips: [
      { label: 'Lịch chuẩn gốc', value: '20 ngày (Phạt > 16d)' },
      { label: 'Phạt trễ hạn', value: '15 triệu/ngày' },
      { label: 'Tổng chi rút 4d', value: '41 triệu đồng' },
      { label: 'Lãi ròng Crashing', value: '+19 triệu (41 vs 60)' },
    ],
    workedVisual: {
      type: 'timeline',
      steps: [
        {
          ariaLabel: 'Bước 1: Lịch CPM gốc dài 20 ngày tại VietGrid',
          mode: 'gantt',
          maxTime: 24,
          unit: 'd',
          tasks: [
            { label: 'A: Khảo sát đấu', start: 0, end: 4, critical: true },
            { label: 'B: Khung (8tr/d)', start: 4, end: 12, critical: true },
            { label: 'C: Biến tần', start: 4, end: 11, slack: 1, color: 'teal' },
            { label: 'D: Lắp (10tr/d)', start: 12, end: 18, critical: true },
            { label: 'E: Đóng điện', start: 18, end: 20, critical: true },
          ],
          totalLabel: 'Gốc 20 ngày · Đường găng A-B-D-E · C dư 1 ngày',
        },
        {
          ariaLabel: 'Bước 2: Rút B 1 ngày tốn 8 triệu, tạo 2 đường găng ở mức 19 ngày',
          mode: 'gantt',
          maxTime: 24,
          unit: 'd',
          tasks: [
            { label: 'A: Khảo sát đấu', start: 0, end: 4, critical: true },
            { label: 'B: Rút còn 7d', start: 4, end: 11, critical: true },
            { label: 'C: Biến tần (7d)', start: 4, end: 11, critical: true },
            { label: 'D: Lắp đặt (6d)', start: 11, end: 17, critical: true },
            { label: 'E: Đóng điện', start: 17, end: 19, critical: true },
          ],
          totalLabel: '19 ngày (+8tr) · C hết slack → Xuất hiện 2 đường găng!',
        },
        {
          ariaLabel: 'Bước 3: Rút nút chung D 2 ngày tốn 20 triệu đưa tiến độ về 17 ngày',
          mode: 'gantt',
          maxTime: 24,
          unit: 'd',
          tasks: [
            { label: 'A: Khảo sát đấu', start: 0, end: 4, critical: true },
            { label: 'B: Khung (7d)', start: 4, end: 11, critical: true },
            { label: 'C: Biến tần (7d)', start: 4, end: 11, critical: true },
            { label: 'D: Rút 6→4 (-2d)', start: 11, end: 15, critical: true },
            { label: 'E: Đóng điện', start: 15, end: 17, critical: true },
          ],
          totalLabel: '17d (+20tr): rút D (10tr/d) rẻ hơn B+C (13tr/d)',
        },
        {
          ariaLabel: 'Bước 4: Đồng bộ rút B và C thêm 1 ngày tốn 13 triệu đạt mục tiêu 16 ngày',
          mode: 'gantt',
          maxTime: 24,
          unit: 'd',
          tasks: [
            { label: 'A: Khảo sát đấu', start: 0, end: 4, critical: true },
            { label: 'B: Rút còn 6d', start: 4, end: 10, critical: true },
            { label: 'C: Rút còn 6d', start: 4, end: 10, critical: true },
            { label: 'D: Lắp đặt (4d)', start: 10, end: 14, critical: true },
            { label: 'E: Đóng điện', start: 14, end: 16, critical: true },
          ],
          totalLabel: 'Đạt 16 ngày! Tổng chi 41tr vs Phạt 60tr → Lãi +19tr ★',
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Rút hạng mục rẻ nhất (**C: 5tr/ngày**) dù ngoài găng',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'C có **Slack = 1**; tổng thời gian vẫn đứng im tại **20 ngày**',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chốt 1 đường găng từ đầu, không tính lại sau khi rút',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Khi nhánh phụ thành găng thứ 2, phải rút **nút chung** hoặc **cả hai**',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Thấy **$AC (576) < PV (600)$** rồi tưởng đang tiết kiệm',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải so $AC$ với **$EV = 480$** ($CPI = 0,833$ → đội **+240tr**)',
      },
    ],
    miniCaseChips: [
      { label: 'Ngân sách BAC', value: '1.200 triệu (6 tháng)' },
      { label: 'Kế hoạch PV (T3)', value: '600 triệu (50%)' },
      { label: 'Nghiệm thu thực', value: '40% khối lượng' },
      { label: 'Thực chi AC', value: '576 triệu đồng' },
    ],
  },

  // =========================================================================
  // L40 — Hệ thống thông tin và đổi mới
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Kiến trúc dữ liệu MIS',
        caption:
          'Dashboard không cứu nổi tệp nguồn trùng mã; chỉ chuẩn hóa TPS → ERP/CRM → Data Warehouse mới tạo một nguồn sự thật.',
        type: 'pipeline',
        states: [
          {
            label: 'Phân mảnh tệp rời (6% lỗi)',
            config: {
              ariaLabel: 'Kiến trúc dữ liệu phân mảnh làm sai lệch tồn kho 6% dù có dashboard BI',
              header: 'Mã SKU trùng lặp + nhập tay cuối ngày → 6% đơn sai tồn',
              stages: [
                { label: '1. TPS Bán', cap: 'Nhập trễ cuối', util: 60, wip: 4, color: 'gold' },
                { label: '2. Kho–Kế toán', cap: 'Lệch mã SKU', util: 55, wip: 6, color: 'gold' },
                { label: '3. Ghép tệp', cap: 'Xung đột số', util: 96, bottleneck: true, color: 'coral' },
                { label: '4. BI Báo cáo', cap: 'Đẹp mà sai gốc', util: 45, color: 'coral' },
              ],
              throughput: 'Sai tồn 6% · Tranh cãi giữa phòng',
              throughputTone: 'coral',
            },
          },
          {
            label: 'Một nguồn sự thật (<1,5% lỗi)',
            config: {
              ariaLabel: 'Kiến trúc chuẩn TPS nối ERP/CRM vào Kho dữ liệu giúp giảm sai tồn dưới 1,5%',
              header: 'Chuẩn mã SKU + đồng bộ tức thì → Một nguồn sự thật duy nhất',
              stages: [
                { label: '1. TPS POS', cap: 'Khớp tức thời', util: 88, color: 'teal' },
                { label: '2. ERP / CRM', cap: 'Chung mã SKU', util: 90, color: 'teal' },
                { label: '3. Kho dữ liệu', cap: 'Dữ liệu sạch', util: 92, color: 'violet' },
                { label: '4. BI & Tối ưu', cap: 'Tin cậy cao', util: 95, color: 'teal' },
              ],
              throughput: 'Sai tồn <1,5% · Khớp ngân sách 74tr',
              throughputTone: 'teal',
            },
          },
        ],
      },
      {
        shortTitle: '4 cấp độ phân tích',
        caption:
          'Giá trị dữ liệu tăng từ báo cáo Mô tả quá khứ lên Chẩn đoán nguyên nhân, Dự báo xu hướng và Tối ưu hành động.',
        type: 'compare',
        config: {
          ariaLabel: 'Bốn cấp độ trưởng thành phân tích dữ liệu doanh nghiệp',
          layout: 'bars',
          max: 110,
          items: [
            { label: '1. Mô tả (Đã xảy ra)', value: 25, display: 'KPI & Báo cáo', color: 'gold' },
            { label: '2. Chẩn đoán (Lý do)', value: 50, display: 'Hồi quy & Tách lớp', color: 'violet' },
            { label: '3. Dự báo (Sẽ tới)', value: 78, display: 'Time-split & ML', color: 'teal' },
            { label: '4. Tối ưu (Làm gì)', value: 100, display: 'Chọn dưới ràng buộc', color: 'teal' },
          ],
        },
      },
      {
        shortTitle: 'Nhiễu biến bỏ sót',
        caption:
          'Hồi quy đơn thiếu lưu lượng khách kết luận nhầm giảm giá làm tụt doanh số (-6,5); kiểm soát đúng đảo dấu thành +14.',
        type: 'curves',
        states: [
          {
            label: 'Hồi quy đơn (Thiếu biến khách X1)',
            config: {
              ariaLabel: 'Hồi quy đơn biến bị nhiễu biến bỏ sót tạo độ dốc âm giả -6,5',
              xMin: 0,
              xMax: 16,
              yMin: 400,
              yMax: 740,
              xLabel: 'Giảm giá X2 (%) · Nhóm vắng xả giá',
              yLabel: 'Doanh thu (triệu đ)',
              series: [
                {
                  label: 'Đơn biến (b=-6,5)',
                  color: 'coral',
                  points: [
                    [0, 620],
                    [5, 587.5],
                    [10, 555],
                    [15, 522.5],
                  ],
                },
                {
                  label: 'Cụm đông (X1=25)',
                  color: 'teal',
                  dashed: true,
                  points: [
                    [0, 582.5],
                    [4, 638.5],
                    [8, 694.5],
                  ],
                },
                {
                  label: 'Cụm vắng (X1=12)',
                  color: 'gold',
                  dashed: true,
                  points: [
                    [8, 454],
                    [12, 510],
                    [15, 552],
                  ],
                },
              ],
              markers: [{ x: 10, y: 555, label: 'Độ dốc âm giả -6,5!', color: 'coral' }],
            },
          },
          {
            label: 'Hồi quy bội (Kiểm soát X1 cố định)',
            config: {
              ariaLabel: 'Hồi quy bội giữ cố định lưu lượng khách làm hệ số giảm giá đảo chiều thành +14',
              xMin: 0,
              xMax: 16,
              yMin: 320,
              yMax: 810,
              xLabel: 'Giảm giá X2 (%) · Giữ cố định X1',
              yLabel: 'Doanh thu (triệu đ)',
              series: [
                {
                  label: 'Đông (X1 = 25)',
                  color: 'teal',
                  points: [
                    [0, 582.5],
                    [5, 652.5],
                    [10, 722.5],
                    [15, 792.5],
                  ],
                },
                {
                  label: 'Trung bình (X1=20)',
                  color: 'gold',
                  points: [
                    [0, 490],
                    [5, 560],
                    [10, 630],
                    [15, 700],
                  ],
                },
                {
                  label: 'Vắng (X1 = 12)',
                  color: 'violet',
                  points: [
                    [0, 342],
                    [5, 412],
                    [10, 482],
                    [15, 552],
                  ],
                },
              ],
              markers: [{ x: 10, y: 630, label: 'Đảo chiều: +14,0 tr/%', color: 'teal' }],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Mô hình hồi quy bội An Khang Mart (Ŷ = 120 + 18,5X₁ + 14X₂ + 24X₃)',
      formulaIndex: 0,
      inputs: [
        { key: 'x1', label: 'Lưu lượng khách (X₁)', min: 10, max: 35, step: 1, value: 22, unit: 'nghìn lượt' },
        { key: 'x2', label: 'Mức giảm giá (X₂)', min: 0, max: 15, step: 1, value: 8, unit: '%' },
        { key: 'x3', label: 'Cách đối thủ (X₃)', min: 0.5, max: 3.0, step: 0.5, value: 1.5, unit: 'km' },
      ],
      compute(v) {
        const b0 = 120
        const c1 = 18.5 * v.x1
        const c2 = 14.0 * v.x2
        const c3 = 24.0 * v.x3
        const yHat = b0 + c1 + c2 + c3
        const barMax = 1050
        return {
          outputs: [
            { label: 'Doanh thu dự báo (Ŷ)', value: `${fmt(yHat, 1)} triệu/th`, tone: 'ok' },
            { label: 'Đóng góp khách (X₁)', value: `+${fmt(c1, 1)} triệu`, tone: 'accent' },
            { label: 'Đóng góp giảm giá (X₂)', value: `+${fmt(c2, 1)} triệu`, tone: 'ok' },
          ],
          bars: [
            { label: 'Nền cố định (β₀)', value: b0, max: barMax, display: '120,0 tr', color: 'gold' },
            { label: `Khách (${v.x1}k × 18,5)`, value: c1, max: barMax, display: `${fmt(c1, 1)} tr`, color: 'teal' },
            { label: `Giảm giá (${v.x2}% × 14)`, value: c2, max: barMax, display: `${fmt(c2, 1)} tr`, color: 'violet' },
            { label: `Cách đối thủ (${fmt(v.x3, 1)}km)`, value: c3, max: barMax, display: `${fmt(c3, 1)} tr`, color: 'gold' },
          ],
          takeaway: `Giữ nguyên khách ($X_1$) và vị trí ($X_3$), mỗi 1 điểm % giảm giá cộng thêm **+14,0 triệu** ($t = 3,50$), đưa dự báo lên **${fmt(yHat, 1)} triệu đồng**.`,
        }
      },
    },
    workedChips: [
      { label: 'Cỡ mẫu', value: 'n = 64 cửa hàng (k = 3)' },
      { label: 'R² vs Adjusted R²', value: '0,760 vs 0,748' },
      { label: 'Đơn biến vs Bội (X₂)', value: '-6,5 → +14,0 tr/%' },
      { label: 'Dự báo kiểm thử', value: '675 triệu đồng' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1: Kiểm định ý nghĩa thống kê |t| >= 2 cho ba biến giải thích',
          layout: 'bars',
          max: 8.5,
          threshold: { value: 2, label: 'Ngưỡng |t|=2 (p<5%)' },
          items: [
            { label: 'X₁ Lưu lượng khách', value: 7.4, display: 't = 7,40 (p<0,001)', color: 'teal' },
            { label: 'X₂ Giảm giá (%)', value: 3.5, display: 't = 3,50 (p=0,001)', color: 'gold' },
            { label: 'X₃ Cách đối thủ', value: 2.4, display: 't = 2,40 (p=0,019)', color: 'violet' },
          ],
        },
        {
          ariaLabel: 'Bước 2: Adjusted R² phạt khi nhồi thêm 10 biến phụ chống Overfitting',
          layout: 'split',
          centerArrow: 'vs',
          left: {
            title: 'Mô hình chuẩn (k = 3)',
            badge: 'Gọn, giải thích tốt ngoài mẫu',
            color: 'teal',
            rows: [
              ['R² thô', '0,760'],
              ['Adjusted R²', '0,748 (Cao hơn)'],
              ['Số biến thêm', '3 biến cốt lõi'],
              ['Quyết định', 'Giữ mô hình'],
            ],
          },
          right: {
            title: 'Nhồi 10 biến (k = 13)',
            badge: 'Bẫy tăng R² giả tạo',
            color: 'coral',
            rows: [
              ['R² thô', '0,780 (+0,020)'],
              ['Adjusted R²', '0,723 (Bị tụt!)'],
              ['Bậc tự do mất', '10 bậc tự do'],
              ['Quyết định', 'Loại bỏ biến rác'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 3: Thiên lệch biến bỏ sót đảo dấu hệ số giảm giá từ -6,5 thành +14,0',
          layout: 'split',
          centerArrow: '→',
          left: {
            title: 'Hồi quy đơn (Thiếu X₁)',
            badge: 'Cov(X₁, X₂) < 0 gây nhiễu',
            color: 'coral',
            rows: [
              ['Hệ số giảm giá', '-6,5 triệu / 1%'],
              ['Hiện tượng ẩn', 'Shop vắng giảm'],
              ['Kết luận sai', 'Cấm giảm giá!'],
            ],
          },
          right: {
            title: 'Hồi quy bội (+X₁, X₃)',
            badge: 'Kiểm soát ceteris paribus',
            color: 'teal',
            rows: [
              ['Hệ số giảm giá', '+14,0 triệu / 1%'],
              ['Thống kê t / p', 't=3,50 · p=0,001'],
              ['Kết luận chuẩn', 'Giảm giá có lợi'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 4: Cấu phần dự báo doanh thu 675 triệu đồng trên tập kiểm thử thời gian',
          layout: 'bars',
          max: 720,
          items: [
            { label: 'Nền β₀', value: 120, display: '120 triệu', color: 'gold' },
            { label: 'Khách (18,5 × 22)', value: 407, display: '407 triệu', color: 'teal' },
            { label: 'Giảm giá (14 × 8)', value: 112, display: '112 triệu', color: 'violet' },
            { label: 'Đối thủ (24 × 1,5)', value: 36, display: '36 triệu', color: 'gold' },
            { label: 'Tổng dự báo Ŷ', value: 675, display: '675 triệu đồng', color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Thấy **$p < 0,05$** ở mô hình đơn biến rồi kết luận nhân quả',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Thiếu biến nhiễu bẻ dấu thành **-6,5**; kiểm soát đúng là **+14,0**',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chọn mô hình theo **$R^2$** tăng (**0,76 → 0,78**) hoặc xáo trộn mẫu',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: '**$R^2_{\\text{adj}}$ tụt 0,748 → 0,723**; phải tách **Train/Test theo thời gian**',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Mua **dashboard BI** đẹp đè lên các tệp Excel nhập tay cuối ngày',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chuẩn hóa **mã SKU + Kho dữ liệu** (lỗi **6% → <1,5%**)',
      },
    ],
    miniCaseChips: [
      { label: 'Mẫu phân tích', value: 'n = 49 kho vùng' },
      { label: 'Mô hình 1 (chỉ X₁)', value: 'β₁ = +0,45 · R² = 0,32' },
      { label: 'Mô hình 2 (k = 3)', value: 'β₁ = -0,38 · R² = 0,82' },
      { label: 'Biến nhiễu X₃', value: 'Hàng cồng kềnh (+0,90)' },
    ],
  },
]
