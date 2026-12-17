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
