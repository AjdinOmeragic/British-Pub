import { useEffect, useRef } from 'react'

/**
 * useParallax
 * Applies a CSS translateY to a target element based on scroll position.
 * Runs on GPU via `transform` — zero reflow cost.
 * Respects prefers-reduced-motion and skips on touch/mobile.
 *
 * @param {number} speed — 0 = fixed, 1 = normal scroll. Default 0.35
 * @returns {React.RefObject} — attach to the element to parallax
 */
export function useParallax(speed = 0.35) {
  const ref = useRef(null)

  useEffect(() => {
    // Respect accessibility preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Skip on narrow screens (mobile)
    if (window.innerWidth < 768) return

    const el = ref.current
    if (!el) return

    let ticking = false

    const update = () => {
      const rect = el.closest('section')?.getBoundingClientRect() ?? el.getBoundingClientRect()
      const offset = -rect.top * speed
      el.style.transform = `translateY(${offset}px)`
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    update() // initial position

    return () => window.removeEventListener('scroll', onScroll)
  }, [speed])

  return ref
}
