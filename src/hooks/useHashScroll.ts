import { useEffect } from 'react'

export function useHashScroll() {
  useEffect(() => {
    const hash = window.location.hash
    if (!hash) return
    const id = hash.slice(1)
    const scrollToSection = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
    requestAnimationFrame(scrollToSection)
  }, [])
}
