import { MessageCircle } from 'lucide-react'
import { BUSINESS_INFO } from '../data/business'
import { useLanguage } from '../context/useLanguage'

export default function WhatsAppButton() {
  const { t } = useLanguage()

  return (
    <a
      href={BUSINESS_INFO.whatsapp.getUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsappFloat}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm shadow-lg shadow-black/40 transition-transform hover:scale-105"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">{t.common.whatsappFloat}</span>
    </a>
  )
}
