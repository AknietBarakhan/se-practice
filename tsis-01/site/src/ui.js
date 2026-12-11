export function setupHeader() {
  const burger = document.querySelector('[data-burger]')
  const mobileNav = document.querySelector('[data-mobile-nav]')
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('hidden') === false
      burger.setAttribute('aria-expanded', open ? 'true' : 'false')
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
    })
    mobileNav.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden')
        burger.setAttribute('aria-expanded', 'false')
        burger.setAttribute('aria-label', 'Open menu')
      })
    )
  }

  const header = document.querySelector('header')
  if (!header) return

  const sentinel = document.createElement('div')
  sentinel.setAttribute('aria-hidden', 'true')
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none'
  document.body.append(sentinel)

  const observer = new IntersectionObserver(([entry]) => {
    const scrolled = !entry.isIntersecting
    header.classList.toggle('bg-white/90', scrolled)
    header.classList.toggle('backdrop-blur', scrolled)
    header.classList.toggle('shadow-sm', scrolled)
    header.classList.toggle('bg-white', !scrolled)
  })
  observer.observe(sentinel)
}

export function setupScrollSpy(navLinks) {
  const links = Array.from(navLinks)
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean)

  const setActive = (id) => {
    links.forEach((link) => {
      const active = link.getAttribute('href') === `#${id}`
      if (active) {
        link.classList.add('text-teal-700', 'font-semibold')
        link.setAttribute('aria-current', 'true')
      } else {
        link.classList.remove('text-teal-700', 'font-semibold')
        link.removeAttribute('aria-current')
      }
    })
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id)
      })
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  )
  sections.forEach((s) => observer.observe(s))
}

export function setupReveal() {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'))
    return
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.05 }
  )
  els.forEach((el) => observer.observe(el))
}

export function initPage() {
  const navLinks = document.querySelectorAll('[data-nav-link]')
  setupHeader()
  if (navLinks.length) setupScrollSpy(navLinks)
  setupReveal()
}
