import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { ASSETS } from '#/lib/assets'

export default function Hero() {
  const images = [
    { src: ASSETS.hero.bg1, alt: 'Fashion Model 1' },
    { src: ASSETS.hero.bg2, alt: 'Fashion Model 2' },
    { src: ASSETS.hero.bg3, alt: 'Fashion Model 3' }
  ]

  const [currentImgIndex, setCurrentImgIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImgIndex((prev) => (prev + 1) % images.length)
    }, 4500)
    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section className="relative w-full h-screen bg-[#fbfbfb] overflow-hidden" id="hero">
      {/* Mobile & Tablet Slideshow Background (Fading Carousel) */}
      <div className="absolute inset-0 lg:hidden overflow-hidden">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: currentImgIndex === i ? 1 : 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover scale-[1.03]"
            />
          </motion.div>
        ))}
        {/* Rich dark gradient overlay for text legibility and cinematic aesthetic */}
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/25 to-black/85 z-10" />
      </div>

      {/* Mobile & Tablet Content Overlay (Premium Branding & CTA) */}
      <div className="absolute inset-0 flex flex-col justify-center items-center px-6 md:px-16 text-center z-20 lg:hidden select-none pointer-events-none">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-sans text-neutral-300 tracking-[0.25em] text-[10px] md:text-[13px] font-semibold uppercase mb-2 md:mb-4"
        >
          NEW COLLECTION
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif italic text-4xl sm:text-5xl md:text-7xl text-[#fbfbfb] leading-tight mb-4 md:mb-6 tracking-wide"
        >
          echo district
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-sans text-neutral-300 text-xs md:text-base max-w-[280px] md:max-w-[480px] leading-relaxed mb-8 md:mb-12 font-light"
        >
          Redefining modern streetwear and classic tailoring for the next generation.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pointer-events-auto"
        >
          <a
            href="#products"
            className="inline-block px-8 py-3.5 md:px-12 md:py-4 border border-[#fbfbfb] text-[#fbfbfb] font-sans text-[11px] md:text-xs tracking-[0.2em] font-medium hover:bg-[#fbfbfb] hover:text-[#1f1f1f] active:scale-95 transition-all duration-300 backdrop-blur-[2px] uppercase cursor-pointer"
          >
            EXPLORE NOW
          </a>
        </motion.div>
      </div>

      {/* Desktop Columns (Split Screen) */}
      <div className="hidden lg:grid grid-cols-3 w-full h-full relative">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.2, ease: 'easeOut' }}
            className="relative h-full overflow-hidden border-r border-neutral-200/10 last:border-0"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover pointer-events-none hover:scale-105 transition-transform duration-1000"
            />
          </motion.div>
        ))}
        {/* Soft dark vignette overlays at top and bottom of desktop Hero to make header and arrow pop */}
        <div className="absolute top-0 left-0 w-full h-[180px] bg-linear-to-b from-black/55 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 left-0 w-full h-[160px] bg-linear-to-t from-black/40 to-transparent pointer-events-none z-10" />
      </div>

      {/* Hero Content Overlay (Scroll Arrow) */}
      <div className="absolute inset-0 flex flex-col justify-end items-center pb-10 pointer-events-none z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col items-center gap-4 pointer-events-auto"
        >
          {/* Scroll Down Indicator */}
          <a
            href="#about"
            className="flex items-center justify-center w-[50px] h-[60px] cursor-pointer group hover:opacity-80 transition-opacity"
            aria-label="Scroll Down"
          >
            <motion.img
              src={ASSETS.hero.arrowDown}
              alt="Scroll Down"
              className="w-[20px] h-[30px] object-contain rotate-180"
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

