import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import emailjs from '@emailjs/browser'
import {
  Mail,
  MessageCircle,
  Send,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MapPin,
} from 'lucide-react'
import { BUSINESS_INFO } from '../data/business'
import { SERVICES } from '../data/services'
import { useLanguage } from '../context/useLanguage'
import { usePageMeta } from '../utils/usePageMeta'
import './Contact.css'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
)

export default function Contact() {
  const { lang, t } = useLanguage()
  const rootRef = useRef(null)

  usePageMeta({
    title:
      lang === 'ta'
        ? 'தொடர்பு கொள்ள | வேதை இன்ஜினியரிங் ஒர்க்ஸ் — வேதாரண்யம்'
        : 'Contact Us | Vedai Engineering Works — Vedaraniam, Tamil Nadu',
    description:
      lang === 'ta'
        ? 'வேதாரண்யம் நாகப்பட்டினம் மாவட்டத்தில் உள்ள வேதை இன்ஜினியரிங் ஒர்க்ஸைத் தொடர்பு கொள்ள: 94434 10190, 98653 26590 அல்லது வாட்ஸ்அப் மூலம் விசாரிக்கவும்.'
        : 'Contact Vedai Engineering Works at No. 19-A, Melamadavilagam, Vedaraniam - 614810, Nagapattinam District. Call 94434 10190 or 98653 26590, or enquire via WhatsApp.',
    keywords:
      'Contact Vedai Engineering Works, Engineering Workshop Vedaraniam Phone Number, Lathe Works Vedaraniam Address, Welding Works Nagapattinam',
  })

  const [searchParams] = useSearchParams()
  const preselectedService = searchParams.get('service') || ''

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: preselectedService || 'Lathe Works',
    message: '',
  })

  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (prefersReduced) return undefined

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-reveal',
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
        }
      )

      gsap.fromTo(
        '.contact-field',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.contact-form', start: 'top 88%' },
        }
      )
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) {
      newErrors.name = t.contactPage.errors.name
    }
    const digitsOnly = formData.phone.replace(/\D/g, '')
    if (!digitsOnly || digitsOnly.length < 10) {
      newErrors.phone = t.contactPage.errors.phone
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = t.contactPage.errors.email
    }
    if (!formData.service) {
      newErrors.service = t.contactPage.errors.service
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = t.contactPage.errors.message
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const buildWhatsAppEnquiryUrl = () => {
    const lines = [
      `Hello ${BUSINESS_INFO.name},`,
      `Name: ${formData.name || 'Customer'}`,
      `Phone: ${formData.phone || 'Not provided'}`,
      formData.email ? `Email: ${formData.email}` : null,
      `Service Required: ${formData.service}`,
      `Message: ${formData.message || 'Engineering enquiry'}`,
    ].filter(Boolean)
    return BUSINESS_INFO.whatsapp.getUrl(lines.join('\n'))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    if (!isEmailJsConfigured) {
      setStatus({
        type: 'unconfigured',
        message: t.contactPage.statusUnconfigured,
      })
      return
    }

    setStatus({ type: 'loading', message: t.contactPage.sendingButton })

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name.trim(),
          phone_number: formData.phone.trim(),
          reply_to: formData.email.trim() || 'Not provided',
          service_required: formData.service,
          message: formData.message.trim(),
          to_email: BUSINESS_INFO.email,
        },
        EMAILJS_PUBLIC_KEY
      )

      setStatus({
        type: 'success',
        message: t.contactPage.statusSuccess,
      })
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'Lathe Works',
        message: '',
      })
    } catch {
      setStatus({
        type: 'error',
        message: t.contactPage.statusError,
      })
    }
  }

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  return (
    <div ref={rootRef}>
      <section className="contact-section">
        <div className="contact-container">
          <div className="contact-grid">
            {/* ── LEFT: Info + Google Maps ─────────────────────────── */}
            <div>
              <div className="contact-icon-badge contact-reveal">
                <Mail strokeWidth={1.75} />
              </div>

              <h1 className="contact-title contact-reveal">
                {t.contactPage.headingPrefix} {t.brand.name}
              </h1>

              <p className="contact-body contact-reveal">{t.contactPage.subtitle}</p>

              <div className="contact-links contact-reveal">
                <a href={BUSINESS_INFO.emailHref}>{BUSINESS_INFO.email}</a>
                <span className="contact-dot">&bull;</span>
                <a href={BUSINESS_INFO.phones[0].href}>{BUSINESS_INFO.phones[0].display}</a>
                <span className="contact-dot">&bull;</span>
                <a href={BUSINESS_INFO.phones[1].href}>{BUSINESS_INFO.phones[1].display}</a>
                <span className="contact-dot">&bull;</span>
                <span>
                  {t.brand.proprietorLabel}: {BUSINESS_INFO.proprietor}
                </span>
              </div>

              {/* Google Maps Card */}
              <div className="contact-map-card contact-reveal">
                <div className="contact-map-header">
                  <div className="contact-map-pin">
                    <span className="contact-marker-dot" aria-hidden="true" />
                    <span>
                      {BUSINESS_INFO.address.city} - {BUSINESS_INFO.address.postalCode}
                    </span>
                  </div>
                  <a
                    href={BUSINESS_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:underline"
                  >
                    <span>{t.contactPage.openInMaps}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <iframe
                  title="Vedai Engineering Works Location — Vedaraniam"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  className="contact-map-iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="contact-map-footer">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                    <address className="not-italic">{BUSINESS_INFO.address.full}</address>
                  </div>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Form Card ─────────────────────────────────── */}
            <div className="contact-form-card contact-reveal">
              <div className="contact-form-grid" aria-hidden="true" />

              {status.type === 'success' ? (
                <div className="relative z-10 py-8 space-y-4">
                  <div className="inline-flex items-center gap-2 text-emerald-400">
                    <CheckCircle2 className="w-6 h-6" />
                    <h2 className="font-heading text-2xl font-bold text-[#F8FAFC]">
                      {t.contactPage.formHeading}
                    </h2>
                  </div>
                  <p className="text-sm text-[#A8B2C1] leading-relaxed">{status.message}</p>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="pb-2 border-b border-[#263040]">
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      {t.contactPage.formHeading}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#A8B2C1] mt-1">
                      {t.contactPage.formSubtitle}
                    </p>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="customer-name">{t.contactPage.nameLabel}</label>
                    <input
                      id="customer-name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange('name')}
                      placeholder={t.contactPage.namePlaceholder}
                    />
                    {errors.name && <p className="contact-error">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="contact-field">
                      <label htmlFor="phone-number">{t.contactPage.phoneLabel}</label>
                      <input
                        id="phone-number"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange('phone')}
                        placeholder={t.contactPage.phonePlaceholder}
                      />
                      {errors.phone && <p className="contact-error">{errors.phone}</p>}
                    </div>

                    <div className="contact-field">
                      <label htmlFor="customer-email">{t.contactPage.emailFieldLabel}</label>
                      <input
                        id="customer-email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange('email')}
                        placeholder={t.contactPage.emailPlaceholder}
                      />
                      {errors.email && <p className="contact-error">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="contact-field">
                    <label htmlFor="service-required">{t.contactPage.serviceLabel}</label>
                    <div className="contact-select-wrap">
                      <select
                        id="service-required"
                        value={formData.service}
                        onChange={handleChange('service')}
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {t.servicesPage.items[s.id]?.title || s.title}
                          </option>
                        ))}
                        <option value="Other Engineering Requirement">
                          {t.contactPage.otherService}
                        </option>
                      </select>
                    </div>
                    {errors.service && <p className="contact-error">{errors.service}</p>}
                  </div>

                  <div className="contact-field">
                    <label htmlFor="enquiry-message">{t.contactPage.messageLabel}</label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange('message')}
                      placeholder={t.contactPage.messagePlaceholder}
                    />
                    {errors.message && <p className="contact-error">{errors.message}</p>}
                  </div>

                  {(status.type === 'unconfigured' || status.type === 'error') && (
                    <div className="p-3.5 rounded-lg bg-amber-950/40 border border-amber-700/60 space-y-2.5 text-xs sm:text-sm text-amber-100">
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="w-4 h-4 text-[#E5A93B] shrink-0 mt-0.5" />
                        <span>{status.message}</span>
                      </div>
                      <a
                        href={buildWhatsAppEnquiryUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.contactPage.sendViaWhatsappButton}</span>
                      </a>
                    </div>
                  )}

                  <div className="contact-actions">
                    <span className="contact-submit-wrap">
                      <button
                        type="submit"
                        className="contact-submit"
                        disabled={status.type === 'loading'}
                      >
                        <Send className="w-4 h-4 text-[#E5A93B]" />
                        <span>
                          {status.type === 'loading'
                            ? t.contactPage.sendingButton
                            : t.contactPage.submitButton}
                        </span>
                      </button>
                    </span>

                    <a
                      href={buildWhatsAppEnquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0C1017] hover:bg-[#151B26] border border-[#263040] hover:border-[#E5A93B]/60 text-[#F8FAFC] font-medium text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E5A93B]" />
                      <span>{t.contactPage.whatsappEnquiryButton}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
