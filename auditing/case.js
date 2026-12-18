import { findings, fmt, profit, opinions, reconciliation, pad } from './audit.js'

export function mountFile(root) {
  let selected = 0
  const result = findings.map(() => null)
  const accepted = findings.map(() => false)
  const key = 'audit-file-v1'
  try {
    const data = JSON.parse(sessionStorage.getItem(key))
    if (data && findings.every((r, i) => data.result[i] === null || data.result[i] === r[6])) {
      findings.forEach((r, i) => {
        result[i] = data.result[i]
        accepted[i] = !!(result[i] && data.accepted[i])
      })
      if (findings[data.selected]) selected = data.selected
    }
  } catch {}
  const $ = (s) => root.querySelector(s)
  root.innerHTML = `<section class="filegrid"><div><div class="tag">01 · Kiểm tra hồ sơ</div><div class="filetabs"></div><button class="outlined restart">Bắt đầu lại</button></div>
 <div class="workpaper"></div></section>
 <section class="adjust"><div class="tag">02 · Tổng hợp sai sót</div><h2>Nếu Mộc đồng ý điều chỉnh?</h2>
 <p>Đánh dấu những khoản Mộc đã sửa trên báo cáo cuối. Nhóm kiểm toán chỉ đề nghị điều chỉnh. Ban giám đốc chịu trách nhiệm ghi sổ.</p>
 <div class="corrections"></div><div class="bridgebox"></div></section>
 <section class="verdict"><div class="tag">03 · Ký kết luận</div><h2>Bạn chọn ý kiến nào?</h2>
 <p>Trọng yếu tổng thể cố định ở 100 triệu cho bài tập. Giả định nhóm đã có đủ bằng chứng, các ảnh hưởng đã biết không lan tỏa, không có yếu tố định tính khác và mọi công việc còn lại đã hoàn tất.</p>
 <div class="line">${opinions.map((v, i) => `<button class="outlined" data-opinion="${i}">${v}</button>`).join('')}</div><p role="status"></p></section>`
  $('.restart').onclick = () => {
    if (!$('.restart').dataset.ready) {
      $('.restart').textContent = 'Xác nhận làm lại'
      $('.restart').dataset.ready = 'true'
      return
    }
    selected = 0
    result.fill(null)
    accepted.fill(false)
    draw()
  }
  function summary() {
    const count = result.filter((v) => v !== null).length
    $('.filetabs').innerHTML = findings
      .map(
        ([code, title], i) =>
          `<button aria-pressed="${i === selected}" data-item="${i}"><small>${code}</small>${title}<span>${result[i] === null ? '→' : '✓'}</span></button>`,
      )
      .join('')
    root.querySelectorAll('[data-item]').forEach(
      (b) =>
        (b.onclick = () => {
          selected = Number(b.dataset.item)
          draw()
        }),
    )
    $('.corrections').innerHTML = findings
      .map(
        ([code, title, , , , , v], i) =>
          `<label><input type="checkbox" ${accepted[i] ? 'checked' : ''} ${result[i] === null || !v ? 'disabled' : ''} data-fix="${i}"><span>${title}</span><strong>${result[i] === null ? 'Chưa thử' : v ? '−' + v : 'Khớp'}</strong></label>`,
      )
      .join('')
    root.querySelectorAll('[data-fix]').forEach(
      (el) =>
        (el.onchange = () => {
          accepted[el.dataset.fix] = el.checked
          update()
        }),
    )
    root.querySelectorAll('[data-opinion]').forEach((b) => (b.disabled = count < findings.length))
    update()
  }
  function update() {
    $('.restart').textContent = 'Bắt đầu lại'
    delete $('.restart').dataset.ready
    try {
      sessionStorage.setItem(key, JSON.stringify({ selected, result, accepted }))
    } catch {}
    const total = result.filter((v) => v !== null).length
    const done = total === findings.length
    const { adjustments, reported, remaining } = reconciliation(accepted)
    const unresolved = result.reduce((s, x) => s + (x || 0), 0) - adjustments
    $('.bridgebox').innerHTML = `<div class="eyelabel">Lợi nhuận trước thuế · triệu đồng</div>
   ${[
     ['Trước kiểm toán', profit],
     ['Sau các điều chỉnh đã chọn', reported],
     ['Nếu sửa hết khoản đã tìm thấy', reported - unresolved],
   ]
     .map(
       ([label, val], i) =>
         `<div class="barrow"><span>${label}</span><strong>${fmt(val)}</strong><div><i style="width:${(val / profit) * 100}%;background:${['#8ec9ff', '#ffd395', '#a6efd2'][i]}"></i></div></div>`,
     )
     .join('')}
   <p>Đã kiểm tra ${total}/6 hồ sơ · Lãi ghi cao chưa sửa <b>${unresolved} triệu</b></p>`
    $('.verdict [role=status]').textContent = done
      ? 'Còn ' + remaining + ' triệu chưa sửa. Hãy đối chiếu với mức trọng yếu.'
      : 'Hoàn thành đủ 6 hồ sơ để mở phần kết luận.'
    root.querySelectorAll('[data-opinion]').forEach((b) => b.setAttribute('aria-pressed', false))
  }
  function draw() {
    summary()
    const [code, title, n, book, doc, why, amount] = findings[selected]
    const done = result[selected] !== null
    $('.workpaper').innerHTML =
      `<div class="line between"><div class="tag">Mộc · ${code}</div><a href="#ch${n}">Ôn bài ${pad(n)} →</a></div><h2>${title}</h2>
   <div class="sourcepair"><div><b>Sổ kế toán</b><p>${book}</p></div><div><b>Bằng chứng</b><p>${doc}</p></div></div>
   ${
     done
       ? `<div class="takeaway"><b>Ghi cao ${amount} triệu</b><p>${why}</p></div>
   <button class="primary nextfile">${result.includes(null) ? 'Hồ sơ tiếp theo' : 'Đến bảng điều chỉnh'} →</button>`
       : `
   <form><label for="amount">Lợi nhuận trước thuế bị ghi cao bao nhiêu triệu? Nhập 0 nếu không ảnh hưởng.</label>
   <div class="line"><input id="amount" type="number" required min="0" placeholder="Triệu đồng"><button class="primary">Đối chiếu</button><button type="button" class="outlined reveal">Xem lời giải</button></div>
   <p role="status"></p></form>`
   }`
    const finish = () => {
      result[selected] = amount
      draw()
    }
    if (done) {
      $('.nextfile').onclick = () => {
        if (result.includes(null)) {
          selected = result.indexOf(null)
          draw()
          $('.workpaper').scrollIntoView()
        } else $('.adjust').scrollIntoView()
      }
    } else {
      $('form').onsubmit = (e) => {
        e.preventDefault()
        if ($('#amount').valueAsNumber === amount) finish()
        else
          $('form [role=status]').textContent = [
            'Tính riêng phần doanh thu và phần giá vốn phải đảo.',
            'Dịch vụ đã được dùng vào kỳ nào?',
            'Tính giá trị số kiện cần loại.',
            'Tìm phần phát sinh sau khi máy đã sẵn sàng.',
            'Trường hợp này đủ điều kiện ghi nhận cả nghĩa vụ.',
            'Đối chiếu cả tổng tiền lẫn phần bị giới hạn.',
          ][selected]
      }
      $('.reveal').onclick = finish
    }
  }
  root.querySelectorAll('[data-opinion]').forEach(
    (b) =>
      (b.onclick = () => {
        const { remaining, correct } = reconciliation(accepted)
        const answer = Number(remaining >= 100)
        root.querySelectorAll('[data-opinion]').forEach((el) => el.setAttribute('aria-pressed', b === el))
        $('.verdict [role=status]').textContent =
          (+b.dataset.opinion === answer ? 'Chính xác. ' : 'Xem lại. ') +
          opinions[answer] +
          '. ' +
          (answer
            ? 'Sai sót đã biết còn trọng yếu và không lan tỏa. Mô tả cơ sở ngoại trừ và định lượng ảnh hưởng.'
            : 'Sai sót còn lại dưới ngưỡng và không trọng yếu theo giả định. Vẫn trao đổi sai sót chưa sửa với ban quản trị.') +
          ' Nếu sửa đầy đủ, lãi là ' +
          fmt(correct) +
          ' triệu. Thay đổi lựa chọn phía trên để kiểm tra kịch bản khác.'
      }),
  )
  draw()
}
