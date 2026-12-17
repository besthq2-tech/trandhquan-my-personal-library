function choices(el, label, options, onSelect) {
  const group = document.createElement('div')
  group.className = 'choices'
  group.setAttribute('role', 'group')
  group.setAttribute('aria-label', label)
  const choose = (i) => {
    Array.from(group.children).forEach((button, j) => button.setAttribute('aria-pressed', i === j))
    onSelect(i)
  }
  options.forEach((name, i) => {
    const b = document.createElement('button')
    b.textContent = name
    b.onclick = () => choose(i)
    group.append(b)
  })
  el.append(group)
  choose(0)
}

function paper(el) {
  el.innerHTML =
    '<div class="controls"></div><div aria-live="polite"><blockquote></blockquote><div class="comment"></div></div>'
  return {
    controls: el.querySelector('.controls'),
    update(scene, comment) {
      el.querySelector('blockquote').innerHTML = scene
      el.querySelector('.comment').innerHTML = comment
    },
  }
}
export function hook(el) {
  const { controls, update } = paper(el)
  const versions = [
    [
      'Còi tàu hú lần thứ hai. Mai còn bảy phút để thuyết phục ba rời ngọn hải đăng. Ông vừa khóa trái cửa, cả hai người đều ở trong.',
      'Họ có kịp xuống tàu?',
      'Đồng hồ biến từng câu đối thoại thành thời gian bị mất. Khi kết, hãy cho ta nghe tiếng tàu một lần nữa để biết cái giá của việc nấn ná.',
    ],
    [
      'Trong tờ khai bàn giao hải đăng, mục người còn ở lại trên đảo chỉ đủ chỗ cho một cái tên. Ba tôi viết tên tôi.',
      'Tại sao ông nghĩ Mai sẽ ở lại?',
      'Ô trống tạo một câu hỏi về nguyên nhân. Phản ứng của ông khi Mai sửa tên có thể thay cho một đoạn giải thích.',
    ],
    [
      'Ba dọn thêm một bát cơm. “Con gái tôi sắp về. Cô ngồi lùi sang bên hộ một chút.” Tôi kéo ghế. Từ bé đến giờ, chưa lần nào ba gọi tôi là cô.',
      'Mai sẽ làm gì khi ba không nhận ra mình?',
      'Đại từ “cô” đặt khoảng cách giữa hai người. Kết bằng một cử chỉ thân thuộc sẽ có sức nặng ngay cả khi ông vẫn gọi cô như vậy.',
    ],
  ]
  choices(controls, 'Cách mở', ['Hành động', 'Bí ẩn', 'Đối thoại'], (i) => {
    const [scene, question, comment] = versions[i]
    update(
      scene,
      `<details><summary>Phân tích lời hứa</summary><strong>${question}</strong><p>${comment}</p></details>`,
    )
  })
}

export function desire(el) {
  const { controls, update } = paper(el)
  const versions = [
    [
      [
        '“Em ấy xuống tàu trước rồi.” Mai đỡ ba đứng dậy. Ông vội vã xỏ nhầm hai chiếc dép trái.',
        'Cô thắng được vài phút nhưng sắp phải trả lời vì sao trên tàu không có đứa bé.',
      ],
      [
        'Mai dúi túi áo quần xuống gầm bàn. “Mình đi đón em ấy thôi.” Ông chìa tay. “Chìa khóa đâu?”',
        'Áp lực đến từ một vật cản mới. Muốn đi ngay, Mai còn phải tìm cách để ông yên tâm về căn nhà.',
      ],
    ],
    [
      [
        '“Ba nhìn kỹ con đi.” Mai giơ tấm ảnh lớp ba cạnh mặt mình. Sau cửa sổ, chiếc cầu ván đang được kéo lên.',
        'Cô đánh đổi cơ hội rời đảo lấy một lời xác nhận. Hãy để tiếng tàu biến mất trước câu trả lời.',
      ],
      [
        'Mai trả chìa khóa vào lòng bàn tay ông. Cô bước ra hành lang, khép cửa, gõ hai tiếng ngắn, một tiếng dài.',
        'Trả lại quyền mở cửa cho ba cũng là cách cô trở về vai đứa trẻ. Hành động vừa giải quyết vật cản vừa mang nghĩa tình cảm.',
      ],
    ],
  ]
  let goal = 0,
    pressure = 0
  function draw() {
    const [line, cost] = versions[goal][pressure]
    update(line, '<strong>Hệ quả</strong><p>' + cost + '</p>')
  }
  controls.insertAdjacentHTML('beforeend', '<strong>Mai muốn gì nhất?</strong>')
  choices(controls, 'Mục tiêu', ['Kịp tàu', 'Được nhận ra'], (i) => {
    goal = i
    draw()
  })
  controls.insertAdjacentHTML('beforeend', '<strong>Chuyện gì vừa xảy ra?</strong>')
  choices(controls, 'Trở ngại', ['Tàu sắp rời bến', 'Ba giấu chìa khóa'], (i) => {
    pressure = i
    draw()
  })
}

export function plot(el) {
  const scenes = [
    'Năm tám tuổi, Mai gõ hai tiếng ngắn, một tiếng dài mỗi lần đi học về.',
    'Chiều bàn giao đèn, ba bảo người khách hãy đợi con gái ông về ăn cơm.',
    'Mai khép cửa từ bên ngoài. Hai tiếng ngắn, một tiếng dài.',
    'Từ trong bếp, tiếng chân ghế kéo trên nền xi măng.',
    'Tàu rời bến. Hai bóng người vẫn in trên cửa sổ phòng ăn.',
  ]
  let order = [1, 0, 2, 3, 4]
  function draw() {
    const at = (n) => order.indexOf(n)
    const opening =
      order[0] === 4
        ? 'Mở bằng kết quả khiến câu hỏi chuyển từ “kịp tàu không” sang “vì sao họ ở lại”.'
        : order[0] === 0
          ? 'Ta hiểu ám hiệu trước cả khi biết trở ngại. Chú ý đến khoảng chờ ông đáp lại.'
          : 'Dùng câu đầu để neo người đọc vào thời điểm và người quan sát.'
    const reveal =
      at(0) > at(3)
        ? 'Ký ức đến sau tiếng ghế. Nó giải nghĩa một phản ứng đã xảy ra.'
        : 'Ký ức đã có trước tiếng ghế. Người đọc đủ dữ kiện để hiểu phản ứng ngay khi nghe.'
    const gap =
      at(3) < at(2)
        ? 'Tiếng ghế đến trước tiếng gõ. Cần dấu hiệu quay ngược thời gian nếu muốn giữ quan hệ nhân quả.'
        : at(1) > at(2)
          ? 'Người đọc gặp tiếng gõ trước khi biết vì sao Mai phải ra ngoài. Hãy đánh dấu đoạn trở về trước đó.'
          : 'Tiếng gõ đi trước phản ứng của ba. Quan hệ nguyên nhân dễ đọc.'
    el.innerHTML = `<p>Dùng mũi tên để đổi thứ tự kể.</p><ol class="sequence">${order
      .map(
        (n, i) => `<li><span>${scenes[n]}</span>
      <button aria-label="Đưa cảnh ${i + 1} lên" ${i === 0 ? 'disabled' : ''}>↑</button>
      <button aria-label="Đưa cảnh ${i + 1} xuống" ${i === 4 ? 'disabled' : ''}>↓</button></li>`,
      )
      .join('')}</ol><p aria-live="polite">${opening} ${reveal} ${gap}</p>`
    el.querySelectorAll('button').forEach(
      (b, n) =>
        (b.onclick = () => {
          const i = Math.floor(n / 2),
            j = i + (n % 2 ? 1 : -1)
          ;[order[i], order[j]] = [order[j], order[i]]
          draw()
          const row = el.querySelectorAll('li')[j]
          ;(row.querySelectorAll('button')[n % 2].disabled
            ? row.querySelector('button:enabled')
            : row.querySelectorAll('button')[n % 2]
          ).focus({ preventScroll: true })
        }),
    )
  }
  draw()
}

export function voice(el) {
  const { controls, update } = paper(el)
  const versions = [
    [
      'Ông đẩy cái bát về phía chiếc ghế trống. <mark>Lại cái bát mẻ của mình.</mark> Mai nuốt nước bọt. <mark>Ba còn giữ nó thật à?</mark>',
      'Từ “lại” và câu hỏi thầm cho ta vào ký ức Mai. Người kể không xác nhận ba đang nghĩ gì.',
    ],
    [
      'Ông đẩy bát sang bên. <mark>Cô khách này</mark> cứ nhìn mãi vào chỗ mẻ. <mark>Con bé nhà ông</mark> thích kê ngón cái vào đấy, vừa khít.',
      'Hai cách gọi tách Mai thành hai người trong nhận thức của ông. Độc giả có thể ghép họ lại.',
    ],
    [
      'Ông đẩy bát về phía ghế trống. <mark>Ngón tay cái của Mai đặt lên chỗ mẻ</mark>. Ông ngừng xới cơm. <mark>Ba hạt rơi xuống bàn.</mark>',
      'Chỉ còn động tác quan sát được. Ba hạt cơm gợi một gián đoạn nhưng không xác định nguyên nhân.',
    ],
  ]
  let selected = 0,
    show = false
  function draw() {
    const [line, comment] = versions[selected]
    update(show ? line : line.replaceAll(/<\/?mark>/g, ''), show ? comment : '')
  }
  choices(controls, 'Góc nhìn', ['Sát Mai', 'Sát ba', 'Bên ngoài'], (i) => {
    selected = i
    draw()
  })
  controls.insertAdjacentHTML('beforeend', '<label><input type="checkbox"> Hiện chú giải điểm nhìn</label>')
  controls.querySelector('input').onchange = (e) => {
    show = e.target.checked
    draw()
  }
}

export function pace(el) {
  const { controls, update } = paper(el)
  const text = [
    [
      'Mai gõ ám hiệu cũ. Ba kéo ghế cho cô.',
      'Nén cả nguyên nhân và kết quả vào hai câu. Dùng khi trọng tâm nằm ở bữa cơm sau đó.',
    ],
    [
      'Mai gõ hai tiếng ngắn, một tiếng dài. Bên kia cánh cửa, ba kéo ghế.',
      'Ám hiệu đã có hình dạng cụ thể. Từ “bên kia” giữ lại khoảng cách giữa họ.',
    ],
    [
      'Mai gõ hai tiếng ngắn. Cô đợi tiếng máy tàu lắng xuống rồi kéo đốt ngón tay dọc theo cánh cửa. Từ trong bếp có tiếng kéo ghế.',
      'Khoảng dừng cho phép người đọc nghe thời hạn đang trôi đi.',
    ],
    [
      'Mai gõ hai tiếng ngắn. Gió lùa dưới chân cửa, mang theo mùi dầu máy. Cô kéo đốt ngón tay dọc theo thớ gỗ. Im. Cô nhấc tay lên lần nữa. Từ trong bếp, một chân ghế nghiến trên nền xi măng.',
      'Một lần suýt gõ lại tạo dự đoán thất bại. Từ đơn “Im” bẻ gãy nhịp câu dài.',
    ],
  ]
  controls.innerHTML =
    '<label>Độ giãn của cảnh <output></output><input type="range" aria-label="Độ giãn" min="0" max="3" value="1"></label>'
  const range = controls.querySelector('input')
  function draw() {
    const [scene, comment] = text[range.value]
    controls.querySelector('output').value = +range.value + 1 + '/4'
    update(
      scene,
      `<strong>${scene.split(/\s+/).length} tiếng · ${scene.split('.').length - 1} câu</strong><p>${comment}</p>`,
    )
  }
  range.oninput = draw
  draw()
}

export function ending(el) {
  const { controls, update } = paper(el)
  const ends = [
    'Ông lật cái bát mẻ lại, xoay chỗ khuyết về phía tay phải của cô.',
    '“Tôi là Mai, con gái của ông.” Cô đặt căn cước xuống bàn. Ông lấy kính.',
    'Mai ngồi xuống. Lần đầu tiên cô hiểu rằng ba vẫn luôn yêu mình.',
  ]
  const notes = [
    'Chiếc bát nối hai thời điểm. Ông có thể nhớ một thói quen mà chưa chắc đã nhớ tên.',
    'Căn cước đưa câu chuyện từ ký ức cơ thể sang bằng chứng pháp lý. Chiếc bát vẫn chờ một lần xuất hiện nữa.',
    'Người kể chốt một cách hiểu. Cái giá là mất khoảng mơ hồ về điều Mai vừa nhận được.',
  ]
  const bare = [
    'Chiếc bát xuất hiện khá muộn. Người đọc có thể nghĩ ông đang tránh để cô chạm vào cạnh sắc.',
    'Câu kết mở một câu hỏi mới về điều ông sắp đọc. Hợp khi còn cảnh kế tiếp.',
    'Lời khẳng định tình yêu chưa có hành động nào ở đây nâng đỡ. Thử thay câu sau bằng một cử chỉ.',
  ]
  let selected = 0,
    seeded = true
  function draw() {
    update(
      (seeded
        ? 'Hồi bé, Mai chỉ chịu ăn bằng cái bát có vết mẻ vừa khít ngón cái tay phải.'
        : 'Hồi bé, Mai thường ở lại đảo suốt mùa hè.') +
        '<hr>' +
        ends[selected],
      seeded ? notes[selected] : bare[selected],
    )
  }
  choices(controls, 'Câu kết', ['Cử chỉ', 'Lời thoại', 'Giải thích'], (i) => {
    selected = i
    draw()
  })
  controls.insertAdjacentHTML(
    'beforeend',
    '<label><input type="checkbox" checked> Gieo chi tiết chiếc bát ở đầu truyện</label>',
  )
  controls.querySelector('input').onchange = (e) => {
    seeded = e.target.checked
    draw()
  }
}
