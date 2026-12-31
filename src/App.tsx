import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import BlogPostPage from './pages/BlogPostPage'
import BlogIndexPage from './pages/BlogIndexPage'
import ResumePage from './pages/ResumePage'
import { lazy, Suspense } from 'react'

// Lazy: the 404 page carries its hero artwork, so only unknown URLs load it.
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

/**
 * Every page is prerendered by scripts/site.mjs and navigation uses real
 * links, so routing is just a pathname match — no router library needed.
 */
export default function App() {
  const path = window.location.pathname
  let page = (
    <Suspense fallback={null}>
      <NotFoundPage />
    </Suspense>
  )
  if (path === '/' || path === '/fa' || path === '/fa/') {
    page = <HomePage />
  } else if (/^\/(fa\/)?blog\/?$/.test(path)) {
    page = <BlogIndexPage />
  } else if (/^\/(fa\/)?blog\/category\/[^/]+\/?$/.test(path)) {
    page = <BlogIndexPage categorySlug={path.match(/\/blog\/category\/([^/]+)\/?$/)?.[1]} />
  } else if (/^\/(fa\/)?blog\/[^/]+\/?$/.test(path)) {
    page = <BlogPostPage />
  } else if (/^\/(fa\/)?resume\/?$/.test(path)) {
    page = <ResumePage />
  }
  return (
    <>
      <ScrollToTop />
      {page}
    </>
  )
}
