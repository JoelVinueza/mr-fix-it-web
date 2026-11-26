import { useEffect } from 'react'

export default function useHeroInteractions() {
  useEffect(() => {
    const stage = document.querySelector('.hero__stage')
    const phone = document.querySelector('.hero__phone-tilt')
    const magneticButtons = document.querySelectorAll('.magnetic')

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion) {
      return undefined
    }

    // ============================================
    // PHONE TILT
    // ============================================

    function handleStageMove(event) {
      if (!stage || !phone) return

      const rect = stage.getBoundingClientRect()

      const x =
        (event.clientX - rect.left) / rect.width

      const y =
        (event.clientY - rect.top) / rect.height

      const rotateY = (x - 0.5) * 12
      const rotateX = (0.5 - y) * 10

      phone.style.transform = `
        perspective(1100px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale(1.015)
      `
    }

    function resetPhone() {
      if (!phone) return

      phone.style.transform = `
        perspective(1100px)
        rotateX(0deg)
        rotateY(0deg)
        scale(1)
      `
    }

    stage?.addEventListener(
      'pointermove',
      handleStageMove,
    )

    stage?.addEventListener(
      'pointerleave',
      resetPhone,
    )

    // ============================================
    // MAGNETIC BUTTONS
    // ============================================

    const cleanups = []

    magneticButtons.forEach(button => {
      function handleMove(event) {
        const rect =
          button.getBoundingClientRect()

        const x =
          event.clientX -
          rect.left -
          rect.width / 2

        const y =
          event.clientY -
          rect.top -
          rect.height / 2

        button.style.transform =
          `translate3d(${x * 0.12}px, ${y * 0.12}px, 0)`
      }

      function resetButton() {
        button.style.transform =
          'translate3d(0, 0, 0)'
      }

      button.addEventListener(
        'pointermove',
        handleMove,
      )

      button.addEventListener(
        'pointerleave',
        resetButton,
      )

      cleanups.push(() => {
        button.removeEventListener(
          'pointermove',
          handleMove,
        )

        button.removeEventListener(
          'pointerleave',
          resetButton,
        )
      })
    })

    return () => {
      stage?.removeEventListener(
        'pointermove',
        handleStageMove,
      )

      stage?.removeEventListener(
        'pointerleave',
        resetPhone,
      )

      cleanups.forEach(cleanup => cleanup())
    }
  }, [])
}