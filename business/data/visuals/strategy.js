const fmtVi = (n, digits = 1) =>
  Number(n.toFixed(digits)).toLocaleString('vi-VN')

export default [
  // =========================================================================
  // Bài 09: Môi trường và cấu trúc ngành (PESTEL & Porter's Five Forces)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Chuỗi nhân quả PESTEL',
        caption:
          'Biến cố vĩ mô chỉ có ý nghĩa chiến lược khi nối qua cầu, định phí tuân thủ và quyền lực mặc cả tới biên ngành.',
        type: 'pipeline',
        states: [
          {
            label: 'Luật EPR → Bao bì PP',
            config: {
              ariaLabel: 'Chuỗi PESTEL luật tái chế EPR tác động lên ngành bao bì PP',
              header: 'Chuỗi Pháp lý EPR → Kinh tế đơn vị ngành Bao bì dệt PP',
              stages: [
                { label: 'Luật EPR mới', cap: '+40 tỷ/nhà máy', color: 'violet' },
                { label: 'Định phí tăng', cap: 'Ép xưởng nhỏ', color: 'gold' },
                { label: 'Rút lui chậm', cap: 'Máy khó bán', bottleneck: true },
                { label: 'Biên ngành', cap: 'EBIT chỉ 5,5%', color: 'coral' },
              ],
              throughput: 'FMCG ép giá → Biên EBIT giữ ở 5,5%',
              throughputTone: 'coral',
            },
          },
          {
            label: 'Hóa đơn ĐT → ERP B2B',
            config: {
              ariaLabel: 'Chuỗi PESTEL hóa đơn điện tử tác động lên ngành ERP B2B',
              header: 'Chuỗi Công nghệ & Luật → Kinh tế đơn vị ngành ERP B2B',
              stages: [
                { label: 'Hóa đơn ĐT', cap: 'Bắt buộc 100%', color: 'violet' },
                { label: 'Nhu cầu ERP', cap: 'Tăng +25%/năm', color: 'teal' },
                { label: 'Khóa dữ liệu', cap: '6 tháng đổi', color: 'gold' },
                { label: 'Biên ngành', cap: 'EBIT đạt 28%', color: 'teal' },
              ],
              throughput: 'Cầu tăng + Chi phí đổi → EBIT 28%',
              throughputTone: 'teal',
            },
          },
        ],
      },
      {
        shortTitle: 'Năm lực lượng Porter',
        caption:
          'Cường độ Năm lực càng thu hẹp, doanh nghiệp càng giữ được phần giá trị tạo ra trước sức ép khách hàng và đối thủ.',
        type: 'compare',
        states: [
          {
            label: 'Phần mềm ERP B2B',
            config: {
              ariaLabel: 'Radar Năm lực Porter của Phần mềm ERP B2B so với Bao bì PP',
              layout: 'radar',
              axes: [
                { label: 'Cạnh tranh', value: 35 },
                { label: 'Đối thủ mới', value: 30 },
                { label: 'Thay thế', value: 25 },
                { label: 'Áp lực mua', value: 28 },
                { label: 'Áp lực NCC', value: 32 },
              ],
              compareAxes: [85, 75, 45, 88, 50],
            },
          },
          {
            label: 'Bao bì dệt PP',
            config: {
              ariaLabel: 'Radar Năm lực Porter của Bao bì dệt PP so với Phần mềm ERP B2B',
              layout: 'radar',
              axes: [
                { label: 'Cạnh tranh', value: 85 },
                { label: 'Đối thủ mới', value: 75 },
                { label: 'Thay thế', value: 45 },
                { label: 'Áp lực mua', value: 88 },
                { label: 'Áp lực NCC', value: 50 },
              ],
              compareAxes: [35, 30, 25, 28, 32],
            },
          },
        ],
      },
      {
        shortTitle: 'HHI & Bể lợi nhuận',
        caption:
          'Cùng quy mô 4.000 tỷ đồng nhưng ngành tập trung vừa tạo bể lợi nhuận lớn gấp 5,1 lần ngành phân mảnh.',
        type: 'compare',
        states: [
          {
            label: 'Bể lợi nhuận (tỷ)',
            config: {
              ariaLabel: 'So sánh quy mô bể lợi nhuận giữa ERP B2B và Bao bì PP',
              layout: 'bars',
              max: 1200,
              items: [
                { label: 'Phần mềm ERP B2B', value: 1120, display: '1.120 tỷ', color: 'teal' },
                { label: 'Bao bì dệt PP', value: 220, display: '220 tỷ', color: 'coral' },
              ],
              threshold: { value: 600, label: 'Mức 15% EBIT (600)' },
            },
          },
          {
            label: 'Chỉ số tập trung HHI',
            config: {
              ariaLabel: 'So sánh chỉ số tập trung thị phần HHI giữa hai ngành',
              layout: 'bars',
              max: 2600,
              items: [
                { label: 'Phần mềm ERP B2B', value: 2190, display: '2.190', color: 'teal' },
                { label: 'Bao bì dệt PP', value: 238, display: '238', color: 'coral' },
              ],
              threshold: { value: 1500, label: 'Ngưỡng HHI 1.500' },
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Kiểm định chỉ số tập trung thị phần HHI',
      formulaIndex: 0,
      inputs: [
        { key: 's1', label: 'Thị phần hãng #1 (s₁)', min: 8, max: 50, step: 1, value: 35, unit: '%' },
        { key: 's2', label: 'Thị phần hãng #2 (s₂)', min: 7, max: 30, step: 1, value: 25, unit: '%' },
        { key: 's3', label: 'Thị phần hãng #3 (s₃)', min: 5, max: 20, step: 1, value: 15, unit: '%' },
      ],
      compute(v) {
        const top3 = v.s1 + v.s2 + v.s3
        const rest = Math.max(0, 100 - top3)
        // Phần thị phần còn lại giả định chia cho các hãng nhỏ 1%/hãng (đóng góp rest * 1^2 = rest)
        const hhi = v.s1 ** 2 + v.s2 ** 2 + v.s3 ** 2 + rest
        const regime =
          hhi > 2500 ? 'Tập trung cao' : hhi >= 1500 ? 'Tập trung vừa' : 'Phân mảnh cạnh tranh'
        const tone = hhi > 2500 ? 'ok' : hhi >= 1500 ? 'accent' : 'bad'
        return {
          outputs: [
            { label: 'Chỉ số HHI', value: Math.round(hhi).toLocaleString('vi-VN'), tone },
            { label: 'Cấu trúc thị trường', value: regime, tone },
            { label: 'Top 3 nắm giữ', value: `${top3}% (${rest} hãng 1%)`, tone: 'accent' },
          ],
          bars: [
            {
              label: 'HHI hiện tại',
              value: hhi,
              max: 3800,
              display: Math.round(hhi).toLocaleString('vi-VN'),
              color: hhi > 2500 ? 'teal' : hhi >= 1500 ? 'gold' : 'coral',
            },
            { label: 'Ngưỡng tập trung vừa', value: 1500, max: 3800, display: '1.500', color: 'violet' },
            { label: 'Thị phần Top 3', value: top3, max: 100, display: `${top3}%`, color: 'gold' },
          ],
          takeaway:
            hhi < 1500
              ? `HHI = ${Math.round(hhi).toLocaleString('vi-VN')} dưới 1.500: thị trường phân mảnh, rất dễ xảy ra cạnh tranh giá.`
              : hhi <= 2500
                ? `HHI = ${Math.round(hhi).toLocaleString('vi-VN')} (tập trung vừa): giảm áp lực giá nội bộ nếu đi kèm chi phí chuyển đổi cao.`
                : `HHI = ${Math.round(hhi).toLocaleString('vi-VN')} trên 2.500: quyền lực tập trung cao, cần kiểm tra thêm sức ép người mua và rào cản gia nhập.`,
        }
      },
    },
    workedChips: [
      { label: 'Quy mô so sánh', value: '4.000 tỷ đồng/năm' },
      { label: 'Chỉ số HHI', value: 'ERP 2.190 vs PP 238' },
      { label: 'Biên EBIT & ROIC', value: '28,0% vs 5,5%' },
      { label: 'Bể lợi nhuận', value: '1.120 vs 220 tỷ (5,09×)' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1 đo độ tập trung HHI giữa ERP B2B và Bao bì PP',
          layout: 'bars',
          max: 2500,
          items: [
            { label: 'ERP B2B (HHI)', value: 2190, display: '2.190', color: 'teal' },
            { label: 'Bao bì PP (HHI)', value: 238, display: '238', color: 'coral' },
          ],
          threshold: { value: 1500, label: 'Ngưỡng 1.500' },
        },
        {
          ariaLabel: 'Bước 2 đối chiếu chi phí chuyển đổi và rào cản rút lui',
          layout: 'split',
          centerArrow: 'vs',
          left: {
            title: 'Phần mềm ERP B2B',
            badge: 'Khóa khách hàng cao',
            color: 'teal',
            rows: [
              ['Chi phí đổi hãng', '1.800 triệu đ'],
              ['Thời gian chuyển', '6 tháng dữ liệu'],
              ['Rào cản rút lui', 'Thấp'],
              ['Cạnh tranh giá', 'Hạn chế'],
            ],
          },
          right: {
            title: 'Bao bì dệt PP',
            badge: 'Dễ bị ép giá',
            color: 'coral',
            rows: [
              ['Chi phí đổi hãng', 'Gần bằng 0'],
              ['Thời gian chuyển', '2 tuần đổi xưởng'],
              ['Rào cản rút lui', 'Cao (máy cũ)'],
              ['Cạnh tranh giá', 'Bám trụ cắt giá'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 3 phân tích chuỗi PESTEL và quyền lực người mua',
          layout: 'split',
          centerArrow: '≠',
          left: {
            title: 'Động lực ERP B2B',
            badge: 'PESTEL thuận chiều',
            color: 'teal',
            rows: [
              ['Pháp lý – CN', 'Hóa đơn điện tử'],
              ['Tác động cầu', 'Mở rộng mạnh'],
              ['Cơ cấu mua', 'Khách phân tán'],
              ['Quyền định giá', 'Giữ biên tốt'],
            ],
          },
          right: {
            title: 'Áp lực Bao bì PP',
            badge: 'Người mua nắm 55%',
            color: 'coral',
            rows: [
              ['Pháp lý – MT', 'Định phí EPR'],
              ['Top 3 FMCG', '55% sản lượng'],
              ['Đổi nhà cung cấp', 'Chỉ cần 2 tuần'],
              ['Quyền định giá', 'Không chuyển phí'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 4 so sánh quy mô bể lợi nhuận hai ngành',
          layout: 'bars',
          max: 1200,
          items: [
            { label: 'Bể lợi nhuận ERP', value: 1120, display: '1.120 tỷ', color: 'teal' },
            { label: 'Bể lợi nhuận PP', value: 220, display: '220 tỷ', color: 'coral' },
          ],
          threshold: { value: 220, label: 'Chênh 5,09 lần' },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Ngành tăng +30%/năm → Chắc chắn sinh lời cao',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Rào cản thấp → Đối thủ tràn vào ép biên co hẹp',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Chỉ đếm đối thủ bán cùng một sản phẩm',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Hàng thay thế khác hình thức vẫn lấy mất ngân sách',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Liệt kê 6 gạch đầu dòng PESTEL rời rạc',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải nối tới đường cầu, định phí và Năm lực',
      },
    ],
    miniCaseChips: [
      { label: 'Quy mô ngành', value: '5.000 tỷ (EBIT 6%)' },
      { label: 'HHI ban đầu', value: '320 (Phân mảnh)' },
      { label: 'Định phí EPR mới', value: '+40 tỷ/nhà máy' },
      { label: 'Top 2 khách FMCG', value: '62% cầu · Đổi 3 tuần' },
    ],
  },

  // =========================================================================
  // Bài 10: Nguồn lực và năng lực cạnh tranh (VRIO, Value Chain & TOWS)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Chuỗi giá trị Porter',
        caption:
          'Phần lớn sai lỗi và chi phí ẩn phát sinh tại điểm bàn giao ngang giữa các khâu chứ không nằm trong từng phòng riêng lẻ.',
        type: 'pipeline',
        states: [
          {
            label: 'Tối ưu cục bộ (Rò rỉ)',
            config: {
              ariaLabel: 'Chuỗi giá trị bị rò rỉ tại các điểm bàn giao',
              header: 'Khi các khâu tối ưu cục bộ: Lệch dữ liệu tại điểm bàn giao',
              stages: [
                { label: 'Mua sắm & Kho', cap: 'Lệch mã vật tư', bottleneck: true },
                { label: 'Vận hành', cap: 'Chờ kiểm mẫu', util: 88, wip: 6, color: 'gold' },
                { label: 'Hậu cần giao', cap: 'Trễ đơn 18%', color: 'coral' },
                { label: 'Bán & Hậu mãi', cap: 'Khiếu nại cao', color: 'coral' },
              ],
              throughput: 'Rò rỉ bàn giao bào mòn biên giá trị',
              throughputTone: 'coral',
            },
          },
          {
            label: 'Liên kết ngang VRIO',
            config: {
              ariaLabel: 'Chuỗi giá trị liên kết ngang đồng bộ theo năng lực VRIO',
              header: 'Liên kết ngang đồng bộ: R&D – QA – Sản xuất dùng chung dữ liệu',
              stages: [
                { label: 'Mua sắm & Kho', cap: 'Chuẩn dữ liệu', color: 'teal' },
                { label: 'Vận hành', cap: 'Học từ 420 lô', util: 82, wip: 2, color: 'teal' },
                { label: 'Hậu cần giao', cap: 'Đúng hẹn 98%', color: 'teal' },
                { label: 'Bán & Hậu mãi', cap: 'WTP tăng +15%', color: 'gold' },
              ],
              throughput: 'Liên kết chặt → Mở rộng biên giá trị',
              throughputTone: 'teal',
            },
          },
        ],
      },
      {
        shortTitle: 'Bốn cổng kiểm định VRIO',
        caption:
          'Nguồn lực chỉ tạo lợi thế bền vững khi vượt đủ bốn cổng Giá trị (V), Hiếm (R), Khó bắt chước (I) và Tổ chức (O).',
        type: 'tree',
        states: [
          {
            label: '1. Máy ép vỉ Đức',
            config: {
              ariaLabel: 'Kiểm định VRIO cho máy ép vỉ nhập khẩu phổ biến',
              root: { label: 'Máy ép vỉ Đức', value: 'Kiểm định VRIO' },
              branches: [
                {
                  label: '1. Giá trị (V)',
                  value: 'Có · Giảm lỗi',
                  active: true,
                  color: 'teal',
                  children: [{ label: 'Đạt cổng V', value: 'Giảm phế phẩm', active: true, color: 'teal' }],
                },
                {
                  label: '2. Độ hiếm (R)',
                  value: 'Không · Mua dễ',
                  active: false,
                  color: 'coral',
                  children: [{ label: 'Dừng tại cổng R', value: 'Đối thủ mua 4 tháng', active: true, color: 'coral' }],
                },
                {
                  label: '3. Khó chép (I)',
                  value: 'Chưa đủ rào cản',
                  active: false,
                  color: 'muted',
                  children: [{ label: 'Thiết bị chuẩn', value: 'Không độc quyền', active: false, color: 'muted' }],
                },
                {
                  label: '4. Tổ chức (O)',
                  value: 'Có SOP vận hành',
                  active: false,
                  color: 'muted',
                  children: [{ label: 'Hệ quả cạnh tranh', value: 'Ngang bằng ngành', active: true, color: 'gold' }],
                },
              ],
            },
          },
          {
            label: '2. Bí quyết 1 kỹ sư',
            config: {
              ariaLabel: 'Kiểm định VRIO cho bí quyết tá dược nằm ở một cá nhân',
              root: { label: 'Bí quyết 1 kỹ sư', value: 'Kiểm định VRIO' },
              branches: [
                {
                  label: '1. Giá trị (V)',
                  value: 'Có · Tá dược tốt',
                  active: true,
                  color: 'teal',
                  children: [{ label: 'Đạt cổng V', value: 'Ổn định chất thuốc', active: true, color: 'teal' }],
                },
                {
                  label: '2. Độ hiếm (R)',
                  value: 'Có · Ít người biết',
                  active: true,
                  color: 'teal',
                  children: [{ label: 'Đạt cổng R', value: 'Hiếm trên thị trường', active: true, color: 'teal' }],
                },
                {
                  label: '3. Khó chép (I)',
                  value: 'Ngắn hạn',
                  active: true,
                  color: 'gold',
                  children: [{ label: 'Dễ mất tri thức', value: 'Khi kỹ sư nghỉ hưu', active: true, color: 'gold' }],
                },
                {
                  label: '4. Tổ chức (O)',
                  value: 'Thiếu · Chưa SOP',
                  active: false,
                  color: 'coral',
                  children: [{ label: 'Hệ quả cạnh tranh', value: 'Lợi thế tạm thời', active: true, color: 'coral' }],
                },
              ],
            },
          },
          {
            label: '3. Kho dữ liệu 12 năm',
            config: {
              ariaLabel: 'Kiểm định VRIO cho kho dữ liệu 12 năm và phối hợp R&D–QA',
              root: { label: 'Dữ liệu 12 năm', value: '420 lô + QA' },
              branches: [
                {
                  label: '1. Giá trị (V)',
                  value: 'Có · Đạt chuẩn BE',
                  active: true,
                  color: 'teal',
                  children: [{ label: 'Mở kênh bệnh viện', value: 'Lãi gộp +18,9 tỷ', active: true, color: 'teal' }],
                },
                {
                  label: '2. Độ hiếm (R)',
                  value: 'Có · 420 lô riêng',
                  active: true,
                  color: 'teal',
                  children: [{ label: 'Tích lũy độc quyền', value: 'Đối thủ không có', active: true, color: 'teal' }],
                },
                {
                  label: '3. Khó chép (I)',
                  value: 'Dài hạn (I)',
                  active: true,
                  color: 'teal',
                  children: [{ label: '3 cơ chế bảo vệ', value: 'Đường đi & Xã hội', active: true, color: 'teal' }],
                },
                {
                  label: '4. Tổ chức (O)',
                  value: 'Có · SOP R&D–QA',
                  active: true,
                  color: 'teal',
                  children: [{ label: 'Hệ quả cạnh tranh', value: 'Lợi thế bền vững', active: true, color: 'teal' }],
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Ma trận TOWS định lượng',
        caption:
          'Phương án ghép cặp S–O chỉ được thông qua khi dựa trên năng lực VRIO và tạo đóng góp ròng dương sau mọi chi phí.',
        type: 'matrix2x2',
        config: {
          ariaLabel: 'Ma trận TOWS có kiểm chứng định lượng của Cửu Long Bio',
          yAxis: 'Yếu tố nội bộ',
          yHigh: 'Mạnh (S)',
          yLow: 'Yếu (W)',
          xAxis: 'Bối cảnh bên ngoài',
          xLow: 'Cơ hội (O)',
          xHigh: 'Thách thức (T)',
          cells: [
            {
              title: 'S–O · Đấu thầu nhóm 1',
              value: '+10,0 tỷ/năm',
              sub: '18,9 − 6,4 BE − 2,5 dữ liệu',
              active: true,
              color: 'teal',
            },
            {
              title: 'S–T · Bảo vệ chuẩn QA',
              value: 'Giảm rủi ro thu hồi',
              sub: 'Dùng dữ liệu 420 lô rà lỗi',
              active: false,
              color: 'gold',
            },
            {
              title: 'W–O · Số hóa SOP kỹ sư',
              value: '−2,5 tỷ nâng cấp',
              sub: 'Khóa lỗ hổng chữ O cá nhân',
              active: false,
              color: 'violet',
            },
            {
              title: 'W–T · Phần mềm rời rạc',
              value: 'Bất lợi cạnh tranh',
              sub: 'Lệch kho–kế toán khi mở rộng',
              active: false,
              color: 'coral',
            },
          ],
        },
      },
    ],
    playground: {
      title: 'Kiểm định đóng góp ròng phương án ghép cặp TOWS',
      formulaIndex: 1,
      inputs: [
        { key: 'rev', label: 'Doanh thu cơ hội (O)', min: 15, max: 80, step: 5, value: 45, unit: 'tỷ' },
        { key: 'gm', label: 'Biên lãi gộp dự kiến', min: 20, max: 60, step: 2, value: 42, unit: '%' },
        { key: 'cost', label: 'Chi phí kiểm định & chữ O', min: 2, max: 25, step: 0.5, value: 8.9, unit: 'tỷ' },
      ],
      compute(v) {
        const gross = v.rev * (v.gm / 100)
        const net = gross - v.cost
        const ok = net > 0
        return {
          outputs: [
            { label: 'Lãi gộp tăng thêm (ΔR)', value: `${fmtVi(gross, 1)} tỷ`, tone: 'accent' },
            { label: 'Đóng góp ròng Δπ_TOWS', value: `${net >= 0 ? '+' : ''}${fmtVi(net, 1)} tỷ`, tone: ok ? 'ok' : 'bad' },
            { label: 'Kết luận TOWS', value: ok ? 'Triển khai (Δπ > 0)' : 'Loại bỏ (Δπ ≤ 0)', tone: ok ? 'ok' : 'bad' },
          ],
          bars: [
            { label: 'Lãi gộp ΔR', value: gross, max: 48, display: `${fmtVi(gross, 1)} tỷ`, color: 'gold' },
            { label: 'Chi phí chuẩn & O', value: v.cost, max: 48, display: `${fmtVi(v.cost, 1)} tỷ`, color: 'coral' },
            {
              label: 'Đóng góp ròng Δπ',
              value: Math.max(0, net),
              max: 48,
              display: `${net >= 0 ? '+' : ''}${fmtVi(net, 1)} tỷ`,
              color: ok ? 'teal' : 'coral',
            },
          ],
          takeaway: ok
            ? `Phương án tạo ròng +${fmtVi(net, 1)} tỷ/năm sau khi trừ chi phí đạt chuẩn và tổ chức hóa (chữ O).`
            : `Chi phí kiểm định và phối hợp (${fmtVi(v.cost, 1)} tỷ) nuốt hết lãi gộp (${fmtVi(gross, 1)} tỷ) → Không triển khai.`,
        }
      },
    },
    workedChips: [
      { label: 'Doanh nghiệp', value: 'Dược Cửu Long Bio' },
      { label: 'Lãi gộp gói S4+O1', value: '18,9 tỷ/năm (42%)' },
      { label: 'Chi phí BE & IT', value: '6,4 + 2,5 = 8,9 tỷ' },
      { label: 'Đóng góp ròng TOWS', value: '+10,0 tỷ/năm' },
    ],
    workedVisual: {
      type: 'tree',
      steps: [
        {
          ariaLabel: 'Bước 1 sàng lọc bất lợi và năng lực ngang bằng',
          root: { label: 'B1 · Sàng lọc', value: '2 tài sản nền' },
          branches: [
            { label: 'Phần mềm rời rạc', value: 'Không V · Bất lợi', active: true, color: 'coral' },
            { label: 'Máy ép vỉ Đức', value: 'Có V, Không R · Ngang bằng', active: true, color: 'gold' },
          ],
        },
        {
          ariaLabel: 'Bước 2 nhận diện rủi ro thiếu chữ O ở bí quyết cá nhân',
          root: { label: 'B2 · Rủi ro O', value: 'Bí quyết 1 kỹ sư' },
          branches: [
            { label: 'Giá trị & Hiếm', value: 'V: Có · R: Có', active: true, color: 'teal' },
            { label: 'Khó bắt chước', value: 'I: Ngắn hạn', active: true, color: 'gold' },
            { label: 'Tổ chức (O)', value: 'Chưa SOP → Tạm thời', active: true, color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 3 xác định năng lực đạt đủ VRIO',
          root: { label: 'Dữ liệu 12 năm', value: '420 lô + QA' },
          branches: [
            { label: 'Giá trị & Hiếm', value: 'V & R: Đạt chuẩn BE', active: true, color: 'teal' },
            { label: 'Khó chép (I)', value: 'Đường đi & Xã hội', active: true, color: 'teal' },
            { label: 'Tổ chức (O)', value: 'SOP R&D–QA · Bền vững', active: true, color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 4 định lượng đóng góp ròng phương án TOWS',
          root: { label: 'Gói S4 + O1', value: 'Thầu bệnh viện' },
          branches: [
            { label: 'Lãi gộp tăng thêm', value: '45 × 42% = +18,9 tỷ', active: true, color: 'gold' },
            { label: 'Chi phí BE & IT', value: '−6,4 − 2,5 = −8,9 tỷ', active: true, color: 'coral' },
            { label: 'Đóng góp ròng Δπ', value: '+10,0 tỷ/năm', active: true, color: 'teal' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Mua máy nhập khẩu đắt tiền → Lợi thế dài hạn',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Ai có tiền đều mua được sau 4 tháng → Chỉ ngang bằng',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Có 1 chuyên gia giỏi → Doanh nghiệp đã sở hữu năng lực',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chưa mã hóa thành SOP (thiếu O) → Mất ngay khi họ nghỉ',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Ghép S–O nghe hợp lý là lập tức giải ngân vốn',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải kiểm định Δπ = ΔR − Chi phí chuẩn & phối hợp > 0',
      },
    ],
    miniCaseChips: [
      { label: 'Lĩnh vực', value: 'Chuỗi lạnh sinh phẩm' },
      { label: 'Lãi gộp hợp đồng', value: '28 × 35% = 9,8 tỷ' },
      { label: 'Chi phí GDP & IoT', value: '4,8 + 1,5 tỷ/năm' },
      { label: 'Đóng góp ròng TOWS', value: '+3,5 tỷ/năm (Bền vững)' },
    ],
  },

  // =========================================================================
  // Bài 11: Định vị và chiến lược cạnh tranh (Positioning & Game Theory)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Nêm giá trị (WTP−C)',
        caption:
          'Nêm giá trị W = WTP − C chia thành thặng dư khách hàng và biên lợi nhuận; kẹt ở giữa làm W co hẹp mạnh.',
        type: 'waterfall',
        states: [
          {
            label: 'Định vị chuẩn (W = 135k)',
            config: {
              ariaLabel: 'Thác phân rã Nêm giá trị ở trạng thái định vị chuẩn',
              unit: 'nghìn đ/đơn',
              items: [
                { label: 'WTP khách', value: 420, kind: 'start', color: 'gold' },
                { label: 'Chi phí (C)', value: -285, kind: 'delta', color: 'coral' },
                { label: 'Nêm giá trị', value: 135, kind: 'total', color: 'violet' },
                { label: 'Thặng dư KH', value: -50, kind: 'delta', color: 'gold' },
                { label: 'Lãi (P − C)', value: 85, kind: 'total', color: 'teal' },
              ],
            },
          },
          {
            label: 'Kẹt ở giữa (W = 65k)',
            config: {
              ariaLabel: 'Thác Nêm giá trị co hẹp khi kẹt ở giữa',
              unit: 'nghìn đ/đơn',
              items: [
                { label: 'WTP giảm', value: 380, kind: 'start', color: 'gold' },
                { label: 'Chi phí (C)', value: -315, kind: 'delta', color: 'coral' },
                { label: 'Nêm co hẹp', value: 65, kind: 'total', color: 'coral' },
                { label: 'Thặng dư KH', value: -10, kind: 'delta', color: 'gold' },
                { label: 'Lãi (P − C)', value: 55, kind: 'total', color: 'coral' },
              ],
            },
          },
          {
            label: 'Nhắc đơn 30d (W = 147k)',
            config: {
              ariaLabel: 'Thác Nêm giá trị mở rộng bằng khác biệt hóa phi giá',
              unit: 'nghìn đ/đơn',
              items: [
                { label: 'WTP mới', value: 440, kind: 'start', color: 'gold' },
                { label: 'Chi phí mới', value: -293, kind: 'delta', color: 'coral' },
                { label: 'Nêm mở rộng', value: 147, kind: 'total', color: 'violet' },
                { label: 'Thặng dư KH', value: -70, kind: 'delta', color: 'teal' },
                { label: 'Lãi (P − C)', value: 77, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Hệ hoạt động ăn khớp',
        caption:
          'Vị thế bền vững nhờ mạng lưới hoạt động khóa chặt nhau; chèn dịch vụ lệch định vị sẽ làm đứt nhịp vận hành.',
        type: 'loop',
        states: [
          {
            label: 'Ăn khớp chặt (Fit)',
            config: {
              ariaLabel: 'Hệ thống hoạt động ăn khớp bảo vệ định vị tư vấn chuyên sâu',
              centerTitle: 'Vị thế nhất quán',
              centerValue: 'W = 135–147k',
              centerTone: 'teal',
              nodes: [
                { label: 'Dược sĩ 1-1', sub: 'Tư vấn chuyên sâu', active: true, color: 'teal' },
                { label: 'Danh mục gọn', sub: 'Chuẩn bệnh mãn tính', active: true, color: 'teal' },
                { label: 'Hồ sơ 30 ngày', sub: 'Nhắc tái đơn đúng', active: true, color: 'gold' },
                { label: 'Khách gắn bó', sub: 'WTP 420–440k', active: true, color: 'teal' },
              ],
            },
          },
          {
            label: 'Kẹt ở giữa (Đứt nhịp)',
            config: {
              ariaLabel: 'Hệ thống hoạt động bị đứt nhịp khi chèn quầy mỹ phẩm giá rẻ',
              brokenIndex: 1,
              centerTitle: 'Kẹt ở giữa',
              centerValue: 'W rơi còn 65k',
              centerTone: 'coral',
              nodes: [
                { label: 'Dược sĩ 1-1', sub: 'Bị chia thời gian', active: true, color: 'gold' },
                { label: 'Chèn mỹ phẩm rẻ', sub: 'Tồn kho dàn trải', active: false, color: 'coral' },
                { label: 'Chờ đợi kéo dài', sub: 'WTP tụt còn 380k', active: false, color: 'coral' },
                { label: 'Chi phí đội lên', sub: 'C tăng lên 315k', active: false, color: 'coral' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Cân bằng Nash 2×2',
        caption:
          'Khi giảm giá là chiến lược trội của cả hai đối thủ, thị trường rơi vào Cân bằng Nash lợi nhuận thấp.',
        type: 'matrix2x2',
        states: [
          {
            label: 'Cân bằng Nash (7 ; 7)',
            config: {
              ariaLabel: 'Ma trận lợi nhuận 2x2 với Cân bằng Nash tại Cùng giảm giá',
              yAxis: 'Minh Tâm (tỷ/tháng)',
              yHigh: 'Giữ giá',
              yLow: 'Giảm 15%',
              xAxis: 'Phúc An (tỷ đồng/tháng)',
              xLow: 'Giữ giá',
              xHigh: 'Giảm 15%',
              cells: [
                {
                  title: 'Cùng giữ giá + Tư vấn',
                  value: '12 ; 12 tỷ',
                  sub: 'Tổng 24 tỷ nhưng dễ bị phá',
                  color: 'gold',
                },
                {
                  title: 'MT Giữ · PA Giảm giá',
                  value: '5 ; 15 tỷ',
                  sub: 'PA hút khách vì 15 > 12',
                  color: 'coral',
                },
                {
                  title: 'MT Giảm · PA Giữ giá',
                  value: '15 ; 5 tỷ',
                  sub: 'MT hút khách vì 15 > 12',
                  color: 'coral',
                },
                {
                  title: 'Cùng giảm giá 15% (Nash)',
                  value: '7 ; 7 tỷ',
                  sub: 'Đều giảm (7>5) · Mất 10 tỷ',
                  active: true,
                  color: 'coral',
                },
              ],
            },
          },
          {
            label: 'Vì sao (12 ; 12) bất ổn?',
            config: {
              ariaLabel: 'Ma trận 2x2 phân tích động cơ phá vỡ hợp tác giữ giá',
              yAxis: 'Minh Tâm (tỷ/tháng)',
              yHigh: 'Giữ giá',
              yLow: 'Giảm 15%',
              xAxis: 'Phúc An (tỷ đồng/tháng)',
              xLow: 'Giữ giá',
              xHigh: 'Giảm 15%',
              cells: [
                {
                  title: 'Điểm hợp tác (12 ; 12)',
                  value: '12 ; 12 tỷ',
                  sub: 'Tốt nhất chung nhưng không bền',
                  active: true,
                  color: 'gold',
                },
                {
                  title: 'PA đơn phương giảm',
                  value: '5 ; 15 tỷ',
                  sub: 'PA có động cơ đổi 12 → 15 tỷ',
                  color: 'coral',
                },
                {
                  title: 'MT đơn phương giảm',
                  value: '15 ; 5 tỷ',
                  sub: 'MT có động cơ đổi 12 → 15 tỷ',
                  color: 'coral',
                },
                {
                  title: 'Kết cục Nash (7 ; 7)',
                  value: '7 ; 7 tỷ',
                  sub: 'Cạnh tranh phi giá thoát bẫy',
                  color: 'teal',
                },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Phân chia Nêm giá trị: WTP, Giá bán P và Chi phí C',
      formulaIndex: 0,
      inputs: [
        { key: 'wtp', label: 'Sẵn sàng chi trả (WTP)', min: 340, max: 500, step: 10, value: 420, unit: 'nghìn' },
        { key: 'price', label: 'Giá bán thực tế (P)', min: 280, max: 460, step: 5, value: 370, unit: 'nghìn' },
        { key: 'cost', label: 'Chi phí đơn vị (C)', min: 220, max: 360, step: 5, value: 285, unit: 'nghìn' },
      ],
      compute(v) {
        const w = v.wtp - v.cost
        const cs = v.wtp - v.price
        const margin = v.price - v.cost
        return {
          outputs: [
            { label: 'Tổng nêm giá trị W', value: `${w} nghìn`, tone: w >= 100 ? 'ok' : w > 0 ? 'warn' : 'bad' },
            { label: 'Thặng dư khách (WTP−P)', value: `${cs} nghìn`, tone: cs >= 30 ? 'ok' : cs >= 0 ? 'warn' : 'bad' },
            { label: 'Lãi đơn vị (P − C)', value: `${margin} nghìn`, tone: margin >= 50 ? 'ok' : margin > 0 ? 'warn' : 'bad' },
          ],
          bars: [
            { label: 'Nêm giá trị W', value: Math.max(0, w), max: 280, display: `${w}k`, color: 'violet' },
            { label: 'Thặng dư khách', value: Math.max(0, cs), max: 280, display: `${cs}k`, color: cs >= 0 ? 'gold' : 'coral' },
            { label: 'Lãi đơn vị (P−C)', value: Math.max(0, margin), max: 280, display: `${margin}k`, color: margin > 0 ? 'teal' : 'coral' },
          ],
          takeaway:
            w <= 0
              ? `Chi phí (${v.cost}k) đã vượt WTP (${v.wtp}k): mô hình hủy hoại giá trị dù đặt giá P nào.`
              : cs < 0
                ? `Giá bán (${v.price}k) vượt WTP (${v.wtp}k): khách sẽ từ chối mua vì thặng dư âm.`
                : margin <= 0
                  ? `Giá bán (${v.price}k) không bù nổi chi phí (${v.cost}k): bán càng nhiều càng lỗ.`
                  : `Nêm W = ${w}k chia cho khách ${cs}k và doanh nghiệp ${margin}k; hạ P chỉ đổi phần chia chứ không mở rộng W.`,
        }
      },
    },
    workedChips: [
      { label: 'Doanh nghiệp', value: 'Nhà thuốc Minh Tâm' },
      { label: 'Nêm giá trị chuẩn', value: '135k (50k KH + 85k lãi)' },
      { label: 'Kẹt ở giữa', value: 'W tụt còn 65k/đơn' },
      { label: 'Cân bằng Nash 2×2', value: '(7 ; 7) tỷ · Thoát = 147k' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1 định lượng Nêm giá trị hiện tại của Minh Tâm',
          layout: 'bars',
          max: 450,
          items: [
            { label: 'WTP bệnh nhân', value: 420, display: '420k', color: 'gold' },
            { label: 'Giá bán P', value: 370, display: '370k', color: 'violet' },
            { label: 'Chi phí đơn vị C', value: 285, display: '285k', color: 'coral' },
            { label: 'Nêm W (50k + 85k)', value: 135, display: '135k', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 2 tính thiệt hại khi chèn mỹ phẩm giá rẻ gây kẹt ở giữa',
          layout: 'split',
          centerArrow: '→',
          left: {
            title: 'Tư vấn 1-1 chuẩn',
            badge: 'Độ khớp cao',
            color: 'teal',
            rows: [
              ['WTP khách hàng', '420 nghìn đ'],
              ['Chi phí đơn vị C', '285 nghìn đ'],
              ['Nêm giá trị W', '135 nghìn đ'],
              ['Nhịp phục vụ', 'Nhanh & sâu'],
            ],
          },
          right: {
            title: 'Chèn mỹ phẩm rẻ',
            badge: 'Kẹt ở giữa',
            color: 'coral',
            rows: [
              ['WTP khách hàng', '380 nghìn đ'],
              ['Chi phí đơn vị C', '315 nghìn đ'],
              ['Nêm giá trị W', '65 nghìn (-52%)'],
              ['Nhịp phục vụ', 'Chờ lâu, loãng'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 3 xác định Cân bằng Nash trong cuộc chiến giá với Phúc An',
          layout: 'bars',
          max: 25,
          items: [
            { label: 'Tổng ngành giữ giá', value: 24, display: '24 tỷ (12;12)', color: 'teal' },
            { label: 'Đơn phương giảm', value: 20, display: '15;5 (Hút 15)', color: 'gold' },
            { label: 'Nash cùng giảm giá', value: 14, display: '14 tỷ (7;7)', color: 'coral' },
          ],
          threshold: { value: 14, label: 'Mất 10 tỷ/tháng' },
        },
        {
          ariaLabel: 'Bước 4 thoát bẫy bằng cạnh tranh phi giá nhắc đơn 30 ngày',
          layout: 'split',
          centerArrow: 'vs',
          left: {
            title: 'Giảm giá 15%',
            badge: 'Kéo nhau về (7 ; 7)',
            color: 'coral',
            rows: [
              ['Giá bán P', '315 nghìn đ'],
              ['Thời gian sao chép', '24 giờ'],
              ['WTP cảm nhận', '420 nghìn đ'],
              ['Nêm giá trị W', '135k (bị xói)'],
            ],
          },
          right: {
            title: 'Nhắc đơn 30 ngày',
            badge: 'Cạnh tranh phi giá',
            color: 'teal',
            rows: [
              ['Giá bán giữ vững', '370 nghìn đ'],
              ['Chi phí tăng thêm', '+8k → C = 293k'],
              ['WTP tăng mới', '440 nghìn đ'],
              ['Nêm giá trị W', '147 nghìn (+12k)'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Vừa rẻ nhất vừa chiều mọi tùy biến để gom hết khách',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Đội chi phí hơn WTP → Kẹt ở giữa (W tụt 135→65k)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Giảm giá 15% sẽ đơn phương nâng lãi từ 12 lên 15 tỷ',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Đối thủ giảm theo trong 24h → Nash rơi về (7 ; 7)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Thêm dòng sản phẩm biên cao chắc chắn tăng tổng lãi',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phá nhịp phục vụ cốt lõi sẽ kéo tụt cả chuỗi',
      },
    ],
    miniCaseChips: [
      { label: 'Sản phẩm lõi', value: 'Polo · WTP 360k, C 220k' },
      { label: 'Nêm giá trị đầu', value: '140k (60k KH + 80k lãi)' },
      { label: 'Cân bằng Nash 2×2', value: '(600 ; 600) triệu/tháng' },
      { label: 'Chèn may đo riêng', value: 'Phá độ khớp · Kẹt giữa' },
    ],
  },

  // =========================================================================
  // Bài 12: Danh mục và tăng trưởng (Ansoff, TCE & M&A Synergy)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Ma trận rủi ro Ansoff',
        caption:
          'Mỗi bước rời khỏi sản phẩm hoặc thị trường hiện tại đều nhân bội giả định phải kiểm chứng bằng dòng vốn thực.',
        type: 'matrix2x2',
        config: {
          ariaLabel: 'Ma trận tăng trưởng Ansoff phân cấp bốn vùng rủi ro',
          yAxis: 'Thị trường',
          yHigh: 'Mới',
          yLow: 'Hiện tại',
          xAxis: 'Sản phẩm / Công nghệ',
          xLow: 'Hiện tại',
          xHigh: 'Mới',
          cells: [
            {
              title: 'Phát triển thị trường',
              value: 'Rủi ro trung bình',
              sub: 'Đưa SP cũ sang tỉnh mới',
              active: true,
              color: 'gold',
            },
            {
              title: 'Đa dạng hóa (Mới–Mới)',
              value: 'Rủi ro cao nhất',
              sub: 'Vận hành & khách đều mới',
              active: false,
              color: 'coral',
            },
            {
              title: 'Thâm nhập thị trường',
              value: 'Rủi ro thấp nhất',
              sub: 'Tận dụng lõi & tệp khách cũ',
              active: false,
              color: 'teal',
            },
            {
              title: 'Phát triển sản phẩm',
              value: 'Rủi ro trung–cao',
              sub: 'Giữ tệp cũ, thử năng lực mới',
              active: false,
              color: 'violet',
            },
          ],
        },
      },
      {
        shortTitle: 'Tự làm hay Mua ngoài',
        caption:
          'Tài sản càng chuyên biệt, rủi ro bị đối tác kìm giữ (hold-up) càng lớn khiến chi phí mua ngoài vượt tự tích hợp.',
        type: 'compare',
        slider: {
          label: 'Tính chuyên biệt tài sản',
          min: 10,
          max: 100,
          step: 10,
          value: 80,
          unit: '%',
        },
        build(v) {
          const buyCost = Math.round(25 + (v * v) / 100)
          const makeCost = Math.round(70 - v * 0.15)
          const makeBetter = buyCost > makeCost
          return {
            ariaLabel: 'Cân bằng chi phí giao dịch Williamson giữa Mua ngoài và Tự làm',
            layout: 'scale',
            left: {
              label: 'Chi phí Mua ngoài',
              value: buyCost,
              display: `${buyCost} tỷ`,
              color: makeBetter ? 'coral' : 'teal',
            },
            right: {
              label: 'Chi phí Tự làm',
              value: makeCost,
              display: `${makeCost} tỷ`,
              color: makeBetter ? 'teal' : 'coral',
            },
            verdict: makeBetter
              ? `Chuyên biệt ${v}%: Hold-up cao → Tích hợp dọc`
              : `Chuyên biệt ${v}%: Chuẩn hóa → Nên mua ngoài`,
          }
        },
      },
      {
        shortTitle: 'Kiểm định NPV cộng hưởng',
        caption:
          'Thương vụ M&A chỉ tạo giá trị cho bên mua khi hiện giá cộng hưởng vượt cả phần bù giá lẫn chi phí tích hợp.',
        type: 'waterfall',
        states: [
          {
            label: 'Chào 520 tỷ (Lỗ -15)',
            config: {
              ariaLabel: 'Thác kiểm định NPV M&A tại giá chào 520 tỷ đồng',
              unit: 'tỷ đồng',
              items: [
                { label: 'PV(Synergy)', value: 145, kind: 'start', color: 'gold' },
                { label: 'Premium giá', value: -120, kind: 'delta', color: 'coral' },
                { label: 'CP tích hợp', value: -40, kind: 'delta', color: 'coral' },
                { label: 'NPV ròng', value: -15, kind: 'total', color: 'coral' },
              ],
            },
          },
          {
            label: 'Giá trần 505 tỷ (Hòa)',
            config: {
              ariaLabel: 'Thác kiểm định NPV M&A tại giá trần hòa vốn 505 tỷ đồng',
              unit: 'tỷ đồng',
              items: [
                { label: 'PV(Synergy)', value: 145, kind: 'start', color: 'gold' },
                { label: 'Premium trần', value: -105, kind: 'delta', color: 'gold' },
                { label: 'CP tích hợp', value: -40, kind: 'delta', color: 'coral' },
                { label: 'NPV ròng', value: 0, kind: 'total', color: 'gold' },
              ],
            },
          },
          {
            label: 'Chốt 475 tỷ (Lãi +30)',
            config: {
              ariaLabel: 'Thác kiểm định NPV M&A khi đàm phán giá mua 475 tỷ đồng',
              unit: 'tỷ đồng',
              items: [
                { label: 'PV(Synergy)', value: 145, kind: 'start', color: 'gold' },
                { label: 'Premium', value: -75, kind: 'delta', color: 'gold' },
                { label: 'CP tích hợp', value: -40, kind: 'delta', color: 'coral' },
                { label: 'NPV ròng', value: 30, kind: 'total', color: 'teal' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Kiểm định giá trần đàm phán thương vụ M&A',
      formulaIndex: 0,
      inputs: [
        { key: 'syn', label: 'Hiện giá cộng hưởng PV(Syn)', min: 40, max: 220, step: 5, value: 145, unit: 'tỷ' },
        { key: 'prem', label: 'Phần bù giá (P_mua − V_độc lập)', min: 20, max: 180, step: 5, value: 120, unit: 'tỷ' },
        { key: 'intCost', label: 'Chi phí tích hợp', min: 10, max: 80, step: 5, value: 40, unit: 'tỷ' },
      ],
      compute(v) {
        const npv = v.syn - v.prem - v.intCost
        const maxPrem = Math.max(0, v.syn - v.intCost)
        const ok = npv > 0
        return {
          outputs: [
            {
              label: 'NPV ròng bên mua',
              value: `${npv >= 0 ? '+' : ''}${npv} tỷ`,
              tone: ok ? 'ok' : npv === 0 ? 'warn' : 'bad',
            },
            { label: 'Phần bù trần hòa vốn', value: `${maxPrem} tỷ`, tone: 'accent' },
            { label: 'Quyết định M&A', value: ok ? 'Tạo giá trị' : 'Trả hớ · Ép lại giá', tone: ok ? 'ok' : 'bad' },
          ],
          bars: [
            { label: 'PV(Synergy)', value: v.syn, max: 220, display: `${v.syn} tỷ`, color: 'gold' },
            {
              label: 'Premium + Tích hợp',
              value: v.prem + v.intCost,
              max: 260,
              display: `${v.prem + v.intCost} tỷ`,
              color: 'coral',
            },
            {
              label: 'NPV ròng (phần dương)',
              value: Math.max(0, npv),
              max: 220,
              display: `${npv >= 0 ? '+' : ''}${npv} tỷ`,
              color: ok ? 'teal' : 'coral',
            },
          ],
          takeaway: ok
            ? `NPV ròng đạt +${npv} tỷ vì phần bù (${v.prem} tỷ) còn thấp hơn ngưỡng trần ${maxPrem} tỷ.`
            : `Phần bù ${v.prem} tỷ vượt trần ${maxPrem} tỷ, làm thương vụ mất ${Math.abs(npv)} tỷ giá trị cổ đông bên mua.`,
        }
      },
    },
    workedChips: [
      { label: 'Tập đoàn', value: 'Thực phẩm Sông Hồng' },
      { label: 'Thặng dư danh mục BCG', value: '+95 tỷ đồng/năm' },
      { label: 'Giá chào vs Độc lập', value: '520 vs 400 tỷ (Prem 120)' },
      { label: 'NPV ròng M&A', value: '−15 tỷ (Trần 505 tỷ)' },
    ],
    workedVisual: {
      type: 'waterfall',
      steps: [
        {
          ariaLabel: 'Bước 1 cân bằng dòng tiền danh mục BCG của Tập đoàn Sông Hồng',
          unit: 'tỷ đồng/năm',
          items: [
            { label: 'Bò sữa', value: 180, kind: 'start', color: 'teal' },
            { label: 'Ngôi sao', value: 10, kind: 'delta', color: 'gold' },
            { label: 'Dấu hỏi', value: -95, kind: 'delta', color: 'coral' },
            { label: 'Thặng dư BCG', value: 95, kind: 'total', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 2 đối chiếu chi phí giao dịch Williamson giữa Mua ngoài và Tích hợp dọc',
          unit: 'chỉ số chi phí giao dịch',
          items: [
            { label: 'Carton: Mua', value: 25, kind: 'start', color: 'teal' },
            { label: 'Carton: Làm', value: 55, kind: 'total', color: 'coral' },
            { label: 'Vô trùng: Làm', value: 58, kind: 'total', color: 'teal' },
            { label: 'Vô trùng: Mua', value: 92, kind: 'total', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 3 bóc tách phần bù giá trong thương vụ M&A',
          unit: 'tỷ đồng',
          items: [
            { label: 'Giá độc lập', value: 400, kind: 'start', color: 'gold' },
            { label: 'Premium', value: 120, kind: 'delta', color: 'coral' },
            { label: 'Giá chào mua', value: 520, kind: 'total', color: 'coral' },
          ],
        },
        {
          ariaLabel: 'Bước 4 kiểm định NPV ròng và chốt giá trần đàm phán',
          unit: 'tỷ đồng',
          items: [
            { label: 'PV(Synergy)', value: 145, kind: 'start', color: 'gold' },
            { label: 'Premium', value: -120, kind: 'delta', color: 'coral' },
            { label: 'CP tích hợp', value: -40, kind: 'delta', color: 'coral' },
            { label: 'NPV ròng', value: -15, kind: 'total', color: 'coral' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Thấy PV(Synergy) = +145 tỷ → Chốt mua ngay',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Trừ Premium 120 tỷ & tích hợp 40 tỷ → NPV = −15 tỷ',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Mua xưởng làm đầu vào phổ thông để "tự chủ"',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chuyên biệt thấp → Gánh định phí, mất linh hoạt',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Doanh thu lớn mặc nhiên là Bò sữa sinh tiền mặt',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Ngành tăng nhanh vẫn hút vốn lưu động & công suất',
      },
    ],
    miniCaseChips: [
      { label: 'Tài sản mục tiêu', value: 'Bể mạ chuyên biệt cao' },
      { label: 'Giá mua vs Độc lập', value: '375 vs 300 tỷ (Prem 75)' },
      { label: 'Cộng hưởng & Tích hợp', value: 'PV 110 tỷ · C 22 tỷ' },
      { label: 'NPV ròng M&A', value: '+13 tỷ (Xóa hold-up)' },
    ],
  },

  // =========================================================================
  // Bài 13: Mục tiêu và lập kế hoạch (Planning, MBO & OKRs)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Phân tầng kế hoạch',
        caption:
          'Tầng chiến thuật cấp quý là cầu nối dịch mục tiêu dài hạn thành định mức và ngưỡng bảo vệ tại tuyến đầu.',
        type: 'tree',
        states: [
          {
            label: 'Thông suốt 3 tầng',
            config: {
              ariaLabel: 'Chuỗi phân tầng liền mạch từ chiến lược tới vận hành',
              root: { label: 'Chiến lược 3y', value: 'Tăng thẻ chất' },
              branches: [
                {
                  label: 'Chiến thuật (Quý)',
                  value: 'OKR + Guardrail',
                  active: true,
                  color: 'teal',
                  children: [
                    { label: 'Vận hành: Duyệt thẻ', value: 'Rút 48h → 15,6h', active: true, color: 'teal' },
                    { label: 'Vận hành: Rủi ro', value: 'Khóa NPL30 ≤ 2,2%', active: true, color: 'gold' },
                  ],
                },
                {
                  label: 'Kịch bản Vĩ mô',
                  value: 'Quỹ 12 tỷ đồng',
                  active: true,
                  color: 'violet',
                  children: [
                    { label: 'Tuyến đầu: DPD10', value: 'Cảnh báo > 3,0%', active: true, color: 'violet' },
                  ],
                },
              ],
            },
          },
          {
            label: 'Gãy tầng chiến thuật',
            config: {
              ariaLabel: 'Kế hoạch gãy khúc khi thiếu tầng chiến thuật và chỉ số bảo vệ',
              root: { label: 'Chiến lược 3y', value: 'Tăng thẻ nhanh' },
              branches: [
                {
                  label: 'Thiếu tầng quý',
                  value: 'Không Guardrail',
                  active: false,
                  color: 'coral',
                  children: [
                    { label: 'Vận hành: Chạy số', value: 'Phát thẻ ồ ạt', active: false, color: 'coral' },
                    { label: 'Hậu quả: Nợ xấu', value: 'NPL30 vọt > 4%', active: true, color: 'coral' },
                  ],
                },
                {
                  label: 'Thiếu ngưỡng báo',
                  value: 'Không quỹ ứng phó',
                  active: false,
                  color: 'coral',
                  children: [
                    { label: 'Phản ứng chậm', value: 'Trễ nhiều tuần', active: false, color: 'coral' },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'OKR và Ngưỡng bảo vệ',
        caption:
          'Thiếu chỉ số bảo vệ, đội ngũ dễ đạt điểm OKR cao bằng cách phát thẻ ồ ạt và đẩy nợ xấu sang kỳ sau.',
        type: 'compare',
        states: [
          {
            label: 'Bỏ Guardrail (KPI ảo)',
            config: {
              ariaLabel: 'OKR khi bỏ chỉ số bảo vệ dẫn đến tỷ lệ thẻ ảo và nợ xấu tăng',
              layout: 'bars',
              max: 100,
              items: [
                { label: 'KR1: Thẻ phát hành', value: 95, display: '95% (Ảo)', color: 'gold' },
                { label: 'KR2: Duyệt nhanh', value: 98, display: '98% (Lỏng)', color: 'gold' },
                { label: 'Thẻ có giao dịch', value: 74, display: '74% (<92%)', color: 'coral' },
                { label: 'Thưởng OKR đã chi', value: 96, display: '96% · Sai', color: 'coral' },
              ],
              threshold: { value: 92, label: 'Sàn hoạt động 92%' },
            },
          },
          {
            label: 'Có Guardrail (Đạt chuẩn)',
            config: {
              ariaLabel: 'OKR kèm chỉ số bảo vệ giữ chất lượng thẻ và mở khóa thưởng 0,84',
              layout: 'bars',
              max: 100,
              items: [
                { label: 'KR1: Thẻ chi tiêu', value: 80, display: '80% (44k)', color: 'teal' },
                { label: 'KR2: Duyệt 15,6h', value: 90, display: '90% (15,6h)', color: 'teal' },
                { label: 'Thẻ có giao dịch', value: 94, display: '94% (Đạt)', color: 'teal' },
                { label: 'Thưởng OKR mở khóa', value: 84, display: '84% (Mở)', color: 'gold' },
              ],
              threshold: { value: 92, label: 'Sàn hoạt động 92%' },
            },
          },
          {
            label: 'Vượt NPL30 → Khóa thưởng',
            config: {
              ariaLabel: 'Phong tỏa toàn bộ thưởng OKR khi vi phạm ngưỡng nợ xấu',
              layout: 'bars',
              max: 100,
              items: [
                { label: 'KR1: Thẻ chi tiêu', value: 85, display: '85%', color: 'gold' },
                { label: 'KR2: Duyệt 15,6h', value: 90, display: '90%', color: 'gold' },
                { label: 'Nợ tốt (NPL>2,2%)', value: 65, display: 'Vi phạm sàn', color: 'coral' },
                { label: 'Thưởng OKR mở khóa', value: 0, display: '0% (Khóa)', color: 'coral' },
              ],
              threshold: { value: 92, label: 'Sàn hoạt động 92%' },
            },
          },
        ],
      },
      {
        shortTitle: 'Hoạch định kịch bản 2×2',
        caption:
          'Hoạch định kịch bản gắn sẵn tín hiệu kích hoạt sớm, người có quyền bấm nút và quỹ dự phòng theo xác suất.',
        type: 'matrix2x2',
        config: {
          ariaLabel: 'Ma trận kịch bản 2x2 và quỹ dự phòng của Khối Thẻ số Đại Việt',
          yAxis: 'Lãi suất điều hành',
          yHigh: 'Tăng +150',
          yLow: 'Ổn định',
          xAxis: 'Thu nhập hộ gia đình',
          xLow: 'Chậm lại',
          xHigh: 'Phục hồi',
          cells: [
            {
              title: 'Đình lạm (p = 15%)',
              value: 'Chi 40 tỷ (KV 6 tỷ)',
              sub: 'DPD10>3% → Hạ 25% hạn mức',
              active: true,
              color: 'coral',
            },
            {
              title: 'Biên hẹp (p = 30%)',
              value: 'Chi 20 tỷ (KV 6 tỷ)',
              sub: 'Vốn > 5,5% → Chỉnh phí thẻ',
              active: false,
              color: 'gold',
            },
            {
              title: 'Thận trọng (p = 15%)',
              value: 'Chi 0 tỷ ứng phó',
              sub: 'Siết phân khúc biến động',
              active: false,
              color: 'violet',
            },
            {
              title: 'Tăng trưởng (p = 40%)',
              value: 'Chi 0 tỷ · Mở rộng',
              sub: 'Nâng hạn mức tự động',
              active: false,
              color: 'teal',
            },
          ],
        },
      },
    ],
    playground: {
      title: 'Tính điểm OKR trọng số và kiểm tra Guardrail',
      formulaIndex: 0,
      inputs: [
        { key: 'cards', label: 'KR1: Thẻ chi tiêu (đích 50k)', min: 20, max: 55, step: 2, value: 44, unit: 'nghìn' },
        { key: 'hours', label: 'KR2: Thời gian duyệt (đích 12h)', min: 10, max: 48, step: 1.2, value: 15.6, unit: 'giờ' },
        { key: 'npl', label: 'Guardrail: Nợ xấu NPL30', min: 0.8, max: 3.6, step: 0.2, value: 1.8, unit: '%' },
      ],
      compute(v) {
        const kr1 = Math.max(0, Math.min(1, (v.cards - 20) / (50 - 20)))
        const kr2 = Math.max(0, Math.min(1, (48 - v.hours) / (48 - 12)))
        const rawScore = 0.6 * kr1 + 0.4 * kr2
        const passGuard = v.npl <= 2.2
        const award = passGuard ? rawScore : 0
        return {
          outputs: [
            { label: 'Điểm OKR thô', value: fmtVi(rawScore, 2), tone: rawScore >= 0.7 ? 'accent' : 'warn' },
            {
              label: 'Guardrail (NPL ≤ 2,2%)',
              value: `${fmtVi(v.npl, 1)}% (${passGuard ? 'Đạt' : 'Vi phạm'})`,
              tone: passGuard ? 'ok' : 'bad',
            },
            { label: 'Điểm mở khóa thưởng', value: fmtVi(award, 2), tone: passGuard ? 'ok' : 'bad' },
          ],
          bars: [
            { label: 'KR1 (Trọng số 0,6)', value: kr1 * 100, max: 100, display: `${Math.round(kr1 * 100)}%`, color: 'gold' },
            { label: 'KR2 (Trọng số 0,4)', value: kr2 * 100, max: 100, display: `${Math.round(kr2 * 100)}%`, color: 'violet' },
            {
              label: 'Thưởng mở khóa',
              value: award * 100,
              max: 100,
              display: passGuard ? `${Math.round(award * 100)}%` : '0% (Khóa)',
              color: passGuard ? 'teal' : 'coral',
            },
          ],
          takeaway: passGuard
            ? `Điểm tổng hợp ${fmtVi(rawScore, 2)} được ghi nhận vì NPL30 (${fmtVi(v.npl, 1)}%) vẫn nằm trong ngưỡng bảo vệ 2,2%.`
            : `Dù điểm thô đạt ${fmtVi(rawScore, 2)}, toàn bộ thưởng bị phong tỏa vì nợ xấu NPL30 (${fmtVi(v.npl, 1)}%) vượt trần 2,2%.`,
        }
      },
    },
    workedChips: [
      { label: 'Đơn vị', value: 'Khối Thẻ số Đại Việt' },
      { label: 'Điểm OKR quý', value: '0,84 (KR1 0,8 · KR2 0,9)' },
      { label: 'Guardrail khóa', value: 'NPL30 ≤ 2,2% · Ngủ ≤ 8%' },
      { label: 'Quỹ dự phòng 2×2', value: '12 tỷ đồng' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1 tính điểm OKR cuối quý của Khối Thẻ số Đại Việt',
          layout: 'bars',
          max: 100,
          items: [
            { label: 'KR1: 44k thẻ (w=0,6)', value: 80, display: '0,80', color: 'gold' },
            { label: 'KR2: 15,6h (w=0,4)', value: 90, display: '0,90', color: 'violet' },
            { label: 'Tổng điểm Score_O', value: 84, display: '0,84', color: 'teal' },
          ],
        },
        {
          ariaLabel: 'Bước 2 khóa chỉ số bảo vệ chống chạy KPI ảo',
          layout: 'split',
          centerArrow: 'vs',
          left: {
            title: 'Thiếu Guardrail',
            badge: 'Nguy cơ đẩy rủi ro',
            color: 'coral',
            rows: [
              ['Thẻ không dùng T2', 'Vượt 15%'],
              ['Nợ quá hạn NPL30', 'Vượt 2,2%'],
              ['Thưởng OKR thô', 'Vẫn chi 0,84'],
              ['Chất lượng tăng', 'Ảo, ăn mòn vốn'],
            ],
          },
          right: {
            title: 'Khóa 2 Guardrail',
            badge: 'Ngăn KPI ảo',
            color: 'teal',
            rows: [
              ['Thẻ không dùng T2', 'Trần ≤ 8%'],
              ['Nợ quá hạn NPL30', 'Trần ≤ 2,2%'],
              ['Khi vượt trần', 'Khóa 100% thưởng'],
              ['Chất lượng tăng', 'Lọc khách chuẩn'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 3 thiết lập tín hiệu kích hoạt sớm trong ma trận 2x2',
          layout: 'split',
          centerArrow: '→',
          left: {
            title: 'Tín hiệu kích hoạt',
            badge: 'Early Warning Trigger',
            color: 'gold',
            rows: [
              ['Quá hạn 10 ngày', 'DPD10 > 3% (2w)'],
              ['Chi phí vốn', '> 5,5%/năm'],
              ['Người bấm nút', 'GĐ Rủi ro'],
              ['Lệnh tự động', 'Giảm 25% hạn mức'],
            ],
          },
          right: {
            title: '4 Kịch bản ứng phó',
            badge: 'Phản ứng tức thời',
            color: 'teal',
            rows: [
              ['Tăng trưởng (40%)', 'Chi 0 tỷ'],
              ['Thận trọng (15%)', 'Chi 0 tỷ'],
              ['Biên hẹp (30%)', 'Chi 20 tỷ'],
              ['Đình lạm (15%)', 'Chi 40 tỷ'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 4 tính quỹ dự phòng mục tiêu theo xác suất kịch bản',
          layout: 'bars',
          max: 15,
          items: [
            { label: 'Thuận lợi (55%)', value: 0, display: '0 tỷ', color: 'teal' },
            { label: 'Biên hẹp (30%×20)', value: 6, display: '6 tỷ', color: 'gold' },
            { label: 'Đình lạm (15%×40)', value: 6, display: '6 tỷ', color: 'coral' },
            { label: 'Quỹ dự phòng R', value: 12, display: '12 tỷ', color: 'violet' },
          ],
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Viết KR kiểu "Mở 3 lớp học & gọi 10 cuộc"',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'KR phải đo kết quả thực: "Lỗi giảm từ 5% xuống 2%"',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Thưởng riêng tốc độ giao lắp → Điểm OKR đạt 0,85',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Bỏ hút chân không → Rò gas 5,8%, thiệt hại 3,2 tỷ',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Vẽ ma trận kịch bản mà không ghi ngưỡng kích hoạt',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải khóa trước DPD10 > 3%, người duyệt & quỹ 12 tỷ',
      },
    ],
    miniCaseChips: [
      { label: 'KR1 Doanh số', value: '116 / 120 tỷ (0,90)' },
      { label: 'KR2 Giao lắp', value: '16,8h vs 12h (0,80)' },
      { label: 'Điểm OKR thô', value: '0,85 (Bị phong tỏa)' },
      { label: 'Guardrail rò gas', value: '5,8% > 1,5% (Mất 3,2 tỷ)' },
    ],
  },

  // =========================================================================
  // Bài 14: Cơ cấu tổ chức và phân quyền (Org Design, Span & RACI)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Các mô hình cơ cấu',
        caption:
          'Gom nhóm Chức năng tối ưu chuyên môn sâu, còn Bộ phận và Ma trận ưu tiên tốc độ đầu ra liên phòng.',
        type: 'compare',
        states: [
          {
            label: 'Chức năng vs Bộ phận',
            config: {
              ariaLabel: 'So sánh cơ cấu Chức năng và cơ cấu Bộ phận',
              layout: 'split',
              centerArrow: 'vs',
              left: {
                title: 'Cơ cấu Chức năng',
                badge: 'Gom theo chuyên môn',
                color: 'gold',
                rows: [
                  ['Điểm mạnh', 'Chuyên môn sâu'],
                  ['Hiệu suất máy', 'Tránh trùng lặp'],
                  ['Độ trễ sản phẩm', 'Chậm liên phòng'],
                  ['Phù hợp', 'Ít SP, ổn định'],
                ],
              },
              right: {
                title: 'Cơ cấu Bộ phận',
                badge: 'Gom theo SP / Vùng',
                color: 'teal',
                rows: [
                  ['Điểm mạnh', 'Rõ chủ đầu ra'],
                  ['Tốc độ thị trường', 'Phản ứng nhanh'],
                  ['Chi phí cố định', 'Trùng nguồn lực'],
                  ['Phù hợp', 'Đa SP / đa vùng'],
                ],
              },
            },
          },
          {
            label: 'Ma trận vs Mạng lưới',
            config: {
              ariaLabel: 'So sánh cơ cấu Ma trận và cơ cấu Mạng lưới',
              layout: 'split',
              centerArrow: 'vs',
              left: {
                title: 'Cơ cấu Ma trận',
                badge: 'Hai tuyến báo cáo',
                color: 'violet',
                rows: [
                  ['Cơ chế', 'Chung chuyên gia'],
                  ['Ưu điểm', 'Linh hoạt dự án'],
                  ['Rủi ro lớn nhất', 'Xung đột 2 sếp'],
                  ['Điều kiện sống', '1 A + luật SLA'],
                ],
              },
              right: {
                title: 'Cơ cấu Mạng lưới',
                badge: 'Lõi + Thuê ngoài',
                color: 'teal',
                rows: [
                  ['Cơ chế', 'Thuê ngoài phụ'],
                  ['Ưu điểm', 'Định phí rất nhẹ'],
                  ['Rủi ro lớn nhất', 'Lệ thuộc đối tác'],
                  ['Điều kiện sống', 'SLA & kiểm soát'],
                ],
              },
            },
          },
        ],
      },
      {
        shortTitle: 'Tầm quản lý Tháp–Phẳng',
        caption:
          'Mở rộng tầm quản lý từ 4 lên 8 cắt giảm 2 tầng trung gian và 780 vị trí quản lý cho 4.096 tuyến đầu.',
        type: 'tree',
        states: [
          {
            label: 'Tháp cao (S=4, L=6)',
            config: {
              ariaLabel: 'Cơ cấu tháp cao tầm quản lý 4 và 6 tầng cho 4.096 tuyến đầu',
              root: { label: 'TGĐ · 1 người', value: '3,6 tỷ/năm' },
              branches: [
                {
                  label: '4 Phó TGĐ (9,6 tỷ)',
                  value: '16 GĐ Vùng (24 tỷ)',
                  active: false,
                  color: 'coral',
                  children: [
                    { label: '64 GĐ Dự án', value: '64,0 tỷ/năm', color: 'coral' },
                    { label: '256 Trưởng ban', value: '166,4 tỷ/năm', color: 'coral' },
                  ],
                },
                {
                  label: '1.024 Tổ trưởng',
                  value: '409,6 tỷ/năm',
                  active: true,
                  color: 'coral',
                  children: [
                    { label: 'Tổng 1.365 quản lý', value: '677,2 tỷ/năm', active: true, color: 'coral' },
                    { label: '4.096 Tuyến đầu', value: 'Duyệt mất 72 giờ', active: true, color: 'gold' },
                  ],
                },
              ],
            },
          },
          {
            label: 'Phẳng + ERP (S=8, L=4)',
            config: {
              ariaLabel: 'Cơ cấu phẳng tầm quản lý 8 và 4 tầng kèm ERP giám sát',
              root: { label: 'TGĐ · 1 người', value: '3,6 tỷ/năm' },
              branches: [
                {
                  label: '8 GĐ Vùng',
                  value: '14,4 tỷ/năm',
                  active: true,
                  color: 'teal',
                  children: [
                    { label: '64 GĐ Dự án', value: '70,4 tỷ/năm', active: true, color: 'teal' },
                    { label: '512 Chỉ huy trưởng', value: '256,0 tỷ/năm', active: true, color: 'teal' },
                  ],
                },
                {
                  label: 'ERP + chuẩn RACI',
                  value: '+25,0 tỷ/năm',
                  active: true,
                  color: 'gold',
                  children: [
                    { label: 'Còn 585 quản lý', value: '369,4 tỷ (-307,8t)', active: true, color: 'teal' },
                    { label: '4.096 Tuyến đầu', value: 'Duyệt chỉ 10 giờ', active: true, color: 'teal' },
                  ],
                },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Cơ học vs Hữu cơ',
        caption:
          'Burns & Stalker: quy trình ổn định khớp cơ cấu Cơ học chuẩn hóa, còn môi trường đổi mới nhanh đòi hỏi Hữu cơ phẳng.',
        type: 'matrix2x2',
        config: {
          ariaLabel: 'Ma trận tương thích giữa cơ cấu Cơ học Hữu cơ và mức độ bất định',
          yAxis: 'Mô hình cơ cấu',
          yHigh: 'Hữu cơ',
          yLow: 'Cơ học',
          xAxis: 'Mức độ bất định môi trường',
          xLow: 'Ổn định',
          xHigh: 'Đổi mới nhanh',
          cells: [
            {
              title: 'Hữu cơ × Ổn định',
              value: 'Dư chi phí phối hợp',
              sub: 'Họp nhiều, thiếu quy chuẩn',
              active: false,
              color: 'gold',
            },
            {
              title: 'Hữu cơ × Đổi mới (Khớp)',
              value: 'Phẳng · Linh hoạt',
              sub: 'Đội R&D tự chủ, trao đổi ngang',
              active: true,
              color: 'teal',
            },
            {
              title: 'Cơ học × Ổn định (Khớp)',
              value: 'Chuẩn hóa · Phí thấp',
              sub: 'Khối thi công EPC chuẩn RACI',
              active: true,
              color: 'teal',
            },
            {
              title: 'Cơ học × Đổi mới',
              value: 'Tê liệt phản ứng',
              sub: 'Chờ sếp duyệt, trễ nhịp',
              active: false,
              color: 'coral',
            },
          ],
        },
      },
    ],
    playground: {
      title: 'Tính Số tầng quản lý (L) và Tổng quản lý (M) theo Tầm quản lý (S)',
      formulaIndex: 0,
      inputs: [
        { key: 'nFront', label: 'Nhân sự tuyến đầu (N)', min: 256, max: 8192, step: 256, value: 4096, unit: 'người' },
        { key: 'span', label: 'Tầm quản lý bình quân (S)', min: 3, max: 12, step: 1, value: 8, unit: 'người/cấp' },
        { key: 'wage', label: 'Lương BQ 1 quản lý', min: 0.3, max: 1.0, step: 0.05, value: 0.5, unit: 'tỷ/năm' },
      ],
      compute(v) {
        const layers = Math.log(v.nFront) / Math.log(v.span)
        const managers = Math.round((v.nFront - 1) / (v.span - 1))
        const baseManagers = Math.round((v.nFront - 1) / 3) // S = 4
        const totalCost = managers * v.wage
        const savedMgrs = baseManagers - managers
        return {
          outputs: [
            { label: 'Số tầng quản lý (L)', value: `${fmtVi(layers, 2)} tầng`, tone: layers <= 4.5 ? 'ok' : layers <= 6 ? 'warn' : 'bad' },
            { label: 'Tổng quản lý (M)', value: `${managers.toLocaleString('vi-VN')} người`, tone: 'accent' },
            { label: 'Quỹ lương quản lý', value: `${fmtVi(totalCost, 1)} tỷ/năm`, tone: savedMgrs > 0 ? 'ok' : 'warn' },
          ],
          bars: [
            {
              label: `Mô hình S = ${v.span}`,
              value: managers,
              max: 4100,
              display: `${managers.toLocaleString('vi-VN')} QL`,
              color: savedMgrs > 0 ? 'teal' : 'coral',
            },
            {
              label: 'Mốc chuẩn S = 4',
              value: baseManagers,
              max: 4100,
              display: `${baseManagers.toLocaleString('vi-VN')} QL`,
              color: 'gold',
            },
            {
              label: 'Quỹ lương (tỷ/năm)',
              value: totalCost,
              max: 4100,
              display: `${fmtVi(totalCost, 1)} tỷ`,
              color: 'violet',
            },
          ],
          takeaway:
            savedMgrs > 0
              ? `Nâng S lên ${v.span} cắt được ${savedMgrs.toLocaleString('vi-VN')} vị trí so với S = 4, nhưng đòi hỏi chuẩn RACI và phần mềm hậu kiểm.`
              : `Khi S = ${v.span} thấp hơn 4, bộ máy phình thêm ${Math.abs(savedMgrs).toLocaleString('vi-VN')} quản lý trung gian và làm chậm thông tin.`,
        }
      },
    },
    workedChips: [
      { label: 'Tuyến đầu EPC', value: '4.096 kỹ sư & thợ' },
      { label: 'Tháp cao (S=4, L=6)', value: '1.365 QL · 677,2 tỷ' },
      { label: 'Phẳng (S=8, L=4)', value: '585 QL · 369,4 tỷ' },
      { label: 'Tiết kiệm ròng', value: '307,8 tỷ/năm · 10h duyệt' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1 cấu trúc quỹ lương của mô hình Tháp cao S=4, L=6',
          layout: 'bars',
          max: 450,
          items: [
            { label: '1.024 Tổ trưởng', value: 409.6, display: '409,6 tỷ', color: 'coral' },
            { label: '256 Trưởng ban', value: 166.4, display: '166,4 tỷ', color: 'coral' },
            { label: '64 GĐ Dự án', value: 64.0, display: '64,0 tỷ', color: 'gold' },
            { label: '21 Cấp Vùng & TGĐ', value: 37.2, display: '37,2 tỷ', color: 'violet' },
          ],
        },
        {
          ariaLabel: 'Bước 2 cấu trúc chi phí của mô hình Phẳng S=8, L=4 kèm ERP',
          layout: 'bars',
          max: 450,
          items: [
            { label: '512 Chỉ huy trưởng', value: 256.0, display: '256,0 tỷ', color: 'teal' },
            { label: '64 GĐ Dự án', value: 70.4, display: '70,4 tỷ', color: 'teal' },
            { label: '9 GĐ Vùng & TGĐ', value: 18.0, display: '18,0 tỷ', color: 'gold' },
            { label: 'ERP giám sát', value: 25.0, display: '25,0 tỷ', color: 'violet' },
          ],
        },
        {
          ariaLabel: 'Bước 3 đối chiếu tiết kiệm ròng và độ trễ phê duyệt giữa hai mô hình',
          layout: 'split',
          centerArrow: '→',
          left: {
            title: 'Tháp cao (S=4, L=6)',
            badge: '6 tầng trung gian',
            color: 'coral',
            rows: [
              ['Tổng quản lý (M)', '1.365 người'],
              ['Chi phí điều hành', '677,2 tỷ/năm'],
              ['Duyệt phát sinh', '72 giờ'],
              ['Chuỗi báo cáo', 'Qua 6 nấc'],
            ],
          },
          right: {
            title: 'Phẳng + ERP (S=8, L=4)',
            badge: 'Giảm 780 quản lý',
            color: 'teal',
            rows: [
              ['Tổng quản lý (M)', '585 người'],
              ['Chi phí (+ERP)', '369,4 tỷ/năm'],
              ['Duyệt phát sinh', '10 giờ (−86%)'],
              ['Tiết kiệm ròng', '307,8 tỷ/năm'],
            ],
          },
        },
        {
          ariaLabel: 'Bước 4 chuẩn hóa RACI và phân tách Cơ học Hữu cơ',
          layout: 'split',
          centerArrow: '+',
          left: {
            title: 'RACI dưới 500 triệu',
            badge: '1 chữ A duy nhất',
            color: 'gold',
            rows: [
              ['R · Thực hiện', 'Kỹ sư vật tư'],
              ['A · Chốt duy nhất', 'Chỉ huy trưởng'],
              ['C · Tham vấn', 'Kế toán dự án'],
              ['I · Cập nhật', 'GĐ Dự án'],
            ],
          },
          right: {
            title: 'Cơ cấu song hành',
            badge: 'Burns & Stalker',
            color: 'teal',
            rows: [
              ['Khối thi công EPC', 'Cơ học (SOP)'],
              ['Đội R&D vật liệu', 'Hữu cơ (Phẳng)'],
              ['Kiểm soát hậu kiểm', 'ERP tự động'],
              ['Kết quả vận hành', 'Nhanh & kỷ luật'],
            ],
          },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Cắt ngay 2 tầng quản lý để giảm quỹ lương trung gian',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Thiếu SOP & ERP hậu kiểm → Sếp quá tải xử lý sự vụ',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Giao hai giám đốc cùng giữ vai trò A để phối hợp',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Hai chữ A = Không ai chịu trách nhiệm cuối khi có lỗi',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Đặt cơ cấu ma trận hai sếp mà không lập luật ưu tiên',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải có bảng ưu tiên SLA & trọng tài phân xử xung đột',
      },
    ],
    miniCaseChips: [
      { label: 'Tuyến đầu kỹ thuật', value: '729 kỹ thuật viên' },
      { label: 'Cũ S=3 (L=6)', value: '364 QL · 120 tỷ/năm' },
      { label: 'Mới S=9 (L=3)', value: '91 QL · 48 tỷ + 12 tỷ IT' },
      { label: 'Tiết kiệm ròng', value: '60 tỷ/năm · 1 chữ A' },
    ],
  },

  // =========================================================================
  // Bài 15: Kiểm soát và thẻ điểm cân bằng (Balanced Scorecard & Goodhart)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Kiểm soát Trước–Trong–Sau',
        caption:
          'Chặn sai lệch trước và ngay trong ca làm giúp xử lý tức thời thay vì chờ cuối tháng kiểm toán thiệt hại.',
        type: 'timeline',
        states: [
          {
            label: '3 tầng chủ động (Tín Việt)',
            config: {
              ariaLabel: 'Dòng thời gian kiểm soát Trước Trong Sau ca giao hàng Tín Việt',
              mode: 'gantt',
              maxTime: 12,
              unit: 'h',
              tasks: [
                { label: 'Trước: Đầu vào', start: 0, end: 1.5, slack: 0, color: 'violet' },
                { label: 'Ca giao hàng', start: 1.5, end: 8.5, slack: 0, color: 'gold' },
                { label: 'Trong: Cảnh báo', start: 1.5, end: 8.5, slack: 0, critical: true },
                { label: 'Sau: Đối chứng', start: 8.5, end: 10.5, slack: 0, color: 'teal' },
              ],
              totalLabel: 'GPS cảnh báo >200m trong ca · Gọi mẫu sau ca',
            },
          },
          {
            label: 'Chỉ kiểm cuối kỳ (Trễ)',
            config: {
              ariaLabel: 'Kiểm soát muộn khiến bưu tá bấm hẹn lại ảo trong ca giao hàng',
              mode: 'gantt',
              maxTime: 12,
              unit: 'h',
              tasks: [
                { label: 'Trước: Bỏ trống', start: 0, end: 1.5, slack: 0, color: 'muted' },
                { label: 'Ca giao hàng', start: 1.5, end: 8.5, slack: 0, color: 'gold' },
                { label: 'Bấm hẹn lại ảo', start: 3, end: 8.5, slack: 0, critical: true },
                { label: 'Sau: Trễ 30 ngày', start: 8.5, end: 10.5, slack: 0, color: 'coral' },
              ],
              totalLabel: 'Không chặn tại chỗ → 12% tự bấm hẹn lại ảo',
            },
          },
        ],
      },
      {
        shortTitle: 'Bản đồ chiến lược BSC',
        caption:
          'Bản đồ BSC nối bốn góc nhìn theo độ trễ nhân quả: đào tạo hôm nay chỉ hiện lên báo cáo tài chính sau vài quý.',
        type: 'pipeline',
        states: [
          {
            label: 'Chuỗi nhân quả BSC (12T)',
            config: {
              ariaLabel: 'Bản đồ chiến lược BSC bốn góc nhìn theo độ trễ 12 tháng',
              header: 'Chuỗi nhân quả BSC có độ trễ thời gian (Tín Việt)',
              stages: [
                { label: 'Học hỏi T1–2', cap: 'Chuẩn 65→95%', color: 'violet' },
                { label: 'Quy trình T3–4', cap: 'OTIF 84,5→94%', color: 'gold' },
                { label: 'Khách T5–7', cap: 'Gia hạn 72→88%', color: 'teal' },
                { label: 'Tài chính 8–12', cap: 'Lãi ròng +8,4tỷ', color: 'teal' },
              ],
              throughput: 'Đào tạo 2,4 tỷ → Lãi ròng +8,4 tỷ',
              throughputTone: 'teal',
            },
          },
          {
            label: 'Cắt nhầm T2 (Ngắn hạn)',
            config: {
              ariaLabel: 'Hậu quả khi thiếu kiên nhẫn cắt chương trình đào tạo ở tháng thứ 2',
              header: 'Nếu cắt đào tạo ở Tháng 2 vì chưa thấy lãi trên sổ kế toán',
              stages: [
                { label: 'Học hỏi T1–2', cap: 'Cắt chi −2,4tỷ', bottleneck: true },
                { label: 'Quy trình T3–4', cap: 'OTIF kẹt 84,5%', color: 'coral' },
                { label: 'Khách T5–7', cap: 'Rời bỏ tăng cao', color: 'coral' },
                { label: 'Tài chính 8–12', cap: 'Mất 10,8 tỷ lãi', color: 'coral' },
              ],
              throughput: 'Tiết kiệm 2,4 tỷ → Mất 10,8 tỷ biên',
              throughputTone: 'coral',
            },
          },
        ],
      },
      {
        shortTitle: 'Định luật Goodhart',
        caption:
          'Khi tỷ lệ đối phó tăng, chỉ số báo cáo vẫn đẹp 96% trong khi chất lượng giao hàng thực rơi mạnh dưới chuẩn.',
        type: 'compare',
        slider: {
          label: 'Tỷ lệ đối phó ẩn (r)',
          min: 0,
          max: 30,
          step: 2,
          value: 12,
          unit: '%',
        },
        build(r) {
          const qRep = 96
          const qReal = Number((qRep * (1 - r / 100)).toFixed(2))
          const ok = qReal >= 92
          return {
            ariaLabel: 'Tác động của Định luật Goodhart lên tỷ lệ OTIF báo cáo và thực chất',
            layout: 'bars',
            max: 100,
            items: [
              { label: 'OTIF báo cáo app', value: qRep, display: '96,0%', color: 'gold' },
              { label: 'Tỷ lệ đối phó (r)', value: r, display: `${r}%`, color: r > 4 ? 'coral' : 'violet' },
              {
                label: 'OTIF thực chất',
                value: qReal,
                display: `${fmtVi(qReal, 2)}%`,
                color: ok ? 'teal' : 'coral',
              },
            ],
            threshold: { value: 92, label: 'Chuẩn thực tế 92%' },
          }
        },
      },
    ],
    playground: {
      title: 'Đo độ méo chất lượng thực theo Định luật Goodhart',
      formulaIndex: 1,
      inputs: [
        { key: 'qRep', label: 'Chất lượng báo cáo (Q_báo cáo)', min: 75, max: 100, step: 0.5, value: 96, unit: '%' },
        { key: 'rGame', label: 'Tỷ lệ lách qua kiểm mẫu (r)', min: 0, max: 35, step: 1, value: 12, unit: '%' },
        { key: 'target', label: 'Chuẩn thực tối thiểu', min: 80, max: 96, step: 1, value: 92, unit: '%' },
      ],
      compute(v) {
        const qReal = v.qRep * (1 - v.rGame / 100)
        const illusion = v.qRep - qReal
        const ok = qReal >= v.target
        return {
          outputs: [
            { label: 'Chất lượng thực (Q_thực)', value: `${fmtVi(qReal, 2)}%`, tone: ok ? 'ok' : 'bad' },
            { label: 'Khoảng ảo báo cáo', value: `+${fmtVi(illusion, 2)} điểm %`, tone: illusion > 5 ? 'bad' : illusion > 2 ? 'warn' : 'ok' },
            { label: 'Trạng thái kiểm soát', value: ok ? 'Đạt chuẩn thực' : 'Báo động Goodhart', tone: ok ? 'ok' : 'bad' },
          ],
          bars: [
            { label: 'Báo cáo hiển thị', value: v.qRep, max: 100, display: `${fmtVi(v.qRep, 1)}%`, color: 'gold' },
            { label: 'Chất lượng thực', value: qReal, max: 100, display: `${fmtVi(qReal, 2)}%`, color: ok ? 'teal' : 'coral' },
            { label: 'Chuẩn yêu cầu', value: v.target, max: 100, display: `${v.target}%`, color: 'violet' },
          ],
          takeaway: ok
            ? `Chất lượng thực ${fmtVi(qReal, 2)}% đạt ngưỡng ${v.target}%, với độ lệch đối phó chỉ ở mức ${fmtVi(illusion, 2)} điểm %.`
            : `Báo cáo hiển thị ${fmtVi(v.qRep, 1)}% tạo ảo giác đạt chuẩn, nhưng thực chất chỉ đạt ${fmtVi(qReal, 2)}% (< ${v.target}%) do ${v.rGame}% đối phó.`,
        }
      },
    },
    workedChips: [
      { label: 'Công ty', value: 'Chuyển phát Tín Việt' },
      { label: 'OTIF báo cáo vs Thực', value: '96,0% vs 84,48%' },
      { label: 'Độ trễ chuỗi BSC', value: 'T1–2 → T3–4 → T5–12' },
      { label: 'Lợi ích ròng BSC', value: '+8,4 tỷ đồng/năm' },
    ],
    workedVisual: {
      type: 'pipeline',
      steps: [
        {
          ariaLabel: 'Bước 1 bóc tách Goodhart và đặt 3 tầng kiểm soát',
          header: 'Bước 1 · Gắn 3 tầng kiểm soát lật tẩy 12% hành vi đối phó',
          stages: [
            { label: 'Trước ca', cap: 'Kiểm máy quét', color: 'violet' },
            { label: 'Trong ca', cap: 'GPS lệch >200m', bottleneck: true },
            { label: 'Sau ca', cap: 'Gọi kiểm mẫu', color: 'teal' },
            { label: 'OTIF thực', cap: '84,48% vs 96%', color: 'coral' },
          ],
          throughput: 'Chặn 12% đối phó bằng 3 tầng kiểm',
          throughputTone: 'coral',
        },
        {
          ariaLabel: 'Bước 2 triển khai tầng Học hỏi và Quy trình trong tháng 1 đến 4',
          header: 'Bước 2 · Tầng Học hỏi & Quy trình nội bộ (Tháng 1–4)',
          stages: [
            { label: 'Học hỏi T1–2', cap: 'Chuẩn 65→95%', color: 'teal' },
            { label: 'Quy trình T3–4', cap: 'Lỗi 4,2→1,4%', color: 'teal' },
            { label: 'OTIF thực T4', cap: '84,5% → 94,0%', color: 'gold' },
            { label: 'Khách hàng', cap: 'Chờ độ trễ T5', color: 'muted' },
          ],
          throughput: 'Chi 2,4 tỷ → Nâng OTIF thực lên 94%',
          throughputTone: 'gold',
        },
        {
          ariaLabel: 'Bước 3 kiểm chứng tầng Khách hàng và Tài chính tháng 5 đến 12',
          header: 'Bước 3 · Tầng Khách hàng & Tài chính sau độ trễ (Tháng 5–12)',
          stages: [
            { label: 'Học hỏi T1–2', cap: 'Đạt chuẩn 95%', color: 'teal' },
            { label: 'Quy trình T3–4', cap: 'OTIF 94,0%', color: 'teal' },
            { label: 'Khách T5–7', cap: 'Gia hạn 72→88%', color: 'teal' },
            { label: 'Tài chính 8–12', cap: 'Biên +10,8 tỷ', color: 'gold' },
          ],
          throughput: 'Khiếu nại -60% · Giữ +36 tỷ DT',
          throughputTone: 'teal',
        },
        {
          ariaLabel: 'Bước 4 chốt giá trị ròng của chuỗi BSC năm đầu',
          header: 'Bước 4 · Quyết toán giá trị ròng và chỉ số đối trọng BSC',
          stages: [
            { label: 'Lợi nhuận biên', cap: '+10,8 tỷ đồng', color: 'teal' },
            { label: 'Đào tạo & GPS', cap: '−2,4 tỷ đồng', color: 'coral' },
            { label: 'Đối trọng mẫu', cap: 'GPS & Mở <2%', color: 'violet' },
            { label: 'Giá trị ròng', cap: '+8,4 tỷ/năm', color: 'teal' },
          ],
          throughput: 'Lợi ích ròng chuỗi BSC: +8,4 tỷ/năm',
          throughputTone: 'teal',
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Thưởng 100% theo tỷ lệ bán hết hàng ≥ 98%',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Cắt nhập 30% → Cháy kệ 22%, mất 6,5 tỷ doanh thu',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Tháng 1 chưa tăng lãi → Cắt ngay chi phí đào tạo',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Chuỗi BSC có độ trễ 1–3 quý từ học hỏi tới tài chính',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Doanh số tăng sau chiến dịch → Quy hết cho nội bộ',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Phải so nhóm đối chứng cùng mùa vụ mới chứng minh',
      },
    ],
    miniCaseChips: [
      { label: 'Chỉ tiêu đơn biến', value: 'Bán hết 98,5% (Ảo)' },
      { label: 'Hành vi lách', value: 'Chỉ nhập 70% nhu cầu' },
      { label: 'Cháy kệ cao điểm', value: '4% → 22% (Mất 6,5 tỷ)' },
      { label: 'Khách quay lại', value: 'Tụt từ 68% xuống 54%' },
    ],
  },

  // =========================================================================
  // Bài 16: Thay đổi và văn hóa tổ chức (Schein, Gleicher & Sustainment)
  // =========================================================================
  {
    scenes: [
      {
        shortTitle: 'Ba lớp văn hóa Schein',
        caption:
          'Khẩu hiệu tuyên bố trở nên vô lực nếu hiện vật quy chế thưởng phạt nuôi dưỡng giả định ngầm ngược lại.',
        type: 'compare',
        states: [
          {
            label: 'Xung đột văn hóa (Cũ)',
            config: {
              ariaLabel: 'Ba lớp văn hóa Schein khi quy chế thưởng phạt mâu thuẫn với khẩu hiệu',
              layout: 'concentric',
              rings: [
                { label: '1. Hiện vật (Hữu hình)', value: 'Phạt 10% khi >3 lỗi', color: 'coral' },
                { label: '2. Giá trị tuyên bố', value: '"Minh bạch & Học từ lỗi"', color: 'gold' },
                { label: '3. Giả định ngầm (Lõi)', value: '"Báo lỗi là tự cắt lương"', color: 'violet' },
              ],
            },
          },
          {
            label: 'Đồng bộ văn hóa (Mới)',
            config: {
              ariaLabel: 'Ba lớp văn hóa Schein đồng bộ sau khi bỏ phạt báo lỗi',
              layout: 'concentric',
              rings: [
                { label: '1. Hiện vật (Hữu hình)', value: 'Bỏ phạt · Thưởng tìm gốc', color: 'teal' },
                { label: '2. Giá trị tuyên bố', value: '"Minh bạch & Học từ lỗi"', color: 'gold' },
                { label: '3. Giả định ngầm (Lõi)', value: '"Báo sớm bảo vệ cả tổ"', color: 'teal' },
              ],
            },
          },
        ],
      },
      {
        shortTitle: 'Cân bằng Gleicher (D×V×F)',
        caption:
          'Chuyển đổi chỉ thắng khi tích D × V × F vượt sức cản R; hạ sức cản lợi ích hiệu quả hơn ép từ trên xuống.',
        type: 'compare',
        slider: {
          label: 'Sức cản thay đổi (R)',
          min: 100,
          max: 400,
          step: 10,
          value: 320,
          unit: 'điểm',
        },
        build(r) {
          const drive = 280 // D=8 × V=7 × F=5
          const wins = drive > r
          return {
            ariaLabel: 'Cán cân Gleicher giữa động lực D×V×F và sức cản R',
            layout: 'scale',
            left: {
              label: 'Động lực D×V×F',
              value: drive,
              display: '280 (8×7×5)',
              color: wins ? 'teal' : 'gold',
            },
            right: {
              label: 'Sức cản R',
              value: r,
              display: `${r} điểm`,
              color: wins ? 'gold' : 'coral',
            },
            verdict: wins
              ? `Động lực 280 > R (${r}) → Chuyển đổi vượt ngưỡng`
              : `Động lực 280 ≤ R (${r}) → Thay đổi bị kẹt lại`,
          }
        },
      },
      {
        shortTitle: 'Củng cố 30–90 ngày',
        caption:
          'Rút hỗ trợ quá sớm khiến tổ chức trượt về thói quen cũ; phải tái đóng băng bằng quy chế và kiểm tra mốc 30–90 ngày.',
        type: 'loop',
        states: [
          {
            label: 'Tái đóng băng chuẩn (91,7%)',
            config: {
              ariaLabel: 'Vòng củng cố 30 và 90 ngày giữ tỷ lệ duy trì 91,7%',
              centerTitle: 'Duy trì ngày 90',
              centerValue: '91,7% (11/12 tổ)',
              centerTone: 'teal',
              nodes: [
                { label: 'Thí điểm 40 máy', sub: 'Rút gọn 3 chạm (F=7)', active: true, color: 'gold' },
                { label: 'Hướng dẫn tại chỗ', sub: '4 tổ trưởng nòng cốt', active: true, color: 'teal' },
                { label: 'Sửa quy chế thưởng', sub: 'Gắn KPI MES chuẩn', active: true, color: 'teal' },
                { label: 'Kiểm tra 30–90d', sub: 'Phế phẩm giảm 38%', active: true, color: 'teal' },
              ],
            },
          },
          {
            label: 'Rút sớm sau tuần 1 (Hồi quy)',
            config: {
              ariaLabel: 'Hồi quy về thói quen cũ khi rút đội hỗ trợ quá sớm',
              brokenIndex: 2,
              centerTitle: 'Tụt về thói cũ',
              centerValue: 'Nhập rác đối phó',
              centerTone: 'coral',
              nodes: [
                { label: 'Ép đồng loạt', sub: 'Không thí điểm (F=2)', active: true, color: 'gold' },
                { label: 'Rút IT sau tuần 1', sub: 'Thiếu kèm cặp ca đầu', active: false, color: 'coral' },
                { label: 'Quy chế phạt cũ', sub: 'Trừ 10% nếu báo lỗi', active: false, color: 'coral' },
                { label: 'Gặp ca cao điểm', sub: 'Trượt lại ghi giấy', active: false, color: 'coral' },
              ],
            },
          },
        ],
      },
    ],
    playground: {
      title: 'Mô phỏng Công thức vượt ngưỡng thay đổi Gleicher (V = 8)',
      formulaIndex: 0,
      inputs: [
        { key: 'd', label: 'Bất mãn có bằng chứng (D · V=8)', min: 0, max: 10, step: 1, value: 8, unit: '/10' },
        { key: 'f', label: 'Bước đầu khả thi (F)', min: 0, max: 10, step: 1, value: 2, unit: '/10' },
        { key: 'r', label: 'Tổng sức cản thay đổi (R)', min: 80, max: 400, step: 20, value: 320, unit: 'điểm' },
      ],
      compute(v) {
        const force = v.d * 8 * v.f
        const diff = force - v.r
        const pass = force > v.r
        return {
          outputs: [
            {
              label: 'Động lực (D × 8 × F)',
              value: `${force} điểm`,
              tone: pass ? 'ok' : force === 0 ? 'bad' : 'warn',
            },
            { label: 'Sức cản (R)', value: `${v.r} điểm`, tone: 'accent' },
            {
              label: 'Chênh lệch vượt ngưỡng',
              value: `${diff >= 0 ? '+' : ''}${diff} điểm`,
              tone: pass ? 'ok' : 'bad',
            },
          ],
          bars: [
            { label: 'Động lực D×V×F', value: force, max: 800, display: `${force} đ`, color: pass ? 'teal' : 'gold' },
            { label: 'Sức cản R', value: v.r, max: 800, display: `${v.r} đ`, color: 'coral' },
          ],
          takeaway:
            force === 0
              ? `Phép nhân sụp đổ về 0 vì thiếu ${v.d === 0 ? 'bất mãn D' : 'bước đầu F'} → Chuyển đổi chắc chắn thất bại.`
              : pass
                ? `Động lực ${force} vượt sức cản ${v.r} (+${diff} điểm): đủ lực chuyển đổi nếu tiếp tục kiểm tra ngày 30–90.`
                : `Động lực ${force} vẫn thua sức cản ${v.r}: cần thí điểm nâng F và sửa quy chế thưởng để hạ R.`,
        }
      },
    },
    workedChips: [
      { label: 'Doanh nghiệp', value: 'Cơ khí Thăng Long' },
      { label: 'Trước can thiệp', value: 'D×V×F = 96 < R = 320' },
      { label: 'Sau thí điểm & thưởng', value: 'D×V×F = 504 > R = 180' },
      { label: 'Duy trì ngày 90', value: '91,7% · Phế phẩm −38%' },
    ],
    workedVisual: {
      type: 'compare',
      steps: [
        {
          ariaLabel: 'Bước 1 chẩn đoán Gleicher trước can thiệp ở Thăng Long',
          layout: 'scale',
          left: { label: 'Động lực (8×6×2)', value: 96, display: '96 điểm', color: 'coral' },
          right: { label: 'Sức cản R ban đầu', value: 320, display: '320 điểm', color: 'coral' },
          verdict: '96 < 320 · Phạt báo lỗi làm tổ trưởng cản mạnh',
        },
        {
          ariaLabel: 'Bước 2 phá băng và sửa quy chế thưởng để hạ sức cản R',
          layout: 'scale',
          left: { label: 'Động lực (9×8×2)', value: 144, display: '144 điểm', color: 'gold' },
          right: { label: 'R sau sửa thưởng', value: 210, display: '210 điểm', color: 'coral' },
          verdict: 'Bỏ phạt nâng D=9, V=8, hạ R→210 nhưng F còn thấp',
        },
        {
          ariaLabel: 'Bước 3 thí điểm Xưởng 2 nâng F lên 7 đảo chiều Gleicher',
          layout: 'scale',
          left: { label: 'Động lực (9×8×7)', value: 504, display: '504 điểm', color: 'teal' },
          right: { label: 'R sau thí điểm', value: 180, display: '180 điểm', color: 'gold' },
          verdict: '504 > 180 · Rút gọn 3 chạm đảo chiều cán cân',
        },
        {
          ariaLabel: 'Bước 4 tái đóng băng và đo kết quả duy trì sau 90 ngày',
          layout: 'bars',
          max: 100,
          items: [
            { label: 'Duy trì ngày 90', value: 91.7, display: '91,7% (11/12)', color: 'teal' },
            { label: 'Phế phẩm giảm thực', value: 38, display: '38,0%', color: 'gold' },
            { label: 'Tổ hồi quy thói cũ', value: 8.3, display: '8,3% (1/12)', color: 'coral' },
          ],
          threshold: { value: 85, label: 'Mục tiêu giữ ≥85%' },
        },
      ],
    },
    trapVisuals: [
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Treo khẩu hiệu "Minh bạch" → Nhân sự tự báo lỗi',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Còn phạt lương → Giả định ngầm ép che giấu lỗi',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: '92% đơn nhập qua app tuần 1 → Chuyển đổi thành công',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Có thể là nhập mã rác đối phó (8% sai số liệu)',
      },
      {
        mythBadge: 'Bẫy tư duy',
        mythMetric: 'Tuần chạy thử êm → Rút đội triển khai ngay lập tức',
        truthBadge: 'Thực tế chuẩn',
        truthMetric: 'Thiếu kiểm tra ngày 30 & 90 → Trượt về thói quen cũ',
      },
    ],
    miniCaseChips: [
      { label: 'Công ty', value: 'Bảo hiểm An Thịnh' },
      { label: 'Biến số hiện tại', value: 'D=7 · V=8 · F=1' },
      { label: 'Gleicher hiện tại', value: '56 < R = 140 (Thất bại)' },
      { label: 'Can thiệp đúng', value: 'Thí điểm ↑F & sửa thưởng ↓R' },
    ],
  },
]
