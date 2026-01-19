import gsap from 'gsap'

export function magnetic(element) {
  if (!element) return

  element.addEventListener('mousemove', e => {
    const rect = element.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)

    gsap.to(element, {
      x: x * 0.25,
      y: y * 0.25,
      duration: 0.4,
      ease: 'power3.out'
    })
  })

  element.addEventListener('mouseleave', () => {
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'power3.out'
    })
  })
}
