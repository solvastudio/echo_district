import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'

export default function DotNavigation() {
  const [activeSection, setActiveSection] = useState('hero')
  const [hoveredSection, setHoveredSection] = useState<string | null>(null)

  const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'best-seller', label: 'Best Seller' },
    { id: 'new-arrival', label: 'New Arrival' },
    { id: 'category', label: 'Categories' },
    { id: 'products', label: 'All Products' },
    { id: 'subscribe', label: 'Newsletter' },
    { id: 'location', label: 'Store Location' },
  ]

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    }

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(observerCallback, observerOptions)

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    })

    return () => {
      sections.forEach((sec) => {
        const el = document.getElementById(sec.id)
        if (el) observer.unobserve(el)
      })
    }
  }, [])

  const handleDotClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const isDarkSection = ['hero', 'best-seller', 'category', 'subscribe'].includes(activeSection)

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-5 items-end">
      {sections.map((sec) => {
        const isActive = activeSection === sec.id
        const isHovered = hoveredSection === sec.id

        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={(e) => handleDotClick(e, sec.id)}
            className="group flex items-center gap-3 relative cursor-pointer"
            onMouseEnter={() => setHoveredSection(sec.id)}
            onMouseLeave={() => setHoveredSection(null)}
            aria-label={`Scroll to ${sec.label}`}
          >
            {/* Tooltip Label */}
            <AnimatePresence>
              {isHovered && (
                <motion.span
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="mr-2 px-3 py-1 text-[10px] font-sans font-semibold tracking-wider uppercase text-[#fbfbfb] bg-[#1f1f1f] border border-white/10 rounded shadow-md pointer-events-none"
                >
                  {sec.label}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Dot */}
            <div className="relative flex items-center justify-center w-5 h-5">
              {/* Active Outer Ring */}
              {isActive && (
                <motion.div
                  layoutId="activeRing"
                  className={`absolute inset-0 rounded-full border shadow-xs ${
                    isDarkSection ? 'border-[#fbfbfb]' : 'border-neutral-800'
                  }`}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              {/* Inner Dot */}
              <span
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 shadow-xs ${
                  isActive
                    ? (isDarkSection ? 'bg-[#fbfbfb] scale-125' : 'bg-neutral-800 scale-125')
                    : (isDarkSection ? 'bg-[#fbfbfb]/40 group-hover:bg-[#fbfbfb]/85' : 'bg-neutral-800/30 group-hover:bg-neutral-800/80')
                }`}
              />
            </div>
          </a>
        )
      })}
    </div>
  )
}
