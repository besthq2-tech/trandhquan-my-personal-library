import test from 'node:test'
import assert from 'node:assert/strict'
import { models } from './models.js'
import { chapters } from '../src/pages/investing_index.js'

const expected = [
  1.818, 6.321, 71.429, 661.437, -13.397, 50, 11.18, 16.155, 10.2, 8, -1.6, -0.3, 1.2, 94.751, 6.01, -5.75, 8,
  50, 20.004, -2, 11.905, 1015.113, 20, -0.4, -3.2, 116.4, 0.4, 8.398,
]
assert.equal(chapters.length, 28)
assert.equal(models.length, 28)
chapters.forEach((lesson, i) =>
  test(lesson.title, () => {
    assert.equal(lesson.number, i + 1)
    assert.ok(lesson.quiz.answers[lesson.quiz.correct])
    assert.ok(lesson.exercise.solution && lesson.exercise.takeaway)
    const { inputs, compute } = models[i]
    assert.ok(Math.abs(compute(...inputs.map((a) => a.value))[0] - expected[i]) < 0.001)
    const sample = inputs.reduce(
      (rows, { min, value, max }) => rows.flatMap((row) => [min, value, max].map((x) => [...row, x])),
      [[]],
    )
    for (const values of sample) {
      const [primary, secondary] = compute(...values)
      if (i === 17 && values[0] >= values[1]) assert.equal(primary, null)
      else assert.ok(Number.isFinite(primary))
      assert.ok(Number.isFinite(secondary))
    }
  }),
)
test('Financial identities', () => {
  assert.equal(models[6].compute(50, 1)[0], 15)
  assert.equal(models[13].compute(0, 5, 10)[0], 150)
  assert.ok(Math.abs(models[13].compute(7, 7, 10)[0] - 100) < 1e-8)
  assert.equal(models[19].compute(106, 100, 6)[0], 0)
  assert.equal(models[21].compute(0, 5, 2)[0], 1000)
  assert.equal(models[24].compute(-20, 25)[0], 0)
})

import { experiments } from './experiments.js'
import { scene } from './scenes.js'

const solutions = [
  [15, 117.3, 100],
  [180, 10],
  [48, 40],
  [30, 0.2, 8],
  [-20, 25],
  [20, 8, 2],
  [20, 0],
  [100, 0.5],
  [1, 6, 3],
  [1.2, 0.5],
  [2, 2.2, 1],
  [75, 5, 0.2],
  [100, 0.4, 2],
  [6, 6, 10],
  [9, 4],
  [200, 6, 0],
  [100, 65, 35],
  [5, 10, 3],
  [8, 1.5, 2],
  [106, 100, 6],
  [90, 120, 5],
  [12, 3, 5],
  [0.9, 5],
  [12, 10],
  [-20, 25],
  [22, 110, 20],
  [225, 0.05, 0.8],
  [18, 600, 3],
]
assert.equal(experiments.length, chapters.length)
experiments.forEach(([title, steps, goal, check, hint], i) =>
  test(title, () => {
    const { inputs, compute } = models[i]
    assert.equal(steps.length, 3)
    assert.ok(goal && hint)
    for (const values of [...steps.map((s) => s[1]), solutions[i]]) {
      assert.equal(inputs.length, values.length)
      values.forEach((value, j) => {
        const { min, max, step } = inputs[j]
        const tick = (value - min) / step
        assert.ok(min <= value && value <= max && Math.abs(tick - Math.round(tick)) < 1e-6)
      })
      const graphic = scene(i + 1, values, compute(...values))
      assert.ok(graphic.includes('<text'))
      assert.doesNotMatch(graphic, /NaN|undefined|Infinity/)
    }
    assert.ok(check(solutions[i], compute(...solutions[i])))
    const defaults = inputs.map((input) => input.value)
    assert.equal(check(defaults, compute(...defaults)), false)
  }),
)
