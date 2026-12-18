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
import foundation from './foundation.txt?raw'
import risk from './risk.txt?raw'
import cycles from './cycles.txt?raw'
import reporting from './reporting.txt?raw'
import { parse, groups as groupNames, pad as num } from './audit.js'
import { modelNames, mountModel } from './models.js'
import { mountFile } from './case.js'
const course = parse([foundation, risk, cycles, reporting])
const $ = (s) => document.querySelector(s)
const main = $('main'),
  menu = $('dialog')
const icons = () =>
  createIcons({
    icons: { Sun, Moon, BookOpen, List, X, ArrowRight, Bookmark, ArrowLeft, ArrowUpRight, NotebookPen },
  })
const store = 'library-auditing-v1'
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
      .filter((l) => normalize(l.raw + ' ' + num(l.n)).includes(q))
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
const back = '<a class="back" href="#index"><i data-lucide="arrow-left"></i> Nguyên lý kiểm toán</a>'
const sources = `<footer><h3>Đề cương và tài liệu đối chiếu</h3>
<p>40 bài biên soạn bằng tiếng Việt, đối chiếu 21 nhóm chủ đề của Whittington và đề cương ACCA AA. Các tình huống Mộc là giả định độc lập để học tập. Phần lớn dùng khung ISA, có ghi riêng ví dụ Hoa Kỳ. Khi áp dụng thực tế, đối chiếu VSA, luật sở tại và ngày hiệu lực của từng phiên bản. Sổ tay 2025 có cả văn bản chưa có hiệu lực tại thời điểm phát hành.</p>
<div class="line">
<a href="https://www.mheducation.com/highered/product/principles-of-auditing-other-assurance-services-whittington.html">Whittington · Principles of Auditing</a>
<a href="https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f8/syllabus-study-guide.html">ACCA · Audit and Assurance</a>
<a href="https://www.iaasb.org/publications/2025-handbook-international-quality-management-auditing-review-other-assurance-and-related-services">IAASB · Handbook 2025</a>
<a href="https://www.ethicsboard.org/iesba-code">IESBA · Code</a>
<a href="https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201">PCAOB · AS 2201</a>
<a href="https://www.theiia.org/en/standards/">IIA · Standards</a></div></footer>`
let category = course[state.last - 1]?.group || 0,
  dispose
function cutoff(root) {
  const date = (day) => (day <= 31 ? day + '/12' : num(day - 31) + '/01')
  root.innerHTML = `<div class="eyelabel"><span>Hồ sơ BH–29</span> <span>Kiểm tra đúng kỳ</span></div>
 <div class="papers">
 <div><small>Hóa đơn · 029</small><strong>29/12</strong><span>280 triệu đồng</span><div class="barcode"></div></div>
 <div><small>Khách ký nhận</small><strong id="receipt"></strong><span>Đơn hàng 029</span><div class="signature"><svg viewBox="0 0 90 27" aria-hidden="true"><path d="M3 24C17 0 21 -4 12 19Q36 -6 24 18C48 -9 19 38 33 22Q44 10 41 20T50 17T61 19L82 15M11 25L87 20" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></div></div>
 </div>
 <label class="datebar">Kéo để đổi ngày ký nhận<input type="range" aria-label="Ngày ký nhận" min="29" max="36" value="34"></label>
 <div class="days">${Array.from({ length: 8 }, (_, i) => `<span>${date(29 + i)}</span>`).join('')}</div>
 <div class="readout" role="status"></div>`
  const s = root.querySelector('input')
  s.oninput = () => {
    const d = s.valueAsNumber
    $('#receipt').textContent = date(d)
    root.querySelectorAll('.days span').forEach((el, i) => el.classList.toggle('today', i + 29 === d))
    $('.readout').innerHTML =
      d > 31
        ? '<b>Ghi sớm 280 triệu</b><span>Doanh thu thuộc tháng 1</span>'
        : '<b>Đúng kỳ báo cáo năm</b><span>Doanh thu thuộc tháng 12</span>'
    root.classList.toggle('clear', d <= 31)
  }
  s.oninput()
}
function home() {
  main.innerHTML = `<div class="cover">
 <section class="intro"><div class="tag">Principles of Auditing</div>
 <h1>Nguyên lý<br><em>kiểm toán</em></h1>
 <p>Mộc ghi doanh thu ngay khi xuất hóa đơn. Hợp đồng quy định hàng chỉ chuyển quyền khi khách ký nhận. Khoản này thuộc năm nào?</p>
 <div class="line"><a class="primary" href="#case">Kiểm toán Mộc <i data-lucide="arrow-right"></i></a>
 <a class="outlined" href="#ch${state.last || 1}">${state.last ? 'Học tiếp bài ' + num(state.last) : 'Học từ bài 01'}</a></div></section>
 <div class="blueprint cutoff"></div></div>
 <section class="catalog"><div class="line between"><h2>Lộ trình 40 bài</h2>
 <span class="progress">${course.filter((l) => state['done' + l.n]).length} / 40 tình huống đã giải</span></div>
 <div class="tabs">${[...groupNames, 'Mô phỏng', 'Đã lưu'].map((name, i) => `<button data-group="${i}">${name} <small>${course.filter((l) => inGroup(l, i)).length}</small></button>`).join('')}</div>
 <div class="grid"></div></section>${sources}`
  cutoff($('.cutoff'))
  function inGroup(l, i) {
    return i === 5 ? state['saved' + l.n] : i === 4 ? modelNames.some(([v]) => v === l.n) : l.group === i
  }
  function list() {
    document
      .querySelectorAll('[data-group]')
      .forEach((b) => b.setAttribute('aria-pressed', Number(b.dataset.group) === category))
    $('.grid').innerHTML =
      course
        .filter((l) => inGroup(l, category))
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
}
function file() {
  main.innerHTML = `${back}<div class="tag">Hồ sơ tổng hợp · Năm kết thúc 31/12</div><h1>Kiểm toán <em>Công ty Mộc</em></h1>
 <p class="lede">Kiểm tra sáu khoản mục và tính mức lợi nhuận bị ghi cao. Số liệu tính bằng triệu đồng, bỏ qua thuế và giả định các giao dịch độc lập. Tiến độ hồ sơ được giữ trong tab này, kể cả khi bạn mở bài để ôn.</p>
 <div id="file"></div><nav><a href="#ch32">← Tổng hợp sai sót</a><a href="#ch36">Ma trận ý kiến →</a></nav>`
  mountFile($('#file'))
}
function investigate(l) {
  const root = $('#investigate')
  root.innerHTML = `<section class="clues"><div class="tag">01 · Chọn nguồn ưu tiên</div>
 ${l.docs.map(([label], i) => `<button data-doc="${i + 1}"><small>${String.fromCharCode(65 + i)}</small><span>${label}</span><span>→</span></button>`).join('')}
 <small>Mở từng tài liệu để kiểm tra bằng chứng.</small></section>
 <section class="blueprint evidence"><div class="eyelabel"><span>Mộc · WP ${num(l.n)}</span><span id="seen">0 / 3</span></div>
 <div class="evidenceBody"><div class="folders"><div></div><div></div><div>?</div></div><p>Chọn tài liệu bạn muốn xem trước.</p></div></section>
 <section class="choice" hidden><div class="tag">02 · Chọn cách xử lý</div>
 <div class="line">${l.options.map((name, i) => `<button class="outlined" data-answer="${i + 1}">${name}</button>`).join('')}</div>
 <p role="status"></p></section>`
  const opened = new Set()
  root.querySelectorAll('[data-doc]').forEach(
    (b) =>
      (b.onclick = () => {
        const id = Number(b.dataset.doc)
        const [label, finding] = l.docs[id - 1]
        opened.add(id)
        root.querySelectorAll('[data-doc]').forEach((el) => el.setAttribute('aria-pressed', el === b))
        b.classList.add('seen')
        $('#seen').textContent = opened.size + ' / 3'
        $('.evidenceBody').innerHTML =
          `<div class="evidencePaper"><small>${id === l.best ? 'Bằng chứng ưu tiên' : 'Thông tin bổ trợ'}</small><h3>${label}</h3><p>${finding}</p></div>`
        if (opened.has(l.best)) $('.choice').hidden = false
      }),
  )
  root.querySelectorAll('[data-answer]').forEach(
    (b) =>
      (b.onclick = () => {
        root.querySelectorAll('[data-answer]').forEach((el) => el.setAttribute('aria-pressed', el === b))
        const correct = Number(b.dataset.answer) === l.answer
        $('.choice [role=status]').textContent = (correct ? 'Chính xác. ' : 'Chưa đúng. ') + l.why
        if (correct) {
          state['done' + l.n] = true
          save()
        }
      }),
  )
}
function lesson(l) {
  const { n, title, en, standard, scene, sections, group } = l
  category = group
  state.last = n
  save()
  const hasModel = modelNames.some(([id]) => id === n)
  main.innerHTML = `<div class="line between">${back}<button id="bookmark" aria-pressed="${!!state['saved' + n]}" aria-label="Lưu bài"><i data-lucide="bookmark"></i></button></div>
 <div class="tag">Bài ${num(n)} · ${groupNames[group]}</div><h1>${title}</h1>
 <p class="lede">${scene}</p><div id="investigate"></div>
 ${hasModel ? '<div id="model"></div>' : ''}
 <div class="reading"><article><div class="tag">${en}</div>
 ${sections.map(([h, p]) => `<section><h2>${h}</h2><p>${p}</p></section>`).join('')}</article>
 <aside><div class="formula"><div class="tag">Tham chiếu</div><h3>${standard}</h3><p>${en}</p></div>
 <a class="worklink" href="#case"><i data-lucide="notebook-pen"></i> Mở hồ sơ tổng hợp của Mộc</a>
 <label for="note">Giấy làm việc · Bài ${num(n)}</label><textarea id="note" rows="6" placeholder="Rủi ro nào? Bằng chứng đã có? Thủ tục còn thiếu? Kết luận của bạn…"></textarea><small>Ghi chú tự lưu trên trình duyệt này.</small></aside>
 </div>
 <nav>${n === 1 ? '<a href="#index">← Mục lục</a>' : '<a href="#ch' + (n - 1) + '">← ' + course[n - 2].title + '</a>'}
 ${n === 40 ? '<a href="#case">Thực hành tổng hợp →</a>' : '<a href="#ch' + (n + 1) + '">' + course[n].title + ' →</a>'}</nav>${sources}`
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
  investigate(l)
  if (hasModel) dispose = mountModel($('#model'), n)
}
function render() {
  dispose?.()
  dispose = null
  const hash = location.hash.slice(1)
  const current = course.find((l) => hash === 'ch' + l.n)
  document.title =
    (current?.title || (hash === 'case' ? 'Kiểm toán Mộc' : 'Nguyên lý kiểm toán')) + ' · Personal Library'
  if (current) lesson(current)
  else if (hash === 'case') file()
  else home()
  icons()
  window.scrollTo(0, 0)
}
mountLibraryNav({ current: 'auditing', headerSlot: document.querySelector('header .line') })
window.addEventListener('hashchange', render)
render()
