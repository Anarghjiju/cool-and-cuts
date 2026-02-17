"use client";

import { useEffect, useState } from "react";

export default function ScrollBeam() {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress = scrollTop / docHeight;
      setHeight(progress * 100);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed left-10 top-0 h-screen z-50 pointer-events-none">
      {/* faint track */}
      <div className="absolute left-0 top-0 w-[1px] h-full bg-black/10" />

      {/* moving beam */}
      <div
        className="absolute left-0 top-0 w-[2px] bg-black transition-all duration-150 ease-out"
        style={{ height: `${height}%` }}
      />
    </div>
  );
}
