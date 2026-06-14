import { motion } from "motion/react";
import { ASSETS } from "#/lib/assets";
import ProductCard from "./ProductCard";

export default function BestSeller() {
  const products = [
    {
      title: "echo raw",
      price: "idr 649.000",
      image: ASSETS.bestSeller.product1,
    },
    {
      title: "echo ryu",
      price: "idr 449.000",
      image: ASSETS.bestSeller.product2,
    },
    {
      title: "echo rone",
      price: "idr 349.000",
      image: ASSETS.bestSeller.product3,
    },
    {
      title: "echo rar",
      price: "idr 449.000",
      image: ASSETS.bestSeller.product4,
    },
  ];

  return (
    <section
      className="relative w-full bg-[#1f1f1f] text-[#fbfbfb] py-16 md:py-24 overflow-hidden flex flex-col items-center"
      id="best-seller"
    >
      {/* --- BACKGROUND COLLAGE PANELS --- */}

      {/* Mobile background (single panel) */}
      <div className="absolute inset-0 pointer-events-none md:hidden opacity-30">
        <img
          src={ASSETS.bestSeller.bgCollage2}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[#1f1f1f]/90 pointer-events-none md:hidden" />

      {/* Tablet background (2-panel grid) */}
      <div className="absolute inset-0 pointer-events-none hidden md:grid lg:hidden grid-cols-2 opacity-25">
        <img
          src={ASSETS.bestSeller.bgCollage1}
          alt=""
          className="w-full h-full object-cover"
        />
        <img
          src={ASSETS.bestSeller.bgCollage3}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[#1f1f1f]/85 pointer-events-none hidden md:block lg:hidden" />

      {/* Laptop background (3-panel grid) */}
      <div className="absolute inset-0 pointer-events-none hidden lg:grid xl:hidden grid-cols-3 opacity-20">
        <img
          src={ASSETS.bestSeller.bgCollage1}
          alt=""
          className="w-full h-full object-cover"
        />
        <img
          src={ASSETS.bestSeller.bgCollage2}
          alt=""
          className="w-full h-full object-cover"
        />
        <img
          src={ASSETS.bestSeller.bgCollage3}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[#1f1f1f]/80 pointer-events-none hidden lg:block xl:hidden" />

      {/* Desktop background (3-panel grid) */}
      <div className="absolute inset-0 pointer-events-none hidden xl:grid grid-cols-3">
        <img
          src={ASSETS.bestSeller.bgCollage1}
          alt=""
          className="w-full h-full object-cover"
        />
        <img
          src={ASSETS.bestSeller.bgCollage2}
          alt=""
          className="w-full h-full object-cover"
        />
        <img
          src={ASSETS.bestSeller.bgCollage3}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-[#1f1f1f]/67 pointer-events-none hidden xl:block" />

      {/* --- CONTENT CONTAINER --- */}
      <div className="relative z-10 w-full flex flex-col items-center px-4 md:px-6 lg:px-8 max-w-[1440px]">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-sans font-bold text-[32px] md:text-[56px] lg:text-[80px] xl:text-[103px] text-center uppercase tracking-[4px] md:tracking-[8px] xl:tracking-[10.3px] mb-8 md:mb-16 leading-tight max-w-[1200px]"
        >
          What Everyone’s Wearing
        </motion.h2>

        {/* Product List Wrapper */}
        <div className="w-full mt-4 md:mt-8">
          <div className="flex overflow-x-auto items-stretch gap-4 pb-6 snap-x snap-mandatory no-scrollbar md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-x-visible md:pb-0 md:snap-none md:gap-6 lg:gap-8 w-full">
            {products.map((prod, idx) => (
              <div
                key={idx}
                className="min-w-[260px] w-[75%] md:w-auto md:min-w-0 snap-center shrink-0 flex flex-col h-full"
              >
                <ProductCard
                  title={prod.title}
                  price={prod.price}
                  image={prod.image}
                  delay={idx * 0.1}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Explore Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 md:mt-16 w-full max-w-[283px]"
        >
          <a
            href="#products"
            className="inline-flex items-center gap-2 justify-between w-full px-[30px] py-[15px] border border-[#fbfbfb] rounded-[2px] font-sans font-medium text-base md:text-lg lg:text-[20px] text-[#fbfbfb] hover:bg-[#fbfbfb] hover:text-[#1f1f1f] transition-all group duration-300"
          >
            <span>Best Seller Products</span>
            <img
              src={ASSETS.newArrival.arrowRight}
              alt="Arrow Right"
              className="w-4 h-4 object-contain rotate-90 invert group-hover:invert-0 group-hover:translate-x-1.5 transition-all duration-300"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
