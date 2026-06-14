import { motion } from "motion/react";
import { ASSETS } from "#/lib/assets";

export default function About() {
  return (
    <section
      className="relative w-full bg-[#dfdede] flex flex-col lg:flex-row lg:h-[1117px] min-h-screen overflow-hidden"
      id="about"
    >
      {/* Sisi Kiri (Teks & Tombol) */}
      <div className="w-full lg:w-[55%] flex flex-col justify-center px-6 py-16 md:px-16 lg:pl-[8.33%] lg:pr-16 z-10 text-[#1f1f1f] order-2 lg:order-1">
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-sans font-medium text-[20px] md:text-[22px] lg:text-[24px] leading-[1.4] max-w-[437px] mb-8 lg:mt-[-40px]"
        >
          Be the first to discover our latest collections, exclusive offers,
          and curated styles.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <a
            href="#products"
            className="inline-flex items-center justify-between w-[200px] px-[24px] py-[14px] lg:px-[30px] lg:py-[15px] border border-[#1f1f1f] rounded-[2px] font-sans font-medium text-[16px] lg:text-[20px] text-[#1f1f1f] hover:bg-[#1f1f1f] hover:text-[#fbfbfb] transition-all group duration-300"
          >
            <span>All Products</span>
            <img
              src={ASSETS.about.arrowRight}
              alt="Arrow Right"
              className="w-[18px] h-[10px] object-contain rotate-90 group-hover:translate-x-1.5 transition-transform filter invert-[12%] sepia-[11%] saturate-[0%] hue-rotate-[180deg] brightness-[95%] contrast-[95%] group-hover:invert-0"
            />
          </a>
        </motion.div>
      </div>

      {/* Teks Raksasa Tengah ("ECHO DISTRICT") - Desktop Only */}
      <div className="hidden lg:flex absolute left-[55%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none select-none items-center justify-center">
        <div className="-rotate-90 flex-none origin-center">
          <p className="font-sans font-bold text-[min(148px,11.5vh)] leading-none text-[#1f1f1f] uppercase tracking-normal whitespace-nowrap">
            echo district
          </p>
        </div>
      </div>

      {/* Sisi Kanan (Gambar Edge-to-Edge) */}
      <div className="w-full lg:w-[45%] h-[50vh] md:h-[60vh] lg:h-full relative z-0 order-1 lg:order-2">
        <img
          src={ASSETS.about.mainImage}
          alt="About Editorial"
          className="w-full h-full object-cover object-top shadow-[-4px_0_12px_rgba(0,0,0,0.1)] lg:shadow-none"
        />
        {/* Overlay on mobile/tablet to ensure text contrast */}
        <div className="absolute inset-0 bg-black/10 lg:hidden"></div>

        {/* Giant Text - Mobile / Tablet Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12 lg:hidden">
          <p className="font-sans font-bold text-[10vw] md:text-[6vw] leading-[1.1] uppercase tracking-[2px] text-white select-none drop-shadow-md">
            echo
            <br />
            district
          </p>
        </div>
      </div>
    </section>
  );
}
