"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface HeroProps {
  openBookingModal: () => void;
}

export default function Hero({ openBookingModal }: HeroProps) {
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

      {/* Desktop gradient */}
      <div className="hidden md:block absolute inset-0 bg-linear-to-r from-white/80 via-white/40 to-transparent" />

      {/* Mobile overlay */}
      <div className="md:hidden absolute inset-0 bg-white/60" />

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
            <h1 className="heading text-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
              More than a haircut —
              <br className="hidden md:block" />a signature look.
            </h1>

            <p className="text-gray-700 text-base sm:text-lg md:text-xl mb-8">
              Crafted grooming for modern men.
            </p>

            <div className="flex justify-center md:justify-start">
              <button
                onClick={openBookingModal}
                className="inline-block border border-black px-8 py-3 tracking-widest text-sm hover:bg-black hover:text-white transition duration-300"
              >
                BOOK APPOINTMENT
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
