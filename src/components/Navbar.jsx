import { useState, useRef, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react'
import { ArrowRight, Phone } from 'lucide-react'
import { SERVICES } from '../data/services'
import { BUSINESS_INFO } from '../data/business'
import './Navbar.css'

const SPRING = { type: 'spring', stiffness: 200, damping: 38 }

const NAV_ITEMS = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'about', label: 'About', path: '/about' },
  {
    key: 'services',
    label: 'Services',
    path: '/services',
    dropdown: SERVICES.map((s) => ({
      label: s.title,
      path: `/services#${s.id}`,
    })),
  },
  { key: 'gallery', label: 'Our Work', path: '/gallery' },
  { key: 'contact', label: 'Contact', path: '/contact' },
]

function getRouteKey(pathname) {
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/about')) return 'about'
  if (pathname.startsWith('/services')) return 'services'
  if (pathname.startsWith('/gallery')) return 'gallery'
  if (pathname.startsWith('/contact')) return 'contact'
  return 'home'
}

export default function Navbar() {
  const { pathname } = useLocation()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [openIndex, setOpenIndex] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrollSection, setScrollSection] = useState(null)
  const closeTimer = useRef(null)

  const routeKey = getRouteKey(pathname)

  useMotionValueEvent(scrollY, 'change', (v) => {
    const nextScrolled = v > 60
    setScrolled((prev) => {
      if (prev !== nextScrolled) {
        setOpenIndex(null)
      }
      return nextScrolled
    })
  })

  // Scroll-spy: update active nav item as user scrolls through sections or into footer/CTA
  useEffect(() => {
    let rafId = 0

    const updateActiveSection = () => {
      rafId = 0
      if (window.scrollY < 80) {
        setScrollSection(null)
        return
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100
      if (nearBottom) {
        setScrollSection('contact')
        return
      }

      const sections = document.querySelectorAll('[data-nav-section]')
      let matched = null
      const threshold = window.innerHeight * 0.42

      for (const el of sections) {
        const rect = el.getBoundingClientRect()
        if (rect.top <= threshold && rect.bottom > 80) {
          matched = el.getAttribute('data-nav-section')
        }
      }

      setScrollSection(matched)
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActiveSection)
      }
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [pathname])

  const activeKey = scrollSection || routeKey

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  )
  const [vw, setVw] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  )

  useEffect(() => {
    const handler = () => {
      setIsMobile(window.innerWidth < 1024)
      setVw(window.innerWidth)
    }
    window.addEventListener('resize', handler, { passive: true })
    return () => window.removeEventListener('resize', handler)
  }, [])

  // 8% of viewport per side, minimum 24px — grows naturally with screen width
  const sideInset = !isMobile && scrolled ? Math.max(24, vw * 0.08) : 0

  const handleEnter = (idx) => {
    clearTimeout(closeTimer.current)
    setOpenIndex(idx)
  }

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpenIndex(null), 150)
  }

  return (
    <motion.header
      className="nav-shell"
      animate={{
        paddingLeft: sideInset,
        paddingRight: sideInset,
        paddingTop: !isMobile && scrolled ? 14 : 0,
      }}
      transition={SPRING}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpenIndex(null)
          setMobileOpen(false)
        }
      }}
    >
      {/* ── DESKTOP / MAIN BAR ─────────────────────────────────── */}
      <motion.nav
        aria-label="Primary"
        className="navbar"
        animate={{
          borderRadius: !isMobile && scrolled ? '999px' : '0px',
          paddingTop: scrolled ? 8 : 0,
          paddingBottom: scrolled ? 8 : 0,
          paddingLeft: scrolled ? 20 : 32,
          paddingRight: scrolled ? 20 : 32,
          gap: scrolled ? 2 : 4,
          backdropFilter: scrolled ? 'blur(18px)' : 'blur(10px)',
          WebkitBackdropFilter: scrolled ? 'blur(18px)' : 'blur(10px)',
          backgroundColor: scrolled
            ? 'rgba(21, 27, 38, 0.90)'
            : 'rgba(12, 16, 23, 0.65)',
          boxShadow: scrolled
            ? '0 0 0 1px rgba(229, 169, 59, 0.25), 0 12px 48px rgba(0, 0, 0, 0.55), 0 0 28px rgba(229, 169, 59, 0.10)'
            : 'none',
        }}
        transition={SPRING}
      >
        {/* Official Logo */}
        <NavLink
          to="/"
          className="navbar__logo"
          onClick={() => {
            setMobileOpen(false)
            setScrollSection(null)
          }}
        >
          <motion.img
            src="/images/vedai-logo-dark.png"
            alt="Vedai Engineering Works"
            className="navbar__logo-img"
            animate={{ height: scrolled ? 36 : 44 }}
            transition={SPRING}
          />
        </NavLink>

        {/* Nav links */}
        <ul className="navbar__links">
          {NAV_ITEMS.map((item, idx) => {
            const hasDropdown = Boolean(item.dropdown?.length)
            const isItemActive = activeKey === item.key
            return (
              <li
                key={item.label}
                className="navbar__item"
                style={{ zIndex: openIndex === idx ? 20 : 1 }}
                onMouseEnter={() => hasDropdown && handleEnter(idx)}
                onMouseLeave={() => hasDropdown && handleLeave()}
              >
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={`navbar__link ${isItemActive ? 'is-active' : ''} ${
                    openIndex === idx ? 'is-open' : ''
                  }`}
                  onClick={() => {
                    setOpenIndex(null)
                    setScrollSection(null)
                  }}
                >
                  <span>{item.label}</span>
                  {hasDropdown && (
                    <motion.svg
                      className="navbar__chevron"
                      width="10"
                      height="6"
                      viewBox="0 0 10 6"
                      fill="none"
                      animate={{ rotate: openIndex === idx ? 180 : 0 }}
                      transition={SPRING}
                    >
                      <path
                        d="M1 1L5 5L9 1"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </motion.svg>
                  )}
                </NavLink>

                <AnimatePresence>
                  {hasDropdown && openIndex === idx && (
                    <motion.div
                      className="navbar__dropdown navbar__dropdown--visible"
                      initial={{ opacity: 0, x: '-50%', y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, x: '-50%', y: 0, scale: 1 }}
                      exit={{ opacity: 0, x: '-50%', y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                    >
                      <ul>
                        {item.dropdown.map((d) => (
                          <li key={d.label}>
                            <NavLink
                              to={d.path}
                              className="navbar__dropdown-link"
                              onClick={() => {
                                setOpenIndex(null)
                                setScrollSection(null)
                              }}
                            >
                              {d.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>

        {/* Contact CTA */}
        <motion.div
          animate={{ scale: scrolled ? 0.94 : 1 }}
          transition={SPRING}
          style={{ flexShrink: 0 }}
          className="navbar__cta--desktop"
        >
          <NavLink
            to="/contact"
            className="navbar__cta"
            onClick={() => setScrollSection(null)}
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </NavLink>
        </motion.div>

        {/* Burger */}
        <button
          type="button"
          className={`navbar__burger ${mobileOpen ? 'is-active' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </motion.nav>

      {/* ── MOBILE DRAWER ───────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
          >
            <ul>
              {NAV_ITEMS.map((item) =>
                item.dropdown?.length ? (
                  <li key={item.label} className="navbar__mobile-item">
                    <details>
                      <summary>
                        <span>{item.label}</span>
                        <span className="text-xs text-[#E5A93B]">+</span>
                      </summary>
                      <ul className="navbar__mobile-sub">
                        <li>
                          <NavLink
                            to={item.path}
                            onClick={() => {
                              setMobileOpen(false)
                              setScrollSection(null)
                            }}
                          >
                            All {item.label}
                          </NavLink>
                        </li>
                        {item.dropdown.map((d) => (
                          <li key={d.label}>
                            <NavLink
                              to={d.path}
                              onClick={() => {
                                setMobileOpen(false)
                                setScrollSection(null)
                              }}
                            >
                              {d.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ) : (
                  <li key={item.label}>
                    <NavLink
                      to={item.path}
                      end={item.path === '/'}
                      onClick={() => {
                        setMobileOpen(false)
                        setScrollSection(null)
                      }}
                      className={`navbar__mobile-link ${
                        activeKey === item.key ? 'is-active' : ''
                      }`}
                    >
                      {item.label}
                    </NavLink>
                  </li>
                )
              )}
            </ul>

            <NavLink
              to="/contact"
              className="navbar__cta navbar__cta--mobile"
              onClick={() => {
                setMobileOpen(false)
                setScrollSection(null)
              }}
            >
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </NavLink>

            <div className="px-4 pb-4 flex items-center justify-between text-xs text-[#A8B2C1]">
              {BUSINESS_INFO.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="inline-flex items-center gap-1.5 hover:text-[#E5A93B]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5A93B]" />
                  <span>{phone.display}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
