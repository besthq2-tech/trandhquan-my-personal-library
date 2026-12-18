// Both library shells are rendered into the body, including after signing in.
function addAccountingLink() {
  if (document.querySelector('a[data-accounting-link]')) return
  const sibling = document.querySelector('a[href="/storytelling/"]')
  if (!sibling) return
  const link = document.createElement('a')
  link.href = '/accounting/'
  link.dataset.accountingLink = ''
  if (sibling.classList.contains('nav-link')) {
    link.className = 'nav-link'
    link.innerHTML = '<span class="nav-index">↗</span><span>Accounting · Nguyên lý kế toán</span>'
  } else {
    link.style.cssText = 'text-align:center;font-size:13px;color:#116456'
    link.textContent = 'Accounting · Nguyên lý kế toán ↗'
  }
  sibling.after(link)
}
addAccountingLink()
new MutationObserver(addAccountingLink).observe(document.body, {childList: true})
