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
import financial from './financial.txt?raw'
import managerial from './managerial.txt?raw'
import extended from './extended.txt?raw'
import cases from './decisions.txt?raw'
const decisions = cases
  .trim()
  .split(/\r?\n/)
  .map((line) => line.split('|'))
import titles from './titles.json'
import { mountWorkshop } from './workshop.js'
import { mountModel } from './simulation.js'

const $ = (s) => document.querySelector(s)
const main = $('main'),
  menu = $('dialog')
const icons = () =>
  createIcons({
    icons: { Sun, Moon, BookOpen, List, X, ArrowRight, Bookmark, ArrowLeft, ArrowUpRight, NotebookPen },
  })
const num = (n) => String(n).padStart(2, '0')
const groupNames = ['Kế toán tài chính', 'Kế toán quản trị', 'Chuyên đề mở rộng']
const course = [financial, managerial, extended]
  .flatMap((text, group) =>
    text
      .trim()
      .split(/\r?\n\r?\n/)
      .map((raw) => {
        const [title, question, a, b, c, rule, task] = raw.split(/\r?\n/)
        return {
          group,
          title,
          question,
          raw,
          sections: [a, b, c].map((s) => s.split('|')),
          rule: rule.split('|'),
          task: task.split('|'),
        }
      }),
  )
  .map((lesson, i) => ({ ...lesson, n: i + 1, en: titles[i] }))
const store = 'library-accounting-v1'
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
  return `<a class="row ${done ? 'done' : ''}" href="#ch${n}"><span class="index" aria-label="${done ? 'Đã làm đúng' : 'Bài ' + n}">${done ? '✓' : num(n)}</span><span>${title}<small>${en}</small></span>${state['saved' + n] ? '<i data-lucide="bookmark"></i>' : '<i class="arrow" data-lucide="arrow-up-right"></i>'}</a>`
}
function search() {
  const q = normalize($('#search').value.trim())
  $('#results').innerHTML =
    course
      .filter((l) =>
        normalize(l.raw + ' ' + decisions[l.n - 1].join(' ') + ' ' + l.en + ' ' + num(l.n)).includes(q),
      )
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
const back = '<a class="back" href="#index"><i data-lucide="arrow-left"></i> Nguyên lý kế toán</a>'
const sources = `<footer><h3>Phạm vi và tài liệu đối chiếu</h3>
<p>36 bài bằng tiếng Việt. Hai phần đầu bám theo mục lục <em>Principles of Accounting</em> của Franklin, Graybeal và Cooper, OpenStax. Bảy chuyên đề cuối mở rộng sang phân tích và một số vấn đề chuẩn mực. Tình huống và thuế suất là giả định học tập. Khi lập báo cáo thực tế, cần kiểm tra chế độ kế toán, chuẩn mực và quy định có hiệu lực tại đơn vị.</p>
<div class="line"><a href="https://openstax.org/details/books/principles-financial-accounting">Tập 1 · Financial Accounting <i data-lucide="arrow-up-right"></i></a><a href="https://openstax.org/details/books/principles-managerial-accounting">Tập 2 · Managerial Accounting <i data-lucide="arrow-up-right"></i></a><a href="https://www.ifrs.org/issued-standards/list-of-standards/">IFRS Foundation <i data-lucide="arrow-up-right"></i></a></div></footer>`
let category = course[state.last - 1]?.group || 0,
  dispose
function home() {
  main.innerHTML = `<div class="cover">
 <section class="intro"><div class="tag">Principles of Accounting</div>
 <h1>Nguyên lý<br><em>kế toán</em></h1>
 <p>Cửa hàng Mộc lãi 14 triệu. Vì sao dòng tiền kinh doanh lại là 19 triệu? Tự ghi sổ một tháng để tìm ra 5 triệu chênh lệch.</p>
 <div class="line"><a class="primary" href="#workshop">Thực hành ghi sổ <i data-lucide="arrow-right"></i></a>
 <a class="outlined" href="#ch${state.last || 1}">${state.last ? 'Học tiếp bài ' + num(state.last) : 'Học từ bài 01'}</a></div></section>
 <div id="cover"></div></div>
 <section class="catalog"><div class="line between"><h2>Lộ trình 36 bài</h2>
 <span class="progress">${course.filter((l) => state['done' + l.n]).length} / 36 bài tính đúng · ${course.filter((l) => state['lab' + l.n]).length} / 36 mô phỏng đã giải</span></div>
 <div class="tabs">${[...groupNames, 'Đã lưu'].map((name, i) => `<button data-group="${i}">${name} <small>${course.filter((l) => (i === 3 ? state['saved' + l.n] : l.group === i)).length}</small></button>`).join('')}</div>
 <div class="grid"></div></section>${sources}`
  function list() {
    document
      .querySelectorAll('[data-group]')
      .forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.group) === category))
    $('.grid').innerHTML =
      course
        .filter((l) => (category === 3 ? state['saved' + l.n] : l.group === category))
        .map(row)
        .join('') || '<p>Nhấn biểu tượng đánh dấu trong bài để lưu vào đây.</p>'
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
  dispose = mountWorkshop($('#cover'), true)
}
function workshop() {
  main.innerHTML = `${back}<h1>Một tháng ở <em>Mộc</em></h1><p class="lede">Theo dõi 16 bước từ góp vốn đến khóa sổ. Chọn “Tự ghi sổ” để thử định khoản trước khi xem lời giải.</p>
 <div id="work"></div>
 <nav><a href="#ch3">Ôn quy tắc ghi kép</a><a href="#ch16">Giải thích chênh lệch dòng tiền →</a></nav>`
  dispose = mountWorkshop($('#work'))
}
function lesson({
  n,
  title,
  group,
  en,
  question,
  sections,
  rule: [heading, formula, detail],
  task: [prompt, correct, why],
}) {
  category = group
  const [caseText, first, second, choice, feedback] = decisions[n - 1]
  state.last = n
  save()
  main.innerHTML = `<div class="line between">${back}<button id="bookmark" aria-pressed="${!!state['saved' + n]}" aria-label="Lưu bài"><i data-lucide="bookmark"></i></button></div>
 <div class="tag">Bài ${num(n)} · ${groupNames[group]}</div>
 <h1>${title}</h1>
 <p class="lede">${question}</p>
 <div id="model"></div>
 <div class="reading">
 <article><div class="tag">${en}</div>
 ${sections.map(([h, p]) => `<section><h2>${h}</h2><p>${p}</p></section>`).join('')}
 <section class="decision">
 <div class="tag">Đến lượt bạn quyết định</div>
 <p>${caseText}</p>
 ${[first, second].map((option, i) => `<button class="outlined" data-choice="${i + 1}">${option}</button>`).join('')}
 <p role="status"></p></section>
 <section class="quiz"><div class="tag">Tự kiểm tra</div>
 <h2>Thử tính một lần</h2><p>${prompt}</p>
 <form class="line"><input required inputmode="decimal" aria-label="Đáp số" placeholder="Nhập đáp số"><button class="primary">Kiểm tra</button></form>
 <button class="answer">Xem lời giải</button>
 <p role="status">${state['done' + n] ? '✓ Bạn đã làm đúng bài này.' : ''}</p>
 </section></article>
 <aside><div class="formula"><div class="tag">${heading}</div><h3>${formula}</h3><p>${detail}</p></div>
 <a class="worklink" href="#workshop"><i data-lucide="notebook-pen"></i> Mở sổ của Mộc <i data-lucide="arrow-up-right"></i></a>
 <label for="note">Ghi chú bài ${num(n)}</label><textarea id="note" rows="4" placeholder="Ghi lại điều bạn muốn nhớ…"></textarea><small>Tự lưu trên trình duyệt này.</small></aside>
 </div>
 <nav>${n === 1 ? '<a href="#index">← Mục lục</a>' : '<a href="#ch' + (n - 1) + '">← ' + course[n - 2].title + '</a>'}
 ${n === 36 ? '<a href="#index">Về mục lục →</a>' : '<a href="#ch' + (n + 1) + '">' + course[n].title + ' →</a>'}</nav>${sources}`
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
  document.querySelectorAll('[data-choice]').forEach(
    (button) =>
      (button.onclick = () => {
        document
          .querySelectorAll('[data-choice]')
          .forEach((b) => b.setAttribute('aria-pressed', b === button))
        const good = button.dataset.choice === choice
        $('.decision [role=status]').textContent =
          (good ? 'Đúng. ' : 'Hãy chọn “' + [first, second][Number(choice) - 1] + '”. ') + feedback
      }),
  )
  const response = $('.quiz [role="status"]')
  $('.quiz form').onsubmit = (e) => {
    e.preventDefault()
    const raw = $('.quiz input').value.trim().replace(',', '.').replace('−', '-')
    if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(raw)) {
      response.textContent = 'Nhập một số, dùng dấu phẩy hoặc dấu chấm cho phần thập phân.'
      return
    }
    if (Math.abs(Number(raw) - Number(correct)) < 0.0001) {
      state['done' + n] = true
      save()
      response.textContent = '✓ Chính xác. ' + why
    } else
      response.textContent =
        'Chưa đúng. Kiểm tra đơn vị và dấu của từng khoản, hoặc mở lời giải để xem cách tính.'
  }
  $('.quiz .answer').onclick = () =>
    (response.textContent = 'Đáp số ' + correct.replace('.', ',') + '. ' + why)
  dispose = mountModel($('#model'), n, () => {
    state['lab' + n] = true
    save()
  })
}
function render() {
  dispose?.()
  const hash = location.hash.slice(1)
  const current = course.find((l) => hash === 'ch' + l.n)
  document.title =
    (current?.title || (hash === 'workshop' ? 'Một tháng ở Mộc' : 'Nguyên lý kế toán')) +
    ' · Personal Library'
  if (current) lesson(current)
  else if (hash === 'workshop') workshop()
  else home()
  icons()
  window.scrollTo(0, 0)
}
mountLibraryNav({ current: 'accounting', headerSlot: document.querySelector('header .line') })
window.addEventListener('hashchange', render)
render()
