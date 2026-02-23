"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  // WhatsApp booking link
  const whatsappLink =
    "https://wa.me/971523744174?text=Hi%2C%20welcome!%20I%20would%20like%20to%20book%20a%20service.%20Please%20let%20me%20know%20available%20time.";

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero11.jpg"
        alt="Cool & Cuts Barbershop"
        fill
        priority
        sizes="100vw"
        quality={100}
        className="object-cover object-right md:object-center"
      />

      {/* Desktop gradient (luxury look) */}
      <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-white/80 via-white/40 to-transparent" />

      {/* Mobile readability overlay */}
      <div className="md:hidden absolute inset-0 bg-white/60" />

      {/* Content wrapper */}
      <div className="relative z-10 h-screen flex items-center">
        <div className="container-custom w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="
              max-w-xl
              text-center
              md:text-left
              mx-auto
              md:mx-0
            "
          >
            {/* Heading */}
            <h1 className="heading text-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
              More than a haircut —
              <br className="hidden md:block" />a signature look.
            </h1>

            {/* Subtext */}
            <p className="text-gray-700 text-base sm:text-lg md:text-xl mb-8">
              Crafted grooming for modern men.
            </p>

            {/* BOOK BUTTON (WhatsApp) */}
            <div className="flex justify-center md:justify-start">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-black px-8 py-3 tracking-widest text-sm hover:bg-black hover:text-white transition duration-300"
              >
                BOOK APPOINTMENT
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
