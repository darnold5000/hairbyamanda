"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BookingService } from "@/lib/booking";

type BookingContextValue = {
  activeService: BookingService | null;
  isOpen: boolean;
  openBooking: (service?: BookingService) => void;
  closeBooking: () => void;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [activeService, setActiveService] = useState<BookingService | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openBooking = useCallback((service?: BookingService) => {
    setActiveService(service ?? "consultation");
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = "";
  }, []);

  const value = useMemo(
    () => ({ activeService, isOpen, openBooking, closeBooking }),
    [activeService, isOpen, openBooking, closeBooking],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within BookingProvider");
  }
  return context;
}
