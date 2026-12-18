import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import { parse, defaults, controls, month, opening, passed, replay } from './core.js'
import { labs } from './labs.js'

test('48 independent scenarios and quizzes in six sections', () => {
  const course = parse(
    ['principles', 'strategy', 'people', 'market', 'ops', 'finance'].map((f) =>
      readFileSync(new URL(f + '.txt', import.meta.url), 'utf8'),
    ),
  )
  assert.equal(course.length, 48)
  assert.equal(new Set(course.map((l) => l.title)).size, 48)
  for (let i = 0; i < 6; i++) assert.equal(course.filter((l) => l.group === i).length, 8)
  for (const l of course) {
    assert.equal(l.raw.split(/\r?\n/).length, 9)
    assert.ok(
      [
        l.title,
        l.en,
        l.question,
        ...l.metrics,
        l.why,
        l.quiz.prompt,
        ...l.quiz.answers,
        l.quiz.feedback,
      ].every(Boolean),
      l.title,
    )
    assert.ok(l.options[l.best] && l.quiz.answers[l.quiz.correct])
    for (const option of l.options)
      assert.ok(option.label && option.reason && option.values.every(Number.isFinite))
    for (const s of l.sections) assert.ok(s.length === 2 && s.every(Boolean))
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
