import { escapeHtml, renderMath, renderRichText } from './math.js'

const PALETTE = {
  gold: '#ffd19d',
  teal: '#88e6cf',
  coral: '#ff9683',
  violet: '#cbb8ff',
  white: '#fff5eb',
  muted: '#b9a39b',
  line: 'rgba(255,255,255,0.16)',
  card: '#463335',
  cardDark: '#2c1e20',
}

const colorOf = (c, fallback = PALETTE.teal) => PALETTE[c] || (typeof c === 'string' && c.startsWith('#') ? c : fallback)
const num = (v, fb = 0) => {
  const x = Number(v)
  return Number.isFinite(x) ? x : fb
}
const fmtVal = (v) => {
  const x = num(v, 0)
  return Number((Math.abs(x) < 1e-6 ? 0 : x).toFixed(2)).toLocaleString('vi-VN')
}
const clipText = (s, max = 28) => {
  const str = String(s ?? '')
  return str.length > max ? str.slice(0, max - 1) + '…' : str
}

function arrowHead(x, y, angleRad, color, size = 7) {
  const cos = Math.cos(angleRad)
  const sin = Math.sin(angleRad)
  const p1 = `${(x - size * cos + (size * 0.55) * sin).toFixed(1)},${(y - size * sin - (size * 0.55) * cos).toFixed(1)}`
  const p2 = `${(x - size * cos - (size * 0.55) * sin).toFixed(1)},${(y - size * sin + (size * 0.55) * cos).toFixed(1)}`
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1} ${p2}" fill="${color}"/>`
}

function renderLoop(cfg) {
  const nodes = cfg.nodes || []
  const count = Math.max(1, nodes.length)
  const cx = 300,
    cy = 138,
    rx = 198,
    ry = 86
  const pos = nodes.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / count
    return { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a), a }
  })

  const edges = pos
    .map((p, i) => {
      const q = pos[(i + 1) % count]
      const broken = cfg.brokenIndex === i
      const mx = (p.x + q.x) / 2
      const my = (p.y + q.y) / 2
      const ctrlX = cx + (mx - cx) * 1.28
      const ctrlY = cy + (my - cy) * 1.28
      const dx = q.x - ctrlX
      const dy = q.y - ctrlY
      const len = Math.hypot(dx, dy) || 1
      const endX = q.x - (dx / len) * 48
      const endY = q.y - (dy / len) * 24
      const sx = p.x + ((ctrlX - p.x) / (Math.hypot(ctrlX - p.x, ctrlY - p.y) || 1)) * 48
      const sy = p.y + ((ctrlY - p.y) / (Math.hypot(ctrlX - p.x, ctrlY - p.y) || 1)) * 24
      const ang = Math.atan2(q.y - ctrlY, q.x - ctrlX)
      const col = broken ? PALETTE.coral : PALETTE.teal
      const midArcX = 0.25 * sx + 0.5 * ctrlX + 0.25 * endX
      const midArcY = 0.25 * sy + 0.5 * ctrlY + 0.25 * endY
      return (
        `<path d="M${sx.toFixed(1)},${sy.toFixed(1)} Q${ctrlX.toFixed(1)},${ctrlY.toFixed(1)} ${endX.toFixed(1)},${endY.toFixed(1)}" fill="none" stroke="${col}" stroke-width="2.5" ${broken ? 'stroke-dasharray="5 5" opacity="0.85"' : 'class="v-flow" stroke-dasharray="7 6"'}/>` +
        (broken
          ? `<circle cx="${midArcX.toFixed(1)}" cy="${midArcY.toFixed(1)}" r="10" fill="${PALETTE.coral}"/><text x="${midArcX.toFixed(1)}" y="${(midArcY + 4).toFixed(1)}" text-anchor="middle" fill="#2c1e20" font-size="13" font-weight="800">×</text>`
          : arrowHead(endX, endY, ang, col, 7))
      )
    })
    .join('')

  const boxes = nodes
    .map((nd, i) => {
      const p = pos[i]
      const col = colorOf(nd.color, nd.active ? PALETTE.gold : PALETTE.teal)
      const w = 132,
        h = 46
      return `<g>
        <rect x="${(p.x - w / 2).toFixed(1)}" y="${(p.y - h / 2).toFixed(1)}" width="${w}" height="${h}" rx="12" fill="${PALETTE.card}" stroke="${col}" stroke-width="${nd.active ? 2.5 : 1.5}"/>
        <text x="${p.x.toFixed(1)}" y="${(p.y - (nd.sub ? 3 : -4)).toFixed(1)}" text-anchor="middle" fill="${PALETTE.white}" font-size="13" font-weight="650">${escapeHtml(clipText(nd.label, 18))}</text>
        ${nd.sub ? `<text x="${p.x.toFixed(1)}" y="${(p.y + 14).toFixed(1)}" text-anchor="middle" fill="${col}" font-size="11.5" font-weight="600">${escapeHtml(clipText(nd.sub, 20))}</text>` : ''}
      </g>`
    })
    .join('')

  const centerCol = colorOf(cfg.centerTone, cfg.brokenIndex !== undefined ? PALETTE.coral : PALETTE.gold)
  const center =
    cfg.centerTitle || cfg.centerValue
      ? `<rect x="220" y="106" width="160" height="60" rx="14" fill="${PALETTE.cardDark}" stroke="${centerCol}" stroke-width="1.5"/>
         ${cfg.centerTitle ? `<text x="300" y="128" text-anchor="middle" fill="${PALETTE.muted}" font-size="11.5" font-weight="600">${escapeHtml(clipText(cfg.centerTitle, 22))}</text>` : ''}
         ${cfg.centerValue ? `<text x="300" y="152" text-anchor="middle" fill="${centerCol}" font-size="16" font-weight="750">${escapeHtml(clipText(cfg.centerValue, 18))}</text>` : ''}`
      : ''

  return edges + center + boxes
}

function renderPipeline(cfg) {
  const stages = cfg.stages || []
  const k = Math.max(1, stages.length)
  const w = Math.min(118, (540 - (k - 1) * 26) / k)
  const gap = k > 1 ? (552 - k * w) / (k - 1) : 0
  const startX = 24
  const cardY = 82,
    cardH = 108

  const header = cfg.header
    ? `<text x="24" y="24" fill="${PALETTE.muted}" font-size="12" font-weight="650">${escapeHtml(clipText(cfg.header, 62))}</text>`
    : ''

  const arrows = stages
    .slice(0, -1)
    .map((_, i) => {
      const x1 = startX + i * (w + gap) + w + 2
      const x2 = x1 + gap - 4
      const y = cardY + cardH / 2
      return (
        `<line x1="${x1.toFixed(1)}" y1="${y}" x2="${(x2 - 5).toFixed(1)}" y2="${y}" stroke="${PALETTE.teal}" stroke-width="2.5" stroke-dasharray="6 5" class="v-flow"/>` +
        arrowHead(x2, y, 0, PALETTE.teal, 6.5)
      )
    })
    .join('')

  const nodes = stages
    .map((st, i) => {
      const x = startX + i * (w + gap)
      const isBn = !!st.bottleneck
      const col = isBn ? PALETTE.coral : colorOf(st.color, PALETTE.teal)
      const util = Math.max(0, Math.min(100, num(st.util, 0)))
      const wip = Math.max(0, Math.min(10, Math.round(num(st.wip, 0))))
      const wipBlocks = Array.from({ length: wip }, (_, j) => {
        const bx = x + 10 + (j % 5) * 16
        const by = cardY - 14 - Math.floor(j / 5) * 11
        return `<rect x="${bx.toFixed(1)}" y="${by}" width="12" height="8" rx="2" fill="${PALETTE.gold}" opacity="0.9"/>`
      }).join('')
      const bnBadge = isBn
        ? `<g class="v-pulse"><rect x="${(x + w / 2 - 32).toFixed(1)}" y="${cardY - 22}" width="64" height="18" rx="9" fill="${PALETTE.coral}"/><text x="${(x + w / 2).toFixed(1)}" y="${cardY - 9}" text-anchor="middle" fill="#2c1e20" font-size="10.5" font-weight="800">ĐIỂM NGHẼN</text></g>`
        : ''
      return `${wipBlocks}${bnBadge}
        <rect x="${x.toFixed(1)}" y="${cardY}" width="${w.toFixed(1)}" height="${cardH}" rx="12" fill="${PALETTE.card}" stroke="${col}" stroke-width="${isBn ? 2.5 : 1.5}"/>
        <text x="${(x + w / 2).toFixed(1)}" y="${cardY + 26}" text-anchor="middle" fill="${PALETTE.white}" font-size="12.5" font-weight="700">${escapeHtml(clipText(st.label, 14))}</text>
        ${st.cap ? `<text x="${(x + w / 2).toFixed(1)}" y="${cardY + 48}" text-anchor="middle" fill="${col}" font-size="13" font-weight="700">${escapeHtml(clipText(st.cap, 15))}</text>` : ''}
        ${
          st.util !== undefined
            ? `<rect x="${(x + 12).toFixed(1)}" y="${cardY + 68}" width="${(w - 24).toFixed(1)}" height="9" rx="4.5" fill="rgba(255,255,255,0.14)"/>
               <rect x="${(x + 12).toFixed(1)}" y="${cardY + 68}" width="${(((w - 24) * util) / 100).toFixed(1)}" height="9" rx="4.5" fill="${col}"/>
               <text x="${(x + w / 2).toFixed(1)}" y="${cardY + 94}" text-anchor="middle" fill="${PALETTE.muted}" font-size="11">${fmtVal(util)}% tải</text>`
            : ''
        }`
    })
    .join('')

  const tCol = colorOf(cfg.throughputTone, PALETTE.gold)
  const footer = cfg.throughput
    ? `<rect x="160" y="216" width="280" height="36" rx="18" fill="${PALETTE.cardDark}" stroke="${tCol}" stroke-width="1.5"/>
       <text x="300" y="239" text-anchor="middle" fill="${tCol}" font-size="13.5" font-weight="700">${escapeHtml(clipText(cfg.throughput, 36))}</text>`
    : ''

  return header + arrows + nodes + footer
}

function interpY(pts, targetX) {
  if (!pts.length) return 0
  if (targetX <= pts[0][0]) return pts[0][1]
  if (targetX >= pts[pts.length - 1][0]) return pts[pts.length - 1][1]
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i]
    const [x2, y2] = pts[i + 1]
    if (targetX >= x1 && targetX <= x2) {
      const t = (targetX - x1) / (x2 - x1 || 1)
      return y1 + t * (y2 - y1)
    }
  }
  return pts[0][1]
}

function renderCurves(cfg) {
  const series = cfg.series || []
  const xMin = num(cfg.xMin, 0)
  const xMax = num(cfg.xMax, 100) === xMin ? xMin + 1 : num(cfg.xMax, 100)
  const allYs = series.flatMap((s) => (s.points || []).map((p) => num(p[1], 0)))
  if (cfg.markers) allYs.push(...cfg.markers.map((m) => num(m.y, 0)))
  let yMin = cfg.yMin !== undefined ? num(cfg.yMin, 0) : Math.min(0, ...allYs)
  let yMax = cfg.yMax !== undefined ? num(cfg.yMax, 10) : Math.max(1, ...allYs)
  if (yMax <= yMin) yMax = yMin + 1

  const px0 = 66,
    px1 = 566,
    py0 = 44,
    py1 = 218
  const X = (v) => px0 + ((num(v, xMin) - xMin) / (xMax - xMin)) * (px1 - px0)
  const Y = (v) => py1 - ((num(v, yMin) - yMin) / (yMax - yMin)) * (py1 - py0)

  const yTicks = [yMin, (yMin + yMax) / 2, yMax]
  if (yMin < 0 && yMax > 0) yTicks.push(0)
  const uniqueYTicks = [...new Set(yTicks.map((v) => Number(v.toFixed(4))))]

  const grid = uniqueYTicks
    .map((v) => {
      const yy = Y(v)
      return `<line x1="${px0}" y1="${yy.toFixed(1)}" x2="${px1}" y2="${yy.toFixed(1)}" stroke="${v === 0 ? 'rgba(255,255,255,0.45)' : PALETTE.line}" stroke-width="${v === 0 ? 1.4 : 1}"/>
        <text x="${px0 - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" fill="${PALETTE.muted}" font-size="11.5">${fmtVal(v)}</text>`
    })
    .join('')

  let shadeHtml = ''
  if (cfg.shade) {
    const sx1 = Math.max(px0, Math.min(px1, X(cfg.shade.fromX)))
    const sx2 = Math.max(px0, Math.min(px1, X(cfg.shade.toX)))
    const sw = Math.abs(sx2 - sx1)
    const sx = Math.min(sx1, sx2)
    const scol = colorOf(cfg.shade.color, PALETTE.teal)
    shadeHtml = `<rect x="${sx.toFixed(1)}" y="${py0}" width="${sw.toFixed(1)}" height="${py1 - py0}" fill="${scol}" opacity="0.16"/>`
    if (cfg.shade.label && sw > 30) {
      shadeHtml += `<text x="${(sx + sw / 2).toFixed(1)}" y="${py0 + 16}" text-anchor="middle" fill="${scol}" font-size="11" font-weight="700">${escapeHtml(clipText(cfg.shade.label, 18))}</text>`
    }
  }

  const lines = series
    .map((s, idx) => {
      const col = colorOf(s.color, idx === 0 ? PALETTE.gold : idx === 1 ? PALETTE.teal : PALETTE.violet)
      const pts = (s.points || []).map(([vx, vy]) => `${X(vx).toFixed(1)},${Y(vy).toFixed(1)}`).join(' ')
      return `<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" ${s.dashed ? 'stroke-dasharray="7 5"' : ''}/>`
    })
    .join('')

  const markers = (cfg.markers || [])
    .map((m) => {
      const mx = X(m.x),
        my = Y(m.y)
      const col = colorOf(m.color, PALETTE.coral)
      const anchor = mx > 470 ? 'end' : mx < 130 ? 'start' : 'middle'
      return `<circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="5.5" fill="${col}" stroke="${PALETTE.cardDark}" stroke-width="2"/>
        <text x="${mx.toFixed(1)}" y="${(my - 10 < 52 ? my + 18 : my - 10).toFixed(1)}" text-anchor="${anchor}" fill="${col}" font-size="11.5" font-weight="700">${escapeHtml(clipText(m.label, 22))}</text>`
    })
    .join('')

  let cursorHtml = ''
  if (cfg.cursorX !== undefined && Number.isFinite(Number(cfg.cursorX))) {
    const cxVal = Math.max(xMin, Math.min(xMax, Number(cfg.cursorX)))
    const cx = X(cxVal)
    const dots = series
      .map((s, idx) => {
        const col = colorOf(s.color, idx === 0 ? PALETTE.gold : idx === 1 ? PALETTE.teal : PALETTE.violet)
        const vy = interpY(s.points || [], cxVal)
        return `<circle cx="${cx.toFixed(1)}" cy="${Y(vy).toFixed(1)}" r="5.5" fill="${col}" stroke="${PALETTE.cardDark}" stroke-width="2"/>`
      })
      .join('')
    cursorHtml = `<line x1="${cx.toFixed(1)}" y1="${py0 - 4}" x2="${cx.toFixed(1)}" y2="${py1}" stroke="${PALETTE.white}" stroke-dasharray="4 4" opacity="0.8"/>${dots}
      <rect x="${(cx - 24).toFixed(1)}" y="${py1 + 5}" width="48" height="20" rx="6" fill="${PALETTE.gold}"/>
      <text x="${cx.toFixed(1)}" y="${py1 + 19}" text-anchor="middle" fill="#2c1e20" font-size="11.5" font-weight="800">${fmtVal(cxVal)}</text>`
  }

  const legend = series
    .map((s, idx) => {
      const col = colorOf(s.color, idx === 0 ? PALETTE.gold : idx === 1 ? PALETTE.teal : PALETTE.violet)
      const lx = 66 + idx * 172
      const valText =
        cfg.cursorX !== undefined && (s.points || []).length
          ? `: ${fmtVal(interpY(s.points, Math.max(xMin, Math.min(xMax, Number(cfg.cursorX)))))}`
          : ''
      return `<rect x="${lx}" y="13" width="12" height="4" rx="2" fill="${col}"/>
        <text x="${lx + 17}" y="19" fill="${col}" font-size="11.5" font-weight="650">${escapeHtml(clipText(s.label, 18))}${escapeHtml(valText)}</text>`
    })
    .join('')

  const xTicks = [xMin, xMax]
    .filter((v) => cfg.cursorX === undefined || Math.abs(X(v) - X(cfg.cursorX)) > 48)
    .map((v) => `<text x="${X(v).toFixed(1)}" y="${py1 + 19}" text-anchor="middle" fill="${PALETTE.muted}" font-size="11.5">${fmtVal(v)}</text>`)
    .join('')

  const axisLabels = `${cfg.xLabel ? `<text x="316" y="258" text-anchor="middle" fill="${PALETTE.muted}" font-size="11.5">${escapeHtml(clipText(cfg.xLabel, 38))}</text>` : ''}
    ${cfg.yLabel ? `<text x="14" y="32" fill="${PALETTE.muted}" font-size="11">${escapeHtml(clipText(cfg.yLabel, 24))}</text>` : ''}`

  return grid + shadeHtml + lines + markers + cursorHtml + xTicks + legend + axisLabels
}

function renderWaterfall(cfg) {
  const items = cfg.items || []
  if (!items.length) return ''
  let acc = 0
  const spans = items.map((it, i) => {
    const kind = it.kind || (i === 0 ? 'start' : 'delta')
    const val = num(it.value, 0)
    if (kind === 'start' || kind === 'total') {
      acc = val
      return { ...it, kind, a: 0, b: val, v: val }
    }
    const start = acc
    acc += val
    return { ...it, kind, a: start, b: acc, v: val }
  })

  const vals = [0, ...spans.flatMap((s) => [s.a, s.b])]
  const lo = Math.min(...vals)
  let hi = Math.max(...vals)
  if (hi === lo) hi = lo + 1

  const px0 = 56,
    px1 = 576,
    py0 = 44,
    py1 = 212
  const y = (v) => py1 - ((v - lo) / (hi - lo)) * (py1 - py0)
  const step = (px1 - px0) / spans.length
  const bw = Math.min(68, step * 0.62)

  const header = cfg.unit
    ? `<text x="56" y="22" fill="${PALETTE.muted}" font-size="11.5" font-weight="600">Đơn vị: ${escapeHtml(cfg.unit)}</text>`
    : ''
  const zeroLine = `<line x1="${px0 - 12}" y1="${y(0).toFixed(1)}" x2="${px1}" y2="${y(0).toFixed(1)}" stroke="rgba(255,255,255,0.4)" stroke-dasharray="4 4"/>
    <text x="${px0 - 16}" y="${(y(0) + 4).toFixed(1)}" text-anchor="end" fill="${PALETTE.muted}" font-size="11">0</text>`

  const bars = spans
    .map((s, i) => {
      const cx = px0 + step * (i + 0.5)
      const top = y(Math.max(s.a, s.b))
      const bot = y(Math.min(s.a, s.b))
      const h = Math.max(3, bot - top)
      const defaultCol =
        s.kind === 'start' ? PALETTE.gold : s.kind === 'total' ? (s.v >= 0 ? PALETTE.teal : PALETTE.coral) : s.v >= 0 ? PALETTE.teal : PALETTE.coral
      const col = colorOf(s.color, defaultCol)
      const next = spans[i + 1]
      const conn =
        next && next.kind === 'delta'
          ? `<line x1="${(cx + bw / 2).toFixed(1)}" y1="${y(s.b).toFixed(1)}" x2="${(cx + step - bw / 2).toFixed(1)}" y2="${y(s.b).toFixed(1)}" stroke="${PALETTE.muted}" stroke-dasharray="3 3"/>`
          : ''
      const sign = s.kind === 'delta' && s.v > 0 ? '+' : ''
      const valY = s.b >= s.a ? top - 8 : bot + 16
      return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${col}"/>
        ${conn}
        <text x="${cx.toFixed(1)}" y="${Math.max(34, Math.min(226, valY)).toFixed(1)}" text-anchor="middle" fill="${col}" font-size="13" font-weight="750">${sign}${fmtVal(s.v)}</text>
        <text x="${cx.toFixed(1)}" y="244" text-anchor="middle" fill="${PALETTE.white}" font-size="11.5">${escapeHtml(clipText(s.label, 13))}</text>`
    })
    .join('')

  return header + zeroLine + bars
}

function renderMatrix2x2(cfg) {
  const cells = cfg.cells || []
  const x0 = 96,
    y0 = 26,
    w = 224,
    h = 92,
    gap = 12
  const coords = [
    [x0, y0],
    [x0 + w + gap, y0],
    [x0, y0 + h + gap],
    [x0 + w + gap, y0 + h + gap],
  ]

  const cards = coords
    .map(([x, y], i) => {
      const c = cells[i] || {}
      const col = colorOf(c.color, c.active ? PALETTE.teal : PALETTE.gold)
      return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c.active ? '#234a41' : PALETTE.card}" stroke="${col}" stroke-width="${c.active ? 2.6 : 1.3}" opacity="${c.active ? 1 : 0.85}"/>
        <text x="${x + 14}" y="${y + 24}" fill="${PALETTE.white}" font-size="13" font-weight="700">${escapeHtml(clipText(c.title, 26))}</text>
        ${c.value ? `<text x="${x + 14}" y="${y + 52}" fill="${col}" font-size="17" font-weight="800">${escapeHtml(clipText(c.value, 22))}</text>` : ''}
        ${c.sub ? `<text x="${x + 14}" y="${y + 74}" fill="${PALETTE.muted}" font-size="11.5">${escapeHtml(clipText(c.sub, 30))}</text>` : ''}`
    })
    .join('')

  const axes = `
    <text x="18" y="${y0 + h + 6}" text-anchor="middle" transform="rotate(-90 18 ${y0 + h + 6})" fill="${PALETTE.gold}" font-size="12" font-weight="700">${escapeHtml(clipText(cfg.yAxis || '', 24))}</text>
    <text x="84" y="${y0 + 22}" text-anchor="end" fill="${PALETTE.muted}" font-size="11">${escapeHtml(clipText(cfg.yHigh || 'Cao', 10))}</text>
    <text x="84" y="${y0 + h * 2}" text-anchor="end" fill="${PALETTE.muted}" font-size="11">${escapeHtml(clipText(cfg.yLow || 'Thấp', 10))}</text>
    <text x="${x0 + 16}" y="238" fill="${PALETTE.muted}" font-size="11">${escapeHtml(clipText(cfg.xLow || 'Thấp', 14))}</text>
    <text x="${x0 + w * 2 + gap - 16}" y="238" text-anchor="end" fill="${PALETTE.muted}" font-size="11">${escapeHtml(clipText(cfg.xHigh || 'Cao', 14))}</text>
    <text x="${x0 + w + gap / 2}" y="256" text-anchor="middle" fill="${PALETTE.gold}" font-size="12" font-weight="700">${escapeHtml(clipText(cfg.xAxis || '', 34))}</text>`

  return axes + cards
}

function renderTree(cfg) {
  const root = cfg.root || { label: 'Gốc' }
  const branches = cfg.branches || []
  const hasChildren = branches.some((b) => b.children?.length)
  const rx = 20,
    ry = 112,
    rw = 128,
    rh = 48

  const rootBox = `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="12" fill="${PALETTE.cardDark}" stroke="${PALETTE.gold}" stroke-width="1.8"/>
    <text x="${rx + rw / 2}" y="${ry + (root.value ? 20 : 28)}" text-anchor="middle" fill="${PALETTE.white}" font-size="12.5" font-weight="700">${escapeHtml(clipText(root.label, 16))}</text>
    ${root.value ? `<text x="${rx + rw / 2}" y="${ry + 38}" text-anchor="middle" fill="${PALETTE.gold}" font-size="12" font-weight="700">${escapeHtml(clipText(root.value, 16))}</text>` : ''}`

  const bk = Math.max(1, branches.length)
  const bx = hasChildren ? 204 : 260
  const bw = hasChildren ? 150 : 270
  const bh = Math.min(54, Math.floor(220 / bk) - 10)

  let html = ''
  branches.forEach((b, i) => {
    const by = 22 + (226 / bk) * (i + 0.5) - bh / 2
    const bMidY = by + bh / 2
    const col = colorOf(b.color, b.active ? PALETTE.teal : PALETTE.muted)
    const active = !!b.active
    html += `<path d="M${rx + rw},${ry + rh / 2} C${rx + rw + 28},${ry + rh / 2} ${bx - 28},${bMidY.toFixed(1)} ${bx},${bMidY.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${active ? 2.6 : 1.5}" ${active ? 'class="v-flow" stroke-dasharray="6 5"' : 'opacity="0.55"'}/>`
    html += `<rect x="${bx}" y="${by.toFixed(1)}" width="${bw}" height="${bh}" rx="10" fill="${PALETTE.card}" stroke="${col}" stroke-width="${active ? 2.2 : 1.2}" opacity="${active || !branches.some((x) => x.active) ? 1 : 0.6}"/>
      <text x="${bx + 12}" y="${(by + bh / 2 - (b.value ? 3 : -4)).toFixed(1)}" fill="${PALETTE.white}" font-size="12" font-weight="700">${escapeHtml(clipText(b.label, hasChildren ? 18 : 30))}</text>
      ${b.value ? `<text x="${bx + 12}" y="${(by + bh / 2 + 14).toFixed(1)}" fill="${col}" font-size="11.5" font-weight="700">${escapeHtml(clipText(b.value, hasChildren ? 18 : 32))}</text>` : ''}`

    const kids = b.children || []
    kids.forEach((c, j) => {
      const span = 226 / bk
      const cy = 22 + span * i + (span / kids.length) * (j + 0.5) - 18
      const cx = 416,
        cw = 164,
        ch = 36
      const cCol = colorOf(c.color, c.active ? PALETTE.teal : PALETTE.gold)
      const cAct = !!c.active
      html += `<path d="M${bx + bw},${bMidY.toFixed(1)} C${bx + bw + 24},${bMidY.toFixed(1)} ${cx - 24},${(cy + ch / 2).toFixed(1)} ${cx},${(cy + ch / 2).toFixed(1)}" fill="none" stroke="${cCol}" stroke-width="${cAct ? 2.4 : 1.3}" ${cAct ? 'class="v-flow" stroke-dasharray="6 5"' : 'opacity="0.55"'}/>`
      html += `<rect x="${cx}" y="${cy.toFixed(1)}" width="${cw}" height="${ch}" rx="9" fill="${PALETTE.card}" stroke="${cCol}" stroke-width="${cAct ? 2.2 : 1.1}" opacity="${cAct || !kids.some((x) => x.active) ? 1 : 0.6}"/>
        <text x="${cx + 10}" y="${(cy + 15).toFixed(1)}" fill="${PALETTE.white}" font-size="11" font-weight="650">${escapeHtml(clipText(c.label, 20))}</text>
        ${c.value ? `<text x="${cx + 10}" y="${(cy + 29).toFixed(1)}" fill="${cCol}" font-size="11" font-weight="700">${escapeHtml(clipText(c.value, 20))}</text>` : ''}`
    })
  })

  return html + rootBox
}

function renderCompare(cfg) {
  const layout = cfg.layout || 'bars'

  if (layout === 'split') {
    const drawSide = (side, x) => {
      if (!side) return ''
      const col = colorOf(side.color, PALETTE.teal)
      const rows = (side.rows || [])
        .map(
          ([k, v], i) =>
            `<text x="${x + 16}" y="${92 + i * 38}" fill="${PALETTE.muted}" font-size="12">${escapeHtml(clipText(k, 18))}</text>
             <text x="${x + 226}" y="${92 + i * 38}" text-anchor="end" fill="${PALETTE.white}" font-size="13.5" font-weight="700">${escapeHtml(clipText(v, 16))}</text>
             <line x1="${x + 16}" y1="${102 + i * 38}" x2="${x + 226}" y2="${102 + i * 38}" stroke="${PALETTE.line}"/>`,
        )
        .join('')
      return `<rect x="${x}" y="22" width="242" height="224" rx="14" fill="${PALETTE.card}" stroke="${col}" stroke-width="1.8"/>
        <text x="${x + 16}" y="48" fill="${col}" font-size="14" font-weight="750">${escapeHtml(clipText(side.title, 24))}</text>
        ${side.badge ? `<text x="${x + 16}" y="66" fill="${PALETTE.muted}" font-size="11.5">${escapeHtml(clipText(side.badge, 30))}</text>` : ''}${rows}`
    }
    const mid = `<circle cx="300" cy="134" r="18" fill="${PALETTE.cardDark}" stroke="${PALETTE.gold}"/><text x="300" y="139" text-anchor="middle" fill="${PALETTE.gold}" font-size="12" font-weight="800">${escapeHtml(clipText(cfg.centerArrow || 'vs', 4))}</text>`
    return drawSide(cfg.left, 24) + drawSide(cfg.right, 334) + mid
  }

  if (layout === 'funnel') {
    const stages = cfg.stages || []
    const k = Math.max(1, stages.length)
    const maxV = Math.max(1, ...stages.map((s) => num(s.value, 0)))
    const h = Math.min(38, Math.floor(196 / k) - 8)
    return stages
      .map((s, i) => {
        const y = 28 + i * (h + 10)
        const ratio = Math.max(0.18, num(s.value, 0) / maxV)
        const w = 380 * ratio
        const x = 300 - w / 2
        const col = colorOf(s.color, i === k - 1 ? PALETTE.teal : PALETTE.gold)
        return `<rect x="${x.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="8" fill="${col}" opacity="${0.92 - i * 0.08}"/>
          <text x="300" y="${y + h / 2 + 5}" text-anchor="middle" fill="#2c1e20" font-size="12.5" font-weight="800">${escapeHtml(clipText(s.label, 22))} · ${escapeHtml(s.pct || fmtVal(s.value))}</text>`
      })
      .join('')
  }

  if (layout === 'scale') {
    const l = cfg.left || { label: 'A', value: 50 }
    const r = cfg.right || { label: 'B', value: 50 }
    const lv = num(l.value, 0)
    const rv = num(r.value, 0)
    const diff = (rv - lv) / (Math.abs(lv) + Math.abs(rv) || 1)
    const angle = Math.max(-14, Math.min(14, diff * 18))
    const lCol = colorOf(l.color, PALETTE.coral)
    const rCol = colorOf(r.color, PALETTE.teal)
    return `
      <polygon points="300,148 278,214 322,214" fill="${PALETTE.muted}" opacity="0.7"/>
      <rect x="240" y="214" width="120" height="8" rx="4" fill="${PALETTE.muted}"/>
      <g transform="rotate(${angle.toFixed(2)} 300 148)">
        <line x1="120" y1="148" x2="480" y2="148" stroke="${PALETTE.white}" stroke-width="5" stroke-linecap="round"/>
        <circle cx="300" cy="148" r="8" fill="${PALETTE.gold}"/>
        <rect x="74" y="84" width="136" height="54" rx="11" fill="${PALETTE.card}" stroke="${lCol}" stroke-width="2"/>
        <text x="142" y="106" text-anchor="middle" fill="${PALETTE.white}" font-size="12" font-weight="700">${escapeHtml(clipText(l.label, 18))}</text>
        <text x="142" y="127" text-anchor="middle" fill="${lCol}" font-size="15" font-weight="800">${escapeHtml(l.display || fmtVal(lv))}</text>
        <rect x="390" y="84" width="136" height="54" rx="11" fill="${PALETTE.card}" stroke="${rCol}" stroke-width="2"/>
        <text x="458" y="106" text-anchor="middle" fill="${PALETTE.white}" font-size="12" font-weight="700">${escapeHtml(clipText(r.label, 18))}</text>
        <text x="458" y="127" text-anchor="middle" fill="${rCol}" font-size="15" font-weight="800">${escapeHtml(r.display || fmtVal(rv))}</text>
      </g>
      ${cfg.verdict ? `<text x="300" y="250" text-anchor="middle" fill="${PALETTE.gold}" font-size="13.5" font-weight="700">${escapeHtml(clipText(cfg.verdict, 48))}</text>` : ''}`
  }

  if (layout === 'radar') {
    const axes = cfg.axes || []
    const k = Math.max(3, axes.length)
    const cx = 300,
      cy = 138,
      R = 88
    const pt = (i, pct) => {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / k
      const r = (R * Math.max(0, Math.min(100, pct))) / 100
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
    }
    const rings = [33, 66, 100]
      .map(
        (pct) =>
          `<polygon points="${axes.map((_, i) => pt(i, pct).map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${PALETTE.line}"/>`,
      )
      .join('')
    const spokes = axes
      .map((ax, i) => {
        const [ex, ey] = pt(i, 100)
        const [lx, ly] = pt(i, 122)
        const anchor = lx < cx - 18 ? 'end' : lx > cx + 18 ? 'start' : 'middle'
        return `<line x1="${cx}" y1="${cy}" x2="${ex.toFixed(1)}" y2="${ey.toFixed(1)}" stroke="${PALETTE.line}"/>
          <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anchor}" fill="${PALETTE.white}" font-size="11.5" font-weight="650">${escapeHtml(clipText(ax.label, 16))} (${fmtVal(ax.value)})</text>`
      })
      .join('')
    const poly = `<polygon points="${axes.map((ax, i) => pt(i, num(ax.value, 0)).map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="${PALETTE.teal}" fill-opacity="0.28" stroke="${PALETTE.teal}" stroke-width="2.5"/>`
    const cmp = cfg.compareAxes?.length
      ? `<polygon points="${cfg.compareAxes.map((v, i) => pt(i, num(v, 0)).map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="${PALETTE.coral}" fill-opacity="0.16" stroke="${PALETTE.coral}" stroke-width="2" stroke-dasharray="5 4"/>`
      : ''
    return rings + spokes + cmp + poly
  }

  if (layout === 'concentric') {
    const rings = cfg.rings || []
    const k = Math.max(1, rings.length)
    const cx = 195,
      cy = 136
    const circles = rings
      .map((r, i) => {
        const radius = 108 - i * (74 / k)
        const col = colorOf(r.color, [PALETTE.violet, PALETTE.gold, PALETTE.teal, PALETTE.coral][i % 4])
        const ly = 56 + i * 54
        return `<circle cx="${cx}" cy="${cy}" r="${radius.toFixed(1)}" fill="${col}" fill-opacity="0.18" stroke="${col}" stroke-width="2"/>
          <line x1="${(cx + radius * 0.65).toFixed(1)}" y1="${ly}" x2="345" y2="${ly}" stroke="${col}" stroke-dasharray="4 3"/>
          <rect x="348" y="${ly - 20}" width="228" height="40" rx="10" fill="${PALETTE.card}" stroke="${col}" stroke-width="1.3"/>
          <text x="360" y="${ly - 2}" fill="${col}" font-size="12" font-weight="750">${escapeHtml(clipText(r.label, 24))}</text>
          ${r.value ? `<text x="360" y="${ly + 14}" fill="${PALETTE.white}" font-size="12" font-weight="600">${escapeHtml(clipText(r.value, 26))}</text>` : ''}`
      })
      .join('')
    return circles
  }

  // Default 'bars'
  const items = cfg.items || []
  const maxV = Math.max(1, num(cfg.max, 0), ...items.map((it) => num(it.max, num(it.value, 0))), num(cfg.threshold?.value, 0))
  const lx = 174,
    rw = 330
  const rowH = Math.min(46, Math.floor(204 / Math.max(1, items.length)))
  const bars = items
    .map((it, i) => {
      const y = 38 + i * rowH
      const v = Math.max(0, num(it.value, 0))
      const bw = (rw * v) / maxV
      const col = colorOf(it.color, i === 0 ? PALETTE.gold : PALETTE.teal)
      return `<text x="${lx - 12}" y="${y + 18}" text-anchor="end" fill="${PALETTE.white}" font-size="12.5" font-weight="600">${escapeHtml(clipText(it.label, 20))}</text>
        <rect x="${lx}" y="${y + 4}" width="${rw}" height="18" rx="9" fill="rgba(255,255,255,0.12)"/>
        <rect x="${lx}" y="${y + 4}" width="${bw.toFixed(1)}" height="18" rx="9" fill="${col}"/>
        <text x="${lx + rw + 10}" y="${y + 18}" fill="${col}" font-size="12.5" font-weight="750">${escapeHtml(it.display || fmtVal(v))}</text>`
    })
    .join('')

  let thresh = ''
  if (cfg.threshold && Number.isFinite(Number(cfg.threshold.value))) {
    const tx = lx + (rw * Number(cfg.threshold.value)) / maxV
    thresh = `<line x1="${tx.toFixed(1)}" y1="24" x2="${tx.toFixed(1)}" y2="236" stroke="${PALETTE.coral}" stroke-width="2" stroke-dasharray="5 4"/>
      <text x="${tx.toFixed(1)}" y="18" text-anchor="middle" fill="${PALETTE.coral}" font-size="11.5" font-weight="750">${escapeHtml(clipText(cfg.threshold.label || 'Ngưỡng', 20))}</text>`
  }
  return bars + thresh
}

function renderTimeline(cfg) {
  if (cfg.mode === 'ccc') {
    const dio = Math.max(0, num(cfg.dio, 50))
    const dso = Math.max(0, num(cfg.dso, 35))
    const dpo = Math.max(0, num(cfg.dpo, 25))
    const ccc = dio + dso - dpo
    const maxSpan = Math.max(1, dio + dso, dpo)
    const x0 = 40,
      w = 520
    const px = (d) => (w * d) / maxSpan
    const wDio = px(dio),
      wDso = px(dso),
      wDpo = px(dpo)
    const cccCol = ccc <= 0 ? PALETTE.teal : ccc <= 45 ? PALETTE.gold : PALETTE.coral
    return `
      <text x="${x0}" y="42" fill="${PALETTE.muted}" font-size="12" font-weight="650">Chu kỳ hoạt động (DIO + DSO = ${fmtVal(dio + dso)} ngày)</text>
      <rect x="${x0}" y="54" width="${wDio.toFixed(1)}" height="36" rx="6" fill="${PALETTE.gold}"/>
      <text x="${(x0 + wDio / 2).toFixed(1)}" y="77" text-anchor="middle" fill="#2c1e20" font-size="12.5" font-weight="800">DIO ${fmtVal(dio)}d</text>
      <rect x="${(x0 + wDio + 2).toFixed(1)}" y="54" width="${Math.max(4, wDso - 2).toFixed(1)}" height="36" rx="6" fill="${PALETTE.violet}"/>
      <text x="${(x0 + wDio + wDso / 2).toFixed(1)}" y="77" text-anchor="middle" fill="#2c1e20" font-size="12.5" font-weight="800">DSO ${fmtVal(dso)}d</text>
      <text x="${x0}" y="122" fill="${PALETTE.muted}" font-size="12" font-weight="650">Tín dụng nhà cung cấp (DPO = ${fmtVal(dpo)} ngày)</text>
      <rect x="${x0}" y="134" width="${wDpo.toFixed(1)}" height="32" rx="6" fill="${PALETTE.teal}"/>
      <text x="${(x0 + wDpo / 2).toFixed(1)}" y="155" text-anchor="middle" fill="#2c1e20" font-size="12" font-weight="800">DPO ${fmtVal(dpo)}d</text>
      <rect x="140" y="196" width="320" height="44" rx="12" fill="${PALETTE.cardDark}" stroke="${cccCol}" stroke-width="1.8"/>
      <text x="300" y="223" text-anchor="middle" fill="${cccCol}" font-size="15" font-weight="800">CCC = ${fmtVal(ccc)} ngày ${ccc < 0 ? '(Tiền về trước)' : ''}</text>`
  }

  if (cfg.mode === 'rays') {
    const flows = cfg.flows || []
    const x0 = 56,
      x1 = 556,
      baseY = 178
    const n = Math.max(1, flows.length - 1)
    const maxAbs = Math.max(1, ...flows.flatMap((f) => [Math.abs(num(f.cf, 0)), Math.abs(num(f.pv, 0))]))
    return (
      `<line x1="${x0}" y1="${baseY}" x2="${x1}" y2="${baseY}" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>` +
      flows
        .map((f, i) => {
          const x = x0 + ((x1 - x0) * i) / n
          const hCf = (90 * Math.abs(num(f.cf, 0))) / maxAbs
          const hPv = (90 * Math.abs(num(f.pv, 0))) / maxAbs
          const isNeg = num(f.cf, 0) < 0
          const col = isNeg ? PALETTE.coral : PALETTE.teal
          const barY = isNeg ? baseY : baseY - hCf
          const pvY = isNeg ? baseY : baseY - hPv
          return `<rect x="${(x - 16).toFixed(1)}" y="${barY.toFixed(1)}" width="14" height="${Math.max(4, hCf).toFixed(1)}" rx="3" fill="${PALETTE.gold}" opacity="0.5"/>
            <rect x="${(x + 2).toFixed(1)}" y="${pvY.toFixed(1)}" width="14" height="${Math.max(4, hPv).toFixed(1)}" rx="3" fill="${col}"/>
            <text x="${x.toFixed(1)}" y="${isNeg ? baseY - 10 : baseY + 18}" text-anchor="middle" fill="${PALETTE.white}" font-size="11.5" font-weight="700">${escapeHtml(f.label || 'T' + f.t)}</text>
            <text x="${x.toFixed(1)}" y="${isNeg ? baseY + hCf + 16 : pvY - 8}" text-anchor="middle" fill="${col}" font-size="11.5" font-weight="750">${fmtVal(f.pv)}</text>`
        })
        .join('') +
      `<text x="300" y="250" text-anchor="middle" fill="${PALETTE.muted}" font-size="11.5">${escapeHtml(cfg.totalLabel || 'Vàng mờ: Dòng tiền gốc · Sáng: Hiện giá PV')}</text>`
    )
  }

  // Default 'gantt'
  const tasks = cfg.tasks || []
  const maxT = Math.max(1, num(cfg.maxTime, 0), ...tasks.map((t) => num(t.end, 0) + num(t.slack, 0)))
  const x0 = 132,
    w = 428
  const rowH = Math.min(38, Math.floor(194 / Math.max(1, tasks.length)))
  const rows = tasks
    .map((t, i) => {
      const y = 38 + i * rowH
      const s = num(t.start, 0)
      const e = Math.max(s, num(t.end, s))
      const sl = Math.max(0, num(t.slack, 0))
      const bx = x0 + (w * s) / maxT
      const bw = Math.max(8, (w * (e - s)) / maxT)
      const sw = (w * sl) / maxT
      const col = t.critical ? PALETTE.coral : colorOf(t.color, PALETTE.teal)
      return `<text x="${x0 - 10}" y="${y + 17}" text-anchor="end" fill="${PALETTE.white}" font-size="12" font-weight="650">${escapeHtml(clipText(t.label, 16))}</text>
        <rect x="${bx.toFixed(1)}" y="${y + 3}" width="${bw.toFixed(1)}" height="20" rx="5" fill="${col}"/>
        ${sl > 0 ? `<rect x="${(bx + bw).toFixed(1)}" y="${y + 8}" width="${sw.toFixed(1)}" height="10" rx="3" fill="none" stroke="${PALETTE.gold}" stroke-dasharray="4 3"/>` : ''}
        <text x="${(bx + bw + sw + 6).toFixed(1)}" y="${y + 17}" fill="${col}" font-size="11" font-weight="700">${fmtVal(e - s)}${cfg.unit || 'd'}${t.critical ? ' ★' : sl > 0 ? ` (+${fmtVal(sl)})` : ''}</text>`
    })
    .join('')

  const footer = cfg.totalLabel
    ? `<text x="300" y="252" text-anchor="middle" fill="${PALETTE.gold}" font-size="12.5" font-weight="700">${escapeHtml(clipText(cfg.totalLabel, 54))}</text>`
    : ''
  return rows + footer
}

function renderStatements3(cfg) {
  const drawPanel = (panel, x, col) => {
    if (!panel) return ''
    const rows = (panel.rows || [])
      .map(
        ([k, v], i) =>
          `<text x="${x + 12}" y="${78 + i * 33}" fill="${PALETTE.muted}" font-size="11">${escapeHtml(clipText(k, 14))}</text>
           <text x="${x + 156}" y="${78 + i * 33}" text-anchor="end" fill="${PALETTE.white}" font-size="12" font-weight="700">${escapeHtml(clipText(v, 11))}</text>
           <line x1="${x + 12}" y1="${87 + i * 33}" x2="${x + 156}" y2="${87 + i * 33}" stroke="${PALETTE.line}"/>`,
      )
      .join('')
    return `<rect x="${x}" y="22" width="168" height="218" rx="13" fill="${PALETTE.card}" stroke="${col}" stroke-width="1.6"/>
      <text x="${x + 12}" y="46" fill="${col}" font-size="13" font-weight="750">${escapeHtml(clipText(panel.title || '', 19))}</text>
      ${panel.highlight ? `<rect x="${x + 10}" y="204" width="148" height="26" rx="7" fill="${PALETTE.cardDark}"/><text x="${x + 84}" y="221" text-anchor="middle" fill="${col}" font-size="11.5" font-weight="800">${escapeHtml(clipText(panel.highlight, 22))}</text>` : ''}${rows}`
  }
  const arrow = (x1, x2, label, col) =>
    `<line x1="${x1}" y1="128" x2="${x2 - 5}" y2="128" stroke="${col}" stroke-width="2.4" stroke-dasharray="5 4" class="v-flow"/>` +
    arrowHead(x2, 128, 0, col, 6) +
    (label ? `<text x="${(x1 + x2) / 2}" y="114" text-anchor="middle" fill="${col}" font-size="10.5" font-weight="750">${escapeHtml(clipText(label, 12))}</text>` : '')

  const links = cfg.links || []
  return (
    drawPanel(cfg.is, 18, PALETTE.gold) +
    arrow(188, 214, links[0]?.label || '', PALETTE.gold) +
    drawPanel(cfg.cf, 216, PALETTE.teal) +
    arrow(386, 412, links[1]?.label || '', PALETTE.teal) +
    drawPanel(cfg.bs, 414, PALETTE.violet)
  )
}

const ENGINES = {
  loop: renderLoop,
  pipeline: renderPipeline,
  curves: renderCurves,
  waterfall: renderWaterfall,
  matrix2x2: renderMatrix2x2,
  tree: renderTree,
  compare: renderCompare,
  timeline: renderTimeline,
  statements3: renderStatements3,
}

export function renderVisualSvg(type, config = {}) {
  const fn = ENGINES[type]
  if (!fn) throw new Error(`Unknown visual engine type: ${type}`)
  const inner = fn(config)
  if (/NaN|undefined/.test(inner)) {
    throw new Error(`Invalid SVG output (NaN/undefined) in engine "${type}"`)
  }
  const label = escapeHtml(config.ariaLabel || `Minh họa ${type}`)
  return `<svg class="v-svg" viewBox="0 0 600 270" role="img" aria-label="${label}">${inner}</svg>`
}

export function evaluateVisualSpec(spec) {
  if (!spec || !Array.isArray(spec.scenes) || spec.scenes.length !== 3) {
    throw new Error('Visual spec must define exactly 3 scenes')
  }
  let interactiveCount = 0
  for (const s of spec.scenes) {
    if (!s.shortTitle || !s.caption || !ENGINES[s.type]) {
      throw new Error(`Invalid scene metadata/type: ${s?.type}`)
    }
    if (Array.isArray(s.states) && s.states.length >= 2) {
      interactiveCount++
      for (const st of s.states) {
        renderVisualSvg(s.type, st.config)
      }
    } else if (s.slider && typeof s.build === 'function') {
      interactiveCount++
      const { min, max, value } = s.slider
      for (const v of [min, value, max]) {
        renderVisualSvg(s.type, s.build(v))
      }
    } else if (s.config) {
      renderVisualSvg(s.type, s.config)
    } else {
      throw new Error(`Scene "${s.shortTitle}" has neither states, slider, nor config`)
    }
  }
  if (interactiveCount < 2) {
    throw new Error('At least 2 of 3 mechanism scenes must be interactive')
  }
  const pg = spec.playground
  if (!pg || !pg.title || !Array.isArray(pg.inputs) || pg.inputs.length < 2 || typeof pg.compute !== 'function') {
    throw new Error('Visual spec must define an interactive playground with >= 2 inputs')
  }
  const sampleVectors = [
    Object.fromEntries(pg.inputs.map((inp) => [inp.key, inp.min])),
    Object.fromEntries(pg.inputs.map((inp) => [inp.key, inp.value])),
    Object.fromEntries(pg.inputs.map((inp) => [inp.key, inp.max])),
  ]
  for (const vec of sampleVectors) {
    const out = pg.compute(vec)
    if (!out || !Array.isArray(out.outputs) || !out.outputs.length || !Array.isArray(out.bars) || !out.bars.length || !out.takeaway) {
      throw new Error(`Playground "${pg.title}" returned incomplete output`)
    }
    for (const b of out.bars) {
      if (!Number.isFinite(b.value) || !Number.isFinite(b.max) || b.max <= 0) {
        throw new Error(`Playground "${pg.title}" returned non-finite bar metrics`)
      }
    }
  }
  if (!Array.isArray(spec.workedChips) || spec.workedChips.length < 3) {
    throw new Error('Visual spec must define at least 3 workedChips')
  }
  if (spec.workedVisual) {
    if (!ENGINES[spec.workedVisual.type] || !Array.isArray(spec.workedVisual.steps) || !spec.workedVisual.steps.length) {
      throw new Error('Invalid workedVisual definition')
    }
    for (const cfg of spec.workedVisual.steps) {
      renderVisualSvg(spec.workedVisual.type, cfg)
    }
  }
  if (!Array.isArray(spec.trapVisuals) || spec.trapVisuals.length !== 3) {
    throw new Error('Visual spec must define exactly 3 trapVisuals')
  }
  if (!Array.isArray(spec.miniCaseChips) || spec.miniCaseChips.length < 3) {
    throw new Error('Visual spec must define at least 3 miniCaseChips')
  }
}

export function mountMechanismTheatre(root, lesson, spec) {
  const scenes = spec.scenes
  let sceneIdx = 0
  let stateIdx = 0
  let sliderVal = scenes[0].slider?.value ?? 0
  let timer = null
  let rafId = 0

  const stop = () => {
    clearInterval(timer)
    cancelAnimationFrame(rafId)
    timer = null
    rafId = 0
    const btn = root.querySelector('.v-play')
    if (btn) {
      btn.textContent = '▶ Phát chuỗi'
      btn.setAttribute('aria-pressed', 'false')
    }
  }

  function currentConfig() {
    const s = scenes[sceneIdx]
    if (s.states) return s.states[stateIdx].config
    if (s.slider) return s.build(sliderVal)
    return s.config
  }

  function drawStage() {
    const s = scenes[sceneIdx]
    const stage = root.querySelector('.v-stage')
    const cfg = currentConfig()
    stage.innerHTML = renderVisualSvg(s.type, cfg)
    const isDraggable = !!(s.slider && s.type === 'curves')
    stage.style.cursor = isDraggable ? 'ew-resize' : 'default'
    stage.style.touchAction = isDraggable ? 'pan-y' : 'auto'
    if (isDraggable) {
      const updateDrag = (e) => {
        const svg = stage.querySelector('svg')
        if (!svg) return
        const rect = svg.getBoundingClientRect()
        const frac = Math.max(0, Math.min(1, (((e.clientX - rect.left) / rect.width) * 600 - 66) / 500))
        const { min, max, step = 1 } = s.slider
        sliderVal = Number((min + Math.round(((max - min) * frac) / step) * step).toFixed(4))
        sliderVal = Math.max(min, Math.min(max, sliderVal))
        const input = root.querySelector('.v-slider input')
        const out = root.querySelector('.v-slider output')
        if (input) input.value = sliderVal
        if (out) out.value = fmtVal(sliderVal) + (s.slider.unit ? ' ' + s.slider.unit : '')
        drawStage()
      }
      stage.onpointerdown = (e) => {
        if (!e.isPrimary || e.button !== 0) return
        stop()
        stage.setPointerCapture(e.pointerId)
        updateDrag(e)
      }
      stage.onpointermove = (e) => {
        if (stage.hasPointerCapture(e.pointerId)) updateDrag(e)
      }
    } else {
      stage.onpointerdown = null
      stage.onpointermove = null
    }
  }

  function renderAll() {
    const s = scenes[sceneIdx]
    const m = lesson.mechanisms[sceneIdx]
    if (s.slider && (sliderVal < s.slider.min || sliderVal > s.slider.max)) {
      sliderVal = s.slider.value
    }

    const controlsHtml = s.states
      ? `<div class="v-toggles" role="group" aria-label="Chuyển trạng thái">${s.states
          .map(
            (st, i) =>
              `<button type="button" class="v-state" data-state="${i}" aria-pressed="${i === stateIdx}">${escapeHtml(st.label)}</button>`,
          )
          .join('')}</div>`
      : s.slider
        ? `<label class="v-slider"><span>${escapeHtml(s.slider.label)} <output>${fmtVal(sliderVal)}${s.slider.unit ? ' ' + escapeHtml(s.slider.unit) : ''}</output></span><input type="range" min="${s.slider.min}" max="${s.slider.max}" step="${s.slider.step || 1}" value="${sliderVal}"></label>`
        : ''

    root.innerHTML = `
      <div class="v-head">
        <div class="v-tabs" role="tablist">${scenes
          .map(
            (sc, i) =>
              `<button type="button" role="tab" class="outlined v-tab" data-scene="${i}" aria-selected="${i === sceneIdx}" aria-pressed="${i === sceneIdx}"><b>0${i + 1}</b> ${escapeHtml(sc.shortTitle)}</button>`,
          )
          .join('')}</div>
        <button type="button" class="outlined v-play" aria-pressed="${!!timer}">${timer ? '❚❚ Tạm dừng' : '▶ Phát chuỗi'}</button>
      </div>
      <div class="v-studio">
        <div class="v-stage"></div>
        ${controlsHtml}
        <p class="v-caption">${renderRichText(s.caption)}</p>
      </div>
      <div class="v-takeaways">
        <div class="v-chips">${m.points.map((pt) => `<div class="v-chip">${renderRichText(pt)}</div>`).join('')}</div>
        <details class="deep-read"><summary>Đọc giải thích cơ chế đầy đủ (${escapeHtml(m.heading)})</summary><p>${renderRichText(m.body)}</p></details>
      </div>`

    drawStage()

    root.querySelectorAll('[data-scene]').forEach((b) => {
      b.onclick = () => {
        stop()
        sceneIdx = Number(b.dataset.scene)
        stateIdx = 0
        sliderVal = scenes[sceneIdx].slider?.value ?? 0
        renderAll()
      }
    })

    root.querySelectorAll('[data-state]').forEach((b) => {
      b.onclick = () => {
        stop()
        stateIdx = Number(b.dataset.state)
        root.querySelectorAll('[data-state]').forEach((el) => el.setAttribute('aria-pressed', el === b))
        drawStage()
      }
    })

    const range = root.querySelector('.v-slider input')
    if (range) {
      range.oninput = () => {
        stop()
        sliderVal = range.valueAsNumber
        root.querySelector('.v-slider output').value =
          fmtVal(sliderVal) + (s.slider.unit ? ' ' + s.slider.unit : '')
        drawStage()
      }
    }

    root.querySelector('.v-play').onclick = () => {
      if (timer) return stop()
      const btn = root.querySelector('.v-play')
      btn.textContent = '❚❚ Tạm dừng'
      btn.setAttribute('aria-pressed', 'true')
      timer = setInterval(() => {
        const cur = scenes[sceneIdx]
        if (cur.states && stateIdx < cur.states.length - 1) {
          stateIdx++
          renderAll()
          return
        }
        sceneIdx = (sceneIdx + 1) % scenes.length
        stateIdx = 0
        sliderVal = scenes[sceneIdx].slider?.value ?? 0
        renderAll()
        if (scenes[sceneIdx].slider) {
          const sl = scenes[sceneIdx].slider
          const start = performance.now()
          const stepAnim = (now) => {
            if (!timer) return
            const t = Math.min(1, (now - start) / 2200)
            const sStep = sl.step || 1
            sliderVal = Number((sl.min + Math.round(((sl.max - sl.min) * t) / sStep) * sStep).toFixed(4))
            const inp = root.querySelector('.v-slider input')
            const out = root.querySelector('.v-slider output')
            if (inp) inp.value = sliderVal
            if (out) out.value = fmtVal(sliderVal) + (sl.unit ? ' ' + sl.unit : '')
            drawStage()
            if (t < 1) rafId = requestAnimationFrame(stepAnim)
          }
          rafId = requestAnimationFrame(stepAnim)
        }
      }, 3000)
    }
  }

  renderAll()
  return stop
}

export function mountFormulaPlayground(root, lesson, spec) {
  const pg = spec.playground
  const values = Object.fromEntries(pg.inputs.map((inp) => [inp.key, inp.value]))
  const activeFormula = lesson.formulas[pg.formulaIndex] || lesson.formulas[0]

  root.innerHTML = `
    <div class="f-lab">
      <div class="f-lab-head">
        <div><div class="tag">Thử nghiệm công thức trực tiếp</div><h3>${escapeHtml(pg.title)}</h3></div>
        <button type="button" class="outlined f-reset">Đặt lại</button>
      </div>
      <div class="math-expr">${renderMath(activeFormula.math)}</div>
      <div class="f-lab-grid">
        <div class="f-inputs">
          ${pg.inputs
            .map(
              (inp) => `<label class="dial"><span>${escapeHtml(inp.label)} <output data-out="${escapeHtml(inp.key)}"></output></span><input type="range" data-key="${escapeHtml(inp.key)}" min="${inp.min}" max="${inp.max}" step="${inp.step || 1}" value="${inp.value}"></label>`,
            )
            .join('')}
          <p class="f-verdict" role="status"></p>
        </div>
        <div class="f-display">
          <div class="f-kpis"></div>
          <div class="f-bars"></div>
        </div>
      </div>
      <details class="deep-read">
        <summary>Xem toàn bộ ${lesson.formulas.length} công thức chuẩn &amp; quy tắc áp dụng</summary>
        <div class="formula-grid">
          ${lesson.formulas
            .map(
              (f) => `<div class="formula-card">
                <div class="formula-name">${escapeHtml(f.name)}</div>
                <div class="math-expr">${renderMath(f.math)}</div>
                <p class="formula-vars">${renderRichText(f.vars)}</p>
                <p class="formula-rule"><strong>Quy tắc áp dụng:</strong> ${renderRichText(f.rule)}</p>
              </div>`,
            )
            .join('')}
        </div>
      </details>
    </div>`

  const draw = () => {
    for (const inp of pg.inputs) {
      const outEl = root.querySelector(`[data-out="${inp.key}"]`)
      if (outEl) outEl.value = fmtVal(values[inp.key]) + (inp.unit ? ' ' + inp.unit : '')
    }
    const res = pg.compute(values)
    root.querySelector('.f-kpis').innerHTML = res.outputs
      .map(
        (o) =>
          `<div class="f-kpi tone-${escapeHtml(o.tone || 'accent')}"><span>${escapeHtml(o.label)}</span><strong>${escapeHtml(String(o.value))}</strong></div>`,
      )
      .join('')
    root.querySelector('.f-bars').innerHTML = res.bars
      .map((b) => {
        const pct = Math.max(0, Math.min(100, (Math.max(0, num(b.value, 0)) / (num(b.max, 1) || 1)) * 100))
        return `<div class="f-bar"><span>${escapeHtml(b.label)}</span><i><b class="fill-${escapeHtml(b.color || 'teal')}" style="width:${pct.toFixed(1)}%"></b></i><strong>${escapeHtml(b.display || fmtVal(b.value))}</strong></div>`
      })
      .join('')
    root.querySelector('.f-verdict').innerHTML = renderRichText(res.takeaway)
  }

  root.querySelectorAll('input[data-key]').forEach((inp) => {
    inp.oninput = () => {
      values[inp.dataset.key] = inp.valueAsNumber
      draw()
    }
  })

  root.querySelector('.f-reset').onclick = () => {
    for (const inp of pg.inputs) {
      values[inp.key] = inp.value
      const el = root.querySelector(`input[data-key="${inp.key}"]`)
      if (el) el.value = inp.value
    }
    draw()
  }

  draw()
  return () => {}
}

function renderWorkedTable(tbl, activeStep, totalSteps, showAll) {
  if (!tbl) return ''
  const rowCount = tbl.rows.length
  const highlightIdx = showAll ? -1 : Math.min(rowCount - 1, Math.floor(((activeStep + 1) / totalSteps) * rowCount) - 1)
  const cls = `worked-table${tbl.hasTotal ? ' has-total' : ''}${tbl.alignText ? ' text-table' : ''}`
  return `<div class="table-wrap"><table class="${cls}">
    ${tbl.caption ? `<caption>${renderRichText(tbl.caption)}</caption>` : ''}
    <thead><tr>${tbl.headers.map((h) => `<th>${renderRichText(h)}</th>`).join('')}</tr></thead>
    <tbody>${tbl.rows
      .map((r, ri) => {
        const rCls = showAll ? '' : ri === highlightIdx ? 'row-active' : ri > highlightIdx ? 'row-dim' : ''
        return `<tr class="${rCls}">${r.map((c) => `<td>${renderRichText(c)}</td>`).join('')}</tr>`
      })
      .join('')}</tbody>
  </table></div>`
}

export function mountWorkedStepper(root, lesson, spec) {
  const we = lesson.workedExample
  const total = we.steps.length
  let step = 0
  let showAll = false
  let timer = null

  const stop = () => {
    clearInterval(timer)
    timer = null
    const btn = root.querySelector('.w-play')
    if (btn) btn.textContent = '▶ Tự động'
  }

  function render() {
    const curStep = we.steps[step]
    const wv = spec.workedVisual
    const visIdx = wv ? Math.min(showAll ? total - 1 : step, wv.steps.length - 1) : 0
    const visualHtml = wv ? `<div class="v-studio w-vis">${renderVisualSvg(wv.type, wv.steps[visIdx])}</div>` : ''

    root.innerHTML = `
      <section class="worked-card w-stepper">
        <div class="worked-meta">
          <span class="tag">Ví dụ giải từng bước</span>
          <span class="industry-badge">${escapeHtml(we.industry)} · ${escapeHtml(we.company)}</span>
        </div>
        <div class="kpi-chips">
          ${spec.workedChips.map((c) => `<div class="kpi-chip"><small>${escapeHtml(c.label)}</small><strong>${escapeHtml(c.value)}</strong></div>`).join('')}
        </div>
        <details class="deep-read compact"><summary>Xem đề bài đầy đủ</summary><p>${renderRichText(we.setup)}</p></details>
        <div class="w-controls">
          <div class="w-steps-nav">${we.steps
            .map(
              (_, i) =>
                `<button type="button" class="outlined w-step-btn" data-step="${i}" aria-pressed="${!showAll && i === step}">Bước ${i + 1}</button>`,
            )
            .join('')}</div>
          <div class="line">
            <button type="button" class="outlined w-play">${timer ? '❚❚ Dừng' : '▶ Tự động'}</button>
            <button type="button" class="outlined w-all" aria-pressed="${showAll}">${showAll ? 'Xem từng bước' : 'Xem hết'}</button>
          </div>
        </div>
        ${visualHtml}
        ${
          showAll
            ? `<ol class="worked-steps">${we.steps.map((st) => `<li><strong>${escapeHtml(st.label)}:</strong> ${renderRichText(st.detail)}</li>`).join('')}</ol>`
            : `<div class="w-active-step">
                <div class="w-step-badge">Bước ${step + 1} / ${total}</div>
                <h4>${escapeHtml(curStep.label)}</h4>
                <p>${renderRichText(curStep.detail)}</p>
                <div class="w-pager">
                  <button type="button" class="outlined w-prev" ${step === 0 ? 'disabled' : ''}>← Trước</button>
                  <button type="button" class="primary w-next" ${step === total - 1 ? 'disabled' : ''}>Bước tiếp →</button>
                </div>
              </div>`
        }
        ${renderWorkedTable(we.table, step, total, showAll)}
        <p class="worked-conclusion${!showAll && step < total - 1 ? ' is-pending' : ''}"><strong>Kết luận:</strong> ${renderRichText(we.conclusion)}</p>
      </section>`

    root.querySelectorAll('[data-step]').forEach((b) => {
      b.onclick = () => {
        stop()
        showAll = false
        step = Number(b.dataset.step)
        render()
      }
    })
    root.querySelector('.w-all').onclick = () => {
      stop()
      showAll = !showAll
      render()
    }
    const prev = root.querySelector('.w-prev')
    if (prev)
      prev.onclick = () => {
        stop()
        if (step > 0) step--
        render()
      }
    const next = root.querySelector('.w-next')
    if (next)
      next.onclick = () => {
        stop()
        if (step < total - 1) step++
        render()
      }
    root.querySelector('.w-play').onclick = () => {
      if (timer) return stop()
      showAll = false
      if (step >= total - 1) step = 0
      render()
      const btn = root.querySelector('.w-play')
      btn.textContent = '❚❚ Dừng'
      timer = setInterval(() => {
        if (step < total - 1) {
          step++
          render()
        } else {
          stop()
        }
      }, 2400)
    }
  }

  render()
  return stop
}

export function mountTrapCards(root, lesson, spec) {
  const flipped = new Set()

  function render() {
    const allFlipped = flipped.size === 3
    root.innerHTML = `
      <div class="traps-box">
        <div class="line between">
          <div class="tag">3 hiểu nhầm kinh điển · Bấm thẻ để lật bẫy</div>
          <button type="button" class="outlined trap-all">${allFlipped ? 'Úp lại' : 'Lật tất cả'}</button>
        </div>
        <div class="trap-grid">
          ${lesson.traps
            .map((t, idx) => {
              const tv = spec.trapVisuals[idx]
              const isOpen = flipped.has(idx)
              return `<button type="button" class="trap-card${isOpen ? ' flipped' : ''}" data-trap="${idx}" aria-expanded="${isOpen}">
                <div class="trap-card-top">
                  <span class="trap-num">0${idx + 1}</span>
                  <span class="trap-pill ${isOpen ? 'pill-truth' : 'pill-myth'}">${escapeHtml(isOpen ? tv.truthBadge : tv.mythBadge)}</span>
                </div>
                <strong class="trap-title">${escapeHtml(t.title)}</strong>
                <div class="trap-metric ${isOpen ? 'metric-truth' : 'metric-myth'}">${renderRichText(isOpen ? tv.truthMetric : tv.mythMetric)}</div>
                ${
                  isOpen
                    ? `<p class="trap-detail">${renderRichText(t.detail)}</p>`
                    : `<span class="trap-hint">Bấm để vạch bẫy →</span>`
                }
              </button>`
            })
            .join('')}
        </div>
      </div>`

    root.querySelectorAll('[data-trap]').forEach((b) => {
      b.onclick = () => {
        const idx = Number(b.dataset.trap)
        if (flipped.has(idx)) flipped.delete(idx)
        else flipped.add(idx)
        render()
      }
    })
    root.querySelector('.trap-all').onclick = () => {
      if (allFlipped) flipped.clear()
      else [0, 1, 2].forEach((i) => flipped.add(i))
      render()
    }
  }

  render()
  return () => {}
}
