import { useState } from "react";
import { ASSETS } from "#/lib/assets";
import ActionButton from "./ui/ActionButton";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Subscribed from footer: ${email}`);
    setEmail("");
  };

  return (
    <footer
      className="relative w-full bg-[#1f1f1f] text-[#fbfbfb] pt-20 pb-40 overflow-hidden"
      id="footer"
    >
      <div className="w-full max-w-[1728px] mx-auto px-6 md:px-[54px] flex flex-col lg:flex-row gap-16 justify-between items-start">
        {/* Left Side: Footer Newsletter */}
        <div className="w-full lg:w-[450px] flex flex-col gap-6">
          <p className="font-sans font-medium text-lg md:text-xl text-neutral-300">
            Subscribe to receive updates, new drops, and special offers.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="w-full flex flex-col gap-6 items-start"
          >
            <div className="w-full border-b border-[#fbfbfb] pb-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="youremail@gmail.com"
                className="w-full bg-transparent border-none outline-none font-sans font-medium text-lg md:text-xl text-[#fbfbfb] placeholder-neutral-500 lowercase"
              />
            </div>

            <ActionButton
              label="Submit"
              variant="light"
              iconSrc={ASSETS.subscribe.arrowRight}
              iconRotation="rotate-90"
              hoverTranslate="x"
            />
          </form>
        </div>

        {/* Right Side: Navigation Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 xl:gap-[100px] w-full lg:w-auto">
          {/* GENERAL Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-sans font-normal text-sm md:text-base text-neutral-400 tracking-wider uppercase">
              GENERAL
            </h4>
            <ul className="flex flex-col gap-4 font-sans font-medium text-base md:text-lg text-neutral-300">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  about
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  className="hover:text-white transition-colors"
                >
                  products
                </a>
              </li>
              <li>
                <a
                  href="#new-arrival"
                  className="hover:text-white transition-colors"
                >
                  new arrival
                </a>
              </li>
              <li>
                <a
                  href="#best-seller"
                  className="hover:text-white transition-colors"
                >
                  best seller
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="hover:text-white transition-colors"
                >
                  location
                </a>
              </li>
            </ul>
          </div>

          {/* SUPPORT Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-sans font-normal text-sm md:text-base text-neutral-400 tracking-wider uppercase">
              SUPPORT
            </h4>
            <ul className="flex flex-col gap-4 font-sans font-medium text-base md:text-lg text-neutral-300">
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-white transition-colors"
                >
                  contact
                </a>
              </li>
            </ul>
          </div>

          {/* TERMS Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-sans font-normal text-sm md:text-base text-neutral-400 tracking-wider uppercase">
              TERMS
            </h4>
            <ul className="flex flex-col gap-4 font-sans font-medium text-base md:text-lg text-neutral-300">
              <li>
                <a href="#terms" className="hover:text-white transition-colors">
                  terms
                </a>
              </li>
            </ul>
          </div>

          {/* ADDRESS Column */}
          <div className="flex flex-col gap-6">
            <h4 className="font-sans font-normal text-sm md:text-base text-neutral-400 tracking-wider uppercase">
              address
            </h4>
            <div className="font-sans font-medium text-base md:text-lg text-neutral-300 uppercase leading-relaxed">
              <p>JALAN BATU BOLONG</p>
              <p>95XX</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gigantic Branding Text (Bottom Overlay) */}
      <div className="absolute bottom-[-20px] left-[-10px] w-[105%] pointer-events-none select-none overflow-hidden z-0">
        <h3 className="font-sans font-black text-[60px] sm:text-[120px] md:text-[200px] xl:text-[280px] text-[#fbfbfb]/5 uppercase tracking-wide leading-none whitespace-nowrap text-center">
          echo district
        </h3>
      </div>
    </footer>
  );
}
