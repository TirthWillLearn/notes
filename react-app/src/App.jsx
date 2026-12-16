import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import SectionPicker from './pages/SectionPicker.jsx'
import SubjectIndex from './pages/SubjectIndex.jsx'
import Theory from './pages/Theory.jsx'
import Programs from './pages/Programs.jsx'
import Quiz from './pages/Quiz.jsx'
import Playground from './pages/Playground.jsx'
import About from './pages/About.jsx'
import Classes from './pages/Classes.jsx'
import FAQ from './pages/FAQ.jsx'

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-ink">
      <ScrollTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<SectionPicker kind="notes" />} />
        <Route path="/programs" element={<SectionPicker kind="programs" />} />
        <Route path="/quiz" element={<SectionPicker kind="quiz" />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/about" element={<About />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/:slug" element={<SubjectIndex />} />
        <Route path="/:slug/theory/:topicId/challenge" element={<Theory challenge />} />
        <Route path="/:slug/theory/:topicId?" element={<Theory />} />
        <Route path="/:slug/programs/:num?" element={<Programs />} />
        <Route path="/:slug/quiz" element={<Quiz />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  )
}
