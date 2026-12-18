import '@fontsource-variable/inter'
import '@fontsource-variable/lora'
import '@fontsource-variable/lora/wght-italic.css'
import './style.css'
import '../src/library-nav.css'
import { mountLibraryNav } from '../src/library-nav.js'
import {
  createIcons,
  BookOpen,
  Sun,
  Moon,
  List,
  X,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  LibraryBig,
  ChartNoAxesCombined,
  RotateCcw,
  CircleCheck,
  Bookmark,
  Layers,
  GraduationCap,
} from 'lucide'
import './studio.css'
import { chapters } from '../src/pages/investing_index'
import { mountLab, mountPreview } from './lab'

const icons = {
  BookOpen,
  Sun,
  Moon,
  List,
  X,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  LibraryBig,
  ChartNoAxesCombined,
  RotateCcw,
  CircleCheck,
  Bookmark,
  Layers,
  GraduationCap,
}
const paint = () => createIcons({ icons })
const parts = [
  'Nền tảng đầu tư',
  'Lý thuyết danh mục',
  'Cân bằng thị trường',
  'Chứng khoán thu nhập cố định',
  'Phân tích chứng khoán',
  'Công cụ phái sinh',
  'Quản lý danh mục',
]
const partOf = (n) => [4, 8, 13, 16, 19, 23, 28].findIndex((end) => n <= end)
const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const num = (n) => String(n).padStart(2, '0')
const $ = (s) => document.querySelector(s)
const icon = (name) => `<i data-lucide="${name}"></i>`
let dispose
const main = $('main')
const dialog = $('dialog')
const fallback = new Map()
function get(key) {
  if (fallback.has(key)) return fallback.get(key)
  try {
    return localStorage.getItem('invest.' + key)
  } catch {
    return null
  }
}
function set(key, value) {
  fallback.set(key, value)
  try {
    localStorage.setItem('invest.' + key, value)
    return true
  } catch {
    return false
  }
}
const done = (n) => get('done' + n) === '1'
const saved = (n) => get('saved' + n) === '1'
const count = () => chapters.filter((c) => done(c.number)).length
function theme(dark) {
  document.body.classList.toggle('dark', dark)
  $('#theme').innerHTML = icon(dark ? 'sun' : 'moon')
  paint()
}
theme(get('dark') === '1')
$('#theme').onclick = () => {
  const dark = !document.body.classList.contains('dark')
  set('dark', dark ? '1' : '0')
  theme(dark)
}
function row({ number: n, title, english }) {
  return `<a class="chapter" href="#ch${n}">
    <span class="badge">${done(n) ? icon('circle-check') : num(n)}</span>
    <span><strong>${title}</strong><small>${english}</small></span>
    ${saved(n) ? icon('bookmark') : ''}${icon('chevron-right')}</a>`
}
function home(part) {
  const last = Number(get('last'))
  document.title = 'Đầu tư tài chính · Personal Library'
  const group = chapters.filter((c) => partOf(c.number) === part)
  main.innerHTML = `<section class="intro">
    <div><div class="kicker">Investments · Bài học tương tác</div>
    <h1>Đầu tư <em>tài chính</em></h1>
    <p>Phí quản lý quỹ lấy đi bao nhiêu sau 30 năm? Kéo thời gian, đổi mức phí và xem hai đường tách dần.</p>
    <div class="facts">${icon('layers')} 7 phần <b>·</b> ${icon('library-big')} 28 chương <b>·</b> ${icon('chart-no-axes-combined')} 28 mô phỏng</div>
    <a class="cta" href="#ch${last || 1}">${last ? 'Đọc tiếp chương ' + num(last) : 'Bắt đầu học'} ${icon('arrow-right')}</a></div>
    <div class="preview"></div>
    </section>
    <div class="catalog">
      <nav aria-label="Các phần"><div class="cap">Nội dung khóa học</div>
      <div class="parts">${parts.map((name, i) => `<a href="#part${i + 1}" ${i === part ? 'aria-current="true"' : ''}><span>${roman[i]}</span>${name}</a>`).join('')}</div></nav>
      <section class="listing">
        <div class="line"><div class="cap">Phần ${roman[part]}</div><small>${count()} / 28 bài đã trả lời đúng</small></div>
        <h2>${parts[part]}</h2>
        ${group.map(row).join('')}
        ${part < 6 ? `<a class="more" href="#part${part + 2}">Phần ${roman[part + 1]} · ${parts[part + 1]} ${icon('arrow-right')}</a>` : ''}
      </section>
    </div>
    <footer>Đề cương theo <cite>Investments</cite>, Bodie, Kane &amp; Marcus, ấn bản 10. Các ví dụ dùng số liệu giả định cho mục đích học tập. Tiến độ và ghi chú lưu trong trình duyệt hiện tại.</footer>`
  dispose = mountPreview($('.preview'))
  paint()
  if (location.hash.startsWith('#part')) {
    $('.catalog').scrollIntoView()
    $('[aria-current]').scrollIntoView({ block: 'nearest', inline: 'center' })
  } else window.scrollTo(0, 0)
}

function lesson(c) {
  const {
    number: n,
    title,
    question,
    sections,
    example,
    formula: [heading, formula, explain],
    quiz,
  } = c
  const part = partOf(n)
  document.title = title + ' · Investments ' + num(n)
  set('last', String(n))
  main.innerHTML = `<div class="lessonHead">
    <div class="line"><a class="back" href="#part${part + 1}">${icon('arrow-left')} Phần ${roman[part]} · ${parts[part]}</a><button id="save">${icon('bookmark')}<span></span></button></div>
    <div class="kicker">Chương ${num(n)} · ${c.english}</div>
    <h1>${title}</h1><p>${question}</p>
    </div>
    <section id="lab" aria-label="Mô phỏng tương tác"></section>
    <div class="study"><article>
    ${sections.map(([h, p], i) => `<section><h2><span>${n}.${i + 1}</span>${h}</h2><p>${p}</p></section>`).join('')}
    <section class="formula"><div class="cap">${heading}</div><strong>${formula}</strong><p>${explain}</p></section>
    <section class="example"><h2>Ví dụ tính tay</h2><p>${example}</p></section>
    </article>

    <section class="review">
      <div class="case">
        <div class="cap">Bài tập tình huống</div><h2>${c.exercise.title}</h2>
        <p>${c.exercise.question}</p>
        <details><summary>Xem lời giải</summary>
          <p>${c.exercise.solution}</p><p>${c.exercise.takeaway}</p>
        </details>
      </div>
      <div class="cap">${icon('graduation-cap')} Tự kiểm tra</div><h3>${quiz.question}</h3>
      ${quiz.answers.map((a, i) => `<button class="choice"><span>${'ABC'[i]}</span>${a}</button>`).join('')}
      <p id="feedback" role="status">${done(n) ? 'Đã trả lời đúng. Bạn có thể thử lại.' : ''}</p>
      <label for="note">Ghi chú của bạn</label><textarea id="note" placeholder="Giả định nào bạn muốn kiểm tra thêm?"></textarea>
      <small id="status">Lưu trên trình duyệt này</small>
    </section></div>
    <footer>Đọc thêm · Bodie, Kane &amp; Marcus, <cite>Investments</cite>, ấn bản 10, chương ${n}. Số liệu minh họa, không phải dự báo hay khuyến nghị đầu tư.
    ${n <= 4 ? `<a href="/#/investing/notes${n}">Xem ghi chú gốc trong thư viện riêng ↗</a>` : ''}</footer>
    <div class="line next">${n > 1 ? `<a href="#ch${n - 1}">${icon('arrow-left')} Chương ${num(n - 1)}</a>` : '<a href="#index">Tổng quan</a>'}
      <a href="${n < 28 ? '#ch' + (n + 1) : '#index'}">${n < 28 ? 'Chương ' + num(n + 1) + ' · ' + chapters[n].title : 'Về mục lục'} ${icon('arrow-right')}</a>
    </div>`
  dispose = mountLab($('#lab'), c)
  const mark = () => {
    $('#save').setAttribute('aria-pressed', saved(n))
    $('#save span').textContent = saved(n) ? 'Đã lưu' : 'Lưu bài'
  }
  mark()
  $('#save').onclick = () => {
    set('saved' + n, saved(n) ? '0' : '1')
    mark()
  }
  const choices = [...document.querySelectorAll('.choice')]
  choices.forEach(
    (b, i) =>
      (b.onclick = () => {
        const correct = i === quiz.correct
        choices.forEach((button) => button.classList.remove('wrong', 'right'))
        b.classList.add(correct ? 'right' : 'wrong')
        if (correct) set('done' + n, '1')
        $('#feedback').textContent = correct
          ? 'Chính xác. ' + quiz.why
          : 'Chưa đúng. ' + quiz.why + ' Thử chọn lại nhé.'
      }),
  )
  $('#note').value = get('note' + n) || ''
  $('#note').oninput = (e) => {
    $('#status').textContent = set('note' + n, e.target.value)
      ? 'Đã lưu trên trình duyệt'
      : 'Chỉ lưu tạm trong trang này'
  }
  paint()
  window.scrollTo(0, 0)
}
const normalize = (str) => str.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd')
function results() {
  const q = normalize($('#search').value.trim())
  $('#results').innerHTML =
    chapters
      .filter((c) =>
        normalize(
          [c.number, c.title, c.english, c.sections, c.formula, c.question, parts[partOf(c.number)]].join(
            ' ',
          ),
        ).includes(q),
      )
      .map(row)
      .join('') || '<p>Không tìm thấy chương phù hợp.</p>'
  $('#results').scrollTop = 0
  paint()
}
$('#toc').onclick = () => {
  $('#search').value = ''
  results()
  dialog.showModal()
  $('#search').focus()
}
$('#search').oninput = results
dialog.onclick = (e) => {
  if (e.target === dialog || e.target.closest('a,button')) dialog.close()
}
function render() {
  dispose?.()
  dialog.close()
  const chapter = chapters.find((c) => location.hash === '#ch' + c.number)
  if (chapter) lesson(chapter)
  else home(/^#part[1-7]$/.test(location.hash) ? Number(location.hash.slice(-1)) - 1 : 0)
}
mountLibraryNav({ current: 'investing', headerSlot: document.querySelector('header .top') })
window.addEventListener('hashchange', render)
render()
