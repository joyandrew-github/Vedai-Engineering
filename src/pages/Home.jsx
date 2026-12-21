import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ShieldCheck,
  Crosshair,
  Clock,
  Handshake,
  ArrowRight,
  Cog,
  Compass,
  MapPin,
  User,
} from 'lucide-react'
import Hero from '../components/Hero'
import ScrollVelocity from '../components/ScrollVelocity'
import ServiceCard from '../components/ServiceCard'
import CTASection from '../components/CTASection'
import { SERVICES } from '../data/services'
import { GALLERY_ITEMS } from '../data/gallery'
import { BUSINESS_INFO } from '../data/business'
import { usePageMeta } from '../utils/usePageMeta'

const WHY_CHOOSE_US = [
  {
    title: 'Quality Workmanship',
    description:
      'Every lathe and welding job is carried out with careful attention to structural strength, clean finish, and mechanical durability.',
    icon: ShieldCheck,
  },
  {
    title: 'Engineering Precision',
    description:
      'Focused on accurate machining tolerances and dependable alignment so components fit and perform as required.',
    icon: Crosshair,
  },
  {
    title: 'Reliable Service',
    description:
      'Consistent, straightforward communication and dependable execution for marine, general, and automobile requirements.',
    icon: Clock,
  },
  {
    title: 'Customer Commitment',
    description:
      'Direct coordination with the workshop to understand your exact component requirement and deliver practical engineering solutions.',
    icon: Handshake,
  },
]

export default function Home() {
  usePageMeta({
    title: 'Vedai Engineering Works | Lathe & Welding Works in Vedaraniam',
    description:
      'Vedai Engineering Works in Vedaraniam, Nagapattinam District, Tamil Nadu. Precision lathe works and welding works for marine, general, and automobile engineering.',
  })

  return (
    <>
      <Hero />

      {/* Kinetic Industrial Velocity Ticker */}
      <div className="relative bg-[#080B10] border-b border-[#263040] py-7 sm:py-9 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(229,169,59,0.07)_0%,transparent_70%)]"
        />
        <div className="relative z-10 space-y-2 sm:space-y-3">
          <ScrollVelocity
            texts={['LATHE WORKS • WELDING WORKS • PRECISION ENGINEERING']}
            velocity={55}
            skewWithVelocity={8}
            scaleWithVelocity={0.08}
            fadeEdges
            pauseOnHover
            draggable
            separator={<span className="text-[#E5A93B] mx-2">✦</span>}
            gap={20}
            color="#F8FAFC"
            fontSize="clamp(1.35rem, 3vw, 2.35rem)"
            fontWeight={700}
            className="tracking-wider uppercase"
          />
          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#263040] to-transparent" />
          <ScrollVelocity
            texts={['MARINE • GENERAL • AUTOMOBILE ENGINEERING']}
            velocity={-55}
            skewWithVelocity={8}
            scaleWithVelocity={0.08}
            fadeEdges
            pauseOnHover
            draggable
            separator={<span className="text-[#F8FAFC]/40 mx-2">•</span>}
            gap={20}
            color="#E5A93B"
            fontSize="clamp(1.35rem, 3vw, 2.35rem)"
            fontWeight={700}
            className="tracking-wider uppercase"
          />
        </div>
      </div>

      {/* Company Introduction */}
      <section data-nav-section="about" className="relative py-20 lg:py-28 bg-[#0C1017] border-b border-[#263040] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#E5A93B]/5 blur-3xl"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B]">
                <span className="w-8 h-0.5 bg-[#E5A93B] rounded-full" />
                <span>About Our Workshop</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#F8FAFC] leading-[1.12] tracking-tight">
                Dependable Engineering Support in{' '}
                <span className="text-[#E5A93B]">Vedaraniam</span>
              </h2>

              <p className="text-[#A8B2C1] text-base sm:text-[17px] leading-relaxed">
                <strong className="text-[#F8FAFC] font-semibold">{BUSINESS_INFO.name}</strong> is an
                established engineering workshop in Vedaraniam, Nagapattinam District, Tamil Nadu,
                led by proprietor{' '}
                <strong className="text-[#F8FAFC] font-semibold">{BUSINESS_INFO.proprietor}</strong>.
              </p>

              {/* Structured Capabilities Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="rounded-xl bg-[#151B26]/90 border border-[#263040] hover:border-[#E5A93B]/50 transition-colors p-4 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#0C1017] border border-[#263040] flex items-center justify-center shrink-0">
                    <Cog className="w-5 h-5 text-[#E5A93B]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E5A93B]">
                      Primary Services
                    </p>
                    <p className="text-sm font-semibold text-[#F8FAFC] mt-0.5">
                      Lathe Works &amp; Welding Works
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#151B26]/90 border border-[#263040] hover:border-[#E5A93B]/50 transition-colors p-4 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#0C1017] border border-[#263040] flex items-center justify-center shrink-0">
                    <Compass className="w-5 h-5 text-[#E5A93B]" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E5A93B]">
                      Core Sectors
                    </p>
                    <p className="text-sm font-semibold text-[#F8FAFC] mt-0.5">
                      Marine, General &amp; Automobile
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-gradient-to-r from-[#E5A93B] to-[#C88D1E] text-[#0C1017] text-sm font-bold transition-all shadow-lg shadow-[#E5A93B]/15 hover:-translate-y-0.5"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#151B26] hover:bg-[#1C2432] border border-[#263040] hover:border-[#E5A93B]/50 text-sm font-semibold text-[#F8FAFC] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#E5A93B]" />
                  <span>Visit Workshop</span>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <div className="relative">
                {/* Architectural Offset Frame */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-3 translate-x-2 translate-y-2 rounded-2xl border border-[#E5A93B]/25 pointer-events-none"
                />

                <div className="group relative rounded-xl overflow-hidden border border-[#263040] bg-[#151B26] shadow-2xl shadow-black/50">
                  <img
                    src="/images/workshop-intro.jpg"
                    alt="Industrial engineering workshop with lathe machines and steel workbenches"
                    loading="lazy"
                    className="w-full h-80 sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1017] via-[#0C1017]/30 to-transparent" />

                  {/* Corner Bracket Accent */}
                  <span
                    aria-hidden="true"
                    className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#E5A93B]/75 rounded-tl-sm"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#E5A93B]/75 rounded-tr-sm"
                  />

                  {/* Bottom Proprietor & Tagline Glass Bar */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-[#0C1017]/85 backdrop-blur-md border border-[#263040] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-md bg-[#151B26] border border-[#E5A93B]/40 flex items-center justify-center shrink-0">
                        <User className="w-4 h-4 text-[#E5A93B]" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#F8FAFC]">
                          {BUSINESS_INFO.proprietor}
                        </p>
                        <p className="text-[11px] text-[#A8B2C1]">
                          Proprietor &bull; {BUSINESS_INFO.address.city}
                        </p>
                      </div>
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E5A93B]">
                      {BUSINESS_INFO.tagline}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section data-nav-section="services" className="py-16 lg:py-24 bg-[#10151E] bg-industrial-grid border-b border-[#263040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-3">
                <span className="w-8 h-px bg-[#E5A93B]" />
                <span>Our Core Services</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                Engineering &amp; Workshop Services
              </h2>
              <p className="text-[#A8B2C1] mt-3 text-base leading-relaxed">
                Focused lathe machining and welding solutions tailored for marine, general, and
                automobile engineering applications.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5A93B] hover:text-[#F8FAFC] transition-colors shrink-0"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-[#0C1017] border-b border-[#263040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-3">
              <span>Why Choose Us</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
              Built on Practical Workmanship
            </h2>
            <p className="text-[#A8B2C1] mt-3 text-base">
              Straightforward engineering service grounded in precision, reliability, and respect for
              your equipment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-[#151B26] border border-[#263040] rounded-lg p-6 flex flex-col"
                >
                  <div className="w-11 h-11 rounded-md bg-[#0C1017] border border-[#263040] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#E5A93B]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#F8FAFC] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A8B2C1] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Work Preview */}
      <section data-nav-section="gallery" className="py-16 lg:py-24 bg-[#10151E] border-b border-[#263040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-3">
                <span className="w-8 h-px bg-[#E5A93B]" />
                <span>Visual Reference</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#F8FAFC]">
                Engineering Focus Areas
              </h2>
              <p className="text-[#A8B2C1] mt-2 text-sm sm:text-base">
                Illustrative industrial imagery representing our lathe, welding, and engineering
                disciplines.
              </p>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#151B26] hover:bg-[#1C2432] border border-[#263040] hover:border-[#E5A93B] text-sm font-semibold text-[#F8FAFC] transition-colors shrink-0"
            >
              <span>View Gallery</span>
              <ArrowRight className="w-4 h-4 text-[#E5A93B]" />
            </Link>
          </div>

          <div className="relative overflow-hidden">
            {/* Left & Right Edge Fades */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 z-10 bg-gradient-to-r from-[#10151E] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 z-10 bg-gradient-to-l from-[#10151E] to-transparent"
            />

            <div className="gallery-marquee-track py-1">
              {[...GALLERY_ITEMS, ...GALLERY_ITEMS].map((item, idx) => (
                <Link
                  key={`${item.id}-${idx}`}
                  to="/gallery"
                  className="group relative shrink-0 w-72 sm:w-80 rounded-lg overflow-hidden border border-[#263040] hover:border-[#E5A93B]/70 bg-[#151B26] aspect-[4/3] transition-colors"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1017] via-[#0C1017]/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E5A93B] block">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-sm font-bold text-[#F8FAFC] mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
