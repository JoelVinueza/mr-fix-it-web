import { useEffect } from 'react'

function RevealObserver() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll('.reveal'),
    )

    if (!elements.length) return undefined

    // Respeta la preferencia de accesibilidad.
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion) {
      elements.forEach(element => {
        element.classList.add('is-visible')
      })

      return undefined
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return

          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      },
    )

    elements.forEach(element => {
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  return null
}

export default RevealObserver