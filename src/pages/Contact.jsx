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
import { usePageMeta } from '../utils/usePageMeta'

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

const isEmailJsConfigured = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY
)

export default function Contact() {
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
      newErrors.name = 'Please enter your name.'
    }
    const digitsOnly = formData.phone.replace(/\D/g, '')
    if (!digitsOnly || digitsOnly.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number.'
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.service) {
      newErrors.service = 'Please select a service.'
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please describe your requirement (at least 10 characters).'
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
        message:
          'Online email delivery is not configured yet (EmailJS credentials are missing). Please use the WhatsApp Enquiry button below or call us directly so your request reaches us immediately.',
      })
      return
    }

    setStatus({ type: 'loading', message: 'Sending your enquiry...' })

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
        message:
          'Thank you! Your enquiry has been sent. We will review your requirement and get back to you.',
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
        message:
          'Unable to send email right now. Please contact us via WhatsApp or phone for immediate assistance.',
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
      {/* Header */}
      <section className="bg-[#080B10] border-b border-[#263040] pt-28 pb-14 lg:pt-32 lg:pb-20 bg-industrial-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-3">
              Get in Touch
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
              Contact {BUSINESS_INFO.name}
            </h1>
            <p className="text-base sm:text-lg text-[#A8B2C1] mt-4 leading-relaxed">
              Reach out by phone, WhatsApp, email, or visit our workshop in Vedaraniam to discuss
              your engineering requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14 lg:py-20 bg-[#0C1017]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#151B26] border border-[#263040] rounded-lg p-6 space-y-6">
                <div>
                  <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
                    Direct Contact Details
                  </h2>
                  <p className="text-sm text-[#A8B2C1] mt-1">
                    Proprietor: <strong className="text-[#F8FAFC]">{BUSINESS_INFO.proprietor}</strong>
                  </p>
                </div>

                {/* Phone Numbers */}
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                    Phone Numbers
                  </p>
                  <div className="space-y-2">
                    {BUSINESS_INFO.phones.map((phone) => (
                      <a
                        key={phone.display}
                        href={phone.href}
                        className="flex items-center gap-3 p-3 rounded-md bg-[#0C1017] border border-[#263040] hover:border-[#E5A93B] text-[#F8FAFC] transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#E5A93B] shrink-0" />
                        <span className="font-medium text-sm">{phone.display}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                    WhatsApp
                  </p>
                  <a
                    href={BUSINESS_INFO.whatsapp.getUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-4 py-3 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                    Email Address
                  </p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="flex items-center gap-3 p-3 rounded-md bg-[#0C1017] border border-[#263040] hover:border-[#E5A93B] text-[#F8FAFC] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#E5A93B] shrink-0" />
                    <span className="text-sm">{BUSINESS_INFO.email}</span>
                  </a>
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                    Workshop Address
                  </p>
                  <div className="flex items-start gap-3 p-3.5 rounded-md bg-[#0C1017] border border-[#263040] text-sm text-[#A8B2C1] leading-relaxed">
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
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E5A93B] hover:underline pt-1"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Embedded Map */}
              <div className="bg-[#151B26] border border-[#263040] rounded-lg overflow-hidden">
                <iframe
                  title="Vedai Engineering Works Location — Vedaraniam"
                  src={BUSINESS_INFO.mapsEmbedUrl}
                  className="w-full h-60 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Enquiry Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-[#151B26] border border-[#263040] rounded-lg p-6 sm:p-8">
                <h2 className="font-heading text-2xl font-bold text-[#F8FAFC] mb-2">
                  Send an Engineering Enquiry
                </h2>
                <p className="text-sm text-[#A8B2C1] mb-6">
                  Share your component or service requirement below.
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#A8B2C1] mb-2"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange('name')}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A8B2C1]/50"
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
                        Phone Number *
                      </label>
                      <input
                        id="phone-number"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange('phone')}
                        placeholder="e.g. 94434 10190"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A8B2C1]/50"
                      />
                      {errors.phone && (
                        <p className="text-xs text-red-400 mt-1.5">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="customer-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#A8B2C1] mb-2"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="customer-email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange('email')}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A8B2C1]/50"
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
                        Service Required *
                      </label>
                      <select
                        id="service-required"
                        value={formData.service}
                        onChange={handleChange('service')}
                        className="w-full px-3.5 py-2.5 rounded-md bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC]"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Other Engineering Requirement">
                          Other Engineering Requirement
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
                      Message / Requirement Details *
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange('message')}
                      placeholder="Briefly describe the lathe, welding, or engineering work you need..."
                      className="w-full px-3.5 py-2.5 rounded-md bg-[#0C1017] border border-[#263040] focus:border-[#E5A93B] focus:outline-none text-sm text-[#F8FAFC] placeholder:text-[#A8B2C1]/50 resize-y"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400 mt-1.5">{errors.message}</p>
                    )}
                  </div>

                  {/* Status Feedback */}
                  {status.type === 'success' && (
                    <div className="p-4 rounded-md bg-emerald-950/50 border border-emerald-700/60 flex items-start gap-3 text-sm text-emerald-200">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{status.message}</span>
                    </div>
                  )}

                  {(status.type === 'unconfigured' || status.type === 'error') && (
                    <div className="p-4 rounded-md bg-amber-950/40 border border-amber-700/60 space-y-3 text-sm text-amber-100">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-[#E5A93B] shrink-0 mt-0.5" />
                        <span>{status.message}</span>
                      </div>
                      <a
                        href={buildWhatsAppEnquiryUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-xs transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send This Enquiry via WhatsApp</span>
                      </a>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={status.type === 'loading'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#E5A93B] hover:bg-[#C88D1E] disabled:opacity-60 text-[#0C1017] font-semibold text-sm transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {status.type === 'loading' ? 'Sending...' : 'Submit Enquiry'}
                      </span>
                    </button>

                    <a
                      href={buildWhatsAppEnquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#0C1017] hover:bg-[#1C2432] border border-[#263040] text-[#F8FAFC] font-medium text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E5A93B]" />
                      <span>Enquire via WhatsApp</span>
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
