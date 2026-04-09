import './styles/main.css'
import { initScrollAnimations, initSmoothScroll } from './utils/animations'
import { initFormHandling } from './utils/forms'

function initCyclingWord(): void {
  const el = document.getElementById('hero-cycle-word') as HTMLElement | null
  if (!el) return

  const wrap = el.parentElement as HTMLElement
  const words = ['scalable', 'inclusive', 'sustainable']
  let current = 0

  const start = () => {
    // Lock the wrap width to the widest word — measured after fonts load
    const measureWidth = (word: string): number => {
      el.textContent = word
      return el.getBoundingClientRect().width
    }
    const maxWidth = Math.max(...words.map(measureWidth))
    wrap.style.width = `${Math.ceil(maxWidth) + 4}px`
    el.textContent = words[0]

  setInterval(() => {
    const next = (current + 1) % words.length

    el.classList.add('slide-out')

    setTimeout(() => {
      el.textContent = words[next]
      el.classList.remove('slide-out')
      el.classList.add('slide-in-prep')

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          el.classList.remove('slide-in-prep')
          el.classList.add('slide-in')
          setTimeout(() => el.classList.remove('slide-in'), 450)
        })
      })

      current = next
    }, 450)
  }, 3000)
  }

  // Wait for fonts before measuring so Syne is used, not fallback
  if (document.fonts?.ready) {
    document.fonts.ready.then(start)
  } else {
    start()
  }
}

function initDragScroll(): void {
  const track = document.querySelector('.projects-scroll-track') as HTMLElement | null
  if (!track) return

  let isDown = false
  let startX = 0
  let scrollLeft = 0

  track.addEventListener('mousedown', (e) => {
    isDown = true
    startX = e.pageX - track.offsetLeft
    scrollLeft = track.scrollLeft
  })

  track.addEventListener('mouseleave', () => { isDown = false })
  track.addEventListener('mouseup', () => { isDown = false })

  track.addEventListener('mousemove', (e) => {
    if (!isDown) return
    e.preventDefault()
    const x = e.pageX - track.offsetLeft
    const walk = (x - startX) * 1.5
    track.scrollLeft = scrollLeft - walk
  })
}

function init(): void {
  initSmoothScroll()
  initScrollAnimations({ threshold: 0.1, rootMargin: '0px' })
  initFormHandling()
  initDragScroll()
  initCyclingWord()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
