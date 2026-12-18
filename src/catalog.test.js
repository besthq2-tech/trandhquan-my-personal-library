import assert from 'node:assert/strict'
import test from 'node:test'
import { COURSES, ARCHIVES, EXTERNAL_PROJECTS, SEARCH_ITEMS, normalizeQuery, searchCatalog, readLibraryProgress } from './catalog.js'

test('Catalog defines all 6 courses, 6 archives, and unique search entries with valid hrefs', () => {
  assert.equal(COURSES.length, 6)
  assert.equal(ARCHIVES.length, 6)
  assert.equal(EXTERNAL_PROJECTS.length, 3)

  const ids = new Set(SEARCH_ITEMS.map((item) => item.id))
  assert.equal(ids.size, SEARCH_ITEMS.length, 'SEARCH_ITEMS must have unique ids')

  for (const item of SEARCH_ITEMS) {
    assert.ok(item.title && item.subtitle && item.href && item.catLabel)
    assert.ok(
      item.href.startsWith('/') || item.href.startsWith('#/') || item.href.startsWith('https://'),
      `Invalid href: ${item.href}`,
    )
  }
})

test('Diacritic-insensitive Vietnamese & English search finds courses, lessons, monologues, and labs', () => {
  assert.equal(normalizeQuery('Định giá & Đầu tư'), 'dinh gia & dau tu')

  const npvHits = searchCatalog('tham dinh dau tu')
  assert.ok(npvHits.some((h) => h.href === '/business/#ch46'))

  const buffettHits = searchCatalog('buffett apple')
  assert.ok(buffettHits.some((h) => h.href === '/#/minds/buffett-apple'))

  const dcdsHits = searchCatalog('dcds 2008')
  assert.ok(dcdsHits.some((h) => h.href === '/#/minds/dcds-2008'))

  const stroopHits = searchCatalog('stroop', 'simulations')
  assert.ok(stroopHits.some((h) => h.href === '/cognitive/#stroop'))

  const auditHits = searchCatalog('kiem toan', 'courses')
  assert.ok(auditHits.some((h) => h.href === '/auditing/'))
})

test('readLibraryProgress handles missing localStorage gracefully', () => {
  const progress = readLibraryProgress()
  assert.equal(progress.totalDone, 0)
  assert.equal(progress.totalItems, 48 + 28 + 36 + 40 + 5 + 6)
  assert.equal(progress.resume, null)
  assert.equal(progress.courses.business.total, 48)
})
