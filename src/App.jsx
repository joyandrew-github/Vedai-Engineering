import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import PageLoader from './components/PageLoader'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import { useLanguage } from './context/useLanguage'

function ScrollToTopOnNavigate() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function NotFound() {
  const { t } = useLanguage()

  return (
    <section className="py-24 px-4 text-center max-w-xl mx-auto">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-2">
        {t.common.notFoundEyebrow}
      </p>
      <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC] mb-4">
        {t.common.notFoundTitle}
      </h1>
      <p className="text-[#A8B2C1] mb-8">
        {t.common.notFoundDesc}
      </p>
      <Link
        to="/"
        className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#E5A93B] hover:bg-[#C88D1E] text-[#0C1017] font-semibold text-sm transition-colors"
      >
        {t.common.returnHome}
      </Link>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <PageLoader />
      <ScrollToTopOnNavigate />
      <div className="min-h-screen flex flex-col bg-[#0C1017] text-[#F8FAFC]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <BackToTop />
        <WhatsAppButton />
      </div>
    </BrowserRouter>
  )
}
