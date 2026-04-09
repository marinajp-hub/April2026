import './styles/main.css'
import './styles/projects.css'
import { initScrollAnimations, initSmoothScroll } from './utils/animations'

function init(): void {
  initSmoothScroll()
  initScrollAnimations({ threshold: 0.08 })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init)
} else {
  init()
}
