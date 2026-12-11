import { getDict } from './i18n.js'

export function setupCopyEmail() {
  const btn = document.querySelector('[data-copy-email]')
  const status = document.querySelector('[data-copy-status]')
  if (!btn || !status) return

  btn.addEventListener('click', async () => {
    const email = btn.dataset.copyEmail
    const dict = getDict(
      document.documentElement.getAttribute('lang') || 'en'
    )
    try {
      await navigator.clipboard.writeText(email)
      status.textContent = dict.contact.emailCopied
    } catch (e) {
      // Clipboard API can fail (permissions / insecure context) — fall back.
      const ta = document.createElement('textarea')
      ta.value = email
      ta.setAttribute('readonly', '')
      ta.style.position = 'absolute'
      ta.style.left = '-9999px'
      document.body.appendChild(ta)
      ta.select()
      let ok = false
      try {
        ok = document.execCommand('copy')
      } catch (err) {
        ok = false
      }
      ta.remove()
      status.textContent = ok
        ? dict.contact.emailCopied
        : dict.contact.emailCopyFailed
    }
  })
}
