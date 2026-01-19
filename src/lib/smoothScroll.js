import Lenis from '@studio-freight/lenis'

export function initSmoothScroll() {
  const lenis = new Lenis({
    smoothWheel: true,
    duration: 1.1
  })

  function raf(time) {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }

  requestAnimationFrame(raf)
}
