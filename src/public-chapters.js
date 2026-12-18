// Both library shells are rendered into the body, including after signing in.
const chapters = [
  ['accounting', 'Accounting · Nguyên lý kế toán', '#116456'],
  ['auditing', 'Auditing · Nguyên lý kiểm toán', '#334c98'],
  ['business', 'Business · Quản trị kinh doanh', '#a04227'],
]
function addChapterLinks() {
  const sibling = document.querySelector('a[href="/storytelling/"]')
  if (!sibling || document.querySelector('a[data-accounting-link]')) return
  const links = chapters.map(([route, title, color]) => {
    const link = document.createElement('a')
    link.href = '/' + route + '/'
    link.setAttribute('data-' + route + '-link', '')
    if (sibling.classList.contains('nav-link')) {
      link.className = 'nav-link'
      link.innerHTML = '<span class="nav-index">↗</span><span>' + title + '</span>'
    } else {
      link.style.cssText = 'text-align:center;font-size:13px;color:' + color
      link.textContent = title + ' ↗'
    }
    return link
  })
  sibling.after(...links)
}
addChapterLinks()
new MutationObserver(addChapterLinks).observe(document.body, { childList: true })
