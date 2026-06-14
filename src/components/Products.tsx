import { motion } from 'motion/react'
import { ASSETS } from '#/lib/assets'
import ProductCard from './ProductCard'
import ActionButton from './ui/ActionButton'

export default function Products() {
  const products = [
    { title: 'echo raw', price: 'idr 449.000', image: ASSETS.products.product1 },
    { title: 'echo raw', price: 'idr 449.000', image: ASSETS.products.product2 },
    { title: 'echo raw', price: 'idr 449.000', image: ASSETS.products.product3 },
    { title: 'echo raw', price: 'idr 449.000', image: ASSETS.products.product4 }
  ]

  return (
    <section className="relative w-full min-h-screen bg-[#fbfbfb] text-[#1f1f1f] py-20" id="products">
      <div className="w-full max-w-[1728px] mx-auto px-6 md:px-[54px] flex flex-col items-center">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-sans font-bold text-3xl md:text-[40px] text-center uppercase tracking-[4px] mb-12 md:mb-16"
        >
          Our Products
        </motion.h2>

        {/* Product List */}
        <div className="w-full overflow-x-auto flex items-stretch md:grid md:grid-cols-4 gap-6 pb-8 no-scrollbar snap-x snap-mandatory">
          {products.map((prod, idx) => (
            <div key={idx} className="min-w-[280px] w-[80%] md:w-auto snap-center flex flex-col h-full">
              <ProductCard
                title={prod.title}
                price={prod.price}
                image={prod.image}
              />
            </div>
          ))}
        </div>

        {/* Explore All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12"
        >
          <ActionButton
            label="All Products"
            href="#new-arrival"
            iconSrc={ASSETS.newArrival.arrowRight}
            variant="dark"
            iconRotation="rotate-180"
            hoverTranslate="y"
          />
        </motion.div>
      </div>
    </section>
  )
}
