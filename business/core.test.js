import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import principles from './data/principles.js'
import strategy from './data/strategy.js'
import people from './data/people.js'
import market from './data/market.js'
import ops from './data/ops.js'
import finance from './data/finance.js'
import vPrinciples from './data/visuals/principles.js'
import vStrategy from './data/visuals/strategy.js'
import vPeople from './data/visuals/people.js'
import vMarket from './data/visuals/market.js'
import vOps from './data/visuals/ops.js'
import vFinance from './data/visuals/finance.js'
import { scenes } from './data/scenes.js'
import { buildCourse, defaults, controls, month, opening, passed, replay } from './core.js'
import { labs } from './labs.js'
import { escapeHtml, validateMath, renderMath, extractInlineMath, renderRichText } from './math.js'
import { renderVisualSvg, evaluateVisualSpec } from './visual-engine.js'

const VALID_LIBRARY_LINKS = new Set([
  '/accounting/#workshop',
  ...Array.from({ length: 36 }, (_, i) => `/accounting/#ch${i + 1}`),
])

const countWords = (s) =>
  String(s ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length

test('Zero-dependency math formatter renders constructs safely and rejects unbalanced braces', () => {
  const fracHtml = renderMath('\\text{NPV} = \\sum_{t=1}^{n} \\frac{CF_t}{(1+r)^t} - I_0')
  assert.ok(fracHtml.includes('m-frac') && fracHtml.includes('m-num') && fracHtml.includes('m-den'))
  assert.ok(fracHtml.includes('m-op') && fracHtml.includes('∑') && fracHtml.includes('<sub>t</sub>'))

  const sqrtHtml = renderMath('Q^* = \\sqrt{\\frac{2DS}{H}}')
  assert.ok(sqrtHtml.includes('m-sqrt') && sqrtHtml.includes('√') && sqrtHtml.includes('<sup>*</sup>'))

  const betaHtml = renderMath('\\hat{\\beta}_1')
  assert.ok(betaHtml.includes('β\u0302') && betaHtml.includes('<sub>1</sub>'))

  const xssMath = renderMath('x < 5 & y > 0')
  assert.ok(!xssMath.includes('<script>') && xssMath.includes('&lt;') && xssMath.includes('&amp;'))

  const xssRich = renderRichText('<img src=x onerror=alert(1)> **Đạt ($NPV > 0$)**')
  assert.ok(!xssRich.includes('<img') && xssRich.includes('&lt;img') && xssRich.includes('<strong>'))
  assert.ok(!xssRich.includes('**'))

  assert.throws(() => validateMath('\\frac{a}{b'))
  assert.throws(() => validateMath('a + b}'))
  assert.throws(() => renderMath('\\frac{a}'))
})

test('48 3-tier business lessons across 6 groups pass schema, density, math, non-café and cross-link checks', () => {
  const course = buildCourse([principles, strategy, people, market, ops, finance])
  assert.equal(course.length, 48)
  assert.equal(new Set(course.map((l) => l.title)).size, 48)
  for (let i = 0; i < 6; i++) {
    assert.equal(course.filter((l) => l.group === i).length, 8)
  }

  for (const l of course) {
    // Tier 1 scenario integrity
    assert.ok(
      [l.title, l.en, l.question, ...l.metrics, l.why, l.intuition].every(
        (s) => typeof s === 'string' && s.trim().length > 0,
      ),
      `Missing basic fields on lesson ${l.n}`,
    )
    assert.equal(l.metrics.length, 2, `Expected 2 metrics on lesson ${l.n}`)
    assert.equal(l.options.length, 2, `Expected 2 Tier 1 options on lesson ${l.n}`)
    assert.ok(l.options[l.best], `Invalid best index on lesson ${l.n}`)
    for (const opt of l.options) {
      assert.ok(opt.label && opt.reason && opt.values.length === 2 && opt.values.every(Number.isFinite))
    }

    // Tier 2 mechanisms, formulas, workedExample, links
    assert.equal(l.mechanisms.length, 3, `Expected 3 mechanisms on lesson ${l.n}`)
    for (const m of l.mechanisms) {
      assert.ok(m.heading && m.body && Array.isArray(m.points) && m.points.length >= 1 && m.points.every(Boolean), `Incomplete mechanism on L${l.n}`)
    }

    assert.ok(Array.isArray(l.formulas) && l.formulas.length >= 1 && l.formulas.length <= 3)
    for (const f of l.formulas) {
      assert.ok(f.name && f.math && f.vars && f.rule, `Incomplete formula on lesson ${l.n}`)
      validateMath(f.math)
      renderMath(f.math)
    }

    const we = l.workedExample
    assert.ok(we && we.company && we.industry && we.setup && we.conclusion)
    assert.ok(!/quán mộc|quán cà phê mộc/i.test(we.company), `Worked example must not use Quán Mộc on L${l.n}`)
    assert.ok(Array.isArray(we.steps) && we.steps.length >= 3, `Need >= 3 worked steps on L${l.n}`)
    for (const st of we.steps) {
      assert.ok(st.label && st.detail)
    }
    if (we.table) {
      assert.ok(Array.isArray(we.table.headers) && we.table.headers.length >= 2)
      assert.ok(Array.isArray(we.table.rows) && we.table.rows.length >= 2)
      for (const row of we.table.rows) {
        assert.equal(row.length, we.table.headers.length, `Table column mismatch on L${l.n}`)
      }
    }

    const tier2Prose = [
      ...l.mechanisms.flatMap((m) => [m.heading, m.body, ...m.points]),
      we.setup,
      ...we.steps.flatMap((s) => [s.label, s.detail]),
      we.conclusion,
    ].join(' ')
    assert.ok(countWords(tier2Prose) >= 320, `Tier 2 word count too low (${countWords(tier2Prose)}) on L${l.n}`)

    assert.ok(Array.isArray(l.links) && l.links.length >= 2 && l.links.length <= 4)
    for (const lk of l.links) {
      assert.ok(Number.isInteger(lk.ch) && lk.ch >= 1 && lk.ch <= 48 && lk.ch !== l.n && lk.note)
    }
    for (const ll of l.libraryLinks || []) {
      assert.ok(VALID_LIBRARY_LINKS.has(ll.href), `Invalid accounting link ${ll.href} on L${l.n}`)
      assert.ok(ll.label)
    }

    // Tier 3 traps & mini-case
    assert.equal(l.traps.length, 3, `Expected 3 traps on L${l.n}`)
    for (const t of l.traps) {
      assert.ok(t.title && t.detail)
    }

    const mc = l.miniCase
    assert.ok(mc && mc.company && mc.industry && mc.scenario && mc.question)
    assert.ok(!/quán mộc|quán cà phê mộc/i.test(mc.company), `Mini-case must not use Quán Mộc on L${l.n}`)
    assert.equal(mc.options.length, 4, `Expected 4 mini-case options on L${l.n}`)
    assert.equal(new Set(mc.options).size, 4, `Mini-case options must be distinct on L${l.n}`)
    assert.ok(Number.isInteger(mc.correct) && mc.correct >= 0 && mc.correct <= 3)
    assert.equal(mc.feedback.length, 4, `Expected 4 feedback entries on L${l.n}`)
    assert.ok(mc.feedback.every(Boolean))
    assert.ok(Array.isArray(mc.solutionSteps) && mc.solutionSteps.length >= 2)
    if (mc.solutionTable) {
      for (const row of mc.solutionTable.rows) {
        assert.equal(row.length, mc.solutionTable.headers.length, `Solution table column mismatch on L${l.n}`)
      }
    }
    assert.ok(mc.universityExtension && mc.universityExtension.length > 20)

    // Validate all inline math across all text fields
    const textFields = [
      l.question,
      l.why,
      l.intuition,
      ...l.mechanisms.flatMap((m) => [m.heading, m.body, ...m.points]),
      ...l.formulas.flatMap((f) => [f.vars, f.rule]),
      we.setup,
      ...we.steps.flatMap((s) => [s.label, s.detail]),
      we.conclusion,
      ...(we.table ? [...we.table.headers, ...we.table.rows.flat()] : []),
      ...l.links.map((lk) => lk.note),
      ...l.traps.flatMap((t) => [t.title, t.detail]),
      mc.scenario,
      mc.question,
      ...mc.options,
      ...mc.feedback,
      ...mc.solutionSteps,
      ...(mc.solutionTable ? [...mc.solutionTable.headers, ...mc.solutionTable.rows.flat()] : []),
      mc.universityExtension,
    ]
    for (const s of textFields) {
      for (const expr of extractInlineMath(s)) {
        validateMath(expr)
        renderMath(expr)
      }
      assert.ok(!renderRichText(s).includes('**'), `Unclosed bold marker in L${l.n}: ${s}`)
    }
  }
})

test('All 20 labs produce finite quantities at every selectable pair', () => {
  assert.equal(Object.keys(labs).length, 20)
  for (const [x, y, , fn] of Object.values(labs)) {
    for (let i = x[1]; i <= x[2]; i += x[4] || 1)
      for (let j = y[1]; j <= y[2]; j += y[4] || 1) assert.ok(fn(i, j).every(Number.isFinite))
  }
  assert.deepEqual(labs[42][3](3200, 45), [144, 144])
  assert.deepEqual(labs[35][3](45, 60), [4, 5])
  assert.deepEqual(labs[36][3](200, 100), [3.8, 2])
  assert.deepEqual(labs[47][3](32, 12), [88, 80])
})

test('Profit, cash, stock and receivables reconcile across all six seasons', () => {
  let state = opening
  for (let i = 0; i < 6; i++) {
    for (let mask = 0; mask < 32; mask++) {
      const plan = Object.fromEntries(
        controls.map(([key, , , min, max], j) => [key, mask & (1 << j) ? min : max]),
      )
      const { next, sold, demand, capacity, supply, profit, wasted, receipts, overhead, revenue } = month(
        state,
        plan,
      )
      assert.ok(sold <= Math.min(demand, capacity, supply))
      assert.equal(next.stock, supply - sold - wasted)
      assert.equal(next.cash - state.cash, receipts - overhead - plan.buy * 15)
      assert.equal(
        next.cash - state.cash,
        profit - (next.receivable - state.receivable) - (next.stock - state.stock) * 15,
      )
      assert.equal(next.receivable, revenue * 0.25)
      assert.equal(next.total, state.total + profit)
    }
    state = month(state, defaults).next
  }
  const r = month(opening, defaults)
  assert.deepEqual(
    [r.profit, r.sold, r.next.cash, r.next.stock, r.next.receivable],
    [30650, 3800, 86250, 510, 42750],
  )
})

test('All 9 SVG visual engines render safely and escape untrusted text', () => {
  const samples = [
    ['loop', { centerTitle: 'Vòng <x>', centerValue: 'OK', brokenIndex: 1, nodes: [{ label: 'A' }, { label: 'B' }, { label: 'C' }] }],
    ['pipeline', { stages: [{ label: 'S1', util: 70 }, { label: 'S2', util: 100, bottleneck: true, wip: 4 }] }],
    ['curves', { xMin: 0, xMax: 10, cursorX: 5, shade: { fromX: 2, toX: 8, label: 'ZOPA' }, series: [{ label: 'Y', points: [[0, 1], [5, 8], [10, 4]] }] }],
    ['waterfall', { unit: 'tr', items: [{ label: 'Đầu', value: 100, kind: 'start' }, { label: 'Tăng', value: 20, kind: 'delta' }, { label: 'Tổng', value: 120, kind: 'total' }] }],
    ['matrix2x2', { xAxis: 'X', yAxis: 'Y', cells: [{ title: '1' }, { title: '2', active: true }, { title: '3' }, { title: '4' }] }],
    ['tree', { root: { label: 'Gốc' }, branches: [{ label: 'A', active: true, children: [{ label: 'A1', active: true }] }, { label: 'B' }] }],
    ['compare', { layout: 'scale', left: { label: 'L', value: 40 }, right: { label: 'R', value: 80 } }],
    ['timeline', { mode: 'ccc', dio: 50, dso: 35, dpo: 25 }],
    ['statements3', { is: { title: 'KQKD', rows: [['NI', '20']] }, cf: { title: 'LCTT', rows: [['CFO', '14']] }, bs: { title: 'CĐKT', rows: [['TS', '153']] } }],
  ]
  for (const [type, cfg] of samples) {
    const svg = renderVisualSvg(type, cfg)
    assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>'))
    assert.ok(!svg.includes('NaN') && !svg.includes('undefined'))
    assert.ok(!svg.includes('<x>'))
  }
})

test('All 48 lessons have valid interactive visual specs, playgrounds, worked visuals, and trap visuals', () => {
  const course = buildCourse([principles, strategy, people, market, ops, finance])
  const specs = [vPrinciples, vStrategy, vPeople, vMarket, vOps, vFinance].flat()
  assert.equal(specs.length, 48)
  for (let i = 0; i < 48; i++) {
    const lesson = course[i]
    const spec = specs[i]
    evaluateVisualSpec(spec)
    if (spec.workedVisual) {
      assert.equal(
        spec.workedVisual.steps.length,
        lesson.workedExample.steps.length,
        `workedVisual step count mismatch on L${lesson.n}`,
      )
    }
    for (const tv of spec.trapVisuals) {
      assert.ok(tv.mythBadge && tv.mythMetric && tv.truthBadge && tv.truthMetric, `Incomplete trapVisual on L${lesson.n}`)
    }
  }
})

test('A viable strategy meets all targets and an insolvent one stops immediately', () => {
  const plans = [
    [3, 25, 2400],
    [2, 5, 1900],
    [4, 25, 3600],
    [3, 21, 2800],
    [3, 23, 2700],
    [4, 15, 3800],
  ].map(([staff, ad, buy]) => ({ price: 65, staff, ad, buy, train: 0 }))
  const win = replay(plans)
  assert.ok(passed(win.at(-1).next))
  assert.deepEqual(replay(win.map((h) => h.plan)), win)
  const loss = replay([{ price: 65, staff: 7, ad: 30, buy: 7500, train: 6 }, defaults])
  assert.ok(loss[0].next.cash < 0 && !passed(loss[0].next))
  assert.equal(loss.length, 1)
  assert.equal(replay([{ ...defaults, staff: -1 }]).length, 0)
})

test('All 48 lessons have valid physical documentary scenes and optimized WebP assets on disk', () => {
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  assert.equal(scenes.length, 48)
  const seenSrc = new Set()
  for (let i = 0; i < 48; i++) {
    const s = scenes[i]
    const numStr = String(i + 1).padStart(2, '0')
    assert.equal(s.n, i + 1, `Expected sequential scene n=${i + 1}`)
    assert.equal(s.src, `/images/business/ch${numStr}.webp`, `Unexpected src on scene ${i + 1}`)
    assert.ok(!seenSrc.has(s.src), `Duplicate src ${s.src}`)
    seenSrc.add(s.src)
    assert.ok(s.location && s.alt && s.caption, `Missing text metadata on scene ${i + 1}`)
    assert.equal(s.cues.length, 3, `Expected 3 field cues on scene ${i + 1}`)
    for (const c of s.cues) {
      assert.ok(c.label && c.note, `Incomplete cue on scene ${i + 1}`)
    }
    const diskPath = path.join(rootDir, 'public', s.src.slice(1))
    assert.ok(fs.existsSync(diskPath), `Missing image asset: ${diskPath}`)
    assert.ok(fs.statSync(diskPath).size > 5000, `Image asset too small: ${diskPath}`)
  }
})

