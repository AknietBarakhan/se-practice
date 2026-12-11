export function setupSubjectFilter() {
  const buttons = document.querySelectorAll('[data-semester-btn]')
  const cards = document.querySelectorAll('[data-semester]')
  const empty = document.querySelector('[data-subjects-empty]')
  if (!buttons.length || !cards.length) return

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.semesterBtn

      buttons.forEach((b) => {
        const active = b === btn
        b.setAttribute('aria-pressed', active ? 'true' : 'false')
        b.classList.toggle('bg-teal-700', active)
        b.classList.toggle('text-white', active)
        b.classList.toggle('bg-white', !active)
        b.classList.toggle('text-slate-700', !active)
      })

      let visible = 0
      cards.forEach((card) => {
        const show = value === 'all' || card.dataset.semester === value
        card.classList.toggle('hidden', !show)
        if (show) visible++
      })

      if (empty) empty.classList.toggle('hidden', visible > 0)
    })
  })
}
