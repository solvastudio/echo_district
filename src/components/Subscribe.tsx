import { useState } from "react";
import { motion } from "motion/react";
import { ASSETS } from "#/lib/assets";
import ActionButton from "./ui/ActionButton";

export default function Subscribe() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Subscribed: ${email}`);
    setEmail("");
  };

  const socialLinks = [
    {
      name: "Instagram",
      icon: ASSETS.subscribe.instagram,
      url: "https://instagram.com",
    },
    {
      name: "TikTok",
      icon: ASSETS.subscribe.tiktok,
      url: "https://tiktok.com",
    },
    {
      name: "Facebook",
      icon: ASSETS.subscribe.facebook,
      url: "https://facebook.com",
    },
    { name: "X", icon: ASSETS.subscribe.x, url: "https://x.com" },
  ];

  return (
    <section
      className="relative w-full min-h-screen bg-[#1f1f1f] text-[#fbfbfb] py-20 flex items-center overflow-hidden"
      id="subscribe"
    >
      <div className="w-full max-w-[1728px] mx-auto px-6 md:px-[54px] flex flex-col lg:flex-row gap-16 items-center">
        {/* Left Side: Collage (Hidden on Mobile, Visible on lg+) */}
        <div className="hidden lg:flex flex-1 items-end gap-6 h-[600px] xl:h-[750px] relative w-full">
          {/* Small images stacked vertically on the left */}
          <div className="flex flex-col gap-6 h-full justify-end w-[200px] xl:w-[250px] shrink-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-square w-full rounded-[2px] overflow-hidden rotate-180"
            >
              <img
                src={ASSETS.subscribe.collage1}
                alt=""
                className="w-full h-full object-cover scale-y-[-1]"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="aspect-square w-full rounded-[2px] overflow-hidden rotate-180"
            >
              <img
                src={ASSETS.subscribe.collage2}
                alt=""
                className="w-full h-full object-cover scale-y-[-1]"
              />
            </motion.div>
          </div>

          {/* Large main image on the right of the collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex-1 h-full rounded-[2px] overflow-hidden"
          >
            <img
              src={ASSETS.subscribe.collage3}
              alt=""
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Right Side: Subscription Form */}
        <div className="flex-1 w-full flex flex-col justify-center items-start lg:pl-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-sans font-medium text-4xl md:text-6xl xl:text-[80px] uppercase leading-tight tracking-wide mb-6"
          >
            <h2>Get 10% Off</h2>
            <h2 className="text-right lg:text-left text-neutral-400">
              Your First Order
            </h2>
          </motion.div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans font-medium text-lg md:text-2xl text-neutral-300 max-w-[600px] mb-12"
          >
            Subscribe to receive updates, new drops, and special offers.
          </motion.p>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onSubmit={handleSubscribe}
            className="w-full max-w-[643px] flex flex-col gap-8 items-start mb-16"
          >
            <div className="w-full border-b-2 border-[#fbfbfb] pb-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="youremail@gmail.com"
                className="w-full bg-transparent border-none outline-none font-sans font-medium text-lg md:text-2xl text-[#fbfbfb] placeholder-neutral-500 lowercase"
              />
            </div>

            <ActionButton
              label="Submit"
              variant="light"
              iconSrc={ASSETS.subscribe.arrowRight}
              iconRotation="rotate-90"
              hoverTranslate="x"
            />
          </motion.form>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col gap-4"
          >
            <p className="font-sans font-medium text-lg md:text-2xl text-neutral-400">
              Follow us on social media
            </p>
            <div className="flex gap-5 items-center">
              {socialLinks.map((soc) => (
                <a
                  key={soc.name}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="w-[50px] h-[50px] md:w-[60px] md:h-[60px] bg-[#1a191d] rounded-full flex items-center justify-center p-3.5 hover:bg-neutral-800 transition-colors duration-300"
                  aria-label={soc.name}
                >
                  <img
                    src={soc.icon}
                    alt={soc.name}
                    className="w-full h-full object-contain invert-0"
                  />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
