"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Gallery() {
  const images = [
    "/images/gallery/g1.jpg",
    "/images/gallery/g2.jpg",
    "/images/gallery/g3.jpg",
    "/images/gallery/g4.jpg",
    "/images/gallery/g5.jpg",
  ];

  /* ---------------- MOBILE CAROUSEL ---------------- */
  const [current, setCurrent] = useState(2);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  /* ---------------- DESKTOP CURVE ---------------- */
  const transforms = [
    "rotateY(35deg) scale(0.82)",
    "rotateY(18deg) scale(0.9)",
    "rotateY(0deg) scale(1)",
    "rotateY(-18deg) scale(0.9)",
    "rotateY(-35deg) scale(0.82)",
  ];

  return (
    <section id="gallery" className="py-24 bg-white overflow-hidden">
      <div className="container-custom">
        {/* HEADING */}
        <div className="text-center mb-20">
          <h2 className="heading text-5xl md:text-6xl tracking-[0.2em] mb-4">
            OUR WORK
          </h2>

          <p className="text-gray-500 max-w-xl mx-auto mb-8">
            Every haircut is crafted with precision, detail, and a style that
            fits your personality.
          </p>

          <button className="border border-black px-5 py-2 tracking-widest text-sm hover:bg-black hover:text-white transition duration-300">
            View More
          </button>
        </div>

        {/* ================= MOBILE CAROUSEL ================= */}
        <div className="md:hidden">
          {/* IMAGE AREA */}
          <div className="relative h-[420px] flex items-center justify-center overflow-hidden">
            {images.map((src, index) => {
              const position = index - current;

              let style = "opacity-0 scale-75 translate-x-0 z-0";

              if (position === 0)
                style = "opacity-100 scale-100 translate-x-0 z-30";
              else if (position === -1 || position === images.length - 1)
                style = "-translate-x-[55%] scale-90 opacity-50 z-20";
              else if (position === 1 || position === -(images.length - 1))
                style = "translate-x-[55%] scale-90 opacity-50 z-20";

              return (
                <div
                  key={index}
                  className={`absolute transition-all duration-500 ease-out w-[240px] h-[360px] ${style}`}
                >
                  <Image
                    src={src}
                    alt={`Gallery ${index}`}
                    fill
                    sizes="80vw"
                    className="object-cover rounded-xl shadow-xl pointer-events-none select-none"
                  />
                </div>
              );
            })}
          </div>

          {/* -------- NEW PREMIUM CONTROLS -------- */}
          <div className="flex justify-center items-center gap-10 mt-8">
            {/* LEFT BUTTON */}
            <button
              onClick={prevSlide}
              className="
                w-12 h-12
                rounded-full
                border border-black
                flex items-center justify-center
                bg-white
                transition-all duration-300
                hover:bg-black
                group
              "
            >
              <ChevronLeft
                size={22}
                className="text-black transition-colors duration-300 group-hover:text-white"
              />
            </button>

            {/* RIGHT BUTTON */}
            <button
              onClick={nextSlide}
              className="
                w-12 h-12
                rounded-full
                border border-black
                flex items-center justify-center
                bg-white
                transition-all duration-300
                hover:bg-black
                group
              "
            >
              <ChevronRight
                size={22}
                className="text-black transition-colors duration-300 group-hover:text-white"
              />
            </button>
          </div>
        </div>

        {/* ================= DESKTOP CURVED VIEW ================= */}
        <div className="hidden md:flex justify-center items-center perspective-[1800px] py-10">
          <div className="flex gap-10 items-center">
            {images.map((src, index) => (
              <div
                key={index}
                className="relative w-[240px] h-[380px]"
                style={{
                  transform: transforms[index],
                  transformStyle: "preserve-3d",
                }}
              >
                <Image
                  src={src}
                  alt={`Gallery ${index}`}
                  fill
                  sizes="20vw"
                  className="object-cover rounded-lg shadow-lg pointer-events-none select-none"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
