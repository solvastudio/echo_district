import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, Check } from "lucide-react";

interface ProductCardProps {
  image: string;
  title: string;
  price: string;
  delay?: number;
}

export default function ProductCard({
  image,
  title,
  price,
  delay = 0,
}: ProductCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState("M");
  const [isAdded, setIsAdded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Keyboard navigation & body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleAddToCart = () => {
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay }}
        onClick={() => setIsOpen(true)}
        className="flex flex-col relative w-full h-full group cursor-pointer overflow-hidden rounded-[2px]"
      >
        {/* Product Image Container */}
        <div className="bg-[#dfdede] overflow-hidden relative aspect-3/4 w-full flex items-center justify-center p-4 md:p-6">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
          />
          {/* Quick View Hover Button */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <span className="bg-[#fbfbfb] text-[#1f1f1f] px-5 py-2.5 font-sans font-semibold text-xs uppercase tracking-[1px] transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg rounded-[2px]">
              Quick View
            </span>
          </div>
        </div>

        {/* Product Banner (Title & Price) */}
        <div className="bg-[#1f1f1f] text-[#fbfbfb] flex flex-col items-start sm:flex-row sm:items-start sm:justify-between px-4 py-3 sm:py-4 w-full h-auto min-h-[60px] gap-1 sm:gap-4 flex-1 transition-colors duration-300 group-hover:bg-neutral-800">
          <span title={title} className="font-sans font-semibold text-[14px] lg:text-[16px] tracking-[1px] lg:tracking-[1.5px] uppercase text-left line-clamp-2 break-words w-full sm:w-auto flex-1 leading-snug">{title}</span>
          <span className="font-sans font-semibold text-[14px] lg:text-[16px] tracking-[1px] uppercase shrink-0 sm:text-right">{price}</span>
        </div>
      </motion.div>

      {/* Quick View Modal */}
      {mounted && typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black/70 backdrop-blur-xs z-[100] flex items-center justify-center p-4 cursor-default"
                  onClick={() => setIsOpen(false)}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="bg-[#1c1c1c] text-[#fbfbfb] border border-neutral-800 rounded-lg p-6 max-w-2xl w-full relative max-h-[95vh] overflow-y-auto flex flex-col md:grid md:grid-cols-2 gap-6"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Close Button */}
                    <button
                      onClick={() => setIsOpen(false)}
                      className="absolute top-4 right-4 bg-neutral-800 text-[#fbfbfb] hover:bg-red-600 transition-colors duration-200 p-2 rounded-full shadow-lg z-25 flex items-center justify-center cursor-pointer border border-neutral-700/50"
                      aria-label="Close modal"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    {/* Product Image */}
                    <div className="bg-[#dfdede] rounded-md overflow-hidden aspect-[3/4] flex items-center justify-center p-6">
                      <img src={image} alt={title} className="w-full h-full object-contain" />
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col justify-between md:h-full py-2">
                      <div>
                        <h3 className="font-sans font-bold text-xl md:text-2xl uppercase tracking-wider mb-2 pr-6">{title}</h3>
                        <p className="font-sans font-semibold text-lg text-neutral-400 mb-6">{price}</p>
                        
                        <p className="text-sm text-neutral-300 font-light mb-6 leading-relaxed">
                          Designed with premium quality fabric, highlighting durability and style. Matches perfectly with any casual or street style outfit, offering maximum comfort all day long.
                        </p>

                        {/* Size Selector */}
                        <div className="mb-8">
                          <span className="text-xs uppercase tracking-wider text-neutral-500 block mb-3 font-semibold">Select Size</span>
                          <div className="flex gap-2.5">
                            {["S", "M", "L", "XL"].map((size) => (
                              <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`w-11 h-11 border text-sm font-semibold rounded-[2px] transition-all duration-200 ${
                                  selectedSize === size
                                    ? "border-[#fbfbfb] bg-[#fbfbfb] text-[#1f1f1f]"
                                    : "border-neutral-700 bg-transparent text-neutral-400 hover:border-neutral-400 hover:text-[#fbfbfb]"
                                }`}
                              >
                                {size}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Add to Cart Button */}
                      <div>
                        <button
                          onClick={handleAddToCart}
                          className={`w-full py-4 rounded-[2px] font-sans font-semibold text-sm uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                            isAdded
                              ? "bg-emerald-600 text-white"
                              : "bg-[#fbfbfb] text-[#1f1f1f] hover:bg-neutral-200"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Added to Cart</span>
                            </>
                          ) : (
                            <span>Add to Cart</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </ AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
