import { fmt } from './core.js'
// X and Y controls, two comparable quantities, then a contextual interpretation.
export const labs = {
  3: [
    ['Giá nghìn', 30, 60, 45],
    ['Cầu ở giá 40', 120, 300, 200],
    ['Doanh thu', 'Tổng đóng góp'],
    (p, q) => {
      const n = Math.max(0, q - 10 * (p - 40))
      return [(p * n) / 1000, ((p - 20) * n) / 1000]
    },
    'triệu đồng',
    'Giả định mỗi nghìn tăng giá mất 10 ly, biến phí 20 nghìn. Đổi giá để tìm hai đỉnh lợi ích khác nhau.',
  ],
  4: [
    ['Tỷ lệ bán mới (%)', 0, 80, 35],
    ['Sở hữu ban đầu (%)', 50, 100, 100],
    ['Sáng lập sau vòng vốn', 'Đa số tuyệt đối'],
    (a, b) => [(b * (100 - a)) / 100, 50],
    '%',
    'Số cổ phần cũ giữ nguyên. Phần sở hữu mới bằng tỷ lệ ban đầu nhân phần còn lại sau phát hành. Trên 50% mới vượt đường tham chiếu.',
  ],
  8: [
    ['Xác suất cao điểm (%)', 0, 100, 60],
    ['Lãi cao điểm', 30, 100, 60],
    ['Hợp đồng linh hoạt', 'Hợp đồng cố định'],
    (p, y) => [(p / 100) * y - (1 - p / 100) * 15, 24],
    'triệu đồng',
    'Kịch bản thấp điểm lỗ 15. Kéo điểm xác suất qua giao điểm hai đường để xem khi nào nên đổi hợp đồng.',
  ],
  17: [
    ['Đơn mỗi ca', 100, 700, 360, 10],
    ['Phút mỗi đơn', 2, 10, 4],
    ['Nhân sự cần', 'Nhân sự sẵn có'],
    (q, m) => [Math.ceil((q * m) / 300), 5],
    'người',
    'Mỗi người có 300 phút hữu ích. Nhu cầu lao động tăng theo bậc vì phải xếp người trọn ca.',
  ],
  21: [
    ['Thành viên', 2, 20, 9],
    ['Nhóm con', 1, 5, 2],
    ['Mọi người kết nối', 'Trong nhóm và đại diện'],
    (n, k) => {
      k = Math.min(k, n)
      const pairs = (x) => (x * (x - 1)) / 2,
        d = Math.floor(n / k),
        r = n % k
      return [pairs(n), r * pairs(d + 1) + (k - r) * pairs(d) + pairs(k)]
    },
    'cặp trao đổi',
    'Chia đều nhất có thể, mỗi nhóm cử một đại diện liên lạc với các nhóm khác. Ít cặp hơn có thể làm chậm thông tin qua trung gian.',
  ],
  22: [
    ['Đề nghị mua', 40, 70, 55],
    ['Giá sàn bên bán', 45, 65, 51],
    ['Lợi ích bên mua', 'Lợi ích bên bán'],
    (p, f) => [58 - p, p - f],
    'triệu đồng',
    'Giá trần bên mua là 58. Hai bên đều cần lợi ích không âm. Nếu giá sàn cao hơn 58, hãy đổi điều khoản hoặc rút lui.',
  ],
  25: [
    ['Đơn nhóm mới', 50, 180, 120],
    ['Đơn đối chứng', 50, 180, 90],
    ['Tỷ lệ mới', 'Tỷ lệ đối chứng'],
    (a, b) => [a / 15, b / 15],
    '%',
    'Mỗi nhóm có 1.500 khách. Khoảng cách hai đường là chênh lệch điểm phần trăm quan sát được, chưa xét sai số lấy mẫu.',
  ],
  28: [
    ['Ly cũ bị thay thế', 0, 600, 150, 10],
    ['Đóng góp mỗi ly cũ', 10, 30, 18],
    ['Đóng góp tăng thêm', 'Mục tiêu'],
    (q, m) => [10 - (q * m) / 1000, 5],
    'triệu đồng',
    '500 ly mới đóng góp tổng 10 triệu. Trừ phần đóng góp mất đi khi khách chuyển món.',
  ],
  29: [
    ['Đơn giá nghìn', 30, 65, 50],
    ['Độ nhạy · ly mỗi nghìn', 10, 60, 30],
    ['Doanh thu', 'Đóng góp'],
    (p, s) => {
      const q = Math.max(0, 1000 - s * (p - 50))
      return [(p * q) / 1000, ((p - 30) * q) / 1000]
    },
    'triệu đồng',
    'Thử một đường cầu tuyến tính quanh mốc 1.000 ly giá 50 nghìn. Biến phí 30 nghìn mỗi ly.',
  ],
  31: [
    ['Đơn nhóm đối chứng', 0, 300, 180, 5],
    ['Chi quảng cáo', 0, 40, 20],
    ['Lãi tăng thêm', 'Lãi quy hết cho quảng cáo'],
    (q, a) => [(300 - q) * 0.15 - a, 45 - a],
    'triệu đồng',
    'Nhóm được quảng cáo có 300 đơn, mỗi đơn đóng góp 150 nghìn. Khoảng cách hai đường là đóng góp có thể đã xảy ra dù không quảng cáo.',
  ],
  32: [
    ['Rời bỏ (%)', 2, 30, 8],
    ['CAC nghìn', 0, 600, 300, 10],
    ['Giá trị ròng', 'Chi thu hút'],
    (c, a) => [6000 / c - a, a],
    'nghìn đồng',
    'Mỗi tháng tạo 60 nghìn, tỷ lệ rời bỏ cố định. Để hòa vốn sau chi phí thu hút, giá trị ròng phải từ 0 trở lên.',
  ],
  33: [
    ['Công suất pha', 30, 130, 60],
    ['Công suất đóng nắp', 40, 120, 80],
    ['Giao được', 'Nhu cầu'],
    (b, c) => [Math.min(85, 90, b, c), 85],
    'ly/giờ',
    'Trạm nhận được 90 đơn. Khi đường giao nằm ngang, tăng thêm công suất pha không còn làm tăng đầu ra.',
  ],
  34: [
    ['Trọng số gần nhất (%)', 0, 100, 60],
    ['Số thực gần nhất', 90, 180, 140],
    ['Dự báo mới', 'Dự báo cũ'],
    (a, b) => [120 + (a * (b - 120)) / 100, 120],
    'thùng',
    'Trọng số càng cao, dự báo mới càng gần số thực gần nhất. Thử một cú sốc giảm để xem chiều cập nhật đổi.',
  ],
  35: [
    ['Khách đến mỗi giờ', 5, 49, 45],
    ['Tốc độ phục vụ', 50, 80, 60],
    ['Thời gian trong hệ', 'Mục tiêu'],
    (a, b) => [60 / (b - a), 5],
    'phút',
    'M/M/1 trong miền ổn định. Hạ công suất về 50 rồi tăng dần lượng khách tới sát ngưỡng để quan sát thời gian chờ.',
  ],
  36: [
    ['Số túi mỗi lô', 50, 650, 200, 10],
    ['Phí đặt nghìn', 20, 250, 100, 5],
    ['Tổng chi liên quan', 'Riêng chi phí giữ'],
    (q, s) => [((3600 / q) * s) / 1000 + q * 0.01, q * 0.01],
    'triệu đồng/năm',
    'Cầu 3.600 túi, giữ 20 nghìn mỗi túi mỗi năm. Tìm đáy đường tổng chi phí và xem nó dịch đi khi phí đặt thay đổi.',
  ],
  39: [
    ['Ngày thi công B', 1, 10, 6],
    ['Ngày thiết kế C', 1, 10, 4],
    ['Tổng thời gian', 'Hạn hoàn tất'],
    (b, c) => [4 + Math.max(b, c), 9],
    'ngày',
    'A và D cần tổng 4 ngày. Hai việc B và C chạy đồng thời, thời gian của việc dài hơn quyết định khi nào được nghiệm thu.',
  ],
  42: [
    ['Sản lượng ly', 0, 7000, 4000, 100],
    ['Giá bán nghìn', 25, 65, 45],
    ['Doanh thu', 'Tổng chi phí'],
    (q, p) => [(q * p) / 1000, 80 + 0.02 * q],
    'triệu đồng',
    'Định phí 80 triệu, biến phí 20 nghìn. Khi đường doanh thu cắt chi phí, lợi nhuận bằng 0.',
  ],
  44: [
    ['Ngày tồn', 0, 90, 50],
    ['Ngày thu nợ', 0, 60, 35],
    ['Chu kỳ tiền', 'Mục tiêu tối đa'],
    (d, t) => [d + t - 25, 45],
    'ngày',
    'Nhà cung cấp cho 25 ngày tín dụng. Chu kỳ âm khi tiền về trước khi phải trả.',
  ],
  46: [
    ['Chiết khấu (%)', 0, 40, 10],
    ['Thu năm hai máy B', 80, 140, 105],
    ['NPV máy A', 'NPV máy B'],
    (p, b) => {
      const r = 1 + p / 100
      return [100 / r + 20 / r ** 2 - 100, 20 / r + b / r ** 2 - 100]
    },
    'triệu đồng',
    'Máy A thu 100 và 20. Máy B thu 20 và khoản điều chỉnh được. Mỗi máy cần 100 hôm nay. NPV âm nghĩa là không đạt tỷ suất yêu cầu.',
  ],
  47: [
    ['Lãi dự án', 0, 70, 32],
    ['Chi phí vốn (%)', 5, 25, 12],
    ['RI khi nhận', 'RI khi giữ nguyên'],
    (v, r) => [200 + v - 12 * r, 200 - 10 * r],
    'triệu đồng',
    'So phần lợi nhuận tăng với chi phí trên 200 vốn bổ sung. Phần chênh hai đường là RI tăng thêm.',
  ],
}
export function mountLab(root, n) {
  const [x, y, names, fn, unit, hint] = labs[n]
  root.innerHTML = `<div class="plot"><div class="eyeline">Thử giả định · ${unit}</div><div class="legendval"></div><div class="canvas"></div><small>Trục ngang · ${x[0]}. Kéo trực tiếp trên đồ thị.</small></div>
 <div class="levers"><p>${hint}</p>${[x, y].map(([label, min, max, value, step = 1]) => `<label class="dial"><span>${label}<output></output></span><input type="range" min="${min}" max="${max}" value="${value}" step="${step}" aria-label="${label}"></label>`).join('')}<div class="line"><button class="primary play">Chạy mô phỏng</button><button class="outlined reset">Đặt lại</button></div></div>`
  const $ = (s) => root.querySelector(s)
  const [a, b] = root.querySelectorAll('input'),
    box = $('.canvas')
  const [, min, max, , step = 1] = x
  let timer
  function stop() {
    clearInterval(timer)
    timer = null
    $('.play').textContent = 'Chạy mô phỏng'
  }
  function draw() {
    const p = a.valueAsNumber,
      q = b.valueAsNumber
    const values = fn(p, q)
    root.querySelectorAll('output').forEach((s, i) => (s.value = fmt(i ? q : p)))
    $('.legendval').innerHTML = names
      .map((name, i) => `<div>${name}<strong>${fmt(values[i])}</strong></div>`)
      .join('')
    const grid = Array.from({ length: (max - min) / step + 1 }, (_, i) => fn(min + step * i, q))
    const low = Math.floor(Math.min(0, ...grid.flat())),
      high = Math.ceil(Math.max(1, ...grid.flat()))
    const X = (v) => 58 + (392 * (v - min)) / (max - min),
      Y = (v) => 18 + (153 * (high - v)) / (high - low)
    const colors = ['#ffd19d', '#90e5de']
    box.innerHTML = `<svg viewBox="0 0 480 214" aria-label="Đồ thị theo ${x[0]}" role="img">
  ${[low, high, ...(low < 0 && Y(0) > 36 && Y(0) < 153 ? [0] : [])].map((t) => `<text text-anchor="end" x="50" y="${Y(t) + 5}">${fmt(t)}</text><path d="M58 ${Y(t)}h392" stroke="#ffffff55"/>`).join('')}
  ${colors.map((c, j) => `<polyline stroke="${c}" stroke-width="3" fill="none" stroke-dasharray="${j ? '9 4' : 'none'}" points="${grid.map((pair, i) => X(min + i * step) + ',' + Y(pair[j])).join(' ')}"/>`).join('')}
  <path d="M${X(p)} 10V176" stroke="white" stroke-dasharray="4 4"/>
  ${colors.map((c, i) => `<circle cx="${X(p)}" cy="${Y(values[i])}" r="${7 - i * 3}" stroke="#473438" fill="${c}"/>`).join('')}
  ${[min, max]
    .filter((v) => Math.abs(X(v) - X(p)) > 52)
    .map((v) => `<text text-anchor="middle" x="${X(v)}" y="200">${fmt(v)}</text>`)
    .join('')}
  <text x="${X(p)}" y="200" text-anchor="middle" fill="#ffd19d">${fmt(p)}</text></svg>`
  }
  function drag(e) {
    if (!box.hasPointerCapture(e.pointerId)) return
    stop()
    const rect = box.getBoundingClientRect()
    a.value = min + ((max - min) * (((e.clientX - rect.left) / rect.width) * 480 - 58)) / 392
    draw()
  }
  box.onpointerdown = (e) => {
    box.setPointerCapture(e.pointerId)
    drag(e)
  }
  box.onpointermove = drag
  a.oninput = b.oninput = () => {
    stop()
    draw()
  }
  $('.reset').onclick = () => {
    a.value = x[3]
    b.value = y[3]
    stop()
    draw()
  }
  $('.play').onclick = () => {
    if (timer) return stop()
    const start = performance.now()
    $('.play').textContent = 'Tạm dừng'
    timer = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / 5000)
      a.value = min + t * (max - min)
      draw()
      if (t === 1) stop()
    }, 50)
  }
  draw()
  return stop
}
