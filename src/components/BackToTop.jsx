import { useState, useEffect } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 left-5 z-40 p-3 rounded-full bg-[#151B26] hover:bg-[#E5A93B] text-[#F8FAFC] hover:text-[#0C1017] border border-[#263040] shadow-lg shadow-black/40 transition-colors cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}
