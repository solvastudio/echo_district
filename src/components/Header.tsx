import { useState, useEffect } from 'react'
import { User, ShoppingBag } from 'lucide-react'
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from '#/components/ui/sheet'
import { motion } from 'motion/react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  const drawerLinks = [
    { label: 'HOME', href: '#hero', id: 'hero', desc: 'Welcome Cover' },
    { label: 'ABOUT', href: '#about', id: 'about', desc: 'Our Brand Story' },
    { label: 'BEST SELLER', href: '#best-seller', id: 'best-seller', desc: 'Curated Highlights' },
    { label: 'NEW ARRIVAL', href: '#new-arrival', id: 'new-arrival', desc: 'Latest Autumn Drops' },
    { label: 'CATEGORIES', href: '#category', id: 'category', desc: 'Mens & Womens Selection' },
    { label: 'PRODUCTS', href: '#products', id: 'products', desc: 'Browse Full Catalog' },
    { label: 'NEWSLETTER', href: '#subscribe', id: 'subscribe', desc: 'Join the Community' },
    { label: 'LOCATION', href: '#location', id: 'location', desc: 'Visit Our Boutique' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    let observer: IntersectionObserver | null = null

    const setupObserver = () => {
      if (observer) {
        observer.disconnect()
      }

      const observerOptions = {
        root: null,
        rootMargin: '-45% 0px -45% 0px', // Center line overlap detection
        threshold: 0,
      }

      const observerCallback = (entries: IntersectionObserverEntry[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      }

      observer = new IntersectionObserver(observerCallback, observerOptions)

      let observedCount = 0
      drawerLinks.forEach((link) => {
        const el = document.getElementById(link.id)
        if (el) {
          observer?.observe(el)
          observedCount++
        }
      })
      return observedCount
    }

    // Run initial setup
    const count = setupObserver()

    // Retry setup periodically to resolve DOM loading race conditions
    let intervalId: NodeJS.Timeout
    if (count < drawerLinks.length) {
      intervalId = setInterval(() => {
        const currentCount = setupObserver()
        if (currentCount === drawerLinks.length) {
          clearInterval(intervalId)
        }
      }, 250)
    }

    return () => {
      if (intervalId) clearInterval(intervalId)
      if (observer) observer.disconnect()
    }
  }, [])

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault()
    const targetId = href.replace('#', '')
    const el = document.getElementById(targetId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(targetId)
    }
    setIsOpen(false)
  }

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between transition-all duration-500 text-[#fbfbfb] ${
        isScrolled 
          ? 'bg-[#1f1f1f]/85 backdrop-blur-md border-b border-white/5 py-3 md:py-4 px-6 md:px-[54px] shadow-lg' 
          : 'bg-transparent py-5 md:py-8 px-6 md:px-[54px]'
      }`}
    >
      {/* Left: Hamburger menu with Sheet (Screens < 2xl) + Desktop Full Nav Links (Screens >= 2xl) */}
      <div className="flex items-center gap-6 md:gap-8">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <button className="flex flex-col gap-1.5 justify-center items-start cursor-pointer hover:opacity-85 transition-opacity 2xl:hidden">
              <span className="w-8 h-[2px] bg-[#fbfbfb]"></span>
              <span className="w-5 h-[2px] bg-[#fbfbfb]"></span>
            </button>
          </SheetTrigger>
          <SheetContent 
            side="left" 
            className="bg-[#121212] text-[#fbfbfb] border-r border-neutral-900/50 w-full max-w-[320px] xs:max-w-[360px] sm:max-w-[400px] z-[100] flex flex-col justify-between h-full p-6 sm:p-8"
          >
            <div>
              <SheetHeader className="p-0 mb-8">
                <SheetTitle className="text-left font-serif italic text-2xl text-[#fbfbfb] tracking-wide">
                  echo district
                </SheetTitle>
                <div className="w-12 h-[1px] bg-neutral-800 mt-2"></div>
              </SheetHeader>
              
              <nav className="flex flex-col gap-1.5">
                {drawerLinks.map((link) => {
                  const isActive = activeSection === link.id
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="group relative flex items-start py-3 pl-4 rounded-lg hover:bg-white/[0.02] transition-colors"
                    >
                      {/* Active Indicator Line */}
                      {isActive && (
                        <motion.div
                          layoutId="drawerActiveIndicator"
                          className="absolute left-0 top-3 bottom-3 w-[2px] bg-white rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                      
                      {/* Section Info */}
                      <div className="flex flex-col transition-transform duration-300 group-hover:translate-x-1.5">
                        <span className={`font-sans text-xs tracking-[3px] uppercase transition-colors duration-300 ${
                          isActive ? 'text-white font-semibold' : 'text-neutral-400 group-hover:text-neutral-200'
                        }`}>
                          {link.label}
                        </span>
                        <span className="font-sans text-[9px] text-neutral-500 tracking-wider font-light mt-0.5 uppercase">
                          {link.desc}
                        </span>
                      </div>
                    </a>
                  )
                })}
              </nav>
            </div>

            {/* Premium Drawer Footer */}
            <div className="pt-6 border-t border-neutral-900/60 mt-auto">
              <p className="text-[9px] text-neutral-500 tracking-[2px] uppercase font-medium mb-3">
                Connect With Us
              </p>
              <div className="flex gap-5 mb-5">
                <a 
                  href="#instagram" 
                  className="text-[10px] text-neutral-400 hover:text-white transition-colors tracking-widest font-mono"
                  onClick={(e) => e.preventDefault()}
                >
                  IG
                </a>
                <a 
                  href="#pinterest" 
                  className="text-[10px] text-neutral-400 hover:text-white transition-colors tracking-widest font-mono"
                  onClick={(e) => e.preventDefault()}
                >
                  PIN
                </a>
                <a 
                  href="#tiktok" 
                  className="text-[10px] text-neutral-400 hover:text-white transition-colors tracking-widest font-mono"
                  onClick={(e) => e.preventDefault()}
                >
                  TK
                </a>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[8px] text-neutral-600 tracking-widest uppercase">
                  EST. 2026 / BALI — INDONESIA
                </p>
                <p className="text-[8px] text-neutral-700 tracking-widest uppercase">
                  © ECHO DISTRICT. ALL RIGHTS RESERVED.
                </p>
              </div>
            </div>
          </SheetContent>
        </Sheet>

        {/* Desktop Full Navigation (Visible on screens 2xl and wider) */}
        <nav className="hidden 2xl:flex items-center gap-5">
          {drawerLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative py-1 font-sans text-[10px] font-semibold tracking-[0.18em] transition-colors uppercase ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                } after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1.5px] after:bg-[#fbfbfb] after:origin-left after:transition-transform after:duration-300 ${
                  isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>
      </div>

      {/* Center: Brand Logo (Only visible on screens < 2xl) */}
      <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center 2xl:hidden">
        <a 
          href="#hero" 
          onClick={(e) => handleNavClick(e, '#hero')}
          className="font-serif italic text-xl sm:text-2xl md:text-[34px] tracking-wide select-none leading-none hover:opacity-90 transition-opacity"
        >
          echo district
        </a>
      </div>

      {/* Right: Brand Logo (Visible only on screens >= 2xl) + User & Cart icons */}
      <div className="flex items-center gap-6 md:gap-8">
        <a 
          href="#hero" 
          onClick={(e) => handleNavClick(e, '#hero')}
          className="hidden 2xl:block font-serif italic text-[34px] tracking-wide select-none leading-none hover:opacity-90 transition-opacity"
        >
          echo district
        </a>
        <div className="flex items-center gap-4 md:gap-[10px]">
          <button className="cursor-pointer hover:opacity-85 transition-opacity p-1" aria-label="User Account">
            <User className="w-5 h-5 md:w-[26px] md:h-[26px] stroke-[1.5]" />
          </button>
          <button className="cursor-pointer hover:opacity-85 transition-opacity p-1" aria-label="Shopping Cart">
            <ShoppingBag className="w-5 h-5 md:w-[26px] md:h-[26px] stroke-[1.5]" />
          </button>
        </div>
      </div>
    </header>
  )
}
