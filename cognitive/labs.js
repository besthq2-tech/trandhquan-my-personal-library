import { questions } from './lessons'

function shuffle(values) {
  const a = [...values]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function median(times) {
  if (!times.length) return null
  const sorted = [...times].sort((a, b) => a - b)
  const m = (times.length - 1) / 2
  return Math.round((sorted[Math.floor(m)] + sorted[Math.ceil(m)]) / 2)
}
const ms = (n) => (n === null ? '—' : n + ' ms')
const random = (n) => Math.floor(Math.random() * n)
const progress = (i, total) =>
  `<div class="progress"><progress value="${i}" max="${total}"></progress>${i} / ${total}</div>`

// Each timed stimulus starts on a frame, after a gap to discourage double taps.
function trialClock(signal) {
  let start = null
  document.addEventListener(
    'visibilitychange',
    () => {
      start = null
    },
    { signal },
  )
  return {
    show(draw, delay = 300) {
      start = null
      setTimeout(
        () =>
          requestAnimationFrame(() => {
            if (signal.aborted) return
            draw()
            if (!document.hidden) start = performance.now()
          }),
        delay,
      )
    },
    time() {
      return start === null ? null : performance.now() - start
    },
  }
}

export function stroop(el, signal) {
  const colors = ['Đỏ', 'Xanh', 'Vàng', 'Tím']
  const sequence = shuffle(
    Array.from({ length: 12 }, (_, i) => {
      const ink = i % 4
      return { ink, word: i < 6 ? ink : (ink + 1 + random(3)) % 4 }
    }),
  )
  const results = []
  const clock = trialClock(signal)
  let index = -1
  el.innerHTML = `<p>Chọn <strong>màu mực</strong> của từ bên dưới, bỏ qua nghĩa của từ.</p>
    <div class="stimulus" aria-live="polite"><span class="c0">XANH</span></div>
    <div class="answers">${colors.map((color, i) => `<button data-n="${i}"><b class="c${i}"></b>${color}</button>`).join('')}</div>
    <div class="hint" role="status">Lượt làm quen · Bấm nút hoặc dùng phím 1–4</div>`
  const hint = el.querySelector('.hint')
  const stimulus = el.querySelector('.stimulus')
  const buttons = [...el.querySelectorAll('[data-n]')]
  function next() {
    index++
    if (index === sequence.length) return finish()
    buttons.forEach((b) => (b.disabled = true))
    stimulus.textContent = '+'
    const { ink, word } = sequence[index]
    hint.innerHTML = progress(index + 1, sequence.length)
    clock.show(() => {
      stimulus.innerHTML = `<span class="c${ink}">${colors[word].toUpperCase()}</span>`
      buttons.forEach((b) => (b.disabled = false))
    })
  }
  function choose(n) {
    if (index === -1) {
      if (n !== 0) {
        hint.textContent = 'Thử lại nhé. Chữ XANH được in bằng mực đỏ.'
        return
      }
      index = -2
      stimulus.innerHTML = '<strong>Chính xác!</strong>'
      el.querySelector('.answers').innerHTML = '<button class="primary">Bắt đầu 12 lượt →</button>'
      hint.textContent = 'Chọn nhanh và chính xác. Thời gian tính từ khi chữ hiện ra.'
      el.querySelector('.primary').onclick = () => {
        el.querySelector('.answers').replaceChildren(...buttons)
        index = -1
        next()
      }
      return
    }
    if (index < 0 || index >= sequence.length || buttons[n].disabled) return
    const { ink, word } = sequence[index]
    results.push({ match: ink === word, correct: n === ink, time: clock.time() })
    next()
  }
  buttons.forEach((b, i) => (b.onclick = () => choose(i)))
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return
      if (/^[1-4]$/.test(e.key)) choose(Number(e.key) - 1)
    },
    { signal },
  )

  function finish() {
    const stats = [true, false].map((match) => {
      const group = results.filter((r) => r.match === match && r.correct)
      return { count: group.length, time: median(group.filter((r) => r.time !== null).map((r) => r.time)) }
    })
    const diff = stats[1].time - stats[0].time
    el.innerHTML = `<h4>Thời gian trung vị · lượt đúng</h4>
      ${stats
        .map(
          (
            { time, count },
            i,
          ) => `<div class="row">${i ? 'Xung đột' : 'Trùng khớp'} · đúng ${count}/6 <b>${ms(time)}</b></div>
        <div class="meter"><div style="width:${(100 * time) / Math.max(1, ...stats.map((s) => s.time))}%"></div></div>`,
        )
        .join('')}
      <p>${
        stats.some((s) => s.time === null)
          ? 'Thiếu lượt đúng có tính giờ để so sánh.'
          : `Khi xung đột, bạn ${diff === 0 ? 'phản hồi nhanh bằng khi trùng khớp' : (diff > 0 ? 'chậm' : 'nhanh') + ' hơn <strong>' + ms(Math.abs(diff)) + '</strong>'}.`
      }
      Đây là mẫu nhỏ, dễ bị ảnh hưởng bởi luyện tập và thiết bị. Lượt chuyển tab bị loại khỏi phép tính thời gian.</p>
      <button class="primary">Thử lại</button>`
    el.querySelector('button').onclick = () => document.querySelector('#reset').click()
  }
}

export function search(el, signal) {
  const clock = trialClock(signal)
  const modes = ['Đặc trưng', 'Kết hợp']
  const groups = [8, 32].flatMap((size) => [0, 1].map((mode) => ({ size, mode })))
  const trials = shuffle([...groups, ...groups, ...groups])
  const results = []
  el.innerHTML = `<p>Tìm và bấm <strong>chữ T đỏ</strong> thật nhanh. Có 12 lượt xen kẽ hai chế độ, mỗi lượt chỉ có một đáp án đúng.</p>
    <div class="field sample"><span class="c0">T</span> L T L T L</div>
    <button class="primary">Bắt đầu tìm</button>`
  el.querySelector('button').onclick = next
  function next() {
    if (results.length === trials.length) {
      el.innerHTML =
        '<h4>Trung vị lượt đúng · độ dốc tìm kiếm</h4>' +
        modes
          .map((name, mode) => {
            const values = [8, 32].map((n) =>
              median(
                results.filter((r) => r.mode === mode && r.size === n && r.time !== null).map((r) => r.time),
              ),
            )
            return `<div class="row"><strong>${name}</strong> ${values.includes(null) ? 'Chưa đủ dữ liệu' : ((values[1] - values[0]) / 24).toFixed(1) + ' ms / phần tử'}</div>
          <p>8 chữ · ${ms(values[0])} &nbsp; 32 chữ · ${ms(values[1])}</p>`
          })
          .join('') +
        `<p>Đúng ${results.filter((r) => r.correct).length}/12. Độ dốc lớn hơn nghĩa là thêm vật gây nhiễu khiến bạn mất nhiều thời gian hơn. Chỉ ba lượt mỗi điều kiện, vị trí đích có thể làm đảo chiều kết quả. Loại thời gian khi chuyển tab.</p><button class="primary">Thử lại</button>`
      el.querySelector('button').onclick = () => document.querySelector('#reset').click()
      return
    }
    const { mode, size } = trials[results.length]
    const target = random(size)
    el.innerHTML = `<p>${modes[mode]} · ${size} chữ · Tìm T đỏ</p><div class="field">+</div>${progress(results.length + 1, trials.length)}`
    const field = el.querySelector('.field')
    clock.show(() => {
      const positions = shuffle(Array.from({ length: 32 }, (_, i) => i)).slice(0, size)
      field.innerHTML = positions
        .map((pos, i) => {
          const red = i === target || (mode && i % 2)
          return `<button style="grid-area:${Math.floor(pos / 8) + 1}/${(pos % 8) + 1}" class="c${red ? 0 : 1}">${i === target || !red ? 'T' : 'L'}</button>`
        })
        .join('')
      field.querySelectorAll('button').forEach(
        (b, i) =>
          (b.onclick = () => {
            results.push({ mode, size, correct: i === target, time: i === target ? clock.time() : null })
            next()
          }),
      )
    }, 500)
  }
}

// Numerical integral of the standard normal density to the right of x.
function tail(x) {
  let area = 0
  for (let t = x + 0.005; t < 9; t += 0.01) area += (0.01 * Math.exp((-t * t) / 2)) / Math.sqrt(2 * Math.PI)
  return area
}
export function signal(el) {
  el.innerHTML = `<p>Mô phỏng 100 lượt có tín hiệu và 100 lượt chỉ có nhiễu. Phần tô màu là các lượt trả lời “có”.</p>
    <svg viewBox="0 0 420 190" role="img" aria-label="Phân bố bằng chứng và ngưỡng quyết định"></svg>
    <label>Độ nhạy d′ <output></output><input aria-label="Độ nhạy" type="range" min="0" max="4" step=".1" value="2"></label>
    <label>Ngưỡng k <output></output><input aria-label="Ngưỡng" type="range" min="-2" max="5" step=".1" value="1"></label>
    <div class="stats" aria-live="polite"></div>`
  const [sensitivity, threshold] = el.querySelectorAll('input')
  function draw() {
    const d = +sensitivity.value,
      k = +threshold.value
    el.querySelectorAll('output').forEach((o, i) => (o.value = [d, k][i].toFixed(1)))
    const x = (n) => 18 + (n + 3.5) * 35
    const line = (mean, start) =>
      Array.from({ length: Math.round((7.5 - start) * 20) + 1 }, (_, i) => {
        const t = start + i / 20
        return x(t) + ',' + (161 - 115 * Math.exp(-((t - mean) ** 2) / 2))
      }).join(' ')
    el.querySelector('svg').innerHTML =
      [0, d]
        .map(
          (mean, i) => `
      <g fill="var(--${i ? 'accent' : 'red'})">
        <text x="${i ? 222 : 28}" y="20" font-size="13">${i ? 'Tín hiệu + nhiễu' : 'Chỉ nhiễu'}</text>
        <polygon points="${x(k)},161 ${line(mean, k)} 403,161" opacity=".24"/>
        <polyline points="${line(mean, -3.5)}" fill="none" stroke="var(--${i ? 'accent' : 'red'})" stroke-width="2.5"/>
      </g>`,
        )
        .join('') +
      `<path d="M18 161H403 M${x(k)} 36V161" stroke="currentColor" fill="none"/>
      <text x="${x(k)}" y="34" text-anchor="middle" fill="currentColor">k</text>
      ${[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7].map((n) => `<text x="${x(n)}" y="181" fill="currentColor" font-size="12" text-anchor="middle">${n}</text>`).join('')}`
    const h = Math.round(100 * tail(k - d)),
      f = Math.round(100 * tail(k))
    el.querySelector('.stats').innerHTML =
      `<div class="row">Phát hiện đúng <b>${h}</b> Bỏ sót <b>${100 - h}</b></div>
      <div class="row">Báo động giả <b>${f}</b> Từ chối đúng <b>${100 - f}</b></div>
      <p>Số kỳ vọng làm tròn. ${d === 0 ? 'Hai phân bố trùng nhau. Tỷ lệ phát hiện đúng bằng tỷ lệ báo động giả.' : Math.abs(k - d / 2) < 0.001 ? 'Ngưỡng ở trung điểm. Hai loại lỗi có cùng xác suất.' : k < d / 2 ? 'Ngưỡng thấp hơn trung điểm. Bạn ưu tiên tránh bỏ sót.' : 'Ngưỡng cao hơn trung điểm. Bạn ưu tiên tránh báo động giả.'}</p>`
  }
  el.oninput = draw
  draw()
}

export function change(el, signal, gap = true, previous = null) {
  const shapes = ['●', '▲', '■', '◆']
  const cells = Array.from({ length: 24 }, () => random(4))
  const target = random(24)
  let frame = 0,
    timer,
    done = false,
    errors = 0,
    started,
    result
  const describe = (trial) =>
    (trial.gap ? 'Có' : 'Không') + ' màn trống · ' + trial.time + ' giây · ' + trial.errors + ' lỗi'
  el.innerHTML = `<p>Tìm hình đổi dạng giữa hai cảnh. Bấm vào vị trí bạn thấy thay đổi.</p>
    <div class="tiles">${cells.map((n, i) => `<button class="c${i % 4}">${shapes[n]}</button>`).join('')}</div>
    <label><input type="checkbox" checked> Chèn khoảng trống 200 ms</label>
    <button class="primary">Bắt đầu</button><p role="status"></p>
    ${previous ? '<p>Cảnh trước · ' + describe(previous) + '</p>' : ''}`
  const tiles = el.querySelector('.tiles')
  const buttons = [...tiles.children]
  const action = el.querySelector('.primary')
  const status = el.querySelector('[role=status]')
  const option = el.querySelector('input')
  option.onchange = () => {
    gap = option.checked
    if (started !== undefined) {
      started = undefined
      status.textContent = 'Đã đổi chế độ giữa lượt. Lượt này không tính thời gian.'
    }
  }
  function show() {
    tiles.style.opacity = 1
    buttons[target].textContent = shapes[(cells[target] + frame) % 4]
    frame = 1 - frame
    timer = setTimeout(() => {
      if (!gap) return show()
      tiles.style.opacity = 0
      timer = setTimeout(show, 200)
    }, 850)
  }
  function stop() {
    clearTimeout(timer)
    tiles.style.opacity = 1
  }
  function pauseOnHide() {
    if (document.hidden && !tiles.inert) action.click()
  }
  document.addEventListener('visibilitychange', pauseOnHide, { signal })
  signal.addEventListener('abort', stop)
  tiles.inert = true
  action.onclick = () => {
    if (done) {
      signal.removeEventListener('abort', stop)
      document.removeEventListener('visibilitychange', pauseOnHide)
      return change(el, signal, !gap, result || previous)
    }
    if (!tiles.inert) {
      stop()
      tiles.inert = true
      started = undefined
      status.textContent = 'Lượt đã tạm dừng không tính thời gian.'
      action.textContent = 'Tiếp tục'
      return
    }
    if (action.textContent === 'Bắt đầu') started = performance.now()
    tiles.inert = false
    action.textContent = 'Tạm dừng'
    show()
  }
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        if (tiles.style.opacity === '0') return
        if (i !== target) {
          status.textContent = 'Chưa đúng. Số lần chọn sai · ' + ++errors
          return
        }
        stop()
        done = true
        b.classList.add('found')
        tiles.inert = option.disabled = true
        if (started !== undefined)
          result = { gap, errors, time: ((performance.now() - started) / 1000).toFixed(1) }
        status.textContent = `Đúng rồi! ${shapes[cells[i]]} ↔ ${shapes[(cells[i] + 1) % 4]}. ${result ? describe(result) : 'Không tính thời gian · ' + errors + ' lỗi'}.`
        action.textContent = gap ? 'Cảnh mới không màn trống' : 'Cảnh mới có màn trống'
      }),
  )
  el.querySelector('input').checked = gap
}

export function review(el) {
  let i = 0,
    score = 0
  function ask() {
    const [prompt, options, correct, why] = questions[i]
    el.innerHTML = `${progress(i + 1, questions.length)}<h4>${prompt}</h4>${options.map((o) => `<button class="option">${o}</button>`).join('')}<div role="status"></div>`
    const buttons = [...el.querySelectorAll('.option')]
    buttons.forEach(
      (b, n) =>
        (b.onclick = () => {
          if (n === correct) score++
          buttons.forEach((button) => (button.disabled = true))
          buttons[correct].classList.add('found')
          if (n !== correct) b.classList.add('wrong')
          i++
          const last = i === questions.length
          el.querySelector('[role=status]').innerHTML =
            `<p><strong>${n === correct ? 'Chính xác!' : 'Chưa đúng.'}</strong> ${why}</p>
        ${last ? `<h4>Kết quả · ${score}/${i} câu đúng</h4>` : ''}
        <button class="primary">${last ? 'Làm lại' : 'Câu tiếp theo →'}</button>`
          el.querySelector('.primary').onclick = last ? () => review(el) : ask
        }),
    )
  }
  ask()
}
