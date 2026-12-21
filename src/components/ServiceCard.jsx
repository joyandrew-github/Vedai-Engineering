import { Link } from 'react-router-dom'
import { Cog, Flame, Anchor, Wrench, Car, ArrowRight } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'

const ICON_MAP = {
  Cog,
  Flame,
  Anchor,
  Wrench,
  Car,
}

export default function ServiceCard({ service }) {
  const { t } = useLanguage()
  const Icon = ICON_MAP[service.iconName] || Wrench
  const localized = t.servicesPage.items[service.id] || service

  return (
    <article className="group bg-[#151B26] border border-[#263040] hover:border-[#E5A93B]/60 rounded-lg overflow-hidden flex flex-col transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-black/30">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-[#0C1017]">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#151B26] via-transparent to-transparent opacity-80" />
        <div className="absolute top-3 left-3 px-2.5 py-1 rounded-sm bg-[#0C1017]/90 border border-[#263040] text-[11px] font-semibold uppercase tracking-wider text-[#E5A93B]">
          {localized.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-md bg-[#0C1017] border border-[#263040] flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-[#E5A93B]" />
          </div>
          <h3 className="font-heading text-xl font-bold text-[#F8FAFC] group-hover:text-[#E5A93B] transition-colors">
            {localized.title}
          </h3>
        </div>

        <p className="text-sm text-[#A8B2C1] leading-relaxed flex-1 mb-5">
          {localized.shortDescription}
        </p>

        <Link
          to={`/services#${service.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#E5A93B] hover:text-[#F8FAFC] transition-colors"
        >
          <span>{t.servicesPage.viewDetails}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  )
}
