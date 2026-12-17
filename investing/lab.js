import { models } from './models'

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

export function mountLab(el, chapter) {
  const model = models[chapter.number - 1]
  el.innerHTML = `<div class="labtop"><i data-lucide="chart-no-axes-combined"></i> Mô phỏng
    <button aria-label="Đặt lại mô phỏng" title="Đặt lại"><i data-lucide="rotate-ccw"></i></button></div>
    <div class="inner">
      <div class="metrics" aria-live="polite"></div>
      <figure></figure>
      ${model.inputs
        .map(
          ({ name, unit, min, max, step, value }, i) => `<label for="in${i}">${name}<output></output></label>
      <input id="in${i}" type="range" min="${min}" max="${max}" step="${step}" value="${value}">`,
        )
        .join('')}
      <p class="task"><strong>Thử thay đổi.</strong> ${chapter.task}</p>
    </div>`
  const ranges = [...el.querySelectorAll('input')]
  function draw() {
    const values = ranges.map((i) => i.valueAsNumber)
    const results = model.compute(...values)
    el.querySelectorAll('output').forEach((o, i) => (o.value = fmt(values[i]) + model.inputs[i].unit))
    el.querySelector('.metrics').innerHTML =
      [model.primary, model.secondary]
        .map(
          ([name, unit], i) =>
            `<div>${name}<b>${results[i] === null ? 'Không hội tụ' : fmt(results[i]) + unit}</b></div>`,
        )
        .join('') + (results[0] === null ? '<p>Gordon cần k &gt; g. Đường vẽ dừng trước ngưỡng này.</p>' : '')
    el.querySelector('figure').innerHTML = graph(model, values)
  }
  el.oninput = draw
  el.querySelector('button').onclick = () => {
    ranges.forEach((input, i) => (input.value = model.inputs[i].value))
    draw()
  }
  draw()
}
