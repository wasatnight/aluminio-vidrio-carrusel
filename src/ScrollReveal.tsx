import { useEffect } from 'react'

export function ScrollReveal() {
  useEffect(() => {
    const preference = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    if (
      preference.matches ||
      !('IntersectionObserver' in window) ||
      !('animate' in HTMLElement.prototype)
    ) return

    const selector = [
      '.catalog-head',
      '.catalog .product',
      '.material-layout > *',
      '.section-head',
      '.gallery-entry',
      '.about-layout > div:first-child',
      '.process h3',
      '.process li'
    ].join(', ')

    const elements =
      document.querySelectorAll<HTMLElement>(selector)

    const animations = new Set<Animation>()

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach((entry, index) => {
          if (!entry.isIntersecting) return

          observer.unobserve(entry.target)
          if (preference.matches) return

          const animation = entry.target.animate(
            [
              {
                opacity: 0.2,
                transform: 'translateY(18px)'
              },
              {
                opacity: 1,
                transform: 'translateY(0)'
              }
            ],
            {
              duration: 650,
              delay: (index % 3) * 70,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              fill: 'backwards'
            }
          )

          animations.add(animation)
          animation.onfinish = () =>
            animations.delete(animation)
          animation.oncancel = () =>
            animations.delete(animation)
        })
      },
      { threshold: 0.12 }
    )

    elements.forEach(element =>
      observer.observe(element)
    )

    const stopAnimations = () => {
      if (!preference.matches) return
      observer.disconnect()
      animations.forEach(animation =>
        animation.cancel()
      )
      animations.clear()
    }

    preference.addEventListener(
      'change',
      stopAnimations
    )

    return () => {
      observer.disconnect()
      animations.forEach(animation =>
        animation.cancel()
      )
      animations.clear()
      preference.removeEventListener(
        'change',
        stopAnimations
      )
    }
  }, [])

  return null
}
