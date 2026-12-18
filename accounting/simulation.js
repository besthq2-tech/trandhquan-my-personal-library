import { explain } from './explain.js'
import { labs } from './labs.js'
const fmt = (v) => Number(v.toFixed(2)).toLocaleString('vi-VN')
const colors = ['#84efcc', '#ffc47d', '#bbaaff']
const unit = (n) => ({ 28: 'giờ', 29: 'tấn CO₂e', 30: 'ngày' })[n] || 'triệu đồng'
const initialAxis = [4, 9, 10, 13, 15, 21, 23, 27, 29, 32, 33, 35, 36]
export function mountModel(root, n, solved) {
  const { context, inputs, labels, calculate, goal, test, witness } = labs[n - 1]
  const $ = (s) => root.querySelector(s)
  const defaults = inputs.map((r) => r[3])
  const initial = Number(initialAxis.includes(n))
  let values = [...defaults],
    axis = initial,
    timer,
    assisted = false
  root.innerHTML = `<section class="board plot">
 <div class="line between"><div class="tag"><i></i> Mô phỏng</div><small>Đơn vị · ${unit(n)}</small></div>
 <div class="metrics">${labels.map((label, i) => `<div style="--ink:${colors[i]}"><span>${label}</span><strong></strong></div>`).join('')}</div>
 <div class="graph"></div>
 <div class="line between axis"><label>Trục ngang <select aria-label="Biến trên trục ngang">${inputs.map(([label], i) => `<option value="${i}">${label}</option>`).join('')}</select></label><button class="sweep">Chạy</button></div>
 <small>Kéo trên đồ thị để thay đổi biến ngang. Biến kia được giữ cố định.</small>
 </section><section class="controls">
 <p>${context}</p>
 ${inputs.map(([name, min, max, , step = 1]) => `<label><span>${name} <output></output></span><input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}"></label>`).join('')}
 <div class="calculation"></div>
 <div class="goal"><b>Thử thách</b> · ${goal}<div role="status"></div></div>
 <button class="outlined reset">↺ Đặt lại</button><button class="answer">Xem một cách giải</button>
 </section>`
  const sliders = [...root.querySelectorAll('input')]
  const graph = $('.graph')
  const sweep = $('.sweep')
  function stop() {
    clearInterval(timer)
    timer = null
    sweep.dataset.playing = false
    sweep.textContent = 'Chạy'
  }
  function draw() {
    $('select').value = axis
    const result = calculate(...values)
    sliders.forEach((s, i) => {
      s.value = values[i]
      s.parentElement.querySelector('output').value = fmt(values[i])
    })
    root.querySelectorAll('.metrics strong').forEach((el, i) => (el.textContent = fmt(result[i])))
    const [, min, max, , step = 1] = inputs[axis]
    const at = (v) => (axis ? calculate(values[0], v) : calculate(v, values[1]))
    const count = Math.round((max - min) / step)
    const points = Array.from({ length: count + 1 }, (_, i) => at(min + i * step))
    const lo = Math.floor(Math.min(0, ...points.flat())),
      hi = Math.ceil(Math.max(1, ...points.flat()))
    const x = (v) => 58 + (422 * (v - min)) / (max - min)
    const y = (v) => 18 + (167 * (hi - v)) / (hi - lo)
    const cx = x(values[axis])
    const ticks = [hi, lo, ...(lo === 0 ? [hi / 2] : y(0) - 18 > 19 && 185 - y(0) > 19 ? [0] : [])]
    graph.innerHTML = `<svg viewBox="0 0 500 222" role="img" aria-label="Đồ thị theo ${inputs[axis][0]}, từ ${min} đến ${max}">${ticks.map((v) => `<path d="M58 ${y(v)}h422" stroke="#fff" opacity="${v === 0 ? 0.45 : 0.14}"/><text x="48" y="${y(v) + 5}" text-anchor="end">${fmt(v)}</text>`).join('')}
   ${points[0].map((_, j) => `<polyline fill="none" stroke-linejoin="round" stroke="${colors[j]}" stroke-width="3" stroke-dasharray="${['none', '10 4', '4 3'][j]}" points="${points.map((p, i) => x(min + i * step) + ',' + y(p[j])).join(' ')}"/>`).join('')}
   <path d="M${cx} 12V186" stroke="#fff" stroke-dasharray="4 4"/>
   ${result.map((v, j) => `<circle cx="${cx}" cy="${y(v)}" r="${7 - j * 1.35}" fill="${colors[j]}" stroke="#142e2a" stroke-width="1.5"/>`).join('')}
   ${[min, max]
     .filter((v) => Math.abs(cx - x(v)) > 47)
     .map((v) => `<text text-anchor="middle" x="${x(v)}" y="212">${fmt(v)}</text>`)
     .join('')}
   <rect x="${cx - 20}" y="192" width="40" height="28" rx="6" fill="#f9edcb"/><text x="${cx}" y="212" text-anchor="middle" fill="#14332f">${fmt(values[axis])}</text></svg>`
    $('.calculation').innerHTML = explain(n, values, result)
    const ok = test(result, values)
    $('.goal').classList.toggle('success', ok)
    const feedback = ok
      ? assisted
        ? 'Đây là một nghiệm. Đặt lại để tự thử.'
        : timer
          ? 'Đạt mục tiêu trên đường chạy.'
          : '✓ Đạt mục tiêu'
      : ''
    if ($('.goal div').textContent !== feedback) $('.goal div').textContent = feedback
    if (ok && !assisted && !timer) solved()
  }
  function setValue(v) {
    const [, min, max, , step = 1] = inputs[axis]
    values[axis] = +Math.max(min, Math.min(max, min + Math.round((v - min) / step) * step)).toFixed(3)
    draw()
  }
  function drag(e) {
    if (!graph.hasPointerCapture(e.pointerId)) return
    const [, min, max] = inputs[axis]
    const box = graph.getBoundingClientRect()
    stop()
    setValue(min + ((max - min) * (((e.clientX - box.left) / box.width) * 500 - 58)) / 422)
  }
  graph.onpointerdown = (e) => {
    graph.setPointerCapture(e.pointerId)
    drag(e)
  }
  graph.onpointermove = drag
  $('select').onchange = (e) => {
    stop()
    axis = Number(e.target.value)
    draw()
  }
  sliders.forEach(
    (s, i) =>
      (s.oninput = () => {
        stop()
        values[i] = s.valueAsNumber
        draw()
      }),
  )
  $('.reset').onclick = () => {
    stop()
    values = [...defaults]
    axis = initial
    assisted = false
    draw()
  }
  $('.answer').onclick = () => {
    stop()
    assisted = true
    values = [...witness]
    draw()
  }
  sweep.onclick = () => {
    if (timer) {
      stop()
      draw()
      return
    }
    const [, min, max] = inputs[axis]
    const start = performance.now()
    sweep.dataset.playing = true
    sweep.textContent = 'Dừng'
    timer = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / 5500)
      setValue(min + (max - min) * t)
      if (t === 1) {
        stop()
        draw()
      }
    }, 40)
  }
  draw()
  return stop
}
