"use client";

import React from "react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] text-white pt-12 md:pt-16 pb-10">
      {" "}
      <div className="container-custom grid md:grid-cols-4 gap-12">
        {/* BRAND */}
        <div>
          <h3 className="heading text-2xl mb-4">COOL & CUTS</h3>
          <p className="text-gray-400 leading-relaxed max-w-xs">
            Premium grooming studio delivering precision haircuts, beard
            styling, and a confident modern look.
          </p>
        </div>

        {/* QUICK LINKS (DESKTOP ONLY) */}
        <div className="hidden md:block">
          <h4 className="tracking-widest text-sm mb-4 text-gray-300">
            QUICK LINKS
          </h4>

          <ul className="space-y-2 text-gray-400">
            <li>
              <a href="#home" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white">
                Services
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white">
                About
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-white">
                Gallery
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* OPENING HOURS */}
        <div>
          <h4 className="tracking-widest text-sm mb-4 text-gray-300">
            OPENING HOURS
          </h4>

          <ul className="space-y-2 text-gray-400">
            <li>Open 7 Days</li>
            <li>07:30 AM — 11:30 PM</li>
          </ul>
        </div>

        {/* CONTACT + MAP */}
        <div>
          <h4 className="tracking-widest text-sm mb-4 text-gray-300">
            CONTACT
          </h4>

          <ul className="space-y-3 text-gray-400">
            <li>👤 Ganesh</li>

            <li>
              📞{" "}
              <a
                href="tel:+971523744174"
                className="hover:text-white transition"
              >
                +971 52 374 4174
              </a>
            </li>

            <li>
              📍 Near Al Fakhr St - Al Zahiyah - E13 <br />
              Abu Dhabi - United Arab Emirates
            </li>
          </ul>

          {/* MAP PREVIEW CARD */}
          <a
            href="https://maps.app.goo.gl/hPwHGNJy1RJr694J8"
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-6 group"
          >
            <div className="relative w-full h-40 rounded-lg overflow-hidden border border-white/10">
              <Image
                src="/images/map.jpg"
                alt="Cool & Cuts salon location"
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition" />

              {/* label */}
              <div className="absolute bottom-3 left-3 text-xs tracking-wide text-white">
                Tap to open in Google Maps →
              </div>
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}
