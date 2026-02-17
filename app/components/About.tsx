"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="bg-white py-24 md:py-32">
      <div className="container-custom grid md:grid-cols-2 gap-16 lg:gap-24 items-center md:items-start">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center md:text-left mx-auto md:mx-0"
        >
          {/* Heading */}
          <h2 className="heading text-5xl md:text-6xl mb-10">ABOUT</h2>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed max-w-md mx-auto md:mx-0">
            At Cool & Cuts, we focus on clean technique, attention to detail,
            and a comfortable grooming experience. Every visit is designed to
            help you leave confident, refreshed, and looking your best.
          </p>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full h-[420px] md:h-[520px] lg:h-[620px]"
        >
          <Image
            src="/images/about.jpg"
            alt="Barber Tools"
            fill
            className="object-cover rounded-xl"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>
      </div>
    </section>
  );
}
