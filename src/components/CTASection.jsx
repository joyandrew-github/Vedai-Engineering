import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight, MessageCircle, Phone } from 'lucide-react'
import { BUSINESS_INFO } from '../data/business'
import { useLanguage } from '../context/useLanguage'

export default function CTASection() {
  const { t } = useLanguage()

  return (
    <section
      data-nav-section="contact"
      className="bg-[#0C1017] py-14 sm:py-20 border-t border-[#263040]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-2xl bg-[#121822] border border-[#263040] shadow-2xl shadow-black/40"
        >
          {/* Subtle Industrial Background */}
          <img
            src="/images/service-welding.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C1017]/95 via-[#0C1017]/85 to-[#0C1017]/75"
          />

          {/* Top Subtle Gold Hairline */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#E5A93B]/70 to-transparent"
          />

          {/* Clean Content Layout */}
          <div className="relative z-10 p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl space-y-3.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B]">
                {t.brand.name}
              </p>

              <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#F8FAFC] tracking-tight leading-[1.15]">
                {t.cta.headingPre}{' '}
                <span className="text-[#E5A93B]">{t.cta.headingHighlight}</span>
              </h2>

              <p className="text-sm sm:text-base text-[#A8B2C1] leading-relaxed">
                {t.cta.desc}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#A8B2C1]">
                {BUSINESS_INFO.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="inline-flex items-center gap-2 hover:text-[#E5A93B] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#E5A93B] shrink-0" />
                    <span className="font-medium">{phone.display}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Clean Responsive Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#E5A93B] hover:bg-[#C88D1E] text-[#0C1017] font-semibold text-sm sm:text-base transition-colors shadow-lg shadow-[#E5A93B]/15"
              >
                <span>{t.cta.getInTouch}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href={BUSINESS_INFO.whatsapp.getUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#151B26]/90 hover:bg-[#1C2432] border border-[#263040] hover:border-[#E5A93B]/60 text-[#F8FAFC] font-semibold text-sm sm:text-base transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#E5A93B]" />
                <span>{t.common.whatsappFloat}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
