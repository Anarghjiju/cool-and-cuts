"use client";

import { X } from "lucide-react";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export default function BookingModal({ open, onClose }: BookingModalProps) {
  const chairs = ["Chair 1", "Chair 2", "Chair 3", "Chair 4"];

  const handleBooking = (chair: string) => {
    const message = encodeURIComponent(
      `Hi, welcome! I would like to book a service for ${chair}. Please let me know the available time.`,
    );

    window.open(`https://wa.me/971523744174?text=${message}`, "_blank");

    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl p-8 w-full max-w-md shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="heading text-3xl">Select Chair</h2>

          <button onClick={onClose} className="text-gray-500 hover:text-black">
            <X size={24} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {chairs.map((chair) => (
            <button
              key={chair}
              onClick={() => handleBooking(chair)}
              className="
                border border-black
                py-4
                text-sm
                tracking-widest
                transition-all
                duration-300
                hover:bg-black
                hover:text-white
              "
            >
              {chair}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
