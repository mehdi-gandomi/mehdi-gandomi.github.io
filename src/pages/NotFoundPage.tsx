/**
 * GitHub Pages serves the same docs/404.html for every unknown URL, in both
 * languages, so this page is intentionally bilingual and does not depend on
 * the injected copy or the current language.
 *
 * The hero is a hand-crafted glossy compass (inline SVG, no external image):
 * a lost visitor, a broken route, and a needle that still points home.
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

        <div className="notfound-hero notfound-rise" style={{ animationDelay: '0.15s' }} aria-hidden="true">
          <svg viewBox="0 0 320 240" role="presentation" focusable="false">
            <defs>
              <radialGradient id="nf-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#4ade80" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#4ade80" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="nf-bezel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3f3f46" />
                <stop offset="45%" stopColor="#18181b" />
                <stop offset="100%" stopColor="#27272a" />
              </linearGradient>
              <radialGradient id="nf-face" cx="38%" cy="32%" r="80%">
                <stop offset="0%" stopColor="#1f2a22" />
                <stop offset="55%" stopColor="#101613" />
                <stop offset="100%" stopColor="#0a0d0b" />
              </radialGradient>
              <linearGradient id="nf-needle-n" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#16a34a" />
                <stop offset="100%" stopColor="#86efac" />
              </linearGradient>
              <linearGradient id="nf-needle-s" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#52525b" />
                <stop offset="100%" stopColor="#a1a1aa" />
              </linearGradient>
              <radialGradient id="nf-cap" cx="35%" cy="30%" r="80%">
                <stop offset="0%" stopColor="#f0fdf4" />
                <stop offset="45%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#15803d" />
              </radialGradient>
              <linearGradient id="nf-pin" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#bbf7d0" />
                <stop offset="55%" stopColor="#4ade80" />
                <stop offset="100%" stopColor="#16a34a" />
              </linearGradient>
              <linearGradient id="nf-glass" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>

            <circle cx="160" cy="118" r="112" fill="url(#nf-glow)" />

            {/* broken route trailing off to a lost pin */}
            <path
              d="M28 196 C 70 150, 96 210, 132 178"
              fill="none"
              stroke="#4ade80"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="1 10"
            />
            <path
              d="M196 62 C 232 34, 258 66, 282 44"
              fill="none"
              stroke="#4ade80"
              strokeOpacity="0.45"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="1 10"
            />
            <g className="notfound-pin">
              <path
                d="M282 18c-11 0-19 8-19 18 0 13 19 30 19 30s19-17 19-30c0-10-8-18-19-18z"
                fill="url(#nf-pin)"
              />
              <circle cx="282" cy="37" r="7.5" fill="#052e16" />
              <ellipse cx="274" cy="28" rx="5" ry="8" fill="#ffffff" opacity="0.45" transform="rotate(-24 274 28)" />
            </g>

            {/* sparkles */}
            <g fill="#86efac">
              <path className="notfound-sparkle" d="M52 58l2.6 7.4L62 68l-7.4 2.6L52 78l-2.6-7.4L42 68l7.4-2.6z" />
              <path className="notfound-sparkle notfound-sparkle--late" d="M266 150l2 5.6 5.6 2-5.6 2-2 5.6-2-5.6-5.6-2 5.6-2z" />
              <circle cx="84" cy="34" r="3" opacity="0.7" />
              <circle cx="240" cy="196" r="3.5" opacity="0.55" />
              <circle cx="46" cy="128" r="2.5" opacity="0.5" />
            </g>

            {/* compass body */}
            <g className="notfound-compass">
              <ellipse cx="160" cy="222" rx="64" ry="10" fill="#000000" opacity="0.55" />
              <circle cx="160" cy="118" r="86" fill="url(#nf-bezel)" />
              <circle cx="160" cy="118" r="86" fill="none" stroke="#4ade80" strokeOpacity="0.25" strokeWidth="1.5" />
              <circle cx="160" cy="118" r="74" fill="url(#nf-face)" />
              <circle cx="160" cy="118" r="74" fill="none" stroke="#ffffff" strokeOpacity="0.08" />

              {/* tick marks */}
              <g stroke="#a1a1aa" strokeLinecap="round">
                {Array.from({ length: 12 }, (_, i) => {
                  const major = i % 3 === 0
                  return (
                    <line
                      key={i}
                      x1="160"
                      y1={major ? 52 : 56}
                      x2="160"
                      y2={major ? 64 : 62}
                      strokeWidth={major ? 3.5 : 2}
                      opacity={major ? 0.95 : 0.5}
                      transform={`rotate(${i * 30} 160 118)`}
                    />
                  )
                })}
              </g>
              <text x="160" y="86" textAnchor="middle" fill="#4ade80" fontSize="17" fontWeight="700" fontFamily="'JetBrains Mono', monospace">
                N
              </text>

              {/* needle, gently hunting for north */}
              <g className="notfound-needle">
                <polygon points="160,58 172,118 148,118" fill="url(#nf-needle-n)" />
                <polygon points="160,58 160,118 148,118" fill="#ffffff" opacity="0.22" />
                <polygon points="160,178 172,118 148,118" fill="url(#nf-needle-s)" />
                <polygon points="160,178 160,118 172,118" fill="#000000" opacity="0.18" />
              </g>
              <circle cx="160" cy="118" r="13" fill="url(#nf-cap)" />
              <circle cx="155" cy="112" r="4" fill="#ffffff" opacity="0.85" />

              {/* glass highlight */}
              <ellipse cx="128" cy="76" rx="52" ry="30" fill="url(#nf-glass)" transform="rotate(-28 128 76)" />
            </g>
          </svg>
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
