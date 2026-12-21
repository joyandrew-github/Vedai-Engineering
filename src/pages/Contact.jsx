import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react'
import { BUSINESS_INFO } from '../data/business'
import { SERVICES } from '../data/services'
import { useLanguage } from '../context/useLanguage'
import { usePageMeta } from '../utils/usePageMeta'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
)

export default function Contact() {
  const { t } = useLanguage()

  usePageMeta({
    title: 'Contact Us | Vedai Engineering Works — Vedaraniam',
    description:
      'Contact Vedai Engineering Works in Vedaraniam, Nagapattinam District. Call 94434 10190 or 98653 26590, message on WhatsApp, or send an engineering enquiry.',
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
    <>
      {/* Clean Page Header */}
      <section className="bg-[#080B10] border-b border-[#263040] pt-28 pb-12 sm:pt-32 sm:pb-16 bg-industrial-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E5A93B] mb-2.5">
              {t.contactPage.eyebrow}
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
              {t.contactPage.headingPrefix} {t.brand.name}
            </h1>
            <p className="text-sm sm:text-base text-[#A8B2C1] mt-3.5 leading-relaxed">
              {t.contactPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#0C1017]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Simple, Elegant Contact Card + Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl bg-[#121822] border border-[#263040] p-5 sm:p-7 space-y-6">
                <div className="pb-4 border-b border-[#263040]">
                  <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
                    {t.contactPage.directDetails}
                  </h2>
                  <p className="text-sm text-[#A8B2C1] mt-1">
                    {t.brand.proprietorLabel}:{' '}
                    <span className="text-[#F8FAFC] font-medium">{BUSINESS_INFO.proprietor}</span>
                  </p>
                </div>

                {/* Phone Numbers */}
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                    {t.contactPage.phoneNumbers}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2.5">
                    {BUSINESS_INFO.phones.map((phone) => (
                      <a
                        key={phone.display}
                        href={phone.href}
                        className="flex items-center gap-2.5 px-3.5 py-3 rounded-lg bg-[#0C1017] border border-[#263040] hover:border-[#E5A93B] text-[#F8FAFC] transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#E5A93B] shrink-0" />
                        <span className="font-medium text-sm">{phone.display}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                    {t.contactPage.emailLabel}
                  </p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="flex items-center gap-2.5 px-3.5 py-3 rounded-lg bg-[#0C1017] border border-[#263040] hover:border-[#E5A93B] text-[#F8FAFC] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#E5A93B] shrink-0" />
                    <span className="text-sm">{BUSINESS_INFO.email}</span>
                  </a>
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                    {t.contactPage.addressLabel}
                  </p>
                  <div className="flex items-start gap-2.5 px-3.5 py-3 rounded-lg bg-[#0C1017] border border-[#263040] text-sm text-[#A8B2C1] leading-relaxed">
                    <MapPin className="w-4 h-4 text-[#E5A93B] shrink-0 mt-1" />
                    <address className="not-italic">
                      {BUSINESS_INFO.address.line1}, {BUSINESS_INFO.address.city} -{' '}
                      {BUSINESS_INFO.address.postalCode}, {BUSINESS_INFO.address.district},{' '}
                      {BUSINESS_INFO.address.state}, {BUSINESS_INFO.address.country}.
                    </address>
                  </div>
                </div>

                {/* WhatsApp & Map Row */}
                <div className="pt-1 flex flex-col sm:flex-row gap-3">
                  <a
                    href={BUSINESS_INFO.whatsapp.getUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{t.contactPage.whatsappButton}</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0C1017] hover:bg-[#1C2432] border border-[#263040] hover:border-[#E5A93B]/60 text-sm font-medium text-[#F8FAFC] transition-colors"
                  >
                    <span>{t.contactPage.openInMaps}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#E5A93B] shrink-0" />
                  </a>
                </div>
              </div>

              {/* Clean Map Frame */}
              <div className="rounded-xl overflow-hidden border border-[#263040] bg-[#121822]">
                <iframe
                  title="Vedai Engineering Works Location — Vedaraniam"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  className="w-full h-52 sm:h-60 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right Column: Clean, Airy Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl bg-[#121822] border border-[#263040] p-5 sm:p-8">
                <div className="pb-5 mb-6 border-b border-[#263040]">
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                    {t.contactPage.formHeading}
                  </h2>
                  <p className="text-sm text-[#A8B2C1] mt-1">
                    {t.contactPage.formSubtitle}
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#A8B2C1] mb-2"
                      >
                        {t.contactPage.nameLabel}
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange('name')}
                        placeholder={t.contactPage.namePlaceholder}
                        className="w-full px-4 py-3 rounded-lg bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A8B2C1]/45 transition-colors"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-400 mt-1.5">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone-number"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#A8B2C1] mb-2"
                      >
                        {t.contactPage.phoneLabel}
                      </label>
                      <input
                        id="phone-number"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange('phone')}
                        placeholder={t.contactPage.phonePlaceholder}
                        className="w-full px-4 py-3 rounded-lg bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A8B2C1]/45 transition-colors"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-400 mt-1.5">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="customer-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#A8B2C1] mb-2"
                      >
                        {t.contactPage.emailFieldLabel}
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange('email')}
                        placeholder={t.contactPage.emailPlaceholder}
                        className="w-full px-4 py-3 rounded-lg bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A8B2C1]/45 transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400 mt-1.5">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="service-required"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#A8B2C1] mb-2"
                      >
                        {t.contactPage.serviceLabel}
                      </label>
                      <select
                        id="service-required"
                        value={formData.service}
                        onChange={handleChange('service')}
                        className="w-full px-4 py-3 rounded-lg bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC] transition-colors"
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
                      {errors.service && (
                        <p className="text-xs text-red-400 mt-1.5">{errors.service}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#A8B2C1] mb-2"
                    >
                      {t.contactPage.messageLabel}
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange('message')}
                      placeholder={t.contactPage.messagePlaceholder}
                      className="w-full px-4 py-3 rounded-lg bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A8B2C1]/45 resize-y transition-colors"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>
                    )}
                  </div>

                  {/* Status Feedback */}
                  {status.type === 'success' && (
                    <div className="p-4 rounded-lg bg-emerald-950/50 border border-emerald-700/60 flex items-start gap-3 text-sm text-emerald-200">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{status.message}</span>
                    </div>
                  )}

                  {(status.type === 'unconfigured' || status.type === 'error') && (
                    <div className="p-4 rounded-lg bg-amber-950/40 border border-amber-700/60 space-y-3 text-sm text-amber-100">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-[#E5A93B] shrink-0 mt-0.5" />
                        <span>{status.message}</span>
                      </div>
                      <a
                        href={buildWhatsAppEnquiryUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.contactPage.sendViaWhatsappButton}</span>
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={status.type === 'loading'}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#E5A93B] hover:bg-[#C88D1E] disabled:opacity-60 text-[#0C1017] font-semibold text-sm transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {status.type === 'loading'
                          ? t.contactPage.sendingButton
                          : t.contactPage.submitButton}
                      </span>
                    </button>

                    <a
                      href={buildWhatsAppEnquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#0C1017] hover:bg-[#1C2432] border border-[#263040] hover:border-[#E5A93B]/60 text-[#F8FAFC] font-medium text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E5A93B]" />
                      <span>{t.contactPage.whatsappEnquiryButton}</span>
                    </a>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
