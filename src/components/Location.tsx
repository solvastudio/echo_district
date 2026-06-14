import { motion } from 'motion/react'
import { ASSETS } from '#/lib/assets'
import ActionButton from './ui/ActionButton'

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
            <ActionButton
              label="View Location"
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              iconSrc={ASSETS.subscribe.arrowRight}
              variant="light"
              iconRotation="rotate-90"
              hoverTranslate="x"
            />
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
