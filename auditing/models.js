import { fmt, pad, minimum, upper, mus, invoices, opinion, opinions } from './audit.js'
const colors = ['#93d5ff', '#ffbe86', '#b6e8c6']
function bars(rows) {
  return rows
    .map(
      ([name, val, max, unit = ''], i) =>
        `<div class="barrow"><span>${name}</span><strong>${fmt(val)}${unit}</strong><div><i style="width:${Math.max(0, Math.min(100, (val / max) * 100))}%;background:${colors[i]}"></i></div></div>`,
    )
    .join('')
}
function sampling([n, t, c]) {
  const bound = upper(n, c),
    pass = bound <= t
  return [
    `<div class="dots">${Array.from({ length: 160 }, (_, i) => `<i class="${i < n ? 'picked' : ''}"></i>`).join('')}</div>
 ${bars([
   ['Cận trên khi không thấy lỗi', bound, Math.max(t, bound, 10), '%'],
   ['Tỷ lệ chịu đựng', t, Math.max(t, bound, 10), '%'],
 ])}`,
    `${pass ? 'Đạt' : 'Chưa đạt'} mức yêu cầu nếu mẫu không có lỗi. Cần ít nhất ${minimum(t, c)} lần thử. Nếu tỷ lệ sai thật là ${t}%, xác suất vẫn thấy 0 lỗi trong ${n} lần là ${fmt(100 * (1 - t / 100) ** n)}%.`,
  ]
}
function money([start, interval]) {
  const selected = mus(start, interval)
  return [
    `<div class="money">${invoices.map((v, i) => `<div class="${selected.some((s) => s.index === i) ? 'hit' : ''}" style="width:${v / 5}%">${String.fromCharCode(i + 65)}</div>`).join('')}
 ${selected.map((s) => `<i style="left:${s.point / 5}%"></i>`).join('')}</div>
 <div class="sumline">0 <span>Tổng sổ · 500 triệu</span>500</div>
 <div class="pills">${selected.map((s) => '<b>' + s.point + ' → ' + String.fromCharCode(s.index + 65) + '</b>').join('')}</div>`,
    `${selected.length} điểm tiền tệ rơi vào ${new Set(selected.map((s) => s.index)).size} hóa đơn. Mỗi đoạn có độ dài tỷ lệ với số tiền. Hóa đơn A đến H lần lượt có giá trị ${invoices.join(', ')} triệu. Một hóa đơn lớn có thể trúng nhiều lần.`,
  ]
}
function risk([ir, cr, ar]) {
  const dr = (ar * 10000) / ir / cr
  return [
    bars([
      ['Tiềm tàng × kiểm soát', (ir * cr) / 100, 100, '%'],
      ['Trần phát hiện trong mô hình', Math.min(dr, 100), 100, '%'],
      ['Rủi ro kiểm toán mục tiêu', ar, 100, '%'],
    ]),
    `DR = ${ar}% / (${ir}% × ${cr}%) ≈ ${fmt(dr)}%. ${dr > 100 ? 'Kết quả vượt 100% nên mô hình không cho giới hạn hữu ích.' : dr < 15 ? 'Ưu tiên bằng chứng độc lập và mở rộng thử nghiệm khi phù hợp.' : 'Thử tăng rủi ro kiểm soát và quan sát trần phát hiện giảm.'} Vẫn cần thủ tục cơ bản cho các khoản trọng yếu.`,
  ]
}
function material([base, rate, factor]) {
  const cap = (base * rate) / 100
  return [
    bars([
      ['Trọng yếu tổng thể', cap, 300],
      ['Trọng yếu thực hiện', (cap * factor) / 100, 300],
      ['Sai sót chưa sửa', 115, 300],
    ]),
    `Cơ sở ${fmt(base)} × ${fmt(rate)}% = ${fmt(cap)} triệu. ${cap <= 115 ? 'Sai sót 115 đã chạm hoặc vượt ngưỡng.' : 'Sai sót 115 thấp hơn ngưỡng. Vẫn phải xem bản chất và sai sót kỳ trước.'} Điều chỉnh hệ số thực hiện chỉ thay đổi cách lập kế hoạch.`,
  ]
}
function estimate([balance, low, spread]) {
  const high = low + spread,
    delta = balance < low ? low - balance : balance > high ? balance - high : 0
  return [
    `<div class="interval"><div style="left:${low / 1.6}%;width:${spread / 1.6}%"><b>${low}</b><b>${high}</b></div><i style="left:${balance / 1.6}%"><span>${balance}</span></i></div><div class="sumline">0 <span>Khoảng hợp lý · triệu đồng</span>160</div>`,
    delta
      ? `Mức ghi sổ ${balance} nằm ngoài khoảng. Dự phòng ${balance < low ? 'thiếu' : 'thừa'} ít nhất ${delta} triệu, tính tới cận gần nhất.`
      : 'Ước tính nằm trong khoảng. Vẫn phải xem thiên lệch có hệ thống và chất lượng thuyết minh.',
  ]
}
function expectation([price, capacity, recorded]) {
  const expected = (12 * 100 * price * capacity) / 100
  const gap = recorded - expected
  return [
    bars([
      ['Kỳ vọng độc lập', expected, 3600],
      ['Doanh thu sổ', recorded, 3600],
      ['Chênh tuyệt đối', Math.abs(gap), 3600],
    ]),
    `100 khoang × 12 tháng × ${fmt(price)} × ${capacity}% = ${fmt(expected)} triệu. Sổ ${gap > 0 ? 'cao hơn' : gap < 0 ? 'thấp hơn' : 'khớp'}${gap ? ' ' + fmt(Math.abs(gap)) + ' triệu' : ''}. ${Math.abs(gap) > 80 ? 'Vượt ngưỡng điều tra 80, cần tìm bằng chứng giải thích.' : 'Trong ngưỡng 80 theo giả định, xem xét thêm yếu tố định tính.'}`,
  ]
}
function liquidity([cash, monthly, loan]) {
  const values = Array.from({ length: 12 }, (_, i) => cash - (i + 1) * monthly + (i >= 3 ? loan : 0))
  const gap = values.findIndex((v) => v < 0)
  const max = Math.max(...values.map(Math.abs), 1)
  return [
    `<div class="months">${values.map((v, i) => `<div><span>${i + 1}</span><i style="height:${(Math.abs(v) * 43) / max}%;${v >= 0 ? 'bottom:50%' : 'top:50%;background:#ffbe86'}"></i></div>`).join('')}</div><div class="sumline">Tháng 1 <span>Tiền cuối tháng</span> Tháng 12</div>`,
    `Đầu kỳ ${cash}, mỗi tháng chi ròng ${monthly}, giải ngân ${loan} đầu tháng 4. ${gap >= 0 ? 'Thiếu lần đầu tháng ' + (gap + 1) + '. Khoảng thiếu lớn nhất ' + Math.abs(Math.min(...values)) + ' triệu.' : 'Không tháng nào âm theo kịch bản này.'} Cuối năm còn ${fmt(values[11])}. Kiểm tra vốn có về kịp trước khi thiếu tiền.`,
  ]
}
function margins([qty, count, unit]) {
  const delta = (qty - count) * unit
  return [
    bars([
      ['Theo sổ', qty, 150, ' kiện'],
      ['Đếm thuộc sở hữu', count, 150, ' kiện'],
      ['Chênh lệch', Math.abs(qty - count), 150, ' kiện'],
    ]),
    `(${qty} − ${count}) × ${unit} = ${delta} triệu. ${delta ? 'Tồn kho và lãi trước thuế đang ' + (delta > 0 ? 'cao' : 'thấp') + ' ' + Math.abs(delta) + ' triệu nếu đối ứng là giá vốn.' : 'Số lượng khớp, tiếp tục kiểm tra giá và chất lượng hàng.'}`,
  ]
}
const definitions = [
  [
    10,
    'Trọng yếu',
    'Tỷ lệ minh họa có thể thay đổi theo xét đoán. Đơn vị triệu đồng.',
    [
      ['Lợi nhuận chuẩn hóa', 500, 3000, 2000, 50],
      ['Tỷ lệ cơ sở (%)', 1, 10, 5, 0.5],
      ['Hệ số thực hiện (%)', 50, 90, 70],
    ],
    material,
  ],
  [
    11,
    'Rủi ro phát hiện',
    'Mô hình số để hiểu quan hệ nghịch. ISA không ấn định tỷ lệ.',
    [
      ['Tiềm tàng (%)', 20, 100, 80],
      ['Kiểm soát (%)', 20, 100, 70],
      ['Mục tiêu AR (%)', 1, 10, 5],
    ],
    risk,
  ],
  [
    16,
    'Cỡ mẫu',
    'Mỗi ô sáng là một lần kiểm tra không phát hiện sai lệch. Giả định nhị thức độc lập, cận trên một phía bằng 1 − (1 − mức tin cậy) mũ (1/n).',
    [
      ['Cỡ mẫu n', 15, 160, 60],
      ['Chịu đựng (%)', 1, 12, 4],
      ['Tin cậy (%)', 90, 99, 95],
    ],
    sampling,
  ],
  [
    17,
    'Chọn mẫu MUS',
    'Đặt điểm đầu, rồi bước đều theo khoảng chọn. Trong thực tế phải chọn điểm đầu ngẫu nhiên trong khoảng đầu tiên.',
    [
      ['Điểm bắt đầu', 1, 100, 28],
      ['Khoảng chọn', 100, 200, 100, 10],
    ],
    money,
  ],
  [
    18,
    'Kỳ vọng doanh thu',
    'So tổng sổ với doanh thu thuê tính từ giá hợp đồng và công suất thực. Đơn vị triệu đồng.',
    [
      ['Đơn giá tháng', 1, 3, 2, 0.1],
      ['Công suất (%)', 50, 100, 90],
      ['Doanh thu sổ', 1000, 3600, 2400, 20],
    ],
    expectation,
  ],
  [
    22,
    'Kiểm kê',
    'Mô phỏng sau khi đã xác định quyền sở hữu. Đơn giá tính bằng triệu đồng mỗi kiện.',
    [
      ['Số kiện trên sổ', 60, 150, 120],
      ['Số kiện kiểm đếm', 60, 150, 105],
      ['Đơn giá', 1, 10, 4],
    ],
    margins,
  ],
  [
    29,
    'Khoảng ước tính',
    'Giả định mọi điểm trong đoạn xanh đều có đủ bằng chứng. Vạch cam là mức đã ghi.',
    [
      ['Dự phòng đã ghi', 10, 150, 40],
      ['Cận dưới', 10, 90, 65],
      ['Độ rộng', 15, 60, 20],
    ],
    estimate,
  ],
  [
    34,
    'Thanh khoản',
    'Thay thời gian chịu đựng bằng cách thay số dư và khoản vay. Các số là triệu đồng.',
    [
      ['Tiền đầu kỳ', 100, 800, 350, 10],
      ['Chi ròng mỗi tháng', 10, 180, 120, 5],
      ['Vay đầu tháng 4', 0, 1500, 1100, 50],
    ],
    liquidity,
  ],
]
export const modelNames = [
  [7, 'Lần vết hai chiều'],
  [24, 'Đối chiếu ngân hàng'],
  ...definitions.map((d) => [d[0], d[1]]),
  [36, 'Ý kiến kiểm toán'],
]
export function mountModel(root, n) {
  if (n === 7) return trace(root)
  if (n === 24) return bank(root)
  if (n === 36) return decisionTree(root)
  const [, title, info, inputs, render] = definitions.find((d) => d[0] === n)
  let timer
  root.innerHTML = `<section class="blueprint"><div class="eyelabel">Mô phỏng · ${title}</div><div class="visual"></div></section>
 <section class="simcontrols"><p>${info}</p>${inputs.map(([label, min, max, v, step = 1]) => `<label>${label}<output></output><input aria-label="${label}" type="range" min="${min}" max="${max}" step="${step}" value="${v}"></label>`).join('')}
 <div class="line"><button class="primary play">Chạy mô phỏng</button><button class="outlined reset">Đặt lại</button></div></section><p class="takeaway"></p>`
  const sliders = [...root.querySelectorAll('input')]
  const play = root.querySelector('.play')
  const stop = () => {
    clearInterval(timer)
    timer = null
    play.textContent = 'Chạy mô phỏng'
  }
  const draw = () => {
    const v = sliders.map((s) => s.valueAsNumber)
    root.querySelectorAll('output').forEach((out, i) => (out.value = fmt(v[i])))
    const [image, caption] = render(v)
    root.querySelector('.visual').innerHTML = image
    root.querySelector('.takeaway').textContent = caption
  }
  root.querySelector('.reset').onclick = () => {
    stop()
    sliders.forEach((s) => (s.value = s.defaultValue))
    draw()
  }
  sliders.forEach(
    (s) =>
      (s.oninput = () => {
        stop()
        draw()
      }),
  )
  play.onclick = () => {
    if (timer) return stop()
    const s = sliders[0],
      start = performance.now()
    play.textContent = 'Tạm dừng'
    timer = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / 5600)
      s.value = Number(s.min) + t * (s.max - s.min)
      draw()
      if (t === 1) stop()
    }, 50)
  }
  draw()
  return stop
}
function decisionTree(root) {
  const settings = [0, 1, 0]
  const options = [
    ['Sai sót đã biết', 'Thiếu bằng chứng'],
    ['Không trọng yếu', 'Trọng yếu'],
    ['Giới hạn', 'Lan tỏa'],
  ]
  root.innerHTML = `<div class="blueprint"><div class="eyelabel">ISA 705 · Ma trận ý kiến</div><div class="matrix"></div></div><section class="simcontrols">${options.map((list, i) => `<b>${['Nguồn vấn đề', 'Mức ảnh hưởng', 'Phạm vi ảnh hưởng'][i]}</b><div class="line">${list.map((v, j) => `<button class="outlined" data-axis="${i}" data-setting="${j}">${v}</button>`).join('')}</div>`).join('')}</section><p class="takeaway"></p>`
  function draw() {
    const [unknown, material, wide] = settings
    const result = opinion(...settings)
    root.querySelectorAll('button').forEach((b) => {
      b.disabled = b.dataset.axis === '2' && !material
      b.setAttribute('aria-pressed', +b.dataset.setting === settings[b.dataset.axis])
    })
    root.querySelector('.matrix').innerHTML = opinions
      .map((name, i) => `<span class="${result === i ? 'active' : ''}">${name}</span>`)
      .join('')
    root.querySelector('.takeaway').textContent =
      opinions[result] +
      ' · ' +
      (!material
        ? 'Ảnh hưởng không trọng yếu theo giả định.'
        : (unknown ? 'Ảnh hưởng có thể có' : 'Ảnh hưởng đã xác định') +
          ' là trọng yếu' +
          (wide ? ' và lan tỏa.' : ' nhưng không lan tỏa.')) +
      ' Giả định không có vấn đề nào khác cần sửa đổi ý kiến.'
  }
  root.querySelectorAll('button').forEach(
    (b) =>
      (b.onclick = () => {
        settings[b.dataset.axis] = +b.dataset.setting
        draw()
      }),
  )
  draw()
}

// The two populations are deliberately incomplete in different directions.
function trace(root) {
  const data = [
    [
      [101, 80],
      [102, 60],
      [103, 34],
      [104, 120],
      [105, 70],
    ],
    [
      [104, 120],
      [101, 80],
      [105, 75],
      [107, 25],
      [102, 60],
    ],
  ]
  const names = ['Phiếu giao hàng', 'Sổ doanh thu']
  let chosen = [null, null]
  const found = new Set()
  root.innerHTML = `<div class="blueprint"><div class="eyelabel">Kiểm tra hai chiều · triệu đồng</div>
 <div class="trail">${data.map((rows, side) => `<div><b>${names[side]}</b>${rows.map(([code, value]) => `<button data-side="${side}" data-code="${code}"><span>#${code}</span><strong>${value}</strong></button>`).join('')}</div>`).join('')}<svg aria-hidden="true"></svg></div></div>
 <section class="simcontrols"><h3>Ba điểm bất thường</h3><p>Chọn một dòng bất kỳ. Mũi tên sẽ lần theo mã đơn sang bảng đối diện. Tìm một giao dịch thiếu, một giao dịch chưa có phiếu giao và một dòng lệch tiền.</p>
 <p>Giả định mỗi đơn có một lần giao nhận trong kỳ và hai bảng dùng cùng đơn giá, chưa thuế. Cần kiểm tra thêm trước khi kết luận.</p>
 <div class="traceProgress"></div><button class="outlined reset">Làm lại</button></section><p class="takeaway" role="status"></p>`
  const trail = root.querySelector('.trail')
  const svg = trail.querySelector('svg')
  const caption = root.querySelector('.takeaway')
  function draw() {
    const [side, code] = chosen
    root.querySelector('.traceProgress').textContent = 'Đã phát hiện ' + found.size + ' / 3'
    trail.querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-pressed', +b.dataset.code === code)
      b.classList.toggle('flagged', found.has(+b.dataset.code))
    })
    if (!code) {
      svg.innerHTML = ''
      caption.textContent =
        'Từ phiếu giao hàng sang sổ kiểm tra tính đầy đủ. Đảo chiều để kiểm tra phát sinh.'
      return
    }
    const source = trail.querySelector('[data-side="' + side + '"][data-code="' + code + '"]')
    const dest = trail.querySelector('[data-side="' + (1 - side) + '"][data-code="' + code + '"]')
    const start = source.offsetTop + source.offsetHeight / 2
    const end = dest ? dest.offsetTop + dest.offsetHeight / 2 : start
    const x = side === 0 ? 0 : svg.clientWidth,
      y = svg.clientWidth - x
    if (!dest) {
      svg.innerHTML = `<path class="flow" d="M${x} ${start}H${svg.clientWidth / 2}" stroke="#ffc484" stroke-width="2" /><text x="50%" y="${start + 6}" fill="#ffc484" text-anchor="middle" font-size="20">×</text>`
    } else
      svg.innerHTML = `<defs><marker id="head" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#ffc484"/></marker></defs><path class="flow" marker-end="url(#head)" d="M${x} ${start} C${(x + y) / 2} ${start} ${(x + y) / 2} ${end} ${y} ${end}" fill="none" stroke="#ffc484" stroke-width="2.3"/>`
    caption.textContent =
      (side === 0 ? 'Tracing · ' : 'Vouching · ') +
      ({
        103: 'Có phiếu 34 nhưng không thấy doanh thu. Kiểm tra bỏ sót và đúng kỳ.',
        107: 'Đã ghi 25 nhưng không có phiếu. Tìm xác nhận của khách và nghiệp vụ đảo sau kỳ.',
        105: 'Sổ ghi 75 trong khi phiếu ghi 70. So với đơn giá hợp đồng để xác định sai số 5.',
      }[code] || 'Khớp mã và số tiền. Kết quả này chưa chứng minh quyền thu tiền hay khả năng thu hồi.')
  }
  trail.querySelectorAll('button').forEach(
    (b) =>
      (b.onclick = () => {
        const side = +b.dataset.side,
          code = +b.dataset.code
        chosen = [side, code]
        if ([103, 105, 107].includes(code)) found.add(code)
        draw()
      }),
  )
  root.querySelector('.reset').onclick = () => {
    chosen = [null, null]
    found.clear()
    draw()
  }
  const observer = new ResizeObserver(draw)
  observer.observe(trail)
  draw()
  return () => observer.disconnect()
}
function bank(root) {
  const items = [
    ['Tiền gửi đang chuyển', 30, 1],
    ['Séc chưa trình', -12, 1],
    ['Ngân hàng thu phí', -3, 2],
    ['Khách chuyển tiền trực tiếp', 25, 2],
    ['Séc khách bị trả', -9, 2],
  ]
  root.innerHTML = `<div class="blueprint"><div class="eyelabel">Đối chiếu ngân hàng · triệu đồng</div><div class="visual"></div></div>
 <section class="simcontrols"><p>Sao kê 405, sổ tiền 410. Chọn phía cần điều chỉnh cho từng khoản. Ba dòng cuối chưa được ghi trên sổ.</p>${items.map(([name, v], i) => `<label class="recon">${name} (${v > 0 ? '+' : ''}${v})<select aria-label="${name}" data-row="${i}"><option>Chọn</option><option>Sao kê</option><option>Sổ</option></select></label>`).join('')}<button class="outlined reset">Làm lại</button></section><p class="takeaway" role="status"></p>`
  const fields = [...root.querySelectorAll('select')]
  function draw() {
    const totals = [0, 405, 410]
    let right = 0
    fields.forEach((s, i) => {
      totals[s.selectedIndex] += items[i][1]
      if (s.selectedIndex === items[i][2]) right++
    })
    root.querySelector('.visual').innerHTML = bars([
      ['Sao kê điều chỉnh', totals[1], 465],
      ['Sổ điều chỉnh', totals[2], 465],
      ['Chênh lệch tuyệt đối', Math.abs(totals[1] - totals[2]), 465],
    ])
    root.querySelector('.takeaway').textContent =
      right === 5
        ? 'Đúng cả 5 khoản. Sao kê 405 + 30 − 12 = 423. Sổ 410 − 3 + 25 − 9 = 423. Chỉ ghi sổ bổ sung ba khoản ngân hàng đã xử lý.'
        : 'Đã phân loại đúng ' +
          right +
          '/5. Khoản đã ghi sổ nhưng ngân hàng chưa xử lý là chênh lệch thời gian. Đừng ghi sổ lần hai.'
  }
  fields.forEach((s) => (s.onchange = draw))
  root.querySelector('.reset').onclick = () => {
    fields.forEach((s) => (s.selectedIndex = 0))
    draw()
  }
  draw()
}
