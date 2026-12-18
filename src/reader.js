import '@fontsource-variable/inter'
import '@fontsource-variable/lora'
import '@fontsource-variable/lora/wght-italic.css'
import '../cognitive/style.css'
import './library-nav.css'
import { mountLibraryNav } from './library-nav.js'
import {
  createIcons,
  BookOpen,
  ChevronRight,
  Bookmark,
  List,
  Moon,
  Sun,
  Clock,
  FlaskConical,
  CircleCheck,
  X,
  RotateCcw,
  Lightbulb,
  ArrowRight,
  ArrowLeft,
  ScanEye,
  Search,
  AudioLines,
  Blend,
  Brain,
} from 'lucide'
const icons = {
  BookOpen,
  ChevronRight,
  Bookmark,
  List,
  Moon,
  Sun,
  Clock,
  FlaskConical,
  CircleCheck,
  X,
  RotateCcw,
  Lightbulb,
  ArrowRight,
  ArrowLeft,
  ScanEye,
  Search,
  AudioLines,
  Blend,
  Brain,
}
const $ = (selector) => document.querySelector(selector)
const icon = (name) => '<i data-lucide="' + name + '"></i>'
export function mountChapter({
  lessons,
  labs,
  symbols,
  key,
  extraIcons = {},
  labIcon = 'flask-conical',
  afterLesson,
}) {
  Object.assign(icons, extraIcons)
  const dialog = $('dialog')
  const article = $('#content')
  const prefix = key + '.'
  let current, controller, timer

  function preference(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(prefix + key)
      localStorage.setItem(prefix + key, value)
      return true
    } catch {
      return false
    }
  }

  function notify(message) {
    $('#notice').textContent = message
    clearTimeout(timer)
    timer = setTimeout(() => ($('#notice').textContent = ''), 2400)
  }

  function setTheme(dark) {
    document.body.classList.toggle('dark', dark)
    $('#theme').innerHTML = icon(dark ? 'sun' : 'moon')
    createIcons({ icons })
  }
  setTheme(preference('theme') === 'dark')
  $('#theme').onclick = () => {
    setTheme(!document.body.classList.contains('dark'))
    preference('theme', document.body.classList.contains('dark') ? 'dark' : 'light')
  }

  const number = (i) => String(i + 1).padStart(2, '0')
  const saved = (i) => preference(lessons[i].id) === 'yes'
  function updateSave() {
    const label = saved(current) ? 'Bỏ đánh dấu' : 'Đánh dấu phần này'
    $('#save').setAttribute('aria-pressed', saved(current))
    $('#save').setAttribute('aria-label', label)
    $('#save').title = label
  }
  $('#save').onclick = () => {
    const newValue = !saved(current)
    const ok = preference(lessons[current].id, newValue ? 'yes' : 'no')
    updateSave()
    notify(
      ok ? (newValue ? 'Đã đánh dấu trong Mục lục' : 'Đã bỏ đánh dấu') : 'Trình duyệt không cho phép lưu',
    )
  }

  function links(menu) {
    return lessons
      .map(
        (item, i) =>
          `<a href="#${item.id}" ${i === current ? 'aria-current="step"' : ''}><span>${number(i)}</span>${item.name}${menu && saved(i) ? icon('bookmark') : ''}</a>`,
      )
      .join('')
  }
  $('#open').onclick = () => {
    $('#links').innerHTML = links(true)
    createIcons({ icons })
    dialog.showModal()
  }
  $('#close').onclick = () => dialog.close()
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close()
  }

  function startLab() {
    controller?.abort()
    controller = new AbortController()
    const exercise = $('#exercise')
    exercise.oninput = null
    labs[current](exercise, controller.signal)
  }
  function render(scroll) {
    current = Math.max(
      0,
      lessons.findIndex((l) => location.hash === '#' + l.id),
    )
    const l = lessons[current]
    $('#tabs').innerHTML = links(false)
    updateSave()
    article.innerHTML = `
    <div class="spread">
      <section class="text">
        <div class="overline">${icon(symbols[current])} ${l.english}</div>
        <h2>${l.title || l.name}</h2>
        <p>${l.intro}</p>
        <p>${l.title ? l.definition : '<strong>' + l.name + '</strong>' + (l.definition.startsWith(l.name) ? l.definition.slice(l.name.length) : ' · ' + l.definition)}</p>
        <aside>${icon('lightbulb')}<p>${l.try}</p></aside>
      </section>
      <section class="lab">
        <div class="labHead">${icon(l.deeper ? labIcon : 'circle-check')}<h3>${l.lab}</h3>
          <button id="reset" title="Làm lại" aria-label="Làm lại">${icon('rotate-ccw')}</button>
        </div>
        <div id="exercise"></div>
      </section>
    </div>
    ${
      l.deeper
        ? `<section class="reading">
      <div class="overline"><span></span>Đọc sâu</div>
      ${l.deeper.map(([heading, body]) => `<h3>${heading}</h3><p>${body}</p>`).join('')}
      ${Array.isArray(l.source) ? `<a href="https://doi.org/${l.source[1]}" target="_blank" rel="noopener">${l.source[0]} ↗</a>` : `<p class="source">Đọc thêm · ${l.source}</p>`}
    </section>`
        : ''
    }
    <footer>${current ? `<a href="#${lessons[current - 1].id}">${icon('arrow-left')} ${lessons[current - 1].name}</a>` : ''}
      <a href="#${lessons[current + 1]?.id || lessons[0].id}">${lessons[current + 1]?.name || 'Về đầu chương'} ${icon('arrow-right')}</a>
    </footer>`
    if (afterLesson) afterLesson(article, l)
    if (l.noReset) $('#reset').remove()
    else $('#reset').onclick = startLab
    startLab()
    createIcons({ icons })
    if (scroll) {
      window.scrollTo(0, $('.intro').getBoundingClientRect().bottom + window.scrollY)
      $('#tabs [aria-current]').scrollIntoView({ block: 'nearest', inline: 'center' })
    }
  }

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    dialog.close()
    if (a.hash === location.hash || (!location.hash && a.hash === '#' + lessons[0].id)) {
      e.preventDefault()
      window.scrollTo(0, $('.intro').getBoundingClientRect().bottom + window.scrollY)
    }
  })
  mountLibraryNav({
    current: key === 'attention' ? 'cognitive' : 'storytelling',
    headerSlot: document.querySelector('header .bar'),
  })
  window.addEventListener('hashchange', () => render(true))
  render(Boolean(location.hash))
}
