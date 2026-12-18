import { defaults, controls, month, periods, opening, replay, fmt, pad, passed } from './core.js'
import { street, setCrowd } from './street.js'
const cash = (n) => fmt(n / 1000)
function slider([key, name, unit, min, max, step], p) {
  return `<label class="dial"><span>${name} <output>${p[key]} ${unit}</output></span><input type="range" data-key="${key}" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${p[key]}"></label>`
}
function metric(label, value) {
  return `<div><span>${label}</span><strong>${value}</strong></div>`
}
function meters(r) {
  return (
    metric('Nhu cầu · ly', fmt(r.demand)) +
    metric('Đã bán · ly', fmt(r.sold)) +
    metric('Lãi · triệu', cash(r.profit))
  )
}
function inputs(root, p, draw) {
  root.querySelectorAll('[data-key]').forEach((s) => {
    const key = s.dataset.key,
      unit = controls.find((c) => c[0] === key)[2]
    function update() {
      p[key] = s.valueAsNumber
      s.parentElement.querySelector('output').value = fmt(p[key]) + ' ' + unit
    }
    update()
    s.oninput = () => {
      update()
      draw()
    }
  })
}
export function preview(root) {
  const p = { ...defaults }
  root.innerHTML = `${street()}<div class="quick"><div class="kpis"></div>${slider(controls[0], p)}<div class="line between"><small>Tháng 1 · Công suất 3.800 ly</small><button type="button" class="scan">Thử dải giá</button></div></div>`
  const s = root.querySelector('input')
  const button = root.querySelector('button')
  let timer
  function stop() {
    clearInterval(timer)
    timer = null
    button.textContent = 'Thử dải giá'
  }
  inputs(root, p, draw)
  function draw() {
    const r = month(opening, p)
    setCrowd(root, r.demand)
    root.querySelector('.kpis').innerHTML = meters(r)
  }
  s.addEventListener('input', (e) => {
    if (e.isTrusted) stop()
  })
  button.onclick = () => {
    if (timer) return stop()
    const start = performance.now()
    button.textContent = 'Tạm dừng'
    timer = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / 5500)
      s.value = 30 + 35 * t
      s.oninput()
      if (t === 1) stop()
    }, 60)
  }
  draw()
  return stop
}

function account(state, r) {
  const { plan: p, sold, revenue, receipts, profit, overhead, next, wasted } = r
  return `<details class="calc"><summary>Từ số ly đến lợi nhuận và tiền mặt</summary>
 <p>Đơn vị triệu đồng, trừ số ly và điểm. Số hiển thị làm tròn tới hai chữ số thập phân.</p>
 <table><tbody>${[
   ['Doanh thu · ' + fmt(sold) + ' ly × ' + p.price + ' nghìn', revenue],
   ['Giá vốn đã bán', -sold * 15],
   ['Hao hụt · ' + wasted + ' ly', -wasted * 15],
   ['Mặt bằng và chi phí cố định', -36000],
   ['Lương · ' + p.staff + ' người', -9000 * p.staff],
   ['Quảng cáo và đào tạo', -1000 * (p.ad + p.train)],
   ['Bảo trì', -periods[state.month][3]],
   ['Lợi nhuận hoạt động', profit],
   ['Tiền đầu tháng', state.cash],
   ['Thu nợ cũ và 75% doanh thu mới', receipts],
   ['Chi mua nguyên liệu', -p.buy * 15],
   ['Chi hoạt động ngoài nguyên liệu', -overhead],
   ['Tiền cuối tháng', next.cash],
 ]
   .map(([name, value]) => `<tr><td>${name}</td><td>${cash(value)}</td></tr>`)
   .join('')}</tbody></table>
 <p>Khách còn nợ ${cash(next.receivable)} triệu. Kho còn ${fmt(next.stock)} suất nguyên liệu, trị giá ${cash(15 * next.stock)} triệu. Tồn kho và phải thu đều làm tiền bị giữ lại.</p></details>`
}
function timeline(history) {
  const points = history.map((r, i) => [r.profit, r.next.cash - (history[i - 1]?.next.cash ?? opening.cash)])
  const hi = Math.max(10000, ...points.flat()),
    lo = Math.min(0, ...points.flat())
  const y = (v) => 20 + ((hi - v) / (hi - lo)) * 145
  const x = (i) => 66 + 75 * i
  return `<div class="journey"><div class="plot"><div class="eyeline">Từng tháng · triệu đồng</div>
 <div class="legendval"><div>Lợi nhuận</div><div>Thay đổi tiền mặt</div></div>
 <svg viewBox="0 0 490 207" role="img" aria-label="So sánh lãi và biến động tiền mặt trong các tháng đã chốt">
 <path d="M10 ${y(0)}H480" stroke="white" opacity=".6"/>
 ${periods.map((_, i) => `<text text-anchor="middle" x="${x(i)}" y="199" fill="#ffefe3">T${i + 1}</text>`).join('')}
 ${points.map((pair, i) => pair.map((v, j) => `<rect x="${x(i) - 25 + j * 27}" y="${Math.min(y(v), y(0))}" width="23" height="${Math.abs(y(v) - y(0))}" rx="2" fill="${j ? '#90e5de' : '#ffd19d'}"><title>Tháng ${i + 1} · ${cash(v)} triệu</title></rect>`).join('')).join('')}
 </svg></div><div class="walk"><div class="line">${history.map((_, i) => `<button class="outlined" data-period="${i}">T${i + 1}</button>`).join('')}</div>
 <p class="whyCash"></p></div></div>`
}
function bindTimeline(root, history) {
  function select(i) {
    const r = history[i],
      prior = history[i - 1]?.next || opening
    const change = r.next.cash - prior.cash
    const deltaAR = r.next.receivable - prior.receivable
    const deltaStock = (r.next.stock - prior.stock) * 15
    const describe = (v, label) =>
      label + (v === 0 ? ' không đổi' : (v < 0 ? ' giảm ' : ' tăng ') + cash(Math.abs(v)) + ' triệu')
    root
      .querySelectorAll('[data-period]')
      .forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.period) === i))
    root
      .querySelectorAll('.journey rect')
      .forEach((bar, j) => (bar.style.opacity = Math.floor(j / 2) === i ? 1 : 0.5))
    root.querySelector('.whyCash').innerHTML =
      `<b>Tháng ${i + 1} · ${r.profit < 0 ? 'Lỗ' : 'Lãi'} ${cash(Math.abs(r.profit))} triệu</b><br>${describe(change, 'Tiền mặt')}. ${describe(deltaAR, 'Phải thu')}, ${describe(deltaStock, 'tồn kho')}.<br>Biến động tiền bằng lãi trừ phần tăng phải thu và phần tăng tồn kho.`
  }
  root.querySelectorAll('[data-period]').forEach((b) => (b.onclick = () => select(Number(b.dataset.period))))
  select(history.length - 1)
}

function historyView(history) {
  if (!history.length) return ''
  return `<div class="past"><h2>Sổ điều hành</h2>${timeline(history)}<p>Chọn một tháng để xem quyết định và đối chiếu số tiền.</p>
 ${history.map((r, i) => `<details class="log"><summary><b>Tháng ${i + 1}</b><span>Lãi ${cash(r.profit)}</span><span>Tiền ${cash(r.next.cash)}</span><span>${r.next.reputation} điểm</span></summary><p>${controls.map(([key, name, unit]) => name + ' ' + fmt(r.plan[key]) + ' ' + unit).join(' · ')}</p>${account(i === 0 ? opening : history[i - 1].next, r)}</details>`).join('')}</div>`
}
const key = 'business-moc-v1'
export function mountShop(root) {
  let history = [],
    previous = null,
    plan = { ...defaults }
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (saved) {
      history = replay(saved.plans)
      previous = saved.previous
      plan = { ...(history.at(-1)?.plan || defaults) }
    }
  } catch {}
  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify({ plans: history.map((h) => h.plan), previous }))
    } catch {}
  }
  const $ = (s) => root.querySelector(s)
  function render() {
    const state = history.at(-1)?.next || opening
    const over = state.month === 6 || state.cash < 0
    const [event, brief, season] = periods[state.month] || []
    const ok = passed(state)
    const final = over
      ? `<section class="final"><div class="tag">Kết quả · ${state.month} tháng</div>
   <h2>${state.cash < 0 ? 'Quán hết tiền mặt' : ok ? 'Bạn đã đạt cả ba mục tiêu' : 'Hết mùa kinh doanh'}</h2>
   <div class="kpis">${metric('Lãi lũy kế · triệu', cash(state.total))}${metric('Tiền thấp nhất · triệu', cash(state.lowest))}${metric('Uy tín', state.reputation + '/100')}</div>
   <p>${state.total >= 240000 ? 'Lợi nhuận đạt mục tiêu.' : 'Xem lại giá bán, chi nhân sự và nguyên liệu hủy.'} ${state.lowest >= 30000 ? 'Quỹ dự phòng được bảo toàn.' : 'Thử nhập sát nhu cầu và theo dõi tiền thu trễ.'} ${state.reputation >= 90 ? 'Uy tín đủ cao.' : 'Đối chiếu nhu cầu với nhân sự và nguyên liệu ở các tháng cao điểm.'}</p>
   ${previous ? `<p>Lượt trước · ${previous.month} tháng · Lãi ${cash(previous.total)} triệu · Uy tín ${previous.reputation}/100</p>` : ''}</section>`
      : ''
    root.innerHTML = `<div class="monthrow"><div class="steps">${periods.map((_, i) => `<span class="${i < state.month ? 'complete' : !over && i === state.month ? 'now' : ''}">T${i + 1}</span>`).join('')}</div>
  <div class="line"><button class="outlined undo" ${history.length ? '' : 'disabled'}>Lùi một tháng</button><button class="restart outlined">Chơi lại</button></div></div>
  ${
    over
      ? final
      : `<div class="businesssim">
  <section class="console">
   <div class="eyeline">Tháng ${pad(state.month + 1)} · ${event}</div>
   ${street()}<div class="quick"><div class="kpis"></div><div class="flow"></div><div class="bottleneck"></div></div>
  </section>
  <section class="levers">
   <p>${brief} Hệ số mùa vụ × ${fmt(season)}.</p>
   ${controls.map((c) => slider(c, plan)).join('')}
   <div class="line"><button class="primary commit">Chốt tháng ${state.month + 1} →</button><button class="outlined reset">Đặt lại</button></div>
  </section>
  </div>
  <div class="summarystrip"></div><div id="cashflow"></div>`
  }
  <details class="rules"><summary>Giả định và công thức mô phỏng</summary>
  <p>Đây là mô hình học tập có kết quả xác định. Đầu tháng 1 có 100 triệu tiền, 400 suất nguyên liệu đã trả, không có phải thu và uy tín 90. Mỗi suất đủ pha một ly. Đơn vị giá bán là nghìn đồng.</p>
  <p>Nhu cầu = [3.500 × (45 / giá) mũ 1,9 + 205 × căn ngân sách quảng cáo] × mùa vụ × uy tín đầu tháng / 90, làm tròn đến ly. Hệ số sáu tháng lần lượt là 1 · 0,82 · 1,22 · 0,97 · 0,9 · 1,35. Tháng 4 chi thêm 9 triệu bảo trì.</p>
  <p>Mỗi người phục vụ 950 ly/tháng. Mỗi triệu đào tạo tăng năng suất cả quy trình thêm 10 ly/người từ tháng sau, tối đa tăng 200 ly/người. Không tốn phí thay đổi số người. Uy tín mới bằng 60% điểm cũ cộng 40% tỷ lệ đáp ứng tính trên thang 100, làm tròn và chặn trong 50–100.</p>
  <p>Số bán bằng mức thấp nhất giữa cầu, công suất và nguyên liệu. Mỗi suất giá 15 nghìn trả ngay, hủy 15% phần dư làm tròn đến suất. Tiền lương 9 triệu/người, chi cố định 36 triệu/tháng. Thu ngay 75% doanh thu, thu hết nợ cũ tháng sau. Không xét thuế, lãi và khấu hao. Quán dừng nếu tiền cuối tháng âm. Chỉ kiểm tra thanh khoản ở cuối mỗi tháng.</p></details>
  ${historyView(history)}`
    if (history.length) bindTimeline(root, history)
    $('.undo').onclick = () => {
      plan = { ...history.pop().plan }
      persist()
      render()
    }
    $('.restart').onclick = (e) => {
      if (!e.target.dataset.sure) {
        e.target.dataset.sure = '1'
        e.target.textContent = 'Xác nhận chơi lại'
        return
      }
      if (over) previous = state
      history = []
      plan = { ...defaults }
      persist()
      render()
    }
    if (over) return
    function draw() {
      const r = month(state, plan),
        next = r.next
      setCrowd(root, r.demand)
      $('.kpis').innerHTML = meters(r)
      const peak = Math.max(r.demand, r.capacity, r.supply)
      $('.flow').innerHTML = [
        ['Nhu cầu', r.demand],
        ['Công suất', r.capacity],
        ['Nguyên liệu', r.supply],
      ]
        .map(
          ([label, v]) =>
            `<div><span>${label}</span><i><b style="width:${(100 * v) / peak}%"></b></i><strong>${fmt(v)}</strong></div>`,
        )
        .join('')
      $('.bottleneck').textContent =
        'Giới hạn bởi ' +
        r.constraint.toLowerCase() +
        ' · ' +
        fmt(r.demand - r.sold) +
        ' lượt chưa phục vụ · ' +
        r.wasted +
        ' suất hủy'
      $('.summarystrip').innerHTML =
        metric('Tiền cuối · triệu', cash(next.cash)) +
        metric('Lãi lũy kế · triệu', cash(next.total)) +
        metric('Uy tín', next.reputation + '/100') +
        metric('Kho còn · suất', fmt(next.stock))
      $('.summarystrip').classList.toggle('warning', next.cash < 30000)
      const wasOpen = $('#cashflow details')?.open
      $('#cashflow').innerHTML = account(state, r)
      if (wasOpen) $('#cashflow details').open = true
      $('.commit').textContent =
        next.cash < 0 ? 'Chốt và dừng vì thiếu tiền' : 'Chốt tháng ' + next.month + ' →'
    }
    inputs(root, plan, draw)
    $('.commit').onclick = () => {
      history.push(month(state, plan))
      persist()
      render()
      root.scrollIntoView()
    }
    $('.reset').onclick = () => {
      plan = { ...defaults }
      render()
    }
    draw()
  }
  render()
}
