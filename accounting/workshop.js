import { accounts, events, snapshot } from './ledger.js'
const total = events.length
const num = (i) => String(i).padStart(2, '0')
const delta = (v) => (v === 0 ? '—' : v > 0 ? '+' + v : v)
function entry(lines) {
  return `<div class="entry">${[1, -1]
    .map(
      (sign, i) =>
        `<div><b>${i ? 'Có' : 'Nợ'}</b>${Object.entries(lines)
          .filter(([, v]) => sign * v > 0)
          .map(
            ([key, v]) =>
              `<div class="posting"><span>${accounts[key][0]}</span><strong>${Math.abs(v)}</strong></div>`,
          )
          .join('')}</div>`,
    )
    .join('')}</div>`
}
function equation(step) {
  const now = snapshot(step),
    last = snapshot(Math.max(0, step - 1))
  return `<div class="equation">${['assets', 'liabilities', 'equity']
    .map(
      (key, i) => `
    ${i ? '<span>' + (i === 1 ? '=' : '+') + '</span>' : ''}<div><small>${['Tài sản', 'Nợ phải trả', 'Vốn chủ'][i]}</small><div class="amt">${now[key]} <em>${delta(now[key] - last[key])}</em></div></div>`,
    )
    .join('')}</div>
  <div class="track" ${now.assets ? '' : 'style=background:var(--line)'}><div style="width:${now.assets ? (100 * now.liabilities) / now.assets : 0}%"></div></div>
  <div class="legend"><span>Nợ phải trả</span><span>Vốn chủ</span></div>`
}

function accountOptions(selected = '') {
  return Object.entries(accounts)
    .map(([k, [label]]) => `<option value="${k}" ${selected === k ? 'selected' : ''}>${label}</option>`)
    .join('')
}

function table(rows, head = ['Khoản mục', 'Triệu đồng']) {
  return `<table><thead><tr>${head.map((h) => '<th>' + h + '</th>').join('')}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((value) => '<td>' + value + '</td>').join('')}</tr>`).join('')}</tbody></table>`
}
function drill(id, label = accounts[id][0]) {
  return `<button class="drill" data-ledger="${id}">${label}</button>`
}

function bridge(profit, b) {
  const parts = [
    ['dep', -b.dep, 'Khấu hao'],
    ['ar', -b.ar, 'Phải thu'],
    ['stock', -b.stock, 'Hàng hóa'],
    ['prepaid', -b.prepaid, 'Trả trước'],
    ['ap', -b.ap, 'Nợ người bán'],
    ['payroll', -b.payroll, 'Nợ lương'],
    ['advance', -b.advance, 'Khách ứng'],
  ]
  const running = [profit]
  for (const [, amount] of parts) running.push(running.at(-1) + amount)
  const low = Math.min(0, ...running)
  const range = Math.max(1, ...running) - low
  const pct = (v) => (100 * (v - low)) / range
  const rows = [['', profit, 'Lãi ròng'], ...parts, ['', running.at(-1), 'CFO']]
  return `<div class="bridge">${rows
    .map(([id, v, label], i) => {
      const base = id ? running[i - 1] : 0
      return `<div>${id ? drill(id, label) : '<strong>' + label + '</strong>'}
      <div class="scale"><i style="left:${pct(0)}%"></i><b class="${id ? (v < 0 ? 'outflow' : 'inflow') : ''}" style="left:${pct(Math.min(base, base + v))}%;width:${(100 * Math.abs(v)) / range}%;animation-delay:${i * 65}ms"></b></div>
      <span>${id && v > 0 ? '+' : ''}${v}</span></div>`
    })
    .join(
      '',
    )}</div><small>Mỗi thanh bắt đầu ở kết quả của dòng trước. Thanh cuối tính từ 0. Chọn tên khoản điều chỉnh để xem bút toán.</small>`
}

function statement(step, view, key) {
  const { balances: b, flows: f, assets, liabilities, equity, sales, expenses, profit } = snapshot(step)
  const entries = events.slice(0, step)
  const signed = (v) => [v > 0 ? v : '', v < 0 ? -v : '']
  const accountRows = (kind) =>
    Object.entries(accounts)
      .filter(([, a]) => a[1] === kind)
      .map(([id, [label]]) => [drill(id, label), kind === 'asset' ? b[id] : -b[id]])
  if (view === 'ledger') {
    const rows = entries.flatMap(([date, title, , , lines], index) =>
      lines[key] === undefined
        ? []
        : [
            [
              `<button class="drill" data-event="${index + 1}">${date} · ${title}</button>`,
              ...signed(lines[key]),
            ],
          ],
    )
    const debit = rows.reduce((s, r) => s + Number(r[1]), 0)
    return `<label>Tài khoản <select id="account">${accountOptions(key)}</select></label>
     <div class="tee"><strong>${accounts[key][0]}</strong><div><span>Nợ · ${debit}</span><span>Có · ${debit - b[key]}</span></div></div>
     ${table([...rows, ['Số dư', ...signed(b[key])]], ['Nghiệp vụ', 'Nợ', 'Có'])}`
  }
  if (view === 'trial') {
    const rows = Object.entries(b)
      .filter(([, v]) => v !== 0)
      .map(([k, v]) => [drill(k), ...signed(v)])
    return table(
      [...rows, ['Cộng', ...[1, 2].map((i) => rows.reduce((s, r) => s + Number(r[i]), 0))]],
      ['Số dư cuối bước', 'Nợ', 'Có'],
    )
  }
  if (view === 'income') {
    const pre = snapshot(Math.min(step, total - 1)).balances
    return table([
      [drill('revenue'), sales],
      [drill('cost'), -pre.cost],
      ['Lợi nhuận gộp', sales - pre.cost],
      [drill('rent'), -pre.rent],
      [drill('wage'), -pre.wage],
      [drill('wear'), -pre.wear],
      ['Tổng chi phí gồm giá vốn', expenses],
      ['Lãi ròng', profit],
    ])
  }
  if (view === 'capital')
    return table([
      ['Vốn đầu kỳ', 0],
      ['Chủ góp vốn', -b.capital],
      ['Lãi kỳ này', profit],
      ['Phân phối', 0],
      ['Vốn cuối bước', equity],
    ])
  if (view === 'cash')
    return (
      table([
        ['Kinh doanh', f.op],
        ['Đầu tư', f.inv],
        ['Tài trợ', f.fin],
        ['Tiền cuối bước', b.cash],
      ]) +
      '<h3>Từ lãi ròng đến tiền kinh doanh</h3>' +
      bridge(profit, b)
    )
  return table([
    ...accountRows('asset'),
    ['Tổng tài sản', assets],
    ...accountRows('liability'),
    ['Tổng nợ', liabilities],
    [drill('capital'), -b.capital],
    ['Lãi giữ lại, gồm kết quả chưa khóa', profit],
    ['Nợ và vốn chủ', liabilities + equity],
  ])
}

export function mountWorkshop(root, mini = false) {
  let step = mini ? 8 : 1,
    timer,
    view = 'ledger',
    key = 'cash',
    practice = false,
    show = false
  const $ = (s) => root.querySelector(s)
  const reportNames = {
    ledger: 'Sổ chữ T',
    trial: 'Cân đối thử',
    balance: 'Tài sản và nguồn vốn',
    income: 'Kết quả kinh doanh',
    capital: 'Biến động vốn chủ',
    cash: 'Dòng tiền',
  }
  root.innerHTML = `<div class="journal">
 <section class="board">
 <div class="line between"><div class="tag"><i></i> Cửa hàng Mộc</div><span class="unit">Đơn vị · triệu đồng</span></div>
 <div class="event"></div>
 <div class="entries"></div>
 <div class="eq"></div>
 <div class="transport"><button class="prev" aria-label="Bước trước">‹</button><button class="auto"></button><input type="range" aria-label="Bước trong kỳ" min="1" max="${total}"><output></output><button class="after" aria-label="Bước sau">›</button></div>
 </section>
 ${
   mini
     ? ''
     : `<section class="training">
 <div class="modes"><button>Quan sát</button><button>Tự ghi sổ</button></div>
 <div id="practice"></div>
 </section>`
 }</div>
 ${
   mini
     ? ''
     : `<section class="reports"><div class="line between"><h2>Sổ cái và báo cáo</h2><div class="line"><small id="cutoff"></small><button class="outlined endperiod">Xem cuối kỳ</button></div></div>
 <div class="tabs">${Object.entries(reportNames)
   .map(([v, t]) => '<button data-view="' + v + '">' + t + '</button>')
   .join('')}</div>
 <div class="sheet"></div>
 <small>Số liệu lũy kế từ đầu tháng, đơn vị triệu đồng. Để tập trung vào ghi kép, giả định không thuế, không lãi vay trong tháng, không có số dư đầu kỳ. Hai bước bán và xuất kho cùng ngày tạo một giao dịch hoàn chỉnh.</small></section>`
 }`
  const play = $('.auto')
  function stop() {
    clearInterval(timer)
    timer = null
    play.dataset.playing = false
    play.textContent = step === total ? 'Phát lại' : 'Phát'
  }
  const cutoff = () => step - (practice && !show ? 1 : 0)
  function report() {
    if (mini) return
    $('#cutoff').textContent = 'Đến bước ' + num(cutoff()) + ' / ' + total
    root
      .querySelectorAll('[data-view]')
      .forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === view))
    $('.sheet').innerHTML = statement(cutoff(), view, key)
    if ($('#account'))
      $('#account').onchange = (e) => {
        key = e.target.value
        report()
      }
  }
  if (!mini) {
    $('.endperiod').onclick = () => {
      practice = false
      go(total)
    }
    $('.sheet').onclick = (e) => {
      const { ledger, event } = e.target.dataset
      if (ledger) {
        stop()
        key = ledger
        view = 'ledger'
        report()
        $('.reports').scrollIntoView()
      } else if (event) {
        practice = false
        go(Number(event))
        $('.journal').scrollIntoView()
      }
    }
  }
  function draw() {
    const [date, title, description, why, lines] = events[step - 1]
    const hidden = practice && !show
    $('.event').innerHTML = `<h3>${date} · ${title}</h3><p>${description}</p>`
    $('.entries').innerHTML = hidden
      ? '<p class="waiting">Bút toán sẽ hiện khi bạn ghi đúng hoặc xem lời giải.</p>'
      : entry(lines)
    $('.eq').innerHTML = equation(cutoff())
    $('.transport input').value = step
    $('.transport output').value = num(step) + ' / ' + total
    $('.prev').disabled = step === 1
    $('.after').disabled = step === total
    play.hidden = practice
    if (!timer) stop()
    if (mini) return
    root.querySelectorAll('.modes button').forEach((b, i) => b.setAttribute('aria-pressed', !!i === practice))
    if (hidden) {
      $('#practice').innerHTML = `<h3>Chọn tài khoản và số tiền</h3>
       <p>Ghi bút toán cho bước ${num(step)}. Sổ đang dừng ngay trước nghiệp vụ này.</p>
       <form>${Object.values(lines)
         .map(
           (v, i) => `<div class="edit"><span>${v > 0 ? 'Nợ' : 'Có'}</span>
       <select required aria-label="Tài khoản dòng ${i + 1}"><option value="">Chọn tài khoản</option>${accountOptions()}</select>
       <input type="number" required min="0.01" step=".01" aria-label="Số tiền dòng ${i + 1}" placeholder="Số tiền" data-sign="${Math.sign(v)}"></div>`,
         )
         .join('')}
       <p class="response" role="status"></p>
       <button class="primary">Kiểm tra và ghi sổ</button>
       <button type="button" class="answer">Xem lời giải</button>
       </form>`
      $('form').onsubmit = (e) => {
        e.preventDefault()
        const draft = {}
        root.querySelectorAll('.edit').forEach((row) => {
          const amount = row.querySelector('input'),
            k = row.querySelector('select').value
          draft[k] = (draft[k] || 0) + amount.valueAsNumber * Number(amount.dataset.sign)
        })
        if (Math.abs(Object.values(draft).reduce((a, b) => a + b, 0)) > 0.001) {
          $('.response').textContent = 'Hai bên chưa cân. So tổng các dòng Nợ và Có trước.'
        } else if (!Object.entries(lines).every(([k, v]) => draft[k] === v)) {
          $('.response').textContent =
            'Đã cân nhưng sai tài khoản hoặc số tiền. Xem lại quyền và nghĩa vụ thay đổi trong bước này.'
        } else {
          show = true
          draw()
          $('#practice h3').textContent = '✓ Chính xác · Đã ghi sổ'
        }
      }
      $('.answer').onclick = () => {
        show = true
        draw()
      }
    } else {
      $('#practice').innerHTML = `<h3>${practice ? 'Lời giải' : 'Đọc bút toán'}</h3><p>${why}</p>
     <div class="impact">${[
       ['cash', 'Tiền'],
       ['profit', 'Lãi ròng'],
     ]
       .map(([k, title]) => {
         const before = snapshot(step - 1),
           after = snapshot(step)
         const value = (s) => (k === 'cash' ? s.balances.cash : s.profit)
         return `<div>${title}<strong>${value(before)} → ${value(after)}</strong></div>`
       })
       .join('')}</div>
     <button class="primary advance">${step === total ? 'Làm lại từ đầu' : 'Nghiệp vụ tiếp theo →'}</button>
     ${practice ? '<button class="answer">Thử lại bước này</button>' : ''}`
      $('.advance').onclick = () => go(step === total ? 1 : step + 1)
      if ($('.answer')) $('.answer').onclick = () => go(step)
    }
    report()
  }
  function go(n) {
    stop()
    step = n
    show = false
    draw()
  }
  $('.prev').onclick = () => go(step - 1)
  $('.after').onclick = () => go(step + 1)
  $('.transport input').oninput = (e) => go(e.target.valueAsNumber)
  play.onclick = () => {
    if (timer) return stop()
    if (step === total) step = 1
    else step++
    play.dataset.playing = true
    play.textContent = 'Dừng'
    timer = setInterval(() => {
      step++
      if (step === total) stop()
      draw()
    }, 4600)
    if (step === total) stop()
    draw()
  }
  root.querySelectorAll('[data-view]').forEach(
    (b) =>
      (b.onclick = () => {
        view = b.dataset.view
        report()
      }),
  )
  root.querySelectorAll('.modes button').forEach(
    (b, i) =>
      (b.onclick = () => {
        practice = i === 1
        go(step)
      }),
  )
  draw()
  return stop
}
