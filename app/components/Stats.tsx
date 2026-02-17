"use client";

import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    { number: "2000+", label: "Customers Served" },
    { number: "5+", label: "Professional Barbers" },
    { number: "2019", label: "Established" },
  ];

  return (
    <section className="bg-white border-divider">
      <div className="container-custom py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 text-center gap-12 md:gap-0">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              {/* Number */}
              <h2 className="font-serif text-5xl md:text-6xl mb-3">
                {item.number}
              </h2>

              {/* Label */}
              <p className="uppercase tracking-[0.25em] text-sm text-gray-600">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
