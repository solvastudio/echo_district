import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ASSETS } from '#/lib/assets'
import ProductCard from './ProductCard'

export default function NewArrival() {
  const [activeTab, setActiveTab] = useState<'MAN' | 'WOMAN' | 'KIDS'>('MAN')

  const productsData = {
    MAN: [
      { title: 'lorem ipsum fowgwg wgwigw gwgwgwg wgwgwgwg', price: 'IDR 749.000', image: ASSETS.newArrival.product1 },
      { title: 'ECHO RAN', price: 'IDR 229.000', image: ASSETS.newArrival.product2 },
      { title: 'ECHO RUCHI', price: 'IDR 349.000', image: ASSETS.newArrival.product3 },
      { title: 'ECHO RAZ', price: 'IDR 449.000', image: ASSETS.newArrival.product4 }
    ],
    WOMAN: [
      { title: 'ECHO RAW', price: 'IDR 449.000', image: ASSETS.products.product1 },
      { title: 'ECHO DENIM WRAP', price: 'IDR 449.000', image: ASSETS.products.product2 },
      { title: 'ECHO OUTLINE T-SHIRT', price: 'IDR 449.000', image: ASSETS.products.product3 },
      { title: 'ECHO STAR JEANS', price: 'IDR 449.000', image: ASSETS.products.product4 }
    ],
    KIDS: [
      { title: 'ECHO RAW KIDS', price: 'IDR 229.000', image: ASSETS.newArrival.product2 },
      { title: 'ECHO MINI RUCHI', price: 'IDR 349.000', image: ASSETS.newArrival.product3 },
      { title: 'ECHO RYU JUNIOR', price: 'IDR 449.000', image: ASSETS.bestSeller.product2 }
    ]
  }

  const currentProducts = productsData[activeTab]

  return (
    <section id="new-arrival" className="relative w-full bg-[#fbfbfb] py-16 lg:py-24 overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-[51px] flex flex-col">
        
        {/* Header & Tabs (Filter) */}
        <div className="w-full flex flex-col lg:flex-row lg:justify-between items-center lg:items-start gap-6 lg:gap-0 mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-sans font-bold text-[28px] md:text-[32px] lg:text-[40px] text-[#1f1f1f] tracking-[4px] uppercase text-center lg:text-left"
          >
            New Arrival
          </motion.h2>

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center items-center gap-3">
            {(['MAN', 'WOMAN', 'KIDS'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer flex items-center justify-center px-6 py-2 md:px-8 md:py-3 rounded-full font-sans font-medium text-[16px] md:text-[20px] uppercase transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-[#1f1f1f] text-[#fbfbfb] border border-[#1f1f1f]'
                    : 'bg-transparent text-[#1f1f1f] border border-[#1f1f1f] hover:bg-neutral-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid / Horizontal Scroll */}
        <div className="w-full relative">
          <motion.div
            layout
            className="flex overflow-x-auto items-stretch gap-4 pb-6 snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-x-visible md:pb-0 md:snap-none md:gap-6 lg:gap-8 w-full"
          >
            <AnimatePresence mode="popLayout">
              {currentProducts.map((prod, index) => (
                <motion.div
                  key={prod.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="min-w-[260px] w-[75%] md:w-auto md:min-w-0 snap-center shrink-0 flex flex-col h-full"
                >
                  <ProductCard
                    title={prod.title}
                    price={prod.price}
                    image={prod.image}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Explore All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full flex justify-center mt-10 md:mt-12"
        >
          <a
            href="#products"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-[#1f1f1f] font-sans font-medium text-[16px] md:text-[18px] text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-[#fbfbfb] transition-all duration-300 group"
          >
            <span>All Products</span>
            <img
              src={ASSETS.newArrival.arrowRight}
              alt="Arrow Right"
              className="w-4 h-4 object-contain rotate-90 group-hover:translate-x-1.5 transition-transform filter invert-[12%] sepia-[11%] saturate-[0%] group-hover:invert-0"
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
