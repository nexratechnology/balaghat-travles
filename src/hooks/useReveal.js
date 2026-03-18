import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function useReveal() {
  const location = useLocation()

  useEffect(() => {
    let observer
    let animationFrame

    const setupReveal = () => {
      const revealItems = Array.from(document.querySelectorAll('.reveal'))
      if (revealItems.length === 0) {
        return
      }

      revealItems.forEach((item) => item.classList.remove('is-visible'))

      if (!('IntersectionObserver' in window)) {
        revealItems.forEach((item) => item.classList.add('is-visible'))
        return
      }

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
            } else if (entry.boundingClientRect.top > 0) {
              entry.target.classList.remove('is-visible')
            }
          })
        },
        {
          threshold: 0.16,
          rootMargin: '0px 0px -8% 0px',
        },
      )

      revealItems.forEach((item) => observer.observe(item))
    }

    animationFrame = window.requestAnimationFrame(setupReveal)

    return () => {
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame)
      }

      if (observer) {
        observer.disconnect()
      }
    }
  }, [location.pathname])
}

export default useReveal
