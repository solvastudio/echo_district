import { motion } from 'motion/react'
import { ASSETS } from '#/lib/assets'

export default function Category() {
  const categories = [
    { label: 'man', image: ASSETS.category.man, href: '#new-arrival' },
    { label: 'woman', image: ASSETS.category.woman, href: '#new-arrival' }
  ]

  return (
    <section className="relative w-full flex flex-col md:flex-row bg-[#11151c]" id="category">
      {categories.map((cat, i) => (
        <a
          key={cat.label}
          href={cat.href}
          className="relative flex-1 h-[400px] md:h-[600px] lg:h-[800px] xl:h-[1117px] w-full overflow-hidden group cursor-pointer border-b md:border-b-0 md:border-r border-neutral-800 last:border-0"
        >
          {/* Background Image */}
          <img
            src={cat.image}
            alt={cat.label}
            className="w-full h-full object-cover pointer-events-none group-hover:scale-105 transition-transform duration-1000 ease-out"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-[#1f1f1f]/20 group-hover:bg-[#1f1f1f]/45 transition-colors duration-500" />

          {/* Centered Text */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="font-sans font-bold text-3xl md:text-5xl uppercase tracking-[3.6px] text-white select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-500"
            >
              {cat.label}
            </motion.p>
          </div>
        </a>
      ))}
    </section>
  )
}
