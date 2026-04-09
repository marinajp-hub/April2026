import './styles/main.css'
import './styles/projects.css'

// Filter functionality
const filterBtns = document.querySelectorAll<HTMLButtonElement>('.tools-filter-btn')
const toolCards = document.querySelectorAll<HTMLElement>('.tool-card')

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter ?? 'all'

    filterBtns.forEach(b => b.classList.remove('active'))
    btn.classList.add('active')

    toolCards.forEach(card => {
      const type = card.dataset.type ?? ''
      const show = filter === 'all' || type === filter
      card.style.opacity = show ? '1' : '0.35'
      card.style.pointerEvents = show ? '' : 'none'
      card.style.transition = 'opacity 0.25s ease'
    })
  })
})

// Fade-up on scroll
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target as HTMLElement
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
      observer.unobserve(el)
    }
  }),
  { threshold: 0.08 }
)

document.querySelectorAll<HTMLElement>('.tool-card, .tools-cta').forEach((el, i) => {
  el.style.opacity = '0'
  el.style.transform = 'translateY(20px)'
  el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`
  observer.observe(el)
})
