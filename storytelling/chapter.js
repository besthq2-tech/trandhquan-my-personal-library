import { mountChapter } from '../src/reader'
import { Feather, KeyRound, Layers, Eye, Timer, Lamp, NotebookPen, PenLine } from 'lucide'
import { lessons } from './lessons'
import { hook, desire, plot, voice, pace, ending } from './labs'
import './style.css'

const shortStory = [
  'Ba dọn thêm một bát cơm. “Con gái tôi sắp về. Cô ngồi lùi sang bên hộ một chút.”',
  'Mai kéo ghế. Từ bé đến giờ, chưa lần nào ba gọi cô là cô.',
  'Cái bát ông đặt xuống có một vết mẻ hình trăng non. Ngày còn nhỏ, cô thích tì ngón cái vào đấy. Ba có lần mua về cả chục bát mới, bát nào cũng in con cá vàng dưới đáy. Cô cứ đòi ăn bằng cái bát sứt.',
  'Dưới bến, tàu hú còi lần thứ hai.',
  'Người thợ lên lắp bộ đèn tự động đã ngủ ở trạm được ba đêm. Sáng nay anh xách giúp cô hai túi quần áo của ba xuống tàu. Còn cái va li da, ông tự tay buộc hai vòng dây dù, thắt cái nút mà hồi nhỏ cô đã dùng cả răng cũng không sao gỡ được.',
  '“Ba ơi. Con đây mà.”',
  'Ông đặt muôi xuống, chậm rãi như sợ cô giật mình.',
  '“Cô có đi ngang trường không?”',
  'Cô mở điện thoại. Bảy phút. Dưới tấm kính nứt, cái ảnh hôm hai cha con đi ăn cưới ở đất liền vẫn còn đó. Cô phóng to mặt mình. Ngón tay ướt, tấm ảnh cứ trượt đi.',
  '“Nó đi học về tự mở cửa được chứ bác?”',
  '“Tay nó ngắn thế này.” Ông đưa bàn tay ngang hông. “Chốt làm cao quá.”',
  'Mai nhìn lên. Mấy chục năm rồi ba vẫn chưa chịu hạ cái chốt ấy xuống.',
  'Cô cất điện thoại, bước ra hành lang và kéo cửa lại. Dưới lớp sơn xanh mới quét, cách mặt đất chừng một mét, hai chỗ lõm vẫn vừa tầm tay nếu cô khom người.',
  'Hai tiếng ngắn. Rồi cô kéo đốt ngón tay dọc theo thớ gỗ.',
  'Tiếng máy tàu lẫn vào tiếng gió. Mai giơ tay định gõ lại.',
  'Từ trong bếp, một chân ghế nghiến trên nền xi măng.',
  'Ba ra mở cửa. Cô chờ ông gọi tên mình. Ông quay vào, nhấc nắp nồi, lấy muôi xới cơm.',
  'Qua ô cửa sổ, chiếc tàu chở hai túi quần áo của ba đã vòng ra khỏi mũi đá.',
  'Mai ngồi xuống. Ông đặt bát vào tay cô, xoay chỗ mẻ về bên phải.',
]
const memory = new Map()
function read(id) {
  if (memory.has(id)) return memory.get(id)
  try {
    return localStorage.getItem('story.note.' + id) || ''
  } catch {
    return ''
  }
}
function editor(el, id, placeholder) {
  const area = document.createElement('textarea')
  area.setAttribute('aria-label', placeholder)
  area.placeholder = placeholder
  area.value = read(id)
  const status = document.createElement('small')
  function count() {
    return (area.value.trim().match(/\S+/g) || []).length + ' tiếng'
  }
  status.textContent = count() + ' · Lưu trên trình duyệt này'
  area.oninput = () => {
    memory.set(id, area.value)
    try {
      localStorage.setItem('story.note.' + id, area.value)
      status.textContent = count() + ' · Đã lưu trên trình duyệt'
    } catch {
      status.textContent = count() + ' · Chỉ lưu tạm, hãy tải bản thảo trước khi đóng trang.'
    }
  }
  el.append(area, status)
  return area
}
function studio(el) {
  el.innerHTML = '<details><summary>Sổ ghi chú của sáu bài</summary></details>'
  lessons.slice(0, -1).forEach((l) => {
    const item = document.createElement('p')
    item.textContent = l.name + ' · ' + (read(l.id) || 'Chưa ghi chú')
    el.querySelector('details').append(item)
  })
  const area = editor(el, 'draft', 'Viết bản thảo ở đây…')
  el.insertAdjacentHTML(
    'beforeend',
    '<button class="primary">Tải bản thảo và ghi chú ↓</button><p role="status"></p>',
  )
  el.querySelector('button').onclick = () => {
    const notes = lessons
      .slice(0, -1)
      .map((l) => l.name + '\n' + read(l.id))
      .join('\n\n')
    const link = document.createElement('a')
    link.href = URL.createObjectURL(
      new Blob([area.value + '\n\nGHI CHÚ\n\n' + notes], { type: 'text/plain;charset=utf-8' }),
    )
    link.download = 'ban-thao-ke-chuyen.txt'
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 3000)
  }
}

function afterLesson(article, lesson) {
  if (lesson.prompt) {
    const section = document.createElement('section')
    section.className = 'reading journal'
    section.innerHTML = `<div class="overline"><span></span>Bài viết ngắn</div><h3>${lesson.prompt}</h3><p>${lesson.check}</p><div class="note"></div><a href="#studio">Mở xưởng viết và tải ghi chú →</a>`
    editor(section.querySelector('.note'), lesson.id, 'Ghi lại cách kể của bạn…')
    article.querySelector('footer').before(section)
  } else {
    article.querySelector('footer').insertAdjacentHTML(
      'beforebegin',
      `<section class="reading story">
      <div class="overline"><span></span>Truyện ngắn minh họa</div><h2>Ca trực cuối</h2>
      ${shortStory.map((p) => '<p>' + p + '</p>').join('')}
      <details><summary>Đọc lại dưới góc nhìn biên tập</summary>
        <p>Đại từ “cô” đặt câu hỏi đầu tiên. Đến khi Mai gọi ba là “bác”, cô đã thử bước sang cách nhìn của ông. Nếu bỏ câu hỏi về cái chốt, động tác cúi người gõ cửa sẽ thiếu một nguyên nhân gần.</p>
        <p>Hai túi quần áo trên tàu cho thấy lựa chọn đã có giá. Chiếc bát trả lời lời mời ăn cơm mở đầu. Thử đổi chỗ hai đoạn cuối. Khi chiếc tàu là hình ảnh chốt, cảm giác mất mát dễ lấn át cử chỉ chăm sóc.</p>
      </details></section>`,
    )
  }
}
mountChapter({
  lessons,
  key: 'story',
  labIcon: 'pen-line',
  afterLesson,
  labs: [hook, desire, plot, voice, pace, ending, studio],
  extraIcons: { Feather, KeyRound, Layers, Eye, Timer, Lamp, NotebookPen, PenLine },
  symbols: ['feather', 'key-round', 'layers', 'eye', 'timer', 'lamp', 'notebook-pen'],
})
