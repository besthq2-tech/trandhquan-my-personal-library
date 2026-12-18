import { readFileSync } from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
import { parse, upper, minimum, mus, invoices, opinion, findings, reconciliation } from './audit.js'
import { modelNames } from './models.js'

test('40 cases, each with three sources, two decisions, and three teaching sections', () => {
  const files = ['foundation', 'risk', 'cycles', 'reporting'].map((f) =>
    readFileSync(new URL(f + '.txt', import.meta.url), 'utf8'),
  )
  const course = parse(files)
  assert.deepEqual(
    files.map((_, i) => course.filter((l) => l.group === i).length),
    [8, 10, 12, 10],
  )
  assert.equal(new Set(course.map((l) => l.title)).size, 40)
  for (const l of course) {
    assert.ok([l.title, l.en, l.standard, l.scene, l.why, ...l.options].every(Boolean), l.title)
    assert.ok(l.docs[l.best - 1] && l.options[l.answer - 1])
    assert.equal(l.sections.length, 3)
    for (const pair of [...l.docs, ...l.sections])
      assert.ok(pair.length === 2 && pair.every(Boolean), l.title)
  }
  assert.equal(new Set(modelNames.map(([n]) => n)).size, 11)
  for (const [n] of modelNames) assert.ok(course[n - 1])
})

test('Zero deviations, exact one-sided binomial bound', () => {
  assert.equal(upper(60, 95).toFixed(2), '4.87')
  assert.equal(minimum(4, 95), 74)
  for (let c = 90; c <= 99; c++)
    for (let t = 1; t <= 12; t++) {
      const n = minimum(t, c)
      assert.ok(upper(n, c) <= t && upper(n - 1, c) > t)
    }
})

test('MUS covers every unit exactly once over all starts using interval 100', () => {
  const counts = invoices.map(() => 0)
  for (let s = 1; s <= 100; s++) {
    const points = mus(s, 100)
    assert.equal(points.length, 5)
    points.forEach(({ index }) => counts[index]++)
  }
  assert.deepEqual(counts, invoices)
})
test('Opinion branches and all correction combinations', () => {
  for (const missing of [false, true])
    for (const wide of [false, true]) {
      assert.equal(opinion(missing, false, wide), 0)
      assert.equal(opinion(missing, true, wide), wide ? (missing ? 3 : 2) : 1)
    }
  for (let m = 0; m < 64; m++) {
    const fixed = findings.map((_, i) => m & (1 << i))
    const r = reconciliation(fixed)
    assert.equal(r.sum, 360)
    assert.equal(r.correct, 1640)
    assert.equal(r.reported - r.remaining, r.correct)
    assert.equal(r.adjustments + r.remaining, 360)
  }
})
