import { Link } from 'react-router-dom'

/**
 * GitHub Pages serves the same docs/404.html for every unknown URL, in both
 * languages, so this page is intentionally bilingual and does not depend on
 * the injected copy or the current language.
 */
export default function NotFoundPage() {
  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <main
        style={{
          maxWidth: 720,
          margin: '0 auto',
          padding: '8rem 2rem 6rem',
          width: '100%',
          textAlign: 'center',
        }}
      >
        <span className="section-label">mgandomi.ir</span>
        <h1
          style={{
            fontSize: 'clamp(3rem, 10vw, 5rem)',
            fontWeight: 600,
            color: '#4ade80',
            letterSpacing: '-0.03em',
            margin: '1rem 0',
            lineHeight: 1,
          }}
        >
          404
        </h1>
        <p style={{ color: '#ccc', fontSize: '1.05rem', lineHeight: 1.8 }}>
          This page does not exist.
        </p>
        <p dir="rtl" lang="fa" style={{ color: '#ccc', fontSize: '1.05rem', lineHeight: 1.9 }}>
          این صفحه وجود ندارد.
        </p>
        <nav
          aria-label="404"
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginTop: '2.5rem',
          }}
        >
          <Link to="/" hrefLang="en" className="notfound-link">
            Home
          </Link>
          <Link to="/blog/" hrefLang="en" className="notfound-link">
            Blog
          </Link>
          <Link to="/fa/" hrefLang="fa" className="notfound-link">
            خانه
          </Link>
          <Link to="/fa/blog/" hrefLang="fa" className="notfound-link">
            وبلاگ
          </Link>
        </nav>
      </main>
    </div>
  )
}
