import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, MessageCircle, Phone, Mail } from 'lucide-react'
import { BUSINESS_INFO } from '../data/business'

export default function CTASection() {
  const cardRef = useRef(null)
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false })

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    })
  }

  return (
    <section
      data-nav-section="contact"
      className="relative overflow-hidden bg-[#0C1017] py-16 lg:py-24 border-t border-[#263040]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="group relative overflow-hidden rounded-2xl border border-[#263040] hover:border-[#E5A93B]/60 transition-colors duration-300 shadow-2xl shadow-black/60"
        >
          {/* Cinematic Welding Sparks Background Image */}
          <img
            src="/images/service-welding.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-35 group-hover:scale-105 transition-transform duration-700"
          />

          {/* Rich Layered Overlays */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C1017]/95 via-[#0C1017]/85 to-[#0C1017]/75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C1017] via-transparent to-[#0C1017]/60"
          />

          {/* Interactive Cursor Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0.4,
              background: `radial-gradient(560px circle at ${spot.x}% ${spot.y}%, rgba(229, 169, 59, 0.20), transparent 65%)`,
            }}
          />

          {/* Precision Machined Corner Brackets */}
          <span aria-hidden="true" className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#E5A93B]/70 rounded-tl-sm" />
          <span aria-hidden="true" className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#E5A93B]/70 rounded-tr-sm" />
          <span aria-hidden="true" className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#E5A93B]/70 rounded-bl-sm" />
          <span aria-hidden="true" className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#E5A93B]/70 rounded-br-sm" />

          {/* Main Content Grid */}
          <div className="relative z-10 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#151B26]/90 border border-[#E5A93B]/40 text-xs font-semibold uppercase tracking-widest text-[#E5A93B]">
                <span className="w-2 h-2 rounded-full bg-[#E5A93B] animate-pulse" />
                <span>{BUSINESS_INFO.name}</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight leading-[1.1]">
                Have an{' '}
                <span className="relative inline-block text-[#E5A93B]">
                  Engineering Requirement?
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
                    className="block h-1 w-full origin-left bg-gradient-to-r from-[#E5A93B] to-transparent rounded-full mt-1"
                  />
                </span>
              </h2>

              <p className="text-base sm:text-lg text-[#A8B2C1] leading-relaxed max-w-xl">
                Reach out to discuss your lathe, welding, marine, general, or automobile
                engineering job work with our workshop in Vedaraniam.
              </p>

              {/* Verified Contact Pills */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                {BUSINESS_INFO.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#151B26]/85 border border-[#263040] hover:border-[#E5A93B] text-xs sm:text-sm font-medium text-[#F8FAFC] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E5A93B]" />
                    <span>{phone.display}</span>
                  </a>
                ))}
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#151B26]/85 border border-[#263040] hover:border-[#E5A93B] text-xs sm:text-sm font-medium text-[#A8B2C1] hover:text-[#F8FAFC] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#E5A93B]" />
                  <span>Email Us</span>
                </a>
              </div>
            </div>

            {/* Right Action Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#0C1017]/80 backdrop-blur-md border border-[#E5A93B]/30 p-6 sm:p-7 space-y-4 shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#E5A93B]">
                  Start Your Enquiry
                </p>
                <p className="text-sm text-[#A8B2C1] leading-relaxed">
                  Send us your component details or connect directly via WhatsApp for quick
                  workshop coordination.
                </p>

                <div className="flex flex-col gap-3 pt-1">
                  <Link
                    to="/contact"
                    className="relative overflow-hidden group/btn inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#E5A93B] to-[#C88D1E] text-[#0C1017] font-bold text-sm sm:text-base transition-transform hover:-translate-y-0.5 shadow-lg shadow-[#E5A93B]/25"
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: ['-120%', '220%'] }}
                      transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12"
                    />
                    <span className="relative z-10">Get in Touch</span>
                    <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>

                  <a
                    href={BUSINESS_INFO.whatsapp.getUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#151B26] hover:bg-[#1C2432] border border-[#263040] hover:border-[#E5A93B]/60 text-[#F8FAFC] font-semibold text-sm sm:text-base transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-[#E5A93B]" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
