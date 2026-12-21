import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, Phone } from 'lucide-react'
import StrokeText from './StrokeText'
import { useLanguage } from '../context/useLanguage'

export default function Hero() {
  const { lang, t } = useLanguage()
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const [videoFailed, setVideoFailed] = useState(false)

  // Respect prefers-reduced-motion and ensure muted autoplay
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (motionQuery?.matches) {
      video.pause()
      return
    }

    video.muted = true
    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {})
    }
  }, [])

  // Subtle animated industrial welding sparks & gold ember particles overlay
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (prefersReduced) return

    let animationId
    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const sparks = Array.from({ length: 36 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: -0.6 - Math.random() * 1.4,
      vy: -0.8 - Math.random() * 1.8,
      size: 1.2 + Math.random() * 2.1,
      alpha: 0.3 + Math.random() * 0.6,
      life: Math.random() * 100,
    }))

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const s of sparks) {
        s.x += s.vx
        s.y += s.vy
        s.vy += 0.018
        s.life += 1

        if (s.x < -10 || s.y < -10 || s.y > canvas.height + 10 || s.life > 160) {
          s.x = canvas.width * (0.45 + Math.random() * 0.55)
          s.y = canvas.height * (0.35 + Math.random() * 0.65)
          s.vx = -0.8 - Math.random() * 1.6
          s.vy = -1.0 - Math.random() * 2.0
          s.life = 0
        }

        const fade = Math.sin((s.life / 160) * Math.PI)
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(229, 169, 59, ${Math.max(0, s.alpha * fade)})`
        ctx.shadowColor = '#E5A93B'
        ctx.shadowBlur = 8
        ctx.fill()
      }
      animationId = requestAnimationFrame(render)
    }

    animationId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className="relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden border-b border-[#263040]">
      {/* Full-Screen Cinematic Background Video + Poster Fallback */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-machinery.jpg"
          alt="Heavy-duty precision metal lathe machinery in an engineering workshop"
          className="w-full h-full object-cover object-center"
        />

        {!videoFailed && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/images/hero-machinery.jpg"
            onError={() => setVideoFailed(true)}
            aria-hidden="true"
            className="motion-reduce:hidden absolute inset-0 w-full h-full object-cover object-center"
          >
            <source src="/videos/vedai-industrial-hero.mp4" type="video/mp4" />
          </video>
        )}

        {/* Live Animated Spark Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="motion-reduce:hidden absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Multi-layer CSS Gradient Overlays: strong left readability, subtle right dark, top/bottom vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C1017]/95 via-[#0C1017]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#0C1017]/40 via-transparent to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C1017] via-transparent to-[#0C1017]/45"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-36 lg:pb-28 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E5A93B] mb-2">
            {t.brand.name}
          </p>

          {/* Category Strip with Gold Dividers */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#F8FAFC] mb-4">
            <span>{t.hero.sectors[0]}</span>
            <span className="text-[#E5A93B]">|</span>
            <span>{t.hero.sectors[1]}</span>
            <span className="text-[#E5A93B]">|</span>
            <span>{t.hero.sectors[2]}</span>
          </div>

          {/* Short Gold Accent Bar */}
          <div className="w-12 h-1 rounded-full bg-[#E5A93B] mb-6" />

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F8FAFC] leading-[1.12] tracking-tight mb-6">
            <span className="block mb-2">{t.hero.headingLine1}</span>
            {lang === 'ta' ? (
              <motion.span
                key="ta-heading"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="block text-[#E5A93B] text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.2]"
              >
                {t.hero.headingLine2}
              </motion.span>
            ) : (
              <StrokeText
                key={lang}
                text={t.hero.headingLine2}
                className="stroke-text--left"
                strokeColor="#E5A93B"
                fillColor="#E5A93B"
                strokeStyle="solid"
                strokeWidth={1.6}
                drawDuration={1.4}
                fillDelay={0.15}
                stagger={0.045}
                ease="power2.out"
                trigger="mount"
                fillMode="wipe"
                wipeFrom="left"
                fontSize={62}
                fontWeight={700}
                fontFamily="'Outfit', system-ui, sans-serif"
                letterSpacing={-1.5}
                hoverRedraw
                shadow
                shadowColor="rgba(229, 169, 59, 0.35)"
              />
            )}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl text-[#A8B2C1] leading-relaxed max-w-xl mb-9">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#E5A93B] hover:bg-[#C88D1E] text-[#0C1017] font-semibold text-sm sm:text-base transition-colors shadow-lg shadow-[#E5A93B]/15"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-md bg-[#0C1017]/75 hover:bg-[#151B26] text-[#F8FAFC] border border-[#F8FAFC]/35 hover:border-[#E5A93B] font-semibold text-sm sm:text-base transition-colors backdrop-blur-sm"
            >
              <Phone className="w-4 h-4 text-[#F8FAFC]" />
              <span>{t.hero.secondaryCta}</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
