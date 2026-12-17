// Input and output rates use percentage points. Each model returns [plotted value, comparison].
const pct = '%'
const money = ' tr'
const point = ' đpt'
function model(inputs, primary, secondary, compute) {
  return {
    inputs: inputs.map(([name, unit, min, max, value, step = 1]) => ({ name, unit, min, max, value, step })),
    primary,
    secondary,
    compute,
  }
}
export const models = [
  model(
    [
      ['Chi phí vốn', pct, 0, 25, 10, 0.5],
      ['Dòng tiền cuối năm', ' tỷ', 70, 150, 112, 0.1],
      ['Vốn ban đầu', ' tỷ', 60, 140, 100],
    ],
    ['NPV', ' tỷ'],
    ['Lợi suất kỳ vọng', pct],
    (k, c, i) => [c / (1 + k / 100) - i, (c / i - 1) * 100],
  ),
  model(
    [
      ['Kỳ hạn', ' ngày', 30, 360, 90, 5],
      ['Chiết khấu năm', pct, 0, 20, 6, 0.25],
    ],
    ['Lợi suất hiệu dụng', pct],
    ['Giá mua', ''],
    (n, d) => {
      const p = 100 - (d * n) / 360
      return [100 * ((100 / p) ** (365 / n) - 1), p]
    },
  ),
  model(
    [
      ['Khoản vay trên giá 100', '', 0, 90, 50],
      ['Ký quỹ duy trì', pct, 10, 60, 30],
    ],
    ['Ngưỡng giá', ''],
    ['Vốn tự có ban đầu', ''],
    (l, m) => [l / (1 - m / 100), 100 - l],
  ),
  model(
    [
      ['Thời gian', ' năm', 1, 40, 30],
      ['Phí mỗi năm', pct, 0, 4, 1.5, 0.1],
      ['Lợi suất gộp', pct, 0, 16, 8, 0.5],
    ],
    ['Sau phí', money],
    ['Hụt so với miễn phí', money],
    (n, f, r) => {
      const net = 100 * (1 + (r - f) / 100) ** n
      return [net, 100 * (1 + r / 100) ** n - net]
    },
  ),
  model(
    [
      ['Năm đầu', pct, -90, 100, 50],
      ['Năm sau', pct, -90, 100, -50],
    ],
    ['CAGR', pct],
    ['Trung bình cộng', pct],
    (a, b) => [Math.sqrt((100 + a) * (100 + b)) - 100, (a + b) / 2],
  ),
  model(
    [
      ['Biến động P', pct, 10, 50, 20],
      ['Phần bù P', pct, -2, 16, 8, 0.5],
      ['Ngại rủi ro A', '', 1, 10, 4, 0.5],
    ],
    ['Tỷ trọng lý thuyết', pct],
    ['Giới hạn 0–100%', pct],
    (s, p, a) => {
      const w = (10000 * p) / (a * s * s)
      return [w, Math.max(0, Math.min(100, w))]
    },
  ),
  model(
    [
      ['Tỷ trọng A', pct, 0, 100, 50, 0.1],
      ['Tương quan', '', -1, 1, 0, 0.05],
    ],
    ['Độ lệch chuẩn', pct],
    ['Tỷ trọng A ít rủi ro nhất', pct],
    (w, r) => {
      const a = w * 0.2,
        b = (100 - w) * 0.1
      return [
        Math.sqrt(Math.max(0, a * a + b * b + 2 * a * b * r)),
        Math.max(0, (100 * (100 - 200 * r)) / (500 - 400 * r)),
      ]
    },
  ),
  model(
    [
      ['Số cổ phiếu', '', 1, 100, 25],
      ['Beta', '', 0, 2, 1, 0.1],
    ],
    ['Tổng biến động', pct],
    ['Biến động riêng', pct],
    (n, b) => [Math.hypot(15 * b, 30 / Math.sqrt(n)), 30 / Math.sqrt(n)],
  ),
  model(
    [
      ['Beta', '', -1, 2.5, 1.2, 0.05],
      ['Phần bù thị trường', pct, 0, 12, 6, 0.25],
      ['Lãi an toàn', pct, 0, 10, 3, 0.25],
    ],
    ['Lợi suất yêu cầu', pct],
    ['Alpha nếu dự báo 12%', point],
    (b, p, f) => [f + b * p, 12 - f - b * p],
  ),
  model(
    [
      ['Độ nhạy b₁', '', -1, 2, 0.8, 0.05],
      ['Độ nhạy b₂', '', -2, 2, 0.5, 0.05],
    ],
    ['Lợi suất APT', pct],
    ['Chênh so với dự báo 10%', point],
    (a, b) => [3 + 5 * a + 2 * b, 7 - 5 * a - 2 * b],
  ),
  model(
    [
      ['Thị trường', pct, -6, 6, 3, 0.1],
      ['Cổ phiếu', pct, -10, 10, 2, 0.1],
      ['Beta', '', 0, 2, 1.2, 0.1],
    ],
    ['AR ngày tin', pct],
    ['CAR ba ngày', pct],
    (m, r, b) => [r - b * m, r - b * m - 0.2],
  ),
  model(
    [
      ['Tỷ lệ thắng', pct, 0, 100, 70],
      ['Lỗ mỗi lần thua', pct, 1, 10, 5, 0.1],
      ['Chi phí một vòng', pct, 0, 1, 0.2, 0.05],
    ],
    ['Kỳ vọng mỗi lệnh', pct],
    ['Tỷ lệ thắng hòa vốn', pct],
    (p, l, c) => [(p * (2 + l)) / 100 - l - c, (100 * (l + c)) / (2 + l)],
  ),
  model(
    [
      ['Cỡ mẫu', ' tháng', 12, 240, 36],
      ['Trung bình tháng', pct, -1, 1, 0.4, 0.05],
      ['Độ lệch chuẩn', pct, 1, 6, 2, 0.1],
    ],
    ['Thống kê t', ''],
    ['Sai số chuẩn', point],
    (n, m, s) => [(m * Math.sqrt(n)) / s, s / Math.sqrt(n)],
  ),
  model(
    [
      ['YTM', pct, 0, 18, 7, 0.25],
      ['Coupon', pct, 0, 15, 5, 0.25],
      ['Kỳ hạn', ' năm', 1, 30, 3],
    ],
    ['Giá trên 100 mệnh giá', ''],
    ['Lợi suất hiện hành', pct],
    (y, c, n) => {
      let p = 100
      for (let i = 0; i < n; i++) p = (p + c) / (1 + y / 100)
      return [p, (c * 100) / p]
    },
  ),
  model(
    [
      ['Lãi giao ngay năm 1', pct, 0, 15, 4, 0.1],
      ['Lãi giao ngay 2 năm', pct, 0, 15, 5, 0.1],
    ],
    ['Lãi kỳ hạn', pct],
    ['100 sau hai năm', ''],
    (a, b) => [(100 + b) ** 2 / (100 + a) - 100, (100 + b) ** 2 / 100],
  ),
  model(
    [
      ['Cú sốc lãi suất', ' bp', -300, 300, 100, 5],
      ['Duration điều chỉnh', '', 1, 15, 6, 0.5],
      ['Độ lồi', '', -50, 250, 50, 5],
    ],
    ['Có hiệu chỉnh', pct],
    ['Chỉ duration', pct],
    (x, d, c) => [(-d * x) / 100 + (c * x * x) / 2e6, (-d * x) / 100],
  ),
  model(
    [
      ['Doanh thu', ' tỷ', 40, 180, 100],
      ['Biến phí', pct, 20, 80, 60],
      ['Định phí', ' tỷ', 10, 60, 32],
    ],
    ['EBIT', ' tỷ'],
    ['Doanh thu hòa vốn', ' tỷ'],
    (s, v, f) => [s * (1 - v / 100) - f, f / (1 - v / 100)],
  ),
  model(
    [
      ['Tăng trưởng g', pct, 0, 12, 4, 0.25],
      ['Chi phí vốn k', pct, 4, 18, 10, 0.25],
      ['Cổ tức D₁', ' nghìn', 0.5, 10, 3, 0.25],
    ],
    ['Giá trị hiện tại', ' nghìn'],
    ['Chênh k − g', point],
    (g, k, d) => [k > g ? (100 * d) / (k - g) : null, k - g],
  ),
  model(
    [
      ['Biên ròng', pct, -10, 30, 8, 0.5],
      ['Vòng quay', '×', 0.25, 4, 1.5, 0.05],
      ['Tài sản / Vốn chủ', '×', 1, 5, 1.667, 0.001],
    ],
    ['ROE', pct],
    ['ROA', pct],
    (m, t, a) => [m * t * a, m * t],
  ),
  model(
    [
      ['Giá đáo hạn', '', 0, 200, 104],
      ['Giá thực hiện', '', 60, 140, 100],
      ['Phí call', '', 0, 25, 6, 0.5],
    ],
    ['Lãi ròng', ''],
    ['Điểm hòa vốn', ''],
    (s, k, c) => [Math.max(0, s - k) - c, k + c],
  ),
  model(
    [
      ['Giá thực hiện', '', 50, 160, 100],
      ['Giá khi tăng', '', 115, 160, 120],
      ['Lãi một kỳ', pct, 0, 10, 5, 0.25],
    ],
    ['Giá call', ''],
    ['Delta', ''],
    (k, u, r) => {
      const q = (100 + r - 80) / (u - 80),
        up = Math.max(u - k, 0),
        down = Math.max(80 - k, 0)
      return [(q * up + (1 - q) * down) / (1 + r / 100), (up - down) / (u - 80)]
    },
  ),
  model(
    [
      ['Thời hạn', ' tháng', 0, 24, 6],
      ['Lãi tài trợ', pct, 0, 12, 5, 0.25],
      ['Cổ tức', pct, 0, 12, 2, 0.25],
    ],
    ['Giá lý thuyết', ''],
    ['Chênh với giao ngay', ''],
    (n, r, q) => {
      const f = 1000 * Math.exp(((r - q) * n) / 1200)
      return [f, f - 1000]
    },
  ),
  model(
    [
      ['Tương quan', '', 0, 1, 0.8, 0.01],
      ['Độ lệch chuẩn ΔS', '', 1, 10, 5, 0.1],
    ],
    ['Số hợp đồng lý thuyết', ''],
    ['Phương sai còn lại', pct],
    (r, s) => [5 * r * s, 100 * (1 - r * r)],
  ),
  model(
    [
      ['Biến động quỹ', pct, 5, 40, 25, 0.25],
      ['Lợi suất năm', pct, 3, 30, 14, 0.25],
    ],
    ['M² chênh lệch', point],
    ['Sharpe', ''],
    (s, r) => [(15 * (r - 3)) / s - 7, (r - 3) / s],
  ),
  model(
    [
      ['Thay đổi tỷ giá', pct, -40, 40, -12, 0.5],
      ['Lợi suất sở tại', pct, -40, 60, 10, 0.5],
    ],
    ['Lợi suất quy đổi', pct],
    ['Tác động chéo', point],
    (x, r) => [x + r + (x * r) / 100, (x * r) / 100],
  ),
  model(
    [
      ['Lợi suất gộp', pct, -40, 60, 20],
      ['Đỉnh cũ', '', 100, 150, 110],
      ['Phí thành tích', pct, 0, 40, 20],
    ],
    ['NAV sau phí', ''],
    ['Phí thành tích trên 100', ''],
    (r, h, p) => {
      const fee = (Math.max(0, 98 + r - h) * p) / 100
      return [98 + r - fee, fee]
    },
  ),
  model(
    [
      ['Độ rộng BR', '', 1, 400, 100],
      ['Kỹ năng IC', '', -0.1, 0.2, 0.05, 0.005],
      ['Chuyển hóa TC', '', 0, 1, 0.8, 0.05],
    ],
    ['IR dự kiến', ''],
    ['Vượt chuẩn nếu TE 5%', point],
    (n, i, t) => [i * Math.sqrt(n) * t, 5 * i * Math.sqrt(n) * t],
  ),
  model(
    [
      ['Thời hạn', ' năm', 1, 40, 10],
      ['Vốn hiện tại', money, 200, 1500, 600, 10],
      ['Lạm phát', pct, 0, 12, 3, 0.25],
    ],
    ['Lợi suất năm cần đạt', pct],
    ['Mục tiêu danh nghĩa', money],
    (n, v, i) => [(100 + i) * (1000 / v) ** (1 / n) - 100, 1000 * (1 + i / 100) ** n],
  ),
]
