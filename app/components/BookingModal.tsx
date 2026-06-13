"use client";

import { X } from "lucide-react";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

export default function BookingModal({ open, onClose }: BookingModalProps) {
  const chairs = [
    {
      chair: "CHAIR 1",
      barber: "Rajeev",
      displayPhone: "050 357 0789",
      whatsapp: "971503570789",
    },
    {
      chair: "CHAIR 2",
      barber: "Salman",
      displayPhone: "056 699 1472",
      whatsapp: "971566991472",
    },
    {
      chair: "CHAIR 3",
      barber: "Ganesh",
      displayPhone: "052 374 4174",
      whatsapp: "971523744174",
    },
    {
      chair: "CHAIR 4",
      barber: "Shuaib",
      displayPhone: "050 371 7123",
      whatsapp: "971503717123",
    },
  ];

  const handleBooking = (chair: string, barber: string, whatsapp: string) => {
    const message = encodeURIComponent(
      `Hi ${barber}, I would like to book a service for ${chair}. Please let me know the available time.`,
    );

    window.open(`https://wa.me/${whatsapp}?text=${message}`, "_blank");

    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-100 bg-black/50 backdrop-blur-sm flex items-center justify-center px-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl p-8 w-full max-w-lg shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="heading text-3xl">Select Your Chair</h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black transition"
          >
            <X size={24} />
          </button>
        </div>

        {/* Chair Cards */}
        <div className="grid grid-cols-2 gap-4">
          {chairs.map((item) => (
            <button
              key={item.chair}
              onClick={() =>
                handleBooking(item.chair, item.barber, item.whatsapp)
              }
              className="
                border border-black
                p-5
                text-center
                transition-all
                duration-300
                hover:bg-black
                hover:text-white
                group
              "
            >
              <div className="tracking-[0.2em] text-xs font-medium mb-3">
                {item.chair}
              </div>

              <div className="text-lg font-medium mb-2">{item.barber}</div>

              <div className="text-xs opacity-70 group-hover:opacity-100">
                {item.displayPhone}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
