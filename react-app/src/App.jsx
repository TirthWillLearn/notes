import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import PageHeader from './components/PageHeader.jsx'
import { getSubject } from './subjects.js'
import Home from './pages/Home.jsx'
import SubjectIndex from './pages/SubjectIndex.jsx'
import Theory from './pages/Theory.jsx'
import Programs from './pages/Programs.jsx'
import Quiz from './pages/Quiz.jsx'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Header() {
  const { pathname } = useLocation()
  const [, slug, page] = pathname.split('/')
  if (page === 'theory') return null // theory page has its own "Coding Notes" bar
  return <PageHeader subtitle={getSubject(slug)?.subtitle} />
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#f4f6f8] text-[#222] font-[Arial,sans-serif]">
      <ScrollTop />
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:slug" element={<SubjectIndex />} />
        <Route path="/:slug/theory" element={<Theory />} />
        <Route path="/:slug/programs" element={<Programs />} />
        <Route path="/:slug/quiz" element={<Quiz />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
