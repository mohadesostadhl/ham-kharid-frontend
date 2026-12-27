import { onMounted, onBeforeUnmount, ref, type Ref } from 'vue'

export function useBusinessMotion(root: Ref<HTMLElement | null>) {
  const progress = ref(0)
  const activeSection = ref('idea')
  let observer: IntersectionObserver | undefined
  let frame = 0
  let reduced: MediaQueryList | undefined
  const update = () => {
    frame = 0
    const element = root.value
    if (!element) return
    const rect = element.getBoundingClientRect()
    progress.value = Math.max(
      0,
      Math.min(1, -rect.top / Math.max(1, rect.height - window.innerHeight)),
    )
    element.style.setProperty(
      '--hero-shift',
      `${reduced?.matches ? 0 : Math.min(85, Math.max(0, -rect.top * 0.12))}px`,
    )
    const sections = element.querySelectorAll<HTMLElement>('.business-section[id]')
    let active = 'idea'
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.4) active = section.id
    })
    activeSection.value = active
  }
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update)
  }
  onMounted(() => {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const elements = root.value?.querySelectorAll<HTMLElement>(
      '.business-section, .business-card, .radar-card, .persona-card, .canvas-cell, .growth-lab',
    )
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed')
              observer?.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.06, rootMargin: '0px 0px 32px 0px' },
      )
      elements?.forEach((element, index) => {
        element.classList.add('business-reveal')
        element.style.setProperty('--reveal-delay', `${(index % 4) * 45}ms`)
        observer?.observe(element)
      })
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduced.addEventListener('change', schedule)
    update()
  })
  onBeforeUnmount(() => {
    observer?.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    reduced?.removeEventListener('change', schedule)
  })
  return { progress, activeSection }
}
