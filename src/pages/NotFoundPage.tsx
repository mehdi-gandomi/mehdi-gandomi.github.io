import { useRef } from 'react'
import { notFoundArt } from './notfound-art'

/**
 * GitHub Pages serves the same docs/404.html for every unknown URL, in both
 * languages, so this page is intentionally bilingual and does not depend on
 * the injected copy or the current language.
 *
 * The hero is mehdi's glossy 3D character with a magnifying glass, hunting
 * for the lost page. It lives in a lazy chunk (see App.tsx) so no other
 * page downloads it.
 */
export default function NotFoundPage() {
  const heroRef = useRef<HTMLDivElement>(null)

  // Subtle desktop parallax: the character leans toward the cursor.
  // Skipped for touch pointers and prefers-reduced-motion.
  const onPointerMove = (e: React.PointerEvent) => {
    const el = heroRef.current
    if (!el || e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const x = e.clientX / window.innerWidth - 0.5
    const y = e.clientY / window.innerHeight - 0.5
    el.style.setProperty('--px', `${(x * 7).toFixed(1)}px`)
    el.style.setProperty('--py', `${(y * 5).toFixed(1)}px`)
    el.style.setProperty('--ry', `${(x * 3.5).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * 2.5).toFixed(2)}deg`)
  }
  const onPointerLeave = () => {
    const el = heroRef.current
    if (!el) return
    el.style.setProperty('--px', '0px')
    el.style.setProperty('--py', '0px')
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div className="notfound" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="notfound-orb notfound-orb--a" aria-hidden="true" />
      <div className="notfound-orb notfound-orb--b" aria-hidden="true" />
      <main className="notfound-main">
        <span className="section-label notfound-rise" style={{ animationDelay: '0.05s' }}>
          mgandomi.ir
        </span>

        <div className="notfound-hero notfound-rise" style={{ animationDelay: '0.15s' }}>
          <div className="notfound-parallax" ref={heroRef}>
            <img
            className="notfound-art"
            src={notFoundArt}
            width={720}
            height={689}
              alt="Mehdi Gandomi's 3D character searching for the lost page with a magnifying glass — مهدی گندمی با ذره‌بین دنبال صفحهٔ گمشده می‌گردد"
            />
          </div>
        </div>

        <h1 className="notfound-code notfound-rise" style={{ animationDelay: '0.25s' }}>
          404
        </h1>
        <p className="notfound-text notfound-rise" style={{ animationDelay: '0.35s' }}>
          This page does not exist.
        </p>
        <p dir="rtl" lang="fa" className="notfound-text notfound-text--fa notfound-rise" style={{ animationDelay: '0.45s' }}>
          این صفحه وجود ندارد.
        </p>
        <nav aria-label="404" className="notfound-nav notfound-rise" style={{ animationDelay: '0.55s' }}>
          <a href="/" hrefLang="en" className="notfound-link">
            Home
          </a>
          <a href="/blog/" hrefLang="en" className="notfound-link">
            Blog
          </a>
          <a href="/fa/" hrefLang="fa" className="notfound-link">
            خانه
          </a>
          <a href="/fa/blog/" hrefLang="fa" className="notfound-link">
            وبلاگ
          </a>
        </nav>
      </main>
    </div>
  )
}
