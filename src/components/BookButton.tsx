"use client";

import { siteConfig } from "@/config/site";
import { useBooking } from "./BookingProvider";

type BookButtonProps = {
  label?: string;
  className?: string;
  size?: "default" | "large";
  service?: "cut" | "color" | "consultation";
  variant?: "primary" | "secondary";
  scrollToBook?: boolean;
};

export default function BookButton({
  label,
  className = "",
  size = "default",
  service,
  variant = "primary",
  scrollToBook = false,
}: BookButtonProps) {
  const { openBooking } = useBooking();

  const sizeClasses =
    size === "large" ? "px-8 py-4 text-base" : "px-7 py-3.5 text-sm";

  const variantClasses =
    variant === "primary"
      ? "bg-accent text-white shadow-sm hover:bg-accent/90"
      : "border border-border bg-background text-text hover:border-accent hover:text-accent";

  const classes = `inline-flex items-center justify-center rounded-full font-semibold transition ${sizeClasses} ${variantClasses} ${className}`;

  if (scrollToBook) {
    return (
      <a href="#book" className={classes}>
        {label ?? siteConfig.bookingLabel}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openBooking(service)}
      className={classes}
    >
      {label ?? siteConfig.bookingLabel}
    </button>
  );
}
