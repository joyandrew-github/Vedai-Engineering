import { useState, useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import CTASection from '../components/CTASection'
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery'
import { useLanguage } from '../context/useLanguage'
import { usePageMeta } from '../utils/usePageMeta'

export default function Gallery() {
  const { lang, t } = useLanguage()

  usePageMeta({
    title:
      lang === 'ta'
        ? 'எங்கள் பணிகள் | வேதை இன்ஜினியரிங் ஒர்க்ஸ் — வேதாரண்யம்'
        : 'Our Work | Lathe & Welding Gallery — Vedai Engineering Works',
    description:
      lang === 'ta'
        ? 'லேத் மெஷினிங், வெல்டிங், கடல்சார், பொது மற்றும் ஆட்டோமொபைல் பொறியியல் பணிகளின் காட்சித் தொகுப்பு.'
        : 'Explore lathe works, welding works, marine engineering, general engineering, and automobile engineering visual references from Vedai Engineering Works.',
    keywords:
      'Lathe Machining Gallery, Welding Works Vedaraniam, Marine Engineering Components, Metal Fabrication Nagapattinam, Vedai Engineering Works',
  })

  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeIndex, setActiveIndex] = useState(null)

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory)

  const closeLightbox = useCallback(() => setActiveIndex(null), [])

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    )
  }, [filteredItems.length])

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length))
  }, [filteredItems.length])

  useEffect(() => {
    if (activeIndex === null) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') showPrev()
      if (e.key === 'ArrowRight') showNext()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, closeLightbox, showPrev, showNext])

  const getCategoryLabel = (category) => {
    if (category === 'All') return t.galleryPage.allCategory
    const serviceKey = category.toLowerCase().replace(/\s+/g, '-')
    return t.servicesPage.items[serviceKey]?.title || category
  }

  const activeItem = activeIndex !== null ? filteredItems[activeIndex] : null
  const activeLocalized = activeItem ? t.galleryPage.items[activeItem.id] || activeItem : null

  return (
    <>
      {/* Header */}
      <section className="bg-[#080B10] border-b border-[#263040] pt-28 pb-14 lg:pt-32 lg:pb-20 bg-industrial-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E5A93B] mb-3">
              {t.galleryPage.eyebrow}
            </p>
            <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F8FAFC] leading-tight">
              {t.galleryPage.heading}
            </h1>
            <p className="text-base sm:text-lg text-[#A8B2C1] mt-4 leading-relaxed">
              {t.galleryPage.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-12 lg:py-20 bg-[#0C1017] border-b border-[#263040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {GALLERY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category)
                    setActiveIndex(null)
                  }}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors border cursor-pointer ${
                    isSelected
                      ? 'bg-[#E5A93B] text-[#0C1017] border-[#E5A93B] font-semibold'
                      : 'bg-[#151B26] text-[#A8B2C1] border-[#263040] hover:text-[#F8FAFC] hover:border-[#E5A93B]/60'
                  }`}
                >
                  {getCategoryLabel(category)}
                </button>
              )
            })}
          </div>

          {/* Responsive Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item, idx) => {
              const localized = t.galleryPage.items[item.id] || item
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group relative text-left rounded-lg overflow-hidden bg-[#151B26] border border-[#263040] hover:border-[#E5A93B]/70 transition-all focus:outline-none focus:ring-2 focus:ring-[#E5A93B] cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#080B10]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-[#0C1017]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-3 rounded-full bg-[#0C1017]/90 border border-[#263040] text-[#E5A93B]">
                      <ZoomIn className="w-5 h-5" />
                    </span>
                  </div>
                  <div className="p-4 border-t border-[#263040]">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E5A93B] block">
                      {getCategoryLabel(item.category)}
                    </span>
                    <h2 className="font-heading text-sm font-bold text-[#F8FAFC] mt-1">
                      {localized.title}
                    </h2>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeLocalized && (
        <div
          className="fixed inset-0 z-50 bg-[#05080F]/95 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeLocalized.title}
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full bg-[#151B26] border border-[#263040] rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute top-3 right-3 z-10 p-2 rounded-md bg-[#0C1017]/90 border border-[#263040] text-[#F8FAFC] hover:text-[#E5A93B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-[#080B10] flex items-center justify-center max-h-[72vh]">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[72vh] w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 p-2.5 rounded-full bg-[#0C1017]/85 border border-[#263040] text-[#F8FAFC] hover:text-[#E5A93B] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 p-2.5 rounded-full bg-[#0C1017]/85 border border-[#263040] text-[#F8FAFC] hover:text-[#E5A93B] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 border-t border-[#263040] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#E5A93B]">
                  {getCategoryLabel(activeItem.category)}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#F8FAFC]">
                  {activeLocalized.title}
                </h3>
                <p className="text-xs text-[#A8B2C1] mt-0.5">{activeLocalized.caption}</p>
              </div>
              <span className="text-xs text-[#A8B2C1] shrink-0">
                {activeIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}

      <CTASection />
    </>
  )
}
