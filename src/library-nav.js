import { COURSES, ARCHIVES, searchCatalog } from './catalog.js'

const CATEGORIES = [
  ['all', 'Tất cả'],
  ['courses', 'Khóa học'],
  ['simulations', 'Mô phỏng'],
  ['minds', 'Độc thoại'],
  ['psychology', 'Tâm lý học'],
  ['external', 'Dự án'],
]

const ICON_SEARCH = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`
const ICON_GRID = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="14" rx="1.5"/><rect width="7" height="7" x="3" y="14" rx="1.5"/></svg>`
const ICON_CHEVRON = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`
const ICON_CLOSE = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

let dialogEl = null
let activeCat = 'all'
let selectedIndex = 0
let currentResults = []
let keydownBound = false

function ensurePalette() {
  if (dialogEl && document.body.contains(dialogEl)) return dialogEl

  dialogEl = document.createElement('dialog')
  dialogEl.className = 'pl-cmdk'
  dialogEl.setAttribute('aria-label', 'Tìm nhanh trong toàn bộ thư viện')
  dialogEl.innerHTML = `
    <div class="pl-cmdk-box">
      <div class="pl-cmdk-head">
        ${ICON_SEARCH}
        <input class="pl-cmdk-input" type="search" placeholder="Tìm khóa học, Buffett, DCDS, NPV, WACC, Stroop…" autocomplete="off" aria-label="Từ khóa tìm kiếm" />
        <kbd class="pl-kbd">ESC</kbd>
        <button type="button" class="pl-cmdk-close" aria-label="Đóng">${ICON_CLOSE}</button>
      </div>
      <div class="pl-cmdk-cats" role="tablist">
        ${CATEGORIES.map(
          ([id, label]) =>
            `<button type="button" class="pl-cat" data-cat="${id}" aria-selected="${id === 'all'}">${label}</button>`,
        ).join('')}
      </div>
      <div class="pl-cmdk-list" role="listbox"></div>
      <div class="pl-cmdk-foot">
        <span><kbd>↑</kbd><kbd>↓</kbd> Di chuyển · <kbd>Enter</kbd> Mở</span>
        <span class="pl-cmdk-count"></span>
      </div>
    </div>
  `
  document.body.appendChild(dialogEl)

  const input = dialogEl.querySelector('.pl-cmdk-input')
  const list = dialogEl.querySelector('.pl-cmdk-list')
  const countEl = dialogEl.querySelector('.pl-cmdk-count')

  function renderList() {
    currentResults = searchCatalog(input.value, activeCat).slice(0, 40)
    if (selectedIndex >= currentResults.length) selectedIndex = Math.max(0, currentResults.length - 1)
    countEl.textContent = `${currentResults.length} kết quả`

    if (!currentResults.length) {
      list.innerHTML = `<div class="pl-cmdk-empty">Không tìm thấy mục nào khớp với từ khóa. Thử tìm theo tên chương, năm báo cáo hoặc thuật ngữ.</div>`
      return
    }

    list.innerHTML = currentResults
      .map(
        (item, i) => `
      <a class="pl-cmdk-item${i === selectedIndex ? ' is-selected' : ''}" href="${esc(item.href)}" ${item.external ? 'target="_blank" rel="noopener"' : ''} data-idx="${i}">
        <span class="pl-dot" style="--dot:${esc(item.accent || '#a83c22')}"></span>
        <span class="pl-item-main">
          <strong>${esc(item.title)}</strong>
          <small>${esc(item.subtitle)}</small>
        </span>
        <span class="pl-item-tag">${esc(item.catLabel)}${item.external ? ' ↗' : ''}</span>
      </a>`,
      )
      .join('')
  }

  function moveSelection(delta) {
    if (!currentResults.length) return
    selectedIndex = (selectedIndex + delta + currentResults.length) % currentResults.length
    list.querySelectorAll('.pl-cmdk-item').forEach((el, i) => {
      const sel = i === selectedIndex
      el.classList.toggle('is-selected', sel)
      if (sel) el.scrollIntoView({ block: 'nearest' })
    })
  }

  input.addEventListener('input', () => {
    selectedIndex = 0
    renderList()
  })

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      moveSelection(1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      moveSelection(-1)
    } else if (e.key === 'Enter' && currentResults[selectedIndex]) {
      e.preventDefault()
      const target = currentResults[selectedIndex]
      closeCommandPalette()
      if (target.external) window.open(target.href, '_blank', 'noopener')
      else location.href = target.href
    }
  })

  dialogEl.querySelectorAll('.pl-cat').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat
      selectedIndex = 0
      dialogEl.querySelectorAll('.pl-cat').forEach((b) => b.setAttribute('aria-selected', String(b === btn)))
      renderList()
      input.focus()
    })
  })

  list.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeCommandPalette()
  })

  dialogEl.querySelector('.pl-cmdk-close').addEventListener('click', closeCommandPalette)
  dialogEl.addEventListener('click', (e) => {
    if (e.target === dialogEl) closeCommandPalette()
  })

  renderList()
  return dialogEl
}

export function openCommandPalette(initialCat = 'all') {
  const dlg = ensurePalette()
  activeCat = initialCat
  selectedIndex = 0
  dlg.querySelectorAll('.pl-cat').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.cat === activeCat)))
  const input = dlg.querySelector('.pl-cmdk-input')
  input.value = ''
  input.dispatchEvent(new Event('input'))
  if (!dlg.open) dlg.showModal()
  requestAnimationFrame(() => input.focus())
}

export function closeCommandPalette() {
  if (dialogEl?.open) dialogEl.close()
}

function bindGlobalShortcut() {
  if (keydownBound) return
  keydownBound = true
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      if (dialogEl?.open) closeCommandPalette()
      else openCommandPalette()
    }
  })
}

export function mountLibraryNav({ current = '', headerSlot = null, showSwitcher = true } = {}) {
  bindGlobalShortcut()
  ensurePalette()

  if (!headerSlot || headerSlot.querySelector('.pl-header-tools')) return

  const wrap = document.createElement('div')
  wrap.className = 'pl-header-tools'

  const switcherHtml = showSwitcher
    ? `
    <div class="pl-switcher">
      <button type="button" class="pl-pill pl-switcher-btn" aria-expanded="false" aria-haspopup="menu">
        ${ICON_GRID}<span>Thư viện</span>${ICON_CHEVRON}
      </button>
      <div class="pl-switcher-menu" role="menu" hidden>
        <a class="pl-menu-home" href="/#/home" role="menuitem">
          <strong>Personal Library · Home Desk</strong>
          <small>Trang tổng quan, tiến độ &amp; toàn bộ lưu trữ</small>
        </a>
        <div class="pl-menu-label">6 Khóa học tương tác</div>
        <div class="pl-menu-grid">
          ${COURSES.map(
            (c) => `
            <a class="pl-menu-item${c.id === current ? ' is-current' : ''}" href="${esc(c.href)}" role="menuitem" ${c.id === current ? 'aria-current="page"' : ''}>
              <span class="pl-dot" style="--dot:${esc(c.accent)}"></span>
              <span><strong>${esc(c.viTitle)}</strong><small>${esc(c.stats)}</small></span>
            </a>`,
          ).join('')}
        </div>
        <div class="pl-menu-label">Lưu trữ &amp; Tâm lý học</div>
        <div class="pl-menu-links">
          ${ARCHIVES.slice(0, 5)
            .map((a) => `<a class="pl-menu-chip" href="/${esc(a.href)}" role="menuitem">${esc(a.title)}</a>`)
            .join('')}
        </div>
      </div>
    </div>`
    : ''

  wrap.innerHTML = `
    ${switcherHtml}
    <button type="button" class="pl-pill pl-cmdk-btn" aria-label="Tìm nhanh toàn thư viện (Ctrl+K)">
      ${ICON_SEARCH}<span>Tìm nhanh</span><kbd class="pl-kbd">⌘K</kbd>
    </button>
  `

  const anchor = headerSlot.querySelector('#theme, .tools')
  if (anchor) headerSlot.insertBefore(wrap, anchor)
  else headerSlot.appendChild(wrap)

  wrap.querySelector('.pl-cmdk-btn').addEventListener('click', () => openCommandPalette())

  if (showSwitcher) {
    const swBtn = wrap.querySelector('.pl-switcher-btn')
    const menu = wrap.querySelector('.pl-switcher-menu')
    const closeMenu = () => {
      menu.hidden = true
      swBtn.setAttribute('aria-expanded', 'false')
    }
    swBtn.addEventListener('click', (e) => {
      e.stopPropagation()
      const next = menu.hidden
      menu.hidden = !next
      swBtn.setAttribute('aria-expanded', String(next))
    })
    document.addEventListener('click', (e) => {
      if (!menu.hidden && (!wrap.contains(e.target) || e.target.closest('.pl-switcher-menu a'))) closeMenu()
    })
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) closeMenu()
    })
  }
}
