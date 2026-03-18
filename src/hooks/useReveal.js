import { useEffect } from 'react'

function useReveal() {
  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll('.reveal'))
    if (revealItems.length === 0) {
      return undefined
    }

    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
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

    return () => observer.disconnect()
  }, [])
}

export default useReveal
