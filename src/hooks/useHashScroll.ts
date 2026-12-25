import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useHashScroll() {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return

    const id = hash.slice(1)
    const scrollToSection = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    requestAnimationFrame(scrollToSection)
  }, [hash])
}
