import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { BUSINESS_INFO } from '../data/business'
import { useLanguage } from '../context/useLanguage'

export default function PageLoader() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    return !reduced
  })

  useEffect(() => {
    if (!visible) return undefined

    let minElapsed = false
    let pageLoaded = document.readyState === 'complete'

    const tryDismiss = () => {
      if (minElapsed && pageLoaded) {
        setVisible(false)
      }
    }

    const timer = setTimeout(() => {
      minElapsed = true
      tryDismiss()
    }, 950)

    const onLoad = () => {
      pageLoaded = true
      tryDismiss()
    }

    // Safety fallback so loader never stays stuck
    const maxTimer = setTimeout(() => setVisible(false), 2400)

    if (!pageLoaded) {
      window.addEventListener('load', onLoad, { once: true })
    }

    return () => {
      clearTimeout(timer)
      clearTimeout(maxTimer)
      window.removeEventListener('load', onLoad)
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0C1017] px-6 select-none"
          aria-live="polite"
          aria-label="Loading Vedai Engineering Works"
        >
          {/* Subtle Industrial Grid & Radial Gold Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-industrial-grid opacity-30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(229,169,59,0.12)_0%,transparent_60%)]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center text-center max-w-sm w-full"
          >
            {/* Precision Rotating Ring + Official Logo */}
            <div className="relative flex items-center justify-center mb-6">
              <motion.div
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="absolute w-32 h-32 rounded-full border border-dashed border-[#E5A93B]/35"
              />
              <img
                src="/images/vedai-logo-dark.png"
                alt={BUSINESS_INFO.name}
                className="relative z-10 h-16 sm:h-20 w-auto object-contain drop-shadow-[0_0_20px_rgba(229,169,59,0.22)]"
              />
            </div>

            {/* Progress Bar */}
            <div className="w-48 h-1 rounded-full bg-[#151B26] border border-[#263040] overflow-hidden mb-4">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-[#C88D1E] via-[#E5A93B] to-[#FFF4D6]"
              />
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5A93B]">
              {t.brand.tagline}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
