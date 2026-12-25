import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import BlogPostPage from './pages/BlogPostPage'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/fa" element={<HomePage />} />
        <Route path="/fa/" element={<HomePage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/blog/:slug/" element={<BlogPostPage />} />
        <Route path="/fa/blog/:slug" element={<BlogPostPage />} />
        <Route path="/fa/blog/:slug/" element={<BlogPostPage />} />
      </Routes>
    </>
  )
}
