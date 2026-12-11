import { en, ru, kk } from './translations.js'

export const LANGS = ['kk', 'ru', 'en']
export const LANG_KEY = 'lang'
const dicts = { en, ru, kk }

export function getDict(lang) {
  return dicts[lang] || dicts.en
}

function storedLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (saved && LANGS.includes(saved)) return saved
  } catch (e) {
    /* storage unavailable — fall through */
  }
  const nav = (navigator.language || '').toLowerCase()
  if (nav.startsWith('kk')) return 'kk'
  if (nav.startsWith('ru')) return 'ru'
  return 'en'
}

function get(obj, path) {
  let cur = obj
  for (const part of path.split('.')) {
    if (cur == null) return undefined
    cur = cur[part]
  }
  return cur
}

export function applyTranslations(lang) {
  const dict = getDict(lang)
  document.documentElement.setAttribute('lang', lang)

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const text = get(dict, el.dataset.i18n)
    if (typeof text === 'string') el.textContent = text
  })

  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    // Format: data-i18n-attr="attr:dot.notation.key"
    const [attr, key] = el.dataset.i18nAttr.split(':', 2)
    const value = get(dict, key)
    if (attr && typeof value === 'string') el.setAttribute(attr, value)
  })

  document.title = dict.meta.title

  const desc = document.querySelector('meta[name="description"]')
  if (desc) desc.setAttribute('content', dict.meta.description)

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const active = btn.dataset.langBtn === lang
    btn.setAttribute('aria-pressed', active ? 'true' : 'false')
  })
}

export function initI18n() {
  let current = storedLang()
  applyTranslations(current)

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.langBtn
      if (!LANGS.includes(next) || next === current) return
      current = next
      try {
        localStorage.setItem(LANG_KEY, next)
      } catch (e) {
        /* saving language is optional */
      }
      applyTranslations(next)
    })
  })
}
