import '@fontsource-variable/inter'
import '@fontsource-variable/lora'
import '@fontsource-variable/lora/wght-italic.css'
import './style.css'
import '../src/library-nav.css'
import { mountLibraryNav } from '../src/library-nav.js'
import {
  createIcons,
  Sun,
  Moon,
  BookOpen,
  List,
  X,
  ArrowRight,
  Bookmark,
  ArrowLeft,
  ArrowUpRight,
  NotebookPen,
} from 'lucide'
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
import { buildCourse, groups, pad, fmt } from './core.js'
import { escapeHtml, renderRichText } from './math.js'
import { preview, mountShop } from './shop.js'
import { labs, mountLab } from './labs.js'
import {
  mountMechanismTheatre,
  mountFormulaPlayground,
  mountWorkedStepper,
  mountTrapCards,
} from './visual-engine.js'

const course = buildCourse([principles, strategy, people, market, ops, finance])
const visualSpecs = [vPrinciples, vStrategy, vPeople, vMarket, vOps, vFinance].flat()

const $ = (s) => document.querySelector(s)
const main = $('main'),
  menu = $('dialog')
const icons = () =>
  createIcons({
    icons: { Sun, Moon, BookOpen, List, X, ArrowRight, Bookmark, ArrowLeft, ArrowUpRight, NotebookPen },
  })
const store = 'library-business-v1'
let state = {}
try {
  state = JSON.parse(localStorage.getItem(store)) || {}
} catch {}
function save() {
  try {
    localStorage.setItem(store, JSON.stringify(state))
  } catch {}
}
function theme() {
  document.documentElement.dataset.theme = state.dark ? 'dark' : 'light'
  $('#theme').innerHTML = '<i data-lucide="' + (state.dark ? 'sun' : 'moon') + '"></i>'
  icons()
}
$('#theme').onclick = () => {
  state.dark = !state.dark
  save()
  theme()
}
theme()
const normalize = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replaceAll('đ', 'd')
function row({ n, title, en }, showThumb = false) {
  const done = state['done' + n]
  const thumb =
    showThumb && scenes[n - 1]
      ? `<img class="row-thumb" src="${scenes[n - 1].src}" alt="" width="68" height="44" loading="lazy" decoding="async">`
      : ''
  return `<a class="row ${done ? 'done' : ''}" href="#ch${n}"><span class="index" aria-label="${done ? 'Đã làm đúng' : 'Bài ' + n}">${done ? '✓' : pad(n)}</span>${thumb}<span>${escapeHtml(title)}<small>${escapeHtml(en)}</small></span>${state['saved' + n] ? '<i data-lucide="bookmark"></i>' : '<i class="arrow" data-lucide="arrow-up-right"></i>'}</a>`
}
function search() {
  const q = normalize($('#search').value.trim())
  $('#results').innerHTML =
    course
      .filter((l) => normalize(l.searchText + ' ' + pad(l.n)).includes(q))
      .map((l) => row(l, false))
      .join('') || '<p>Không tìm thấy bài phù hợp.</p>'
  icons()
}
$('#menu').onclick = () => {
  $('#search').value = ''
  search()
  menu.showModal()
  $('#search').focus()
}
$('#search').oninput = search
$('#close').onclick = () => menu.close()
menu.onclick = (e) => {
  if (e.target.closest('a')) menu.close()
}
const back = '<a class="back" href="#index"><i data-lucide="arrow-left"></i> Quản trị kinh doanh</a>'
const sources = `<footer><h3>Phạm vi và tài liệu đối chiếu</h3><p>48 bài tiếng Việt được thiết kế theo hướng trực quan tương tác 3 tầng (Trực giác · Sân khấu cơ chế &amp; Thực hành số liệu · Lật bẫy &amp; Mini-case), đối chiếu theo hệ thống giáo trình OpenStax bậc đại học. Số liệu trong từng bài học là giả định độc lập theo nhiều loại hình doanh nghiệp; riêng mô phỏng sáu tháng của quán Mộc có kết quả nối tiếp giữa các kỳ. Quy định kế toán, thuế và lao động phụ thuộc bối cảnh pháp lý nơi áp dụng.</p>
<div class="line">${[
  ['https://openstax.org/details/books/introduction-business-2e', 'Introduction to Business 2e'],
  ['https://openstax.org/details/books/principles-management', 'Principles of Management'],
  ['https://openstax.org/details/books/organizational-behavior', 'Organizational Behavior'],
  ['https://openstax.org/details/books/principles-marketing', 'Principles of Marketing'],
  ['https://openstax.org/details/books/principles-economics-3e', 'Principles of Economics 3e'],
  ['https://openstax.org/details/books/principles-finance', 'Principles of Finance'],
  ['https://openstax.org/details/books/introductory-business-statistics-2e', 'Introductory Business Statistics 2e'],
  ['https://openstax.org/details/books/principles-financial-accounting', 'Principles of Accounting'],
  ['/accounting/', 'Nguyên lý kế toán · 36 bài'],
]
  .map(([href, name]) => `<a href="${href}">${name} <i data-lucide="arrow-up-right"></i></a>`)
  .join('')}</div></footer>`
let category = course[state.last - 1]?.group || 0,
  dispose
function home() {
  const matches = (l, g) => (g === 7 ? state['saved' + l.n] : g === 6 ? labs[l.n] : l.group === g)
  main.innerHTML = `<div class="cover"><section class="intro"><div class="tag">Business Administration</div>
 <h1>Quản trị<br><em>kinh doanh</em></h1>
 <p>Khách xếp hàng dài mà quán vẫn thiếu tiền. Nếu điều hành Mộc, bạn sẽ tăng giá, thuê thêm người hay đổi cách vận hành?</p>
 <div class="line"><a class="primary" href="#moc">Điều hành Mộc <i data-lucide="arrow-right"></i></a>
 <a class="outlined" href="#ch${state.last || 1}">${state.last ? 'Học tiếp bài ' + pad(state.last) : 'Học từ bài 01'}</a></div></section>
 <div id="cafe" class="console"></div></div>
 <section class="catalog"><div class="line between"><h2>Lộ trình 48 bài</h2>
 <span class="progress">${course.filter((l) => state['done' + l.n]).length} / 48 bài hoàn thành</span></div>
 <div class="tabs">${[...groups, 'Mô phỏng', 'Đã lưu'].map((name, i) => `<button data-group="${i}">${name} <small>${course.filter((l) => matches(l, i)).length}</small></button>`).join('')}</div>
 <div class="grid"></div></section>${sources}`
  dispose = preview($('#cafe'))
  function list() {
    document
      .querySelectorAll('[data-group]')
      .forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.group) === category))
    $('.grid').innerHTML =
      course
        .filter((l) => matches(l, category))
        .map((l) => row(l, true))
        .join('') || '<p>Chọn dấu trang trong bài để lưu vào đây.</p>'
    icons()
  }
  document.querySelectorAll('[data-group]').forEach(
    (b) =>
      (b.onclick = () => {
        category = Number(b.dataset.group)
        list()
      }),
  )
  list()
}
function shop() {
  main.innerHTML = `${back}<div class="tag">Thực hành tổng hợp · 6 tháng</div><h1>Điều hành <em>quán Mộc</em></h1>
 <p class="lede">Khởi đầu với 100 triệu. Sau sáu tháng, hãy đạt lãi lũy kế 240 triệu và uy tín từ 90 điểm, đồng thời giữ ít nhất 30 triệu tiền mặt cuối mỗi tháng. Kéo các thanh để thử phương án trước khi chốt.</p>
 <div id="shop"></div><nav><a href="#ch33">Ôn điểm nghẽn</a><a href="#ch44">Ôn vốn lưu động →</a></nav>`
  mountShop($('#shop'))
}
function decision(l) {
  const root = $('#decision')
  root.innerHTML = `<section class="options"><div class="tag">Thử một quyết định</div>
 ${l.options.map((o, i) => `<button data-pick="${i}" class="outlined"><b>${'AB'[i]}</b><span>${escapeHtml(o.label)}</span></button>`).join('')}
 <small>Chọn từng phương án để so hai kết quả giả định.</small></section>
 <section class="outcome"><div class="eyeline">Kết quả · Phương án A và B</div>
 ${l.metrics
   .map((name, j) => {
     const numbers = l.options.map((o) => o.values[j]),
       lo = Math.min(0, ...numbers),
       hi = Math.max(0, ...numbers),
       scale = 100 / (hi - lo || 1)
     return `<div class="metric"><b>${escapeHtml(name)}</b>${numbers
       .map(
         (v, i) => `<div class="measure" data-arm="${i}"><span>${'AB'[i]}</span>
 <div><i style="left:${-lo * scale}%"></i><em style="left:${(Math.min(0, v) - lo) * scale}%;--w:${Math.abs(v) * scale}%"></em></div><strong>${fmt(v)}</strong></div>`,
       )
       .join('')}</div>`
   })
   .join('')}</section>
 <div class="explain" role="status" hidden></div>`
  const seen = new Set()
  root.querySelectorAll('[data-pick]').forEach(
    (b) =>
      (b.onclick = () => {
        const i = Number(b.dataset.pick)
        seen.add(i)
        root.querySelectorAll('[data-pick]').forEach((btn) => btn.setAttribute('aria-pressed', btn === b))
        root
          .querySelectorAll('[data-arm]')
          .forEach((r) => r.classList.toggle('revealed', seen.has(+r.dataset.arm)))
        $('.explain').hidden = false
        $('.explain').innerHTML =
          `<strong>${i === l.best ? 'Đạt mục tiêu' : 'Xem lại điều kiện'} · Phương án ${'AB'[i]}</strong><p>${renderRichText(l.options[i].reason)}</p>${seen.size === 2 ? '<p>' + renderRichText(l.why) + '</p>' : '<small>Thử phương án còn lại để đặt hai kết quả cạnh nhau.</small>'}`
        if (i === l.best) {
          state['case' + l.n] = true
          progress(l.n)
        }
      }),
  )
}
function progress(n) {
  const scenario = state['case' + n],
    quiz = state['quiz' + n]
  state['done' + n] = !!(scenario && quiz)
  const el = $('#milestone')
  if (el) {
    el.dataset.done = state['done' + n] ? 'true' : 'false'
    el.textContent = state['done' + n]
      ? '✓ Hoàn thành bài ' + pad(n)
      : scenario
        ? '1/2 · Còn mini-case Tầng 3'
        : quiz
          ? '1/2 · Còn tình huống Tầng 1'
          : '0/2 thử thách'
  }
  save()
}
function renderTable(tbl) {
  if (!tbl) return ''
  const cls = `worked-table${tbl.hasTotal ? ' has-total' : ''}${tbl.alignText ? ' text-table' : ''}`
  return `<div class="table-wrap"><table class="${cls}">
 ${tbl.caption ? `<caption>${renderRichText(tbl.caption)}</caption>` : ''}
 <thead><tr>${tbl.headers.map((h) => `<th>${renderRichText(h)}</th>`).join('')}</tr></thead>
 <tbody>${tbl.rows.map((r) => `<tr>${r.map((c) => `<td>${renderRichText(c)}</td>`).join('')}</tr>`).join('')}</tbody>
 </table></div>`
}
function mountPhysicalScene(root, scene) {
  if (!root || !scene) return () => {}
  let active = 0
  const creditHtml = scene.credit ? `<small class="scene-credit">${escapeHtml(scene.credit)}</small>` : ''
  root.innerHTML = `<figure class="scene-figure">
    <div class="scene-media" role="button" tabindex="0" aria-label="Phóng to ảnh hiện trường: ${escapeHtml(scene.location)}">
      <img src="${scene.src}" alt="${escapeHtml(scene.alt)}" width="1120" height="630" decoding="async" fetchpriority="high">
      <span class="scene-badge">Hiện trường thực tế · ${escapeHtml(scene.location)}</span>
      <button type="button" class="scene-zoom-btn" aria-label="Phóng to ảnh hiện trường">Phóng to</button>
    </div>
    <figcaption class="scene-body">
      <p class="scene-caption">${escapeHtml(scene.caption)}</p>
      <div class="scene-cues-label">Điểm quan sát hiện trường · Bấm để xem</div>
      <div class="scene-cues">${scene.cues
        .map(
          (c, i) =>
            `<button type="button" class="scene-cue" data-cue="${i}" aria-pressed="${i === 0}">${escapeHtml(c.label)}</button>`,
        )
        .join('')}</div>
      <div class="scene-cue-detail" role="status">${escapeHtml(scene.cues[0].note)}</div>
    </figcaption>
  </figure>`

  const detail = root.querySelector('.scene-cue-detail')
  root.querySelectorAll('.scene-cue').forEach((btn) => {
    btn.onclick = () => {
      active = Number(btn.dataset.cue)
      root.querySelectorAll('.scene-cue').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.cue) === active)))
      detail.textContent = scene.cues[active].note
    }
  })

  const dlg = document.createElement('dialog')
  dlg.className = 'scene-lightbox'
  dlg.innerHTML = `<img class="scene-lightbox-img" src="${scene.src}" alt="${escapeHtml(scene.alt)}">
    <div class="scene-lightbox-bar">
      <div><strong>${escapeHtml(scene.location)}</strong><p>${escapeHtml(scene.caption)}</p>${creditHtml}</div>
      <button type="button" class="scene-lightbox-close" aria-label="Đóng ảnh">×</button>
    </div>`
  document.body.appendChild(dlg)

  const openZoom = () => {
    if (!dlg.open) dlg.showModal()
  }
  const media = root.querySelector('.scene-media')
  media.onclick = openZoom
  media.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      openZoom()
    }
  }
  root.querySelector('.scene-zoom-btn').onclick = (e) => {
    e.stopPropagation()
    openZoom()
  }
  dlg.querySelector('.scene-lightbox-close').onclick = () => dlg.close()
  dlg.onclick = (e) => {
    if (e.target === dlg) dlg.close()
  }

  return () => {
    if (dlg.open) dlg.close()
    dlg.remove()
  }
}
function lesson(l) {
  const { n, title, en, question, intuition, links, libraryLinks, miniCase, group } = l
  const spec = visualSpecs[n - 1]
  category = group
  state.last = n
  main.innerHTML = `<div class="line between">${back}<button id="bookmark" aria-pressed="${!!state['saved' + n]}" aria-label="Lưu bài"><i data-lucide="bookmark"></i></button></div>
 <div class="tag">Bài ${pad(n)} · ${groups[group]} · ${escapeHtml(en)}</div><h1>${escapeHtml(title)}</h1>
 <p class="lede">${renderRichText(question)}</p>
 <div class="lesson-bar" role="navigation" aria-label="Điều hướng nhanh trong bài">
  <div class="tier-nav">
   <button type="button" class="outlined tier-pill" data-jump="tier1"><b>01</b> Trực giác</button>
   <button type="button" class="outlined tier-pill" data-jump="tier2"><b>02</b> Cơ chế &amp; Thực hành</button>
   <button type="button" class="outlined tier-pill" data-jump="tier3"><b>03</b> Lật bẫy &amp; Mini-case</button>
  </div>
  <div class="bar-right">
   <span id="milestone" class="bar-status"></span>
   <a class="outlined bar-moc" href="#moc"><i data-lucide="notebook-pen"></i> Mộc 6T</a>
   <button type="button" class="outlined bar-note" data-jump="notes-box">Sổ tay</button>
  </div>
 </div>
 <div id="scene-card"></div>
 <div class="lesson-flow">
  <section id="tier1" class="tier-block">
   <div class="tier-head"><span class="tier-badge">Tầng 1 · Trực giác · ~2 phút</span><span class="tier-sub">Bối cảnh nhập môn · Quán Mộc</span></div>
   <div id="decision"></div>
   ${labs[n] ? '<div id="experiment"></div>' : ''}
   <div class="intuition-box"><div class="tag">Trực giác cốt lõi</div><p>${renderRichText(intuition)}</p></div>
  </section>
  <section id="tier2" class="tier-block">
   <div class="tier-head"><span class="tier-badge">Tầng 2 · Trực quan hóa cơ chế &amp; Thực hành định lượng</span><span class="tier-sub">Tương tác trực tiếp · Bối cảnh đa ngành</span></div>
   <div id="mech-theatre"></div>
   <div id="formula-lab"></div>
   <div id="worked-stepper"></div>
   <section class="cross-links">
    <div class="tag">Dòng tác động liên chương</div>
    <div class="causal-strip">
     <div class="causal-origin"><small>Bài ${pad(n)}</small><strong>${escapeHtml(title)}</strong></div>
     <div class="causal-arrow" aria-hidden="true">──▶</div>
     <div class="causal-targets">
      ${links
        .map(
          (lk) =>
            `<a class="cross-item" href="#ch${lk.ch}"><span class="cross-ch">Bài ${pad(lk.ch)} · ${escapeHtml(course[lk.ch - 1]?.title || '')}</span><span class="cross-note">${renderRichText(lk.note)}</span></a>`,
        )
        .join('')}
     </div>
    </div>
    ${
      libraryLinks?.length
        ? `<div class="lib-links">${libraryLinks
            .map(
              (ll) =>
                `<a class="outlined lib-link" href="${escapeHtml(ll.href)}">${escapeHtml(ll.label)} <i data-lucide="arrow-up-right"></i></a>`,
            )
            .join('')}</div>`
        : ''
    }
   </section>
  </section>
  <section id="tier3" class="tier-block">
   <div class="tier-head"><span class="tier-badge">Tầng 3 · Lật bẫy tư duy &amp; Mini-case kiểm chứng</span></div>
   <div id="trap-cards"></div>
   <section class="quiz minicase">
    <div class="worked-meta"><span class="tag">Mini-case kiểm chứng</span><span class="industry-badge">${escapeHtml(miniCase.industry)} · ${escapeHtml(miniCase.company)}</span></div>
    <div class="kpi-chips mc-chips">${spec.miniCaseChips
      .map((c) => `<div class="kpi-chip"><small>${escapeHtml(c.label)}</small><strong>${escapeHtml(c.value)}</strong></div>`)
      .join('')}</div>
    <p class="minicase-scenario">${renderRichText(miniCase.scenario)}</p>
    <h3>${renderRichText(miniCase.question)}</h3>
    <div class="choices-stack">${miniCase.options
      .map(
        (answer, i) =>
          `<button type="button" class="outlined choice-btn" data-answer="${i}"><b>${'ABCD'[i]}</b><span>${renderRichText(answer)}</span></button>`,
      )
      .join('')}</div>
    <p role="status"></p>
    <details class="solution-reveal">
     <summary>Xem lời giải &amp; phân tích từng bước</summary>
     <div class="solution-body">
      <ol class="worked-steps">${miniCase.solutionSteps.map((st) => `<li>${renderRichText(st)}</li>`).join('')}</ol>
      ${renderTable(miniCase.solutionTable)}
      <div class="uni-ext">${renderRichText(miniCase.universityExtension)}</div>
     </div>
    </details>
   </section>
  </section>
  <section id="notes-box" class="notes-card">
   <div class="line between"><label for="note">Sổ quyết định của bạn</label><small>Tự lưu trên trình duyệt này</small></div>
   <textarea id="note" rows="4" placeholder="Bạn rút ra nguyên tắc nào? Giả định nào làm quyết định đảo chiều?"></textarea>
  </section>
 </div>
 <nav>${n === 1 ? '<a href="#index">← Mục lục</a>' : '<a href="#ch' + (n - 1) + '">← ' + escapeHtml(course[n - 2].title) + '</a>'}
 ${n === 48 ? '<a href="#moc">Điều hành Mộc →</a>' : '<a href="#ch' + (n + 1) + '">' + escapeHtml(course[n].title) + ' →</a>'}</nav>${sources}`

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.onclick = () => {
      document.getElementById(btn.dataset.jump)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  })

  $('#bookmark').onclick = (e) => {
    state['saved' + n] = !state['saved' + n]
    e.currentTarget.setAttribute('aria-pressed', state['saved' + n])
    save()
  }
  $('#note').value = state['note' + n] || ''
  $('#note').oninput = (e) => {
    state['note' + n] = e.target.value
    save()
  }
  document.querySelectorAll('[data-answer]').forEach(
    (b) =>
      (b.onclick = () => {
        const idx = Number(b.dataset.answer)
        const ok = idx === miniCase.correct
        document.querySelectorAll('[data-answer]').forEach((el) => {
          const active = el === b
          el.setAttribute('aria-pressed', active)
          el.classList.remove('is-correct', 'is-wrong')
          if (active) el.classList.add(ok ? 'is-correct' : 'is-wrong')
        })
        const statusEl = $('.quiz [role=status]')
        statusEl.className = ok ? 'status-ok' : 'status-bad'
        statusEl.innerHTML =
          (ok ? '<strong>Chính xác.</strong> ' : '<strong>Chưa đúng.</strong> ') +
          renderRichText(miniCase.feedback[idx])
        if (ok) {
          state['quiz' + n] = true
          progress(n)
        }
      }),
  )
  progress(n)
  decision(l)

  const cleanups = [
    mountPhysicalScene($('#scene-card'), scenes[n - 1]),
    mountMechanismTheatre($('#mech-theatre'), l, spec),
    mountFormulaPlayground($('#formula-lab'), l, spec),
    mountWorkedStepper($('#worked-stepper'), l, spec),
    mountTrapCards($('#trap-cards'), l, spec),
  ]
  if (labs[n]) cleanups.push(mountLab($('#experiment'), n))
  dispose = () => cleanups.forEach((fn) => fn?.())
}
function render() {
  dispose?.()
  dispose = null
  const hash = location.hash.slice(1)
  const current = course.find((l) => hash === 'ch' + l.n)
  document.title =
    (current?.title || (hash === 'moc' ? 'Điều hành Mộc' : 'Quản trị kinh doanh')) + ' · Personal Library'
  if (current) lesson(current)
  else if (hash === 'moc') shop()
  else home()
  icons()
  window.scrollTo(0, 0)
}
mountLibraryNav({ current: 'business', headerSlot: document.querySelector('header .line') })
window.addEventListener('hashchange', render)
render()
