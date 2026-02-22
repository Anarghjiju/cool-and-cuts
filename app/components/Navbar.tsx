"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // WhatsApp link
  const whatsappLink =
    "https://wa.me/971523744174?text=Hi%2C%20welcome!%20I%20would%20like%20to%20book%20a%20service.%20Please%20let%20me%20know%20available%20time.";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/60 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Left Menu */}
        <nav className="hidden md:flex gap-8 text-sm tracking-wide">
          <Link href="#" className="hover:opacity-60 transition">
            Home
          </Link>
          <Link href="#services" className="hover:opacity-60 transition">
            Services
          </Link>
          <Link href="#about" className="hover:opacity-60 transition">
            About
          </Link>
        </nav>

        {/* Center Logo */}
        <div className="text-center">
          <h1 className="font-serif text-2xl md:text-3xl tracking-[0.2em] text-black">
            COOL & CUTS
          </h1>
          <p className="text-[10px] tracking-[0.4em] uppercase opacity-70">
            Premium Grooming Studio
          </p>
        </div>

        {/* Right Menu */}
        <nav className="hidden md:flex gap-8 text-sm tracking-wide items-center">
          <Link href="#gallery" className="hover:opacity-60 transition">
            Gallery
          </Link>
          <Link href="#contact" className="hover:opacity-60 transition">
            Contact
          </Link>

          {/* WHATSAPP BOOK BUTTON */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-black px-4 py-2 text-xs tracking-widest hover:bg-black hover:text-white transition duration-300"
          >
            BOOK NOW
          </a>
        </nav>

        {/* Mobile Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-divider">
          <div className="flex flex-col items-center gap-6 py-8 text-sm tracking-wider">
            <Link href="#" onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link href="#services" onClick={() => setOpen(false)}>
              Services
            </Link>
            <Link href="#about" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link href="#gallery" onClick={() => setOpen(false)}>
              Gallery
            </Link>
            <Link href="#contact" onClick={() => setOpen(false)}>
              Contact
            </Link>

            {/* MOBILE WHATSAPP BUTTON */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="border border-black px-5 py-2 hover:bg-black hover:text-white transition"
            >
              Book Appointment
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
