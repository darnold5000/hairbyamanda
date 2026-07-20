export type BookingService = "cut" | "color" | "consultation";

export const bookingLinks: Record<BookingService, string> = {
  cut: "darnold/cut",
  color: "darnold/color",
  consultation: "darnold/consultation",
};

export const bookingUrls: Record<BookingService, string> = {
  cut: "https://cal.com/darnold/cut",
  color: "https://cal.com/darnold/color",
  consultation: "https://cal.com/darnold/consultation",
};

export const bookingLabels: Record<BookingService, string> = {
  cut: "Haircut",
  color: "Custom Color",
  consultation: "Consultation",
};

export type ServiceCard = {
  id: BookingService;
  title: string;
  duration: string;
  description: string;
  cta: string;
  badge?: string;
  note?: string;
};

export const services: ServiceCard[] = [
  {
    id: "cut",
    title: "Haircut",
    duration: "Approximately 45 minutes",
    description:
      "A personalized haircut designed around your texture, lifestyle, and desired finish.",
    cta: "Book a Cut",
  },
  {
    id: "color",
    title: "Custom Color",
    duration: "Approximately 90 minutes",
    description:
      "Dimensional blonding, lived-in color, lighter brunettes, and personalized color services.",
    cta: "Book Color",
    note: "New color clients may be asked to complete a consultation first.",
  },
  {
    id: "consultation",
    title: "Consultation",
    duration: "Approximately 30 minutes",
    description:
      "Let's discuss your hair history, goals, maintenance preferences, and the best path forward.",
    cta: "Book a Consultation",
    badge: "Best for new clients",
  },
];
