// Coordinates use a fixed 560 × 260 drawing surface. Monetary amounts in each
// illustration have the same units as the accompanying experiment.
const jade = '#70e0bc',
  gold = '#ffbf75',
  white = '#faf8ed',
  muted = '#a5bcb4',
  red = '#ff9683',
  base = '#31524e'
const nf = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 2 })
const fmt = (n) => nf.format(Math.abs(n) < 0.005 ? 0 : n)
const pct = (n) => fmt(n) + '%'
const pos = (n) => (n >= 0 ? jade : red)
const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
const line = (x, y, u, v, c = base, w = 1, dash = '') =>
  `<path d="M${x},${y}L${u},${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`
const bar = (x, y, w, h, c, r = 4) =>
  `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${r}" fill="${c}"/>`
const dot = (x, y, c = jade, r = 6) =>
  `<circle cx="${x}" cy="${y}" r="${r + 6}" fill="${c}" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#142d2a" stroke-width="2"/>`
const txt = (x, y, t, c = white, size = 16, anchor = 'middle') =>
  `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${size >= 20 ? 650 : 500}" text-anchor="${anchor}">${t}</text>`
const left = (y, t, c = muted) => txt(26, y, t, c, 16, 'start')
const right = (y, t, c = white) => txt(534, y, t, c, 16, 'end')
const path = (points, c, dash = '', width = 3) =>
  `<polyline points="${points.join(' ')}" fill="none" stroke="${c}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="${dash}"/>`
const series = (n, f) => Array.from({ length: n }, (_, i) => f(i))
const flow = (x, y, u, v, c = jade) =>
  line(x, y, u, v, base, 3) + line(x, y, u, v, c, 2, '6 9').replace('<path', '<path class="flow"')
const block = (x, y, label, value, color) =>
  bar(x - 77, y - 38, 154, 76, '#244843', 10) +
  txt(x, y - 9, label, muted, 15) +
  txt(x, y + 21, value, color, 23)
function columns(labels, values, colors, suffix = '') {
  const hi = Math.max(0, ...values),
    lo = Math.min(0, ...values)
  const step = 510 / values.length
  const y = (v) => 48 + (144 * (hi - v)) / (hi - lo || 1)
  return (
    line(20, y(0), 540, y(0), muted) +
    values
      .map((v, i) => {
        const x = 25 + step * (i + 0.5),
          w = Math.min(79, step * 0.65)
        return (
          bar(x - w / 2, Math.min(y(v), y(0)), w, Math.abs(y(v) - y(0)), colors[i]) +
          txt(x, y(v) + (v < 0 ? 21 : -11), fmt(v) + suffix, colors[i], 18) +
          txt(x, 243, labels[i], white, 16)
        )
      })
      .join('')
  )
}
function stack(labels, values, colors) {
  const sum = values.reduce((a, b) => a + b, 0) || 1
  let x = 30
  return values
    .map((v, i) => {
      const w = (500 * v) / sum
      const mid = 280 + ((i - (values.length - 1) / 2) * 500) / values.length
      const s =
        bar(x, 100, w, 53, colors[i], 1) +
        txt(mid, 55, labels[i], colors[i]) +
        txt(mid, 82, fmt(v), white, 21)
      x += w
      return s
    })
    .join('')
}
function ring(amount, first, second, a, b) {
  const p = Math.max(0, Math.min(amount, 1))
  return (
    `<g transform="rotate(-90 145 130)"><circle cx="145" cy="130" r="84" stroke="${gold}" fill="none" stroke-width="24"/><circle cx="145" cy="130" r="84" stroke="${jade}" fill="none" stroke-width="24" pathLength="1" stroke-dasharray="${p} 1"/></g>` +
    txt(145, 139, pct(p * 100), jade, 26) +
    dot(282, 68) +
    txt(302, 74, first, muted, 16, 'start') +
    txt(302, 104, a, white, 22, 'start') +
    dot(282, 154, gold) +
    txt(302, 160, second, muted, 16, 'start') +
    txt(302, 191, b, white, 22, 'start')
  )
}
function matrix(total, lit, cols, colorA, colorB) {
  const dx = 300 / cols,
    dy = 210 / Math.ceil(total / cols)
  return many(total, (i) =>
    bar(24 + (i % cols) * dx, 26 + Math.floor(i / cols) * dy, dx - 4, dy - 4, i < lit ? colorA : colorB, 2),
  )
}
function waterfall(labels, steps) {
  let acc = 0
  const items = steps.map((v) => {
    const start = acc
    acc += v
    return [start, acc, v]
  })
  items.push([0, acc, acc])
  const vals = [0, ...items.map((item) => item[1])]
  const max = Math.max(...vals),
    min = Math.min(...vals)
  const y = (v) => 46 + (142 * (max - v)) / (max - min || 1)
  const width = 520 / items.length
  return (
    line(18, y(0), 542, y(0), muted, 1, '4 4') +
    items
      .map(([a, b, v], i) => {
        const x = 20 + width * (i + 0.5),
          color = i === 0 ? gold : pos(v)
        return (
          bar(x - 35, y(Math.max(a, b)), 70, Math.abs(y(a) - y(b)), color, 3) +
          (i < items.length - 2 ? line(x + 35, y(b), x + width - 35, y(b), muted, 1, '4 3') : '') +
          txt(
            x,
            y(b) + (v < 0 ? 22 : -11),
            (v > 0 && i && i !== items.length - 1 ? '+' : '') + fmt(v),
            color,
            18,
          ) +
          txt(x, 243, labels[i], white, 15)
        )
      })
      .join('')
  )
}

// Plot two related quantities on one common scale, retaining an explicit origin when needed.
function compare(a, b, labels, index, options = {}) {
  const min = Math.min(...a, ...b),
    max = Math.max(...a, ...b)
  const lo = options.zoom ? min - 1 : Math.min(0, min),
    hi = options.zoom ? max + 1 : Math.max(0, max)
  const x = (i) => 52 + (455 * i) / (a.length - 1)
  const y = (v) => 52 + (135 * (hi - v)) / (hi - lo || 1)
  const end = a.length - 1
  const curve = (v, c, dash) =>
    path(
      v.slice(0, end + 1).map((n, i) => [x(i), y(n)]),
      c,
      dash,
    )
  return (
    left(23, '●  ' + labels[0], jade) +
    right(23, '┄  ' + labels[1], gold) +
    many(4, (i) => line(52, 52 + 45 * i, 507, 52 + 45 * i)) +
    (lo <= 0 && hi >= 0 ? line(52, y(0), 507, y(0), muted, 1, '3 4') : '') +
    curve(b, gold, '6 6') +
    curve(a, jade) +
    line(x(index), 42, x(index), 193, muted, 1, '3 4') +
    dot(x(index), y(b[index]), gold, 5) +
    dot(x(index), y(a[index])) +
    txt(52, 216, labels[2], muted) +
    txt(507, 216, labels[3], muted) +
    txt(280, 243, labels[4], white, 17)
  )
}

export function scene(n, values, results) {
  const [a, b, c] = values,
    [u, v] = results
  switch (n) {
    case 1: {
      const pv = b / (1 + a / 100)
      const scale = 141 / Math.max(pv, b, c)
      return (
        left(23, 'Hôm nay · tỷ đồng') +
        right(23, 'Sau 1 năm') +
        line(36, 209, 524, 209) +
        [
          [90, c, 'Vốn bỏ ra', gold],
          [270, pv, 'Hiện giá', jade],
          [470, b, 'Tiền thu', white],
        ]
          .map(
            ([x, h, name, color]) =>
              bar(x - 43, 209 - h * scale, 86, h * scale, color, 5) +
              txt(x, 199 - h * scale, fmt(h), color, 19) +
              txt(x, 239, name, muted),
          )
          .join('') +
        line(40, 209 - c * scale, 327, 209 - c * scale, '#bd803d', 2, '5 4') +
        flow(412, 137, 329, 137) +
        txt(371, 126, '÷ ' + fmt(1 + a / 100), white, 15) +
        txt(335, 143, '‹', jade, 23)
      )
    }
    case 2:
      return (
        block(99, 117, 'Hôm nay', fmt(v), gold) +
        flow(178, 117, 382, 117) +
        block(461, 117, 'Đáo hạn', '100', jade) +
        txt(280, 95, a + ' ngày', white, 19) +
        txt(280, 150, '+' + fmt(100 - v), jade, 20) +
        bar(28, 201, 504, 10, base) +
        bar(28, 201, (504 * a) / 360, 10, jade) +
        left(238, '0 ngày') +
        right(238, '360 ngày')
      )
    case 3: {
      const x = (t) => 30 + (500 * t) / Math.max(120, u + 10)
      return (
        stack(['Vốn của bạn', 'Vốn vay'], [v, a], [jade, gold]) +
        bar(30, 195, x(u) - 30, 9, red) +
        bar(x(u), 195, x(100) > x(u) ? x(100) - x(u) : 0, 9, jade) +
        line(x(100), 175, x(100), 215, white, 2) +
        dot(x(u), 199, red) +
        txt(
          280,
          235,
          'Giá mua 100  ·  Ngưỡng ' + fmt(u) + '  ·  ' + (u > 100 ? 'Thiếu ký quỹ' : 'Đệm ' + fmt(100 - u)),
          u > 100 ? red : white,
        )
      )
    }
    case 4: {
      const gross = series(a + 1, (t) => 100 * (1 + c / 100) ** t)
      const net = series(a + 1, (t) => 100 * (1 + (c - b) / 100) ** t)
      return compare(
        net,
        gross,
        [
          'Sau phí ' + fmt(u),
          'Miễn phí ' + fmt(u + v),
          'Năm 0',
          'Năm ' + a,
          'Phí và lãi bỏ lỡ  ·  ' + fmt(v) + ' triệu',
        ],
        a,
      )
    }
    case 5: {
      const end = (100 + a) * (1 + b / 100)
      return (
        columns(['Vốn gốc', 'Năm 1', 'Năm 2'], [100, 100 + a, end], [muted, pos(a), pos(end - 100)]) +
        line(
          44,
          192 - 14400 / Math.max(100, 100 + a, end),
          512,
          192 - 14400 / Math.max(100, 100 + a, end),
          white,
          2,
          '6 4',
        )
      )
    }
    case 6:
      return ring(v / 100, 'Danh mục P', 'Tài sản an toàn', pct(v), pct(100 - v))
    case 7: {
      // Equal-period sine series have zero means, SD 20 and 10, and correlation b.
      const xy = series(121, (i) => {
        const t = (i * Math.PI) / 30
        const A = Math.SQRT2 * 20 * Math.sin(t),
          B = Math.SQRT2 * 10 * Math.sin(t + Math.acos(b))
        return [A, B, (A * a) / 100 + B * (1 - a / 100)]
      })
      return (
        left(24, '┄ A · 20%', gold) +
        txt(280, 24, '┄ B · 10%', '#a5c7fc') +
        right(24, '● Danh mục · ' + pct(u), jade) +
        line(26, 131, 534, 131, muted) +
        [gold, '#a5c7fc', jade]
          .map((color, j) =>
            path(
              xy.map((row, i) => [26 + (i * 508) / 120, 131 - 2.85 * row[j]]),
              color,
              j === 2 ? '' : '6 5',
              j === 2 ? 4 : 2,
            ),
          )
          .join('') +
        txt(280, 245, 'Hai chuỗi minh họa · tương quan ' + fmt(b), muted)
      )
    }
    case 8: {
      const common = (15 * b) ** 2,
        own = 900 / a
      return (
        matrix(100, a, 10, jade, base) +
        right(54, a + ' mã', jade) +
        right(92, 'Phương sai') +
        right(123, 'Chung ' + pct((100 * common) / (common + own)), gold) +
        right(153, 'Riêng ' + pct((100 * own) / (common + own)), jade) +
        bar(350, 182, 182, 15, jade) +
        bar(350, 182, (182 * common) / (common + own), 15, gold)
      )
    }
    case 9:
      return compare(
        series(71, (i) => c + b * (i / 20 - 1)),
        Array(71).fill(12),
        ['CAPM ' + pct(u), 'Dự báo 12%', 'β −1', 'β 2,5', 'Beta ' + fmt(a) + '  ·  Alpha ' + fmt(v) + ' đpt'],
        Math.round((a + 1) * 20),
      )
    case 10:
      return waterfall(['Lãi nền', 'Nhân tố 1', 'Nhân tố 2', 'Yêu cầu'], [3, 5 * a, 2 * b])
    case 11:
      return columns(
        ['Hôm trước', 'Ngày tin', 'Hôm sau', 'CAR'],
        [-0.4, u, 0.2, v],
        [red, pos(u), jade, pos(v)],
        '%',
      )
    case 12:
      return (
        matrix(100, a, 10, jade, red) +
        right(70, a + ' lệnh thắng', jade) +
        right(101, 100 - a + ' lệnh thua', red) +
        right(155, 'Trên 100 lệnh') +
        right(185, 'Lãi  +' + fmt(a * 2), jade) +
        right(214, 'Lỗ và phí  −' + fmt((100 - a) * b + 100 * c), red)
      )
    case 13: {
      const m = Math.max(1, Math.abs(b) + v * 3)
      const x = (t) => 280 + (t / m) * 235
      return (
        left(25, 'Trung bình ± 2 SE') +
        right(25, a + ' tháng') +
        path(
          series(101, (i) => [
            x(b + (i - 50) * v * 0.06),
            175 - 116 * Math.exp(-0.5 * ((i - 50) * 0.06) ** 2),
          ]),
          jade,
        ) +
        line(28, 175, 532, 175, muted) +
        line(280, 46, 280, 190, gold, 2, '5 4') +
        line(x(b - 2 * v), 175, x(b + 2 * v), 175, jade, 8) +
        dot(x(b), 175, white) +
        txt(280, 209, '0', gold) +
        txt(280, 247, 'Khoảng minh họa   [ ' + pct(b - 2 * v) + '  →  ' + pct(b + 2 * v) + ' ]', white)
      )
    }
    case 14: {
      const w = 492 / c
      return (
        left(22, 'Gốc và coupon', gold) +
        right(22, 'Quy về hôm nay', jade) +
        line(30, 203, 530, 203) +
        many(c, (i) => {
          const cash = i === c - 1 ? 100 + b : b,
            pv = cash / (1 + a / 100) ** (i + 1)
          const x = 34 + i * w + w / 2,
            h = Math.min(36, w * 0.4)
          return (
            bar(x - h, 203 - 1.38 * cash, h, 1.38 * cash, gold, 1) +
            bar(x, 203 - 1.38 * pv, h, 1.38 * pv, jade, 1)
          )
        }) +
        txt(280, 238, 'Kỳ hạn ' + c + ' năm   ·   Hiện giá ' + fmt(u))
      )
    }
    case 15:
      return (
        left(26, 'Hai năm ở ' + pct(b), jade) +
        right(26, 'Tái đầu tư ở ' + pct(u), gold) +
        flow(85, 128, 243, 70) +
        flow(292, 70, 460, 128) +
        flow(85, 132, 243, 190, gold) +
        flow(292, 190, 460, 132, gold) +
        txt(280, 75, fmt(100 + b), jade, 21) +
        txt(280, 198, fmt(100 + a), gold, 21) +
        txt(52, 136, '100', white, 23) +
        txt(497, 136, fmt(v), white, 21) +
        txt(280, 241, 'Cuối năm 1', muted)
      )
    case 16: {
      const tangent = series(121, (i) => -b * (i - 60) * 0.05)
      return compare(
        tangent.map((v, i) => v + (c * ((i - 60) * 5) ** 2) / 2e6),
        tangent,
        [
          'Hiệu chỉnh ' + pct(u),
          'Tiếp tuyến ' + pct(v),
          '−300 bp',
          '+300 bp',
          'Dịch chuyển lợi suất  ' + a + ' bp',
        ],
        Math.round((a + 300) / 5),
      )
    }
    case 17:
      return waterfall(['Doanh thu', 'Biến phí', 'Định phí', 'EBIT'], [a, (-a * b) / 100, -c])
    case 18: {
      const ratio = (100 + a) / (100 + b)
      const flows = series(30, (i) => (c / (1 + b / 100)) * ratio ** i)
      const max = Math.max(...flows)
      const pv30 = flows.reduce((s, x) => s + x, 0)
      return (
        left(22, 'Hiện giá từng cổ tức · nghìn') +
        right(22, 'Năm 1 → 30', jade) +
        many(30, (i) => bar(27 + i * 17, 144 - (flows[i] / max) * 101, 12, (flows[i] / max) * 101, jade, 2)) +
        (u === null
          ? txt(280, 208, 'k ≤ g  ·  Không có tổng hữu hạn', red, 20)
          : bar(27, 179, 505, 17, gold) +
            bar(27, 179, (505 * pv30) / u, 17, jade) +
            left(232, '30 năm đầu ' + pct((100 * pv30) / u), jade) +
            right(232, 'Sau đó ' + pct(100 - (100 * pv30) / u), gold))
      )
    }
    case 19:
      return (
        flow(134, 132, 212, 132) +
        flow(348, 132, 426, 132) +
        many(3, (i) => {
          const x = 96 + 184 * i,
            r = 41 + Math.min(24, Math.abs([a, v, u][i]))
          return (
            `<circle cx="${x}" cy="132" r="${r}" fill="#214843" stroke="${[gold, jade, white][i]}" stroke-width="5" stroke-dasharray="5 4" transform="rotate(${[a, b * 36, c * 36][i]} ${x} 132)"/>` +
            txt(x, 138, pct([a, v, u][i]), white, 18) +
            txt(x, 226, ['Biên ròng', 'ROA', 'ROE'][i], muted)
          )
        }) +
        txt(186, 60, '× ' + fmt(b), gold, 19) +
        txt(375, 60, '× ' + fmt(c), gold, 19)
      )
    case 20: {
      const x = (t) => 32 + (496 * t) / 200,
        y = (t) => 172 - (t * 120) / (200 - b)
      return (
        left(24, 'Lãi / lỗ trên một đơn vị') +
        right(24, 'S = ' + a, pos(u)) +
        bar(32, 172, x(v) - 32, y(-c) - 172, '#593e35', 0) +
        `<polygon points="${x(v)},172 528,172 528,${y(200 - v)}" fill="#275749"/>` +
        line(30, 172, 530, 172, muted) +
        line(x(b), 56, x(b), 217, muted, 1, '3 4') +
        path(
          [
            [32, y(-c)],
            [x(b), y(-c)],
            [x(v), 172],
          ],
          red,
        ) +
        path(
          [
            [x(v), 172],
            [528, y(200 - v)],
          ],
          jade,
        ) +
        dot(x(v), 172, gold, 4) +
        dot(x(a), y(u), white, 7) +
        txt(280, 248, 'K = ' + b + '   ·   Hòa vốn ' + v + '   ·   Lãi ròng ' + fmt(u), white, 18)
      )
    }
    case 21: {
      const q = (100 + c - 80) / (b - 80)
      return (
        flow(160, 130, 374, 65) +
        flow(160, 130, 374, 195, gold) +
        block(98, 130, 'Call hôm nay', fmt(u), white) +
        block(458, 65, 'Giá lên ' + b, 'Trả ' + Math.max(0, b - a), jade) +
        block(458, 195, 'Giá xuống 80', 'Trả ' + Math.max(0, 80 - a), gold) +
        txt(258, 71, 'q ' + pct(q * 100), jade, 17) +
        txt(258, 198, '1−q ' + pct(100 - q * 100), gold, 17)
      )
    }
    case 22:
      return compare(
        series(25, (i) => 1000 * Math.exp(((b - c) * (24 - i)) / 1200)),
        Array(25).fill(1000),
        [
          'Hợp đồng ' + fmt(u),
          'Giao ngay 1.000',
          '24 tháng',
          'Đáo hạn',
          'Còn ' + a + ' tháng · Cơ sở S − F = ' + fmt(-v),
        ],
        24 - a,
        { zoom: true },
      )
    case 23:
      return ring(a * a, 'Phương sai loại bỏ', 'Phương sai còn lại', pct(100 - v), pct(v))
    case 24:
      return columns(['Quỹ gốc', 'Cùng rủi ro', 'Chuẩn'], [b, 10 + u, 10], [muted, jade, gold], '%')
    case 25:
      return waterfall(['Vốn đầu', 'Lãi sở tại', 'Tỷ giá', 'Quy đổi'], [100, b, ((100 + b) * a) / 100])
    case 26: {
      const y = (t) => 206 - t * 0.9
      return (
        left(25, 'NAV trước và sau phí') +
        right(25, 'Đỉnh ' + b, gold) +
        line(24, y(b), 536, y(b), gold, 2, '5 4') +
        [100, 100 + a, 98 + a, u]
          .map(
            (v, i) =>
              bar(55 + i * 128, y(v), 62, 206 - y(v), i === 3 ? jade : muted) +
              bar(56 + i * 128, y(v) - 26, 60, 22, '#122f2c') +
              txt(86 + i * 128, y(v) - 9, fmt(v), white) +
              txt(86 + i * 128, 236, ['Vốn đầu', 'Trước phí', 'Trừ quản lý', 'NAV cuối'][i], muted, 15),
          )
          .join('')
      )
    }
    case 27:
      return (
        matrix(400, a, 20, pos(b), base) +
        right(71, a + ' cược') +
        right(110, '√BR = ' + fmt(Math.sqrt(a)), gold) +
        right(149, 'IC × TC = ' + fmt(b * c), muted) +
        right(188, 'IR = ' + fmt(u), jade)
      )
    case 28: {
      const money = series(a + 1, (i) => b * 1.06 ** i),
        goal = series(a + 1, (i) => 1000 * (1 + c / 100) ** i)
      const difference = money[a] - goal[a]
      return compare(
        money,
        goal,
        [
          'Vốn ở 6% · ' + fmt(money[a]),
          'Đích · ' + fmt(goal[a]),
          'Năm 0',
          'Năm ' + a,
          (difference >= 0 ? 'Dư ' : 'Thiếu ') + fmt(Math.abs(difference)) + ' triệu',
        ],
        a,
      )
    }
  }
}
