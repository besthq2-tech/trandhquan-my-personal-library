import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { labs } from './labs.js'
import { events, accounts, snapshot } from './ledger.js'
import { explain } from './explain.js'
const file = (name) => readFileSync(new URL(name, import.meta.url), 'utf8').trim()
const sum = (list) => Object.values(list).reduce((a, b) => a + b, 0)

test('All 36 lessons contain three sections, a rule, a numeric exercise and a decision', () => {
  const groups = ['financial', 'managerial', 'extended'].map((name) =>
    file(name + '.txt').split(/\r?\n\r?\n/),
  )
  assert.deepEqual(
    groups.map((g) => g.length),
    [16, 13, 7],
  )
  const titles = JSON.parse(file('titles.json'))
  assert.equal(titles.length, 36)
  const decisions = file('decisions.txt').split(/\r?\n/)
  assert.equal(decisions.length, 36)
  groups.flat().forEach((lesson, i) => {
    const lines = lesson.split(/\r?\n/).map((t) => t.split('|'))
    assert.deepEqual(
      lines.map((l) => l.length),
      [1, 1, 2, 2, 2, 3, 3],
      titles[i],
    )
    assert.ok(lines.flat().every(Boolean))
    assert.ok(Number.isFinite(+lines[6][1]))
    const caseData = decisions[i].split('|')
    assert.equal(caseData.length, 5)
    assert.match(caseData[3], /^[12]$/)
  })
})

test('Scenarios are solvable, finite and include a worked calculation', () => {
  assert.equal(labs.length, 36)
  labs.forEach(({ context, inputs, calculate, witness, test: goal }, i) => {
    const initial = inputs.map((x) => x[3])
    assert.ok(!goal(calculate(...initial), initial), context)
    assert.ok(goal(calculate(...witness), witness), context)
    const grid = inputs.map(([, low, high, , step = 1], j) => {
      const ticks = Array.from(
        { length: 1 + Math.round((high - low) / step) },
        (_, k) => +(low + k * step).toFixed(4),
      )
      assert.ok(ticks.includes(witness[j]) && ticks.includes(initial[j]), context)
      return ticks
    })
    for (const a of grid[0])
      for (const b of grid[1]) {
        const results = calculate(a, b)
        assert.equal(results.length, 3)
        assert.ok(results.every(Number.isFinite), context)
      }
    for (const v of [witness, initial, grid.map((g) => g[0]), grid.map((g) => g.at(-1))]) {
      assert.doesNotMatch(explain(i + 1, v, calculate(...v)), /undefined|NaN|Infinity/)
    }
  })
})

test('Balanced postings, cash classification and indirect reconciliation at every cutoff', () => {
  assert.equal(events.length, 16)
  events.forEach(([date, , , , lines, group], i) => {
    assert.equal(sum(lines), 0, date)
    assert.equal(Boolean(group), Object.hasOwn(lines, 'cash'))
    assert.ok(Object.keys(lines).every((k) => Object.hasOwn(accounts, k)))
    const { balances: b, flows, assets, liabilities, equity, profit } = snapshot(i + 1)
    assert.equal(sum(b), 0)
    assert.equal(assets, liabilities + equity)
    assert.equal(b.cash, sum(flows))
    assert.equal(flows.op, profit - b.dep - b.ar - b.stock - b.prepaid - b.ap - b.payroll - b.advance)
    assert.equal(equity, profit - b.capital)
  })
  const { balances: b, flows, assets, liabilities, equity, sales, expenses, profit } = snapshot(16)
  assert.deepEqual(
    [assets, liabilities, equity, sales, expenses, profit, b.cash],
    [182, 68, 114, 52, 38, 14, 123],
  )
  assert.deepEqual(flows, { op: 19, inv: -36, fin: 140 })
  assert.equal(b.retained, -14)
  for (const [k, [, kind]] of Object.entries(accounts)) {
    if (['income', 'expense'].includes(kind)) assert.equal(b[k], 0)
  }
})
