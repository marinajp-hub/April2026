import './styles/main.css'
import './styles/projects.css'
import { initSmoothScroll } from './utils/animations'

function initScrollAnimations(): void {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target as HTMLElement
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
        observer.unobserve(el)
      }
    })
  }, { threshold: 0.08 })

  document.querySelectorAll<HTMLElement>(
    '.about-step-card, .stakeholder-card, .partner-card'
  ).forEach((el, i) => {
    el.style.opacity = '0'
    el.style.transform = 'translateY(20px)'
    el.style.transition = `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`
    observer.observe(el)
  })
}

function initGalleryLightbox(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>('#about-photo-track .photo-strip-item'))
  if (!items.length) return

  // Build photo data from DOM
  const photos = items.map(item => {
    const img = item.querySelector('img') as HTMLImageElement
    const caption = item.querySelector('.photo-caption')?.textContent || ''
    return { src: img.src, alt: img.alt, caption }
  })

  const lightbox  = document.getElementById('about-lightbox') as HTMLElement
  const lbImg     = document.getElementById('about-lb-img') as HTMLImageElement
  const lbCaption = document.getElementById('about-lb-caption') as HTMLElement
  const lbCounter = document.getElementById('about-lb-counter') as HTMLElement
  const lbClose   = document.getElementById('about-lb-close') as HTMLElement
  const lbPrev    = document.getElementById('about-lb-prev') as HTMLElement
  const lbNext    = document.getElementById('about-lb-next') as HTMLElement

  let current = 0

  const open = (index: number) => {
    current = (index + photos.length) % photos.length
    const p = photos[current]
    lbImg.src = p.src
    lbImg.alt = p.alt
    lbCaption.textContent = p.caption
    lbCounter.textContent = `${current + 1} / ${photos.length}`
    lightbox.classList.add('lightbox--open')
    document.body.style.overflow = 'hidden'
  }

  const close = () => {
    lightbox.classList.remove('lightbox--open')
    document.body.style.overflow = ''
  }

  // Thumbnail clicks
  items.forEach((item, i) => {
    item.style.cursor = 'pointer'
    item.addEventListener('click', () => open(i))
    item.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') open(i) })
  })

  lbClose.addEventListener('click', close)
  lbPrev.addEventListener('click', () => open(current - 1))
  lbNext.addEventListener('click', () => open(current + 1))
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close() })

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('lightbox--open')) return
    if (e.key === 'ArrowRight') open(current + 1)
    if (e.key === 'ArrowLeft')  open(current - 1)
    if (e.key === 'Escape')     close()
  })

  // Drag-to-scroll on thumbnail strip
  const track = document.getElementById('about-photo-track') as HTMLElement
  let isDown = false, startX = 0, scrollLeft = 0
  track.addEventListener('mousedown', (e) => { isDown = true; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft })
  track.addEventListener('mouseleave', () => { isDown = false })
  track.addEventListener('mouseup', () => { isDown = false })
  track.addEventListener('mousemove', (e) => {
    if (!isDown) return
    e.preventDefault()
    track.scrollLeft = scrollLeft - (e.pageX - track.offsetLeft - startX) * 1.5
  })
}

function init(): void {
  initSmoothScroll()
  initScrollAnimations()
  initGalleryLightbox()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
