"use client";

import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Services from "./components/Services";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";

export default function Home() {
  const [showBookingModal, setShowBookingModal] = useState(false);

  return (
    <main>
      <Navbar openBookingModal={() => setShowBookingModal(true)} />

      <Hero openBookingModal={() => setShowBookingModal(true)} />

      <Stats />
      <Services />
      <About />
      <Gallery />
      <Footer />

      <BookingModal
        open={showBookingModal}
        onClose={() => setShowBookingModal(false)}
      />
    </main>
  );
}
