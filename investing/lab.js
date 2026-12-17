import { models } from './models'
import { scene } from './scenes'
import { experiments } from './experiments'

const format = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 3 })
function fmt(x) {
  return format.format(Math.abs(x) < 0.0005 ? 0 : x)
}

function graph(model, values) {
  const { name, unit, min, max, step } = model.inputs[0]
  const f = (x) => model.compute(x, ...values.slice(1))[0]
  const count = Math.min(200, Math.round((max - min) / step))
  const data = Array.from({ length: count + 1 }, (_, i) => {
    const x = min + Math.round(((max - min) * i) / count / step) * step
    return [x, f(x)]
  })
  data.push([values[0], f(values[0])])
  const points = data.filter(([, y]) => y !== null).sort(([a], [b]) => a - b)
  const ys = points.map(([, y]) => y)
  let low = Math.min(...ys),
    high = Math.max(...ys)
  if (low === high) {
    low--
    high++
  }
  const x = (v) => 62 + ((v - min) / (max - min)) * 340
  const y = (v) => 16 + ((high - v) / (high - low)) * 142
  const path = points.map(([a, b]) => x(a) + ',' + y(b)).join(' ')
  const current = f(values[0])
  return `<svg role="img" aria-label="${model.primary[0]} theo ${name}" viewBox="0 0 426 194">
    ${[low, (high + low) / 2, high].map((v) => `<path d="M62 ${y(v)}H402" stroke="var(--line)"/><text x="54" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`).join('')}
    ${low < 0 && high > 0 ? `<path d="M62 ${y(0)}H402" stroke="currentColor" stroke-dasharray="2 4"/>` : ''}
    ${[min, (min + max) / 2, max].map((v) => `<text x="${x(v)}" y="182" text-anchor="middle">${fmt(v)}${unit}</text>`).join('')}
    <polyline fill="none" points="${path}" stroke="var(--green)" stroke-linejoin="round" stroke-width="3"/>
    ${
      current === null
        ? ''
        : `<path d="M${x(values[0])} 158V${y(current)}" stroke="var(--accent)" stroke-dasharray="4 3"/>
    <circle cx="${x(values[0])}" cy="${y(current)}" r="6" fill="var(--accent)" stroke="var(--panel)" stroke-width="2"/>`
    }
  </svg><small>${model.primary[0]}${model.primary[1] ? ' (' + model.primary[1].trim() + ')' : ''} theo ${name.toLowerCase()}</small>`
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const playIcon =
  '<svg aria-hidden="true" viewBox="0 0 16 16"><path fill="currentColor" d="M3 1L15 8 3 15Z"/></svg>'
const pauseIcon =
  '<svg aria-hidden="true" viewBox="0 0 16 16"><path fill="currentColor" d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>'

// Request frames only while a transition or a guided sequence is active.
// A hidden tab must not skip the explanation between stops.
function clock() {
  let id = 0
  return {
    stop() {
      cancelAnimationFrame(id)
    },
    start(run) {
      cancelAnimationFrame(id)
      let last = performance.now()
      function frame(now) {
        const dt = Math.min(80, Math.max(0, now - last))
        last = now
        if (run(dt) !== false) id = requestAnimationFrame(frame)
      }
      id = requestAnimationFrame(frame)
    },
  }
}

function drag(el, move) {
  function update(e) {
    const box = el.getBoundingClientRect()
    move(Math.min(1, Math.max(0, (e.clientX - box.left) / box.width)))
  }
  el.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    el.setPointerCapture(e.pointerId)
    update(e)
  }
  el.onpointermove = (e) => {
    if (el.hasPointerCapture(e.pointerId)) update(e)
  }
}

export function mountLab(el, chapter) {
  const n = chapter.number,
    model = models[n - 1]
  const [title, steps, goal, check, hint] = experiments[n - 1]
  const $ = (selector) => el.querySelector(selector)
  const timer = clock()
  const initial = model.inputs.map((input) => input.value)
  let playing = false,
    position = 0,
    stage = -1,
    challenge = false,
    attempt = false,
    chart = false
  el.innerHTML = `
   <div class="labtop"><i data-lucide="chart-no-axes-combined"></i><h2>${title}</h2>
     <button class="reset" title="Đặt lại mô phỏng" aria-label="Đặt lại mô phỏng"><i data-lucide="rotate-ccw"></i></button>
   </div>
   <div class="console">
     <div class="theatre">
       <div class="display">
         <div class="view"><button aria-pressed="true">Minh họa</button><button aria-pressed="false">Độ nhạy</button></div>
         <figure class="canvas"></figure>
         <div class="rail"><span></span></div>
         <div class="dragLabel">↔ Kéo ngang để đổi <span></span></div>
       </div>
       <div class="transport">
        <button class="play"></button>
        <div class="stops">${steps.map(([name], i) => `<button data-step="${i}"><b>0${i + 1}</b>${name}</button>`).join('')}</div>
       </div>
       <p class="caption"></p>
     </div>
     <div class="tuning">
       <div class="metrics"></div>
       ${model.inputs
         .map(
           ({ name, unit, min, max, step, value }, i) => `<div class="control">
       <label for="in${i}">${name} <output></output></label>
       <input id="in${i}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"></div>`,
         )
         .join('')}
       <button class="goalToggle" aria-expanded="false"><i data-lucide="graduation-cap"></i><span>Thử thách</span></button>
       <div class="challenge" hidden><p>${goal}</p><details><summary>Gợi ý</summary>${hint}</details><strong role="status"></strong></div>
     </div>
   </div>`
  const ranges = [...el.querySelectorAll('input')]
  const getValues = () => ranges.map((r) => r.valueAsNumber)
  const play = $('.play')
  const stops = [...el.querySelectorAll('.stops button')]
  const first = model.inputs[0]
  function setPlay(value) {
    playing = value
    play.innerHTML =
      (playing ? pauseIcon : playIcon) +
      '<span>' +
      (playing ? 'Dừng' : position >= 3 ? 'Phát lại' : 'Phát') +
      '</span>'
    play.setAttribute('aria-label', playing ? 'Tạm dừng' : 'Phát mô phỏng')
    play.setAttribute('aria-pressed', playing)
  }
  function interrupt() {
    timer.stop()
    position = 0
    setPlay(false)
  }
  function draw() {
    const values = getValues()
    const results = model.compute(...values)
    el.querySelectorAll('output').forEach((o, i) => (o.value = fmt(values[i]) + model.inputs[i].unit))
    $('.metrics').innerHTML = [model.primary, model.secondary]
      .map(
        ([name, unit], i) =>
          `<div>${name}<b>${results[i] === null ? 'Không hội tụ' : fmt(results[i]) + unit}</b></div>`,
      )
      .join('')
    $('.canvas').innerHTML = chart
      ? graph(model, values)
      : `<svg role="img" aria-label="${title}" viewBox="0 0 560 260">${scene(n, values, results)}</svg>`
    $('.rail span').style.left = ((values[0] - first.min) / (first.max - first.min)) * 100 + '%'
    $('.dragLabel span').textContent = first.name + ' · ' + fmt(values[0]) + first.unit
    if (challenge) {
      const success = attempt && check(values, results)
      $('.challenge strong').textContent = success
        ? '✓ Đã đạt mục tiêu!'
        : attempt
          ? 'Chưa đạt. Tiếp tục điều chỉnh.'
          : 'Thử đổi các tham số bên trên.'
      $('.challenge').classList.toggle('solved', success)
    }
  }
  function describe(index) {
    stage = index
    stops.forEach((s, i) => s.setAttribute('aria-pressed', index === i))
    $('.caption').textContent = index < 0 ? (challenge ? goal : chapter.task) : steps[index][2]
  }
  function interpolate(from, to, t) {
    const p = t * t * (3 - 2 * t)
    ranges.forEach((r, i) => (r.value = from[i] + (to[i] - from[i]) * p))
    draw()
  }
  function manual() {
    interrupt()
    attempt = true
    if (stage !== -1) describe(-1)
    draw()
  }
  el.oninput = (e) => {
    if (e.target.matches('input[type=range]')) manual()
  }
  function adjust(fraction) {
    // Map the pointer to the actual plotted range in the sensitivity view.
    if (chart) fraction = (fraction * 426 - 62) / 340
    else if (n === 20) fraction = (fraction * 560 - 32) / 496
    else if ([9, 16, 22].includes(n)) {
      fraction = (fraction * 560 - 52) / 455
      if (n === 22) fraction = 1 - fraction
    }
    ranges[0].value = first.min + fraction * (first.max - first.min)
    manual()
  }
  drag($('.canvas'), adjust)
  drag($('.rail'), (fraction) => {
    ranges[0].value = first.min + fraction * (first.max - first.min)
    manual()
  })
  function select(i) {
    interrupt()
    attempt = false
    describe(i)
    const from = getValues()
    let time = 0
    if (reduced()) return interpolate(from, steps[i][1], 1)
    timer.start((dt) => {
      time += dt
      interpolate(from, steps[i][1], Math.min(time / 700, 1))
      return time < 700
    })
  }
  stops.forEach((s, i) => (s.onclick = () => select(i)))
  const views = [...el.querySelectorAll('.view button')]
  function setView(i) {
    chart = i === 1
    views.forEach((b, j) => b.setAttribute('aria-pressed', j === i))
    $('.canvas').classList.toggle('sensitivity', chart)
    draw()
  }
  views.forEach((b, i) => (b.onclick = () => setView(i)))
  const setChallenge = (on) => {
    challenge = on
    attempt = false
    $('.goalToggle').setAttribute('aria-expanded', on)
    $('.goalToggle span').textContent = on ? 'Đóng thử thách' : 'Thử thách'
    $('.challenge').hidden = !on
    $('.challenge details').open = false
  }
  $('.goalToggle').onclick = () => {
    interrupt()
    setChallenge(!challenge)
    describe(-1)
    draw()
  }
  $('.reset').onclick = () => {
    interrupt()
    setChallenge(false)
    describe(steps.findIndex(([, vs]) => vs.every((v, i) => v === initial[i])))
    ranges.forEach((r, i) => (r.value = initial[i]))
    setView(0)
  }
  let start
  play.onclick = () => {
    if (playing) {
      timer.stop()
      setPlay(false)
      return
    }
    if (position >= 3) position = 0
    if (position === 0) {
      timer.stop()
      attempt = false
      start = getValues()
    }
    setPlay(true)
    timer.start((dt) => {
      const i = Math.floor(position)
      const t = position - i
      if (stage !== i) describe(i)
      const from = i ? steps[i - 1][1] : start
      const duration = reduced() ? 0 : 0.43
      if (t <= duration + 0.025) interpolate(from, steps[i][1], duration ? Math.min(1, t / duration) : 1)
      position += dt / 3900
      if (position >= 3) {
        setPlay(false)
        return false
      }
    })
  }
  $('.reset').click()
  return () => timer.stop()
}

export function mountPreview(el) {
  const timer = clock()
  let year = 0,
    playing = false
  const $ = (s) => el.querySelector(s)
  el.innerHTML = `
  <div class="previewHead"><span>100 triệu · Lãi gộp 8%/năm</span><a href="#ch4">Chương 04 →</a></div>
  <div class="previewNumbers"><span>Không phí<b></b></span><span>Sau phí<b></b></span></div>
  <figure aria-label="Tài sản tích lũy theo thời gian"></figure>
  <div class="year"><button></button><input type="range" min="0" max="30" step="0.1" aria-label="Năm đầu tư"><output></output></div>
  <div class="fees">Phí năm ${[0.5, 1.5, 3].map((f) => `<button aria-pressed="${f === 1.5}">${fmt(f)}%</button>`).join('')}</div>`
  let fee = 1.5
  function draw() {
    const x = (t) => 22 + t * 14.5,
      y = (v) => 156 - v * 0.135
    const gross = (t) => 100 * 1.08 ** t,
      net = (t) => 100 * (1.08 - fee / 100) ** t
    const amount = (t) => new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 }).format(t) + ' tr'
    const plot = (f) => [
      ...Array.from({ length: Math.ceil(year) }, (_, i) => [x(i), y(f(i))]),
      [x(year), y(f(year))],
    ]
    const upper = plot(gross),
      lower = plot(net)
    const curve = (points, color) =>
      `<polyline stroke="${color}" fill="none" stroke-width="3" points="${points.join(' ')}"/><circle cx="${x(year)}" cy="${points.at(-1)[1]}" r="5" fill="${color}"/>`
    $('figure').innerHTML = `<svg viewBox="0 0 480 186">
     ${[0, 5, 10, 15, 20, 25, 30].map((t) => `<path d="M${x(t)} 14V156" stroke="#48645b" stroke-dasharray="3 4"/><text x="${x(t)}" y="178" text-anchor="middle" fill="#d1e3d7">${t}</text>`).join('')}
     <path d="M22 156H457" stroke="#5b796d"/>
     <polygon points="${[...upper, ...lower.slice().reverse()].join(' ')}" fill="#ffbf7530"/>
     ${curve(upper, '#70e0bc')}${curve(lower, '#ffbf75')}
     <text x="25" y="35" fill="#f1ede2">Hụt ${amount(gross(year) - net(year))}</text>
   </svg>`
    $('.previewNumbers b').textContent = amount(gross(year))
    $('.previewNumbers span+span b').textContent = amount(net(year))
    $('input').value = year
    $('output').value = 'Năm ' + fmt(Math.round(year * 10) / 10)
  }
  function state(on) {
    playing = on
    $('.year button').innerHTML = on ? pauseIcon : playIcon
    $('.year button').setAttribute('aria-label', on ? 'Tạm dừng' : 'Phát mô phỏng lãi kép')
    if (!on) timer.stop()
  }
  function animate() {
    if (year >= 30) year = 0
    state(true)
    timer.start((dt) => {
      year = Math.min(30, year + dt / 270)
      draw()
      if (year === 30) {
        state(false)
        return false
      }
    })
  }
  $('.year button').onclick = () => (playing ? state(false) : animate())
  const move = (t) => {
    state(false)
    year = t
    draw()
  }
  $('input').oninput = (e) => move(e.target.valueAsNumber)
  drag($('figure'), (fraction) => move(Math.max(0, Math.min(30, (fraction * 480 - 22) / 14.5))))
  const fees = [...el.querySelectorAll('.fees button')]
  fees.forEach(
    (button, i) =>
      (button.onclick = () => {
        fee = [0.5, 1.5, 3][i]
        fees.forEach((b, j) => b.setAttribute('aria-pressed', j === i))
        draw()
      }),
  )
  move(reduced() ? 30 : 5)
  if (!reduced()) animate()
  return () => timer.stop()
}
