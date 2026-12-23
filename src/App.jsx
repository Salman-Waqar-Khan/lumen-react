import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Catalogue from './pages/Catalogue'
import Atelier from './pages/Atelier'
import Inquire from './pages/Inquire'

// keep in sync with the pageOut animation in index.css
const LEAVE_DURATION = 300

function App() {
  const location = useLocation()

  // The old page stays mounted until its leave animation is done
  const [shownLocation, setShownLocation] = useState(location)
  const isLeaving = location.pathname !== shownLocation.pathname

  useEffect(() => {
    if (!isLeaving) return

    const timer = setTimeout(() => setShownLocation(location), LEAVE_DURATION)
    return () => clearTimeout(timer)
  }, [isLeaving, location])

  useEffect(() => {
    if (isLeaving) return

    const target = document.getElementById(location.hash.slice(1))
    if (target) {
      target.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [isLeaving, location])

  return (
    <>
      <Header />
      <main>
        <section
          key={shownLocation.pathname}
          className={isLeaving ? 'page is-leaving' : 'page'}
        >
          <Routes location={shownLocation}>
            <Route path="/" element={<Home />} />
            <Route path="/catalogue" element={<Catalogue />} />
            <Route path="/atelier" element={<Atelier />} />
            <Route path="/inquire" element={<Inquire />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App
