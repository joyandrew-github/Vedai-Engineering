import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  User,
  MapPin,
  Anchor,
  Wrench,
  Car,
  ShieldCheck,
  Target,
  Handshake,
  ArrowRight,
} from 'lucide-react'
import CTASection from '../components/CTASection'
import { BUSINESS_INFO } from '../data/business'
import { usePageMeta } from '../utils/usePageMeta'

const VALUES = [
  {
    title: 'Precision & Accuracy',
    description:
      'Careful measurement and disciplined machining practices to ensure reliable mechanical fitment.',
    icon: Target,
  },
  {
    title: 'Dependable Workmanship',
    description:
      'Practical, honest engineering work built to handle everyday operational demands.',
    icon: ShieldCheck,
  },
  {
    title: 'Customer Respect',
    description:
      'Clear communication, transparent job assessment, and commitment to customer requirements.',
    icon: Handshake,
  },
]

export default function About() {
  usePageMeta({
    title: 'About Us | Vedai Engineering Works — Vedaraniam',
    description:
      'Learn about Vedai Engineering Works, led by proprietor S. P. Selvaraj in Vedaraniam, Tamil Nadu. Lathe and welding works for marine, general, and automobile engineering.',
  })

  return (
    <>
      {/* Page Header */}
      <section className="bg-[#080B10] border-b border-[#263040] pt-28 pb-14 lg:pt-32 lg:pb-20 bg-industrial-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-3">
              About Our Company
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
              About {BUSINESS_INFO.name}
            </h1>
            <p className="text-base sm:text-lg text-[#A8B2C1] mt-4 leading-relaxed">
              {BUSINESS_INFO.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Business Overview & Proprietor */}
      <section className="py-16 lg:py-24 bg-[#0C1017] border-b border-[#263040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                Business Overview
              </h2>
              <p className="text-[#A8B2C1] text-base leading-relaxed">
                <strong className="text-[#F8FAFC]">{BUSINESS_INFO.name}</strong> is an engineering
                workshop based in Vedaraniam, Nagapattinam District, Tamil Nadu. Our core focus is
                delivering dependable <strong className="text-[#F8FAFC]">Lathe Works</strong> and{' '}
                <strong className="text-[#F8FAFC]">{'Welding Works'}</strong> tailored to practical
                mechanical and industrial needs.
              </p>
              <p className="text-[#A8B2C1] text-base leading-relaxed">
                Operating from {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.city}, we
                support marine, general, and automobile engineering requirements with direct
                personal attention to every job that enters the workshop.
              </p>

              {/* Proprietor Card */}
              <div className="bg-[#151B26] border border-[#263040] rounded-lg p-6 mt-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-md bg-[#0C1017] border border-[#263040] flex items-center justify-center shrink-0">
                    <User className="w-6 h-6 text-[#E5A93B]" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                      Proprietor
                    </p>
                    <h3 className="font-heading text-xl font-bold text-[#F8FAFC] mt-0.5">
                      {BUSINESS_INFO.proprietor}
                    </h3>
                    <p className="text-sm text-[#A8B2C1] mt-2 leading-relaxed">
                      Leading {BUSINESS_INFO.name} with a hands-on commitment to reliable
                      workmanship, straightforward service, and careful attention to customer
                      specifications.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Workshop Visual + Location Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-lg overflow-hidden border border-[#263040] bg-[#151B26]">
                <img
                  src="/images/workshop-intro.jpg"
                  alt="Engineering workshop machinery and steel workbenches"
                  className="w-full h-64 sm:h-72 object-cover"
                />
                <div className="p-5 border-t border-[#263040]">
                  <div className="flex items-start gap-2.5 text-sm text-[#A8B2C1]">
                    <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-1" />
                    <span>{BUSINESS_INFO.address.full}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Categories */}
      <section className="py-16 lg:py-20 bg-[#10151E] border-b border-[#263040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-2">
              Service Sectors
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
              Marine, General &amp; Automobile Engineering
            </h2>
            <p className="text-[#A8B2C1] mt-3 text-base">
              Our lathe and welding works serve three primary engineering sectors in and around
              Vedaraniam and Nagapattinam District.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#151B26] border border-[#263040] rounded-lg p-6">
              <Anchor className="w-7 h-7 text-[#E5A93B] mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#F8FAFC] mb-2">
                Marine Engineering
              </h3>
              <p className="text-sm text-[#A8B2C1] leading-relaxed">
                Machining, shaft work, and welding support for marine mechanical parts and coastal
                equipment requirements.
              </p>
            </div>

            <div className="bg-[#151B26] border border-[#263040] rounded-lg p-6">
              <Wrench className="w-7 h-7 text-[#E5A93B] mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#F8FAFC] mb-2">
                General Engineering
              </h3>
              <p className="text-sm text-[#A8B2C1] leading-relaxed">
                Custom lathe turning, component repair, and structural welding for local workshops
                and industrial equipment.
              </p>
            </div>

            <div className="bg-[#151B26] border border-[#263040] rounded-lg p-6">
              <Car className="w-7 h-7 text-[#E5A93B] mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#F8FAFC] mb-2">
                Automobile Engineering
              </h3>
              <p className="text-sm text-[#A8B2C1] leading-relaxed">
                Precision machining and welding repairs for automotive shafts, brackets, and
                mechanical assemblies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality, Workmanship & Company Values */}
      <section className="py-16 lg:py-24 bg-[#0C1017] border-b border-[#263040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-2">
                Our Standards
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                Quality, Workmanship &amp; Values
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5A93B] hover:text-[#F8FAFC] transition-colors"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map((val) => {
              const Icon = val.icon
              return (
                <div
                  key={val.title}
                  className="bg-[#151B26] border border-[#263040] rounded-lg p-6"
                >
                  <div className="w-10 h-10 rounded-md bg-[#0C1017] border border-[#263040] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#E5A93B]" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#F8FAFC] mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-[#A8B2C1] leading-relaxed">{val.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
