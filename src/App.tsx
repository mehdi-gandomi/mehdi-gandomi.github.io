import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import BlogPostPage from './pages/BlogPostPage'
import BlogIndexPage from './pages/BlogIndexPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fa" element={<HomePage />} />
        <Route path="/fa/" element={<HomePage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/" element={<BlogIndexPage />} />
        <Route path="/fa/blog" element={<BlogIndexPage />} />
        <Route path="/fa/blog/" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/blog/:slug/" element={<BlogPostPage />} />
        <Route path="/fa/blog/:slug" element={<BlogPostPage />} />
        <Route path="/fa/blog/:slug/" element={<BlogPostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
