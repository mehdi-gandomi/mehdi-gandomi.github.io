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
  return (
    <div className="notfound">
      <div className="notfound-orb notfound-orb--a" aria-hidden="true" />
      <div className="notfound-orb notfound-orb--b" aria-hidden="true" />
      <main className="notfound-main">
        <span className="section-label notfound-rise" style={{ animationDelay: '0.05s' }}>
          mgandomi.ir
        </span>

        <div className="notfound-hero notfound-rise" style={{ animationDelay: '0.15s' }}>
          <img
            className="notfound-art"
            src={notFoundArt}
            width={720}
            height={689}
            alt="Mehdi Gandomi's 3D character searching for the lost page with a magnifying glass — مهدی گندمی با ذره‌بین دنبال صفحهٔ گمشده می‌گردد"
          />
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
