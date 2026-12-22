import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  Cog,
  Flame,
  Anchor,
  Wrench,
  Car,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react'
import CTASection from '../components/CTASection'
import { SERVICES } from '../data/services'
import { BUSINESS_INFO } from '../data/business'
import { useLanguage } from '../context/useLanguage'
import { usePageMeta } from '../utils/usePageMeta'

const ICON_MAP = {
  Cog,
  Flame,
  Anchor,
  Wrench,
  Car,
}

export default function Services() {
  const { lang, t } = useLanguage()

  usePageMeta({
    title:
      lang === 'ta'
        ? 'சேவைகள் | லேத் & வெல்டிங் பணிகள் — வேதை இன்ஜினியரிங் ஒர்க்ஸ்'
        : 'Services | Lathe, Welding & Marine Engineering in Vedaraniam',
    description:
      lang === 'ta'
        ? 'வேதை இன்ஜினியரிங் ஒர்க்ஸில் லேத் பணிகள், வெல்டிங் பணிகள், கடல்சார், பொது மற்றும் ஆட்டோமொபைல் பொறியியல் சேவைகள்.'
        : 'Lathe Works in Vedaraniam, Welding Works in Vedaraniam, Marine Engineering Services, General Engineering, and Automobile Engineering at Vedai Engineering Works.',
    keywords:
      'Lathe Works in Vedaraniam, Welding Works in Vedaraniam, Marine Engineering Services, General Engineering Works Nagapattinam, Automobile Engineering Vedaraniam',
  })

  return (
    <>
      {/* Header */}
      <section className="bg-[#080B10] border-b border-[#263040] pt-28 pb-14 lg:pt-32 lg:pb-20 bg-industrial-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-3">
              {t.servicesPage.eyebrow}
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
              {t.servicesPage.heading}
            </h1>
            <p className="text-base sm:text-lg text-[#A8B2C1] mt-4 leading-relaxed">
              {t.servicesPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-14 lg:py-20 bg-[#0C1017] border-b border-[#263040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName] || Wrench
            const isReversed = index % 2 === 1
            const localized = t.servicesPage.items[service.id] || service

            return (
              <motion.article
                id={service.id}
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
                className="scroll-mt-24 bg-[#151B26] border border-[#263040] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Image Column */}
                <div
                  className={`lg:col-span-5 relative min-h-[260px] lg:min-h-[340px] bg-[#0C1017] ${
                    isReversed ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-sm bg-[#0C1017]/90 border border-[#263040] text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                    {localized.category}
                  </div>
                </div>

                {/* Details Column */}
                <div
                  className={`lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-11 h-11 rounded-md bg-[#0C1017] border border-[#263040] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#E5A93B]" />
                      </div>
                      <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                        {localized.title}
                      </h2>
                    </div>

                    <p className="text-base text-[#A8B2C1] leading-relaxed mb-4">
                      {localized.detailDescription}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {localized.highlights.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-sm text-[#F8FAFC]/90">
                          <CheckCircle2 className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#263040] flex flex-wrap items-center gap-3">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#E5A93B] hover:bg-[#C88D1E] text-[#0C1017] font-semibold text-sm transition-colors"
                    >
                      <span>
                        {t.servicesPage.enquireFor} {localized.title}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    <a
                      href={BUSINESS_INFO.whatsapp.getUrl(
                        `Hello Vedai Engineering Works, I would like to enquire about ${service.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0C1017] hover:bg-[#1C2432] border border-[#263040] text-[#F8FAFC] text-sm font-medium transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E5A93B]" />
                      <span>{t.servicesPage.whatsappEnquiry}</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </section>

      <CTASection />
    </>
  )
}
