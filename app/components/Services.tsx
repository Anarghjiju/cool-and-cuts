"use client";

import { motion } from "framer-motion";

export default function Services() {
  const services = [
    "Classic Haircut",
    "Beard Sculpting",
    "Haircut & Beard Combo",
    "Traditional Razor Shave",
    "Hair Styling",
    "Hair Coloring",
    "Kids Haircut",
    "Relaxing Head Massage",
  ];

  return (
    <section id="services" className="bg-soft py-24 md:py-32">
      <div className="container-custom grid md:grid-cols-2 gap-16 items-start">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="
            text-center md:text-left
            mx-auto md:mx-0
            max-w-lg
            md:pt-16 lg:pt-4
          "
        >
          {/* Small Title */}
          <p className="heading text-6xl md:text-6xl tracking-wide mb-10 md:mb-12">
            Our Services
          </p>

          {/* Main Heading */}
          <h2 className="heading text-3xl md:text-5xl leading-tight mb-10 md:mb-12">
            Professional Grooming
            <br />
            Tailored For You
          </h2>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed text-base md:text-lg">
            At Cool & Cuts, we combine precision techniques with modern styling
            to create a look that complements your personality. Every service is
            performed with attention to detail, ensuring comfort, cleanliness,
            and a confident finish.
          </p>
        </motion.div>

        {/* RIGHT SERVICE LIST */}
        <div className="space-y-3">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden border-b border-divider py-5 cursor-pointer"
            >
              {/* Hover Background */}
              <span className="absolute inset-0 w-0 bg-black transition-all duration-500 ease-out group-hover:w-full"></span>

              {/* Content */}
              <div className="relative z-10 flex items-center justify-between px-2">
                <h3 className="font-serif text-xl md:text-2xl transition-colors duration-300 group-hover:text-white">
                  {service}
                </h3>

                <span className="text-gray-400 transition-colors duration-300 group-hover:text-white">
                  •
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
