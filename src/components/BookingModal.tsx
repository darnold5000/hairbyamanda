"use client";

import { X } from "lucide-react";
import { useEffect } from "react";
import { siteConfig } from "@/config/site";
import { bookingLabels, bookingLinks, bookingUrls } from "@/lib/booking";
import { CalEmbed } from "./CalEmbed";
import { useBooking } from "./BookingProvider";

export default function BookingModal() {
  const { activeService, isOpen, closeBooking } = useBooking();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBooking();
    };

    if (isOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (!isOpen) {
        document.body.style.overflow = "";
      }
    };
  }, [isOpen, closeBooking]);

  if (!isOpen || !activeService) return null;

  const calLink = bookingLinks[activeService];
  const serviceLabel = bookingLabels[activeService];
  const bookingUrl = bookingUrls[activeService];

  return (
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-text/40 backdrop-blur-sm"
        onClick={closeBooking}
        aria-label="Close booking"
      />

      <div className="relative z-10 flex h-[100dvh] w-full max-w-3xl flex-col overflow-hidden bg-surface shadow-2xl sm:h-auto sm:max-h-[90vh] sm:rounded-2xl">
        <header className="flex shrink-0 items-center justify-between border-b border-border px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Book with {siteConfig.name}
            </p>
            <h2 id="booking-modal-title" className="font-serif text-2xl font-medium text-text">
              {serviceLabel}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            className="rounded-full border border-border p-2 text-muted transition hover:border-accent hover:text-text"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-6">
          <CalEmbed key={calLink} calLink={calLink} />
          <p className="mt-4 text-center text-sm text-muted">
            Having trouble?{" "}
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent hover:underline"
            >
              Open booking page
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
