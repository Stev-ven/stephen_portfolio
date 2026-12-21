import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './routes/Home'
import About from './routes/About'
import Projects from './routes/Projects'
import Contact from './routes/Contact'
import NotFound from './routes/NotFound'

const SITE = 'Stephen Waja, full-stack developer'
const TITLES = {
  '/': SITE,
  '/about': `About | ${SITE}`,
  '/projects': `Projects | ${SITE}`,
  '/contact': `Contact | ${SITE}`,
}

function App() {
  const { pathname } = useLocation()
  const navigationType = useNavigationType()
  const main = useRef(null)

  useEffect(() => {
    document.title = TITLES[pathname] ?? `Page not found | ${SITE}`

    // Start new pages at the top, but let back/forward and reloads keep their place.
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0)
      main.current.focus({ preventScroll: true })
    }
  }, [pathname, navigationType])

  return (
    <>
      <button type="button" className="skip-link" onClick={() => main.current.focus()}>
        Skip to content
      </button>
      <Navbar />
      <main ref={main} tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
