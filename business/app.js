import '@fontsource-variable/inter'
import '@fontsource-variable/lora'
import '@fontsource-variable/lora/wght-italic.css'
import './style.css'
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
import principles from './principles.txt?raw'
import strategy from './strategy.txt?raw'
import people from './people.txt?raw'
import market from './market.txt?raw'
import ops from './ops.txt?raw'
import finance from './finance.txt?raw'
import { parse, groups, pad, fmt } from './core.js'
import { preview, mountShop } from './shop.js'
import { labs, mountLab } from './labs.js'
const course = parse([principles, strategy, people, market, ops, finance])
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
function row({ n, title, en }) {
  const done = state['done' + n]
  return `<a class="row ${done ? 'done' : ''}" href="#ch${n}"><span class="index" aria-label="${done ? 'Đã làm đúng' : 'Bài ' + n}">${done ? '✓' : pad(n)}</span><span>${title}<small>${en}</small></span>${state['saved' + n] ? '<i data-lucide="bookmark"></i>' : '<i class="arrow" data-lucide="arrow-up-right"></i>'}</a>`
}
function search() {
  const q = normalize($('#search').value.trim())
  $('#results').innerHTML =
    course
      .filter((l) => normalize(l.raw + ' ' + pad(l.n)).includes(q))
      .map(row)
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
const sources = `<footer><h3>Phạm vi và tài liệu đối chiếu</h3><p>48 bài tiếng Việt được biên soạn theo các chủ đề bậc đại học trong bốn giáo trình OpenStax. Số liệu của các tình huống là giả định độc lập để luyện ra quyết định. Chỉ mô phỏng sáu tháng của Mộc có kết quả nối tiếp giữa các kỳ. Quy định pháp lý, thuế và lao động phụ thuộc nơi áp dụng.</p>
<div class="line">${[
  ['introduction-business-2e', 'Introduction to Business 2e'],
  ['principles-management', 'Principles of Management'],
  ['organizational-behavior', 'Organizational Behavior'],
  ['principles-marketing', 'Principles of Marketing'],
]
  .map(
    ([slug, name]) =>
      `<a href="https://openstax.org/details/books/${slug}">${name} <i data-lucide="arrow-up-right"></i></a>`,
  )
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
        .map(row)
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
 ${l.options.map((o, i) => `<button data-pick="${i}" class="outlined"><b>${'AB'[i]}</b>${o.label}</button>`).join('')}
 <small>Chọn từng phương án để so hai kết quả giả định.</small></section>
 <section class="outcome"><div class="eyeline">Kết quả · Phương án A và B</div>
 ${l.metrics
   .map((name, j) => {
     const numbers = l.options.map((o) => o.values[j]),
       lo = Math.min(0, ...numbers),
       hi = Math.max(0, ...numbers),
       scale = 100 / (hi - lo || 1)
     return `<div class="metric"><b>${name}</b>${numbers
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
          `<strong>${i === l.best ? 'Đạt mục tiêu' : 'Xem lại điều kiện'} · Phương án ${'AB'[i]}</strong><p>${l.options[i].reason}</p>${seen.size === 2 ? '<p>' + l.why + '</p>' : '<small>Thử phương án còn lại để đặt hai kết quả cạnh nhau.</small>'}`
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
  $('#milestone').textContent = state['done' + n]
    ? 'Hoàn thành cả hai thử thách'
    : scenario
      ? 'Còn câu tự kiểm tra'
      : quiz
        ? 'Còn tình huống ra quyết định'
        : 'Chọn phương án và trả lời câu tự kiểm tra để hoàn thành bài.'
  save()
}
function lesson(l) {
  const { n, title, en, question, sections, quiz, group } = l
  category = group
  state.last = n
  main.innerHTML = `<div class="line between">${back}<button id="bookmark" aria-pressed="${!!state['saved' + n]}" aria-label="Lưu bài"><i data-lucide="bookmark"></i></button></div>
 <div class="tag">Bài ${pad(n)} · ${groups[group]}</div><h1>${title}</h1>
 <p class="lede">${question}</p><div id="decision"></div>
 ${labs[n] ? '<div id="experiment"></div>' : ''}
 <div class="reading"><article><div class="tag">${en}</div>
 ${sections.map(([h, p]) => `<section><h2>${h}</h2><p>${p}</p></section>`).join('')}
 <section class="quiz"><div class="tag">Tự kiểm tra</div><h3>${quiz.prompt}</h3><div class="line">${quiz.answers.map((answer, i) => `<button class="outlined" data-answer="${i}">${answer}</button>`).join('')}</div><p role="status"></p></section></article>
 <aside><div class="formula"><div class="tag">Bài ${pad(n)} · Tiến độ</div><p id="milestone"></p></div>
 <a class="worklink" href="#moc"><i data-lucide="notebook-pen"></i> Điều hành quán Mộc</a>
 <label for="note">Sổ quyết định của bạn</label><textarea id="note" rows="6" placeholder="Bạn chọn gì? Giả định nào có thể làm bạn đổi ý?"></textarea><small>Ghi chú tự lưu trên trình duyệt này.</small></aside></div>
 <nav>${n === 1 ? '<a href="#index">← Mục lục</a>' : '<a href="#ch' + (n - 1) + '">← ' + course[n - 2].title + '</a>'}
 ${n === 48 ? '<a href="#moc">Điều hành Mộc →</a>' : '<a href="#ch' + (n + 1) + '">' + course[n].title + ' →</a>'}</nav>${sources}`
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
        const ok = Number(b.dataset.answer) === quiz.correct
        document.querySelectorAll('[data-answer]').forEach((el) => el.setAttribute('aria-pressed', el === b))
        $('.quiz [role=status]').textContent = (ok ? 'Chính xác. ' : 'Chưa đúng. ') + quiz.feedback
        if (ok) {
          state['quiz' + n] = true
          progress(n)
        }
      }),
  )
  progress(n)
  decision(l)
  if (labs[n]) dispose = mountLab($('#experiment'), n)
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
window.addEventListener('hashchange', render)
render()
