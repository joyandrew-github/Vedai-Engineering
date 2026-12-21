import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react'
import { BUSINESS_INFO } from '../data/business'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  const currentYear = CURRENT_YEAR

  return (
    <footer
      data-nav-section="contact"
      className="bg-[#080B10] border-t border-[#263040] text-[#A8B2C1]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column with Official Logo */}
          <div className="space-y-4">
            <img
              src="/images/vedai-logo-dark.png"
              alt="Vedai Engineering Works Logo"
              className="h-14 w-auto object-contain"
            />
            <p className="text-xs text-[#A8B2C1]">
              Proprietor: <strong className="text-[#F8FAFC]">{BUSINESS_INFO.proprietor}</strong>
            </p>
            <p className="text-sm leading-relaxed text-[#E5A93B] font-medium">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-xs leading-relaxed text-[#A8B2C1]/85">
              Lathe Works and Welding Works for Marine, General, and Automobile Engineering
              applications.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#F8FAFC] mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Our Work', to: '/gallery' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1.5 hover:text-[#E5A93B] transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#263040]" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#F8FAFC] mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.href}
                    className="inline-flex items-center gap-2.5 hover:text-[#F8FAFC] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#E5A93B] shrink-0" />
                    <span>{phone.display}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#F8FAFC] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#E5A93B] shrink-0" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={BUSINESS_INFO.whatsapp.getUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#151B26] border border-[#263040] hover:border-[#E5A93B] text-[#F8FAFC] text-xs font-medium transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E5A93B]" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A8B2C1]" />
                </a>
              </li>
            </ul>
          </div>

          {/* Workshop Address */}
          <div>
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#F8FAFC] mb-4">
              Workshop Address
            </h3>
            <div className="flex items-start gap-2.5 text-sm leading-relaxed">
              <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-1" />
              <address className="not-italic">
                {BUSINESS_INFO.address.line1},
                <br />
                {BUSINESS_INFO.address.city} - {BUSINESS_INFO.address.postalCode},
                <br />
                {BUSINESS_INFO.address.district},
                <br />
                {BUSINESS_INFO.address.state}, {BUSINESS_INFO.address.country}.
              </address>
            </div>
            <a
              href={BUSINESS_INFO.mapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-3 text-xs font-medium text-[#E5A93B] hover:underline"
            >
              <span>View on Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-[#263040] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A8B2C1]/80">
          <p>
            &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <p>
            Vedaraniam, Nagapattinam District, Tamil Nadu
          </p>
        </div>
      </div>
    </footer>
  )
}
