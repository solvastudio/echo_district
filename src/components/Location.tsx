import { motion } from 'motion/react'
import { ASSETS } from '#/lib/assets'

export default function Location() {
  return (
    <section className="relative w-full bg-[#dfdede] py-16 md:py-20" id="location">
      <div className="w-full max-w-[1728px] mx-auto px-6 md:px-[54px] flex flex-col gap-6">
        
        {/* Header Bar */}
        <div className="bg-[#1f1f1f] rounded-[2px] p-6 md:px-12 md:py-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-[#fbfbfb]">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-sans font-bold text-2xl md:text-[40px] uppercase tracking-[4px] text-center sm:text-left"
          >
            Our location
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-4 px-[30px] py-[15px] border border-[#fbfbfb] rounded-[2px] font-sans font-medium text-base md:text-xl text-[#fbfbfb] hover:bg-[#fbfbfb] hover:text-[#1f1f1f] transition-all group duration-300 cursor-pointer"
            >
              <span>View Location</span>
              <img
                src={ASSETS.subscribe.arrowRight}
                alt="Arrow"
                className="w-4 h-4 rotate-90 object-contain invert-0 group-hover:translate-x-1.5 transition-transform"
              />
            </a>
          </motion.div>
        </div>

        {/* Map Image container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full aspect-16/10 md:h-[600px] xl:h-[859px] rounded-[2px] overflow-hidden shadow-xl"
        >
          <img
            src={ASSETS.location.map}
            alt="Store Map Location"
            className="w-full h-full object-cover"
          />
        </motion.div>

      </div>
    </section>
  )
}
