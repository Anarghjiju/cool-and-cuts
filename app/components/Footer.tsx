"use client";

export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] text-white pt-12 md:pt-16 pb-10">
      <div className="container-custom grid md:grid-cols-4 gap-12">
        {/* BRAND */}
        <div>
          <h3 className="heading text-2xl mb-4">COOL & CUTS</h3>
          <p className="text-gray-400 leading-relaxed max-w-xs">
            Premium grooming studio delivering precision haircuts, beard
            styling, and a confident modern look.
          </p>
        </div>

        {/* QUICK LINKS (HIDDEN ON MOBILE) */}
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
            <li>Mon - Fri : 10:00 AM — 9:00 PM</li>
            <li>Saturday : 9:30 AM — 9:30 PM</li>
            <li>Sunday : 10:00 AM — 7:00 PM</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h4 className="tracking-widest text-sm mb-4 text-gray-300">
            CONTACT
          </h4>

          <ul className="space-y-3 text-gray-400">
            <li>📞 +91 98765 43210</li>
            <li>📍 Kochi, Kerala</li>
            <li>✉️ coolandcuts@gmail.com</li>
          </ul>

          <a
            href="#"
            className="
              inline-block mt-6 border border-[#c9a46c]
              px-6 py-2 tracking-widest text-sm
              hover:bg-[#c9a46c] hover:text-black
              transition duration-300
            "
          >
            INSTAGRAM
          </a>
        </div>
      </div>
    </footer>
  );
}
