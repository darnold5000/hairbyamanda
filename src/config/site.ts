export type GalleryImage = {
  src: string;
  alt: string;
  placeholder?: boolean;
};

export const siteConfig = {
  name: "Amanda",
  title: "Hairstylist",
  brandName: "Hair by Amanda",
  shortName: "Amanda Hair",
  wordmark: "AMANDA",

  eyebrow: "11+ YEARS BEHIND THE CHAIR",
  headline: "Effortless color, thoughtfully created for you.",
  specialtyStatement:
    "Specializing in blondes, lived-in color, dimensional brunettes, and beaded weft extensions.",

  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hairbyamanda.com",

  announcement: {
    enabled: true,
    message: "Now welcoming new clients in Indiana",
  },

  specialties: [
    "Blondes",
    "Lived-In Color",
    "Dimensional Brunettes",
    "Beaded Weft Extensions",
  ] as const,

  heroBadges: ["Blondes", "Lived-in Color", "Extensions"] as const,

  salonName: "Bloom Studio Salon",
  location: {
    city: "Avon",
    state: "IN",
    label: "Indiana",
    street: "192 N Avon Ave. suite 370",
    zip: "46123",
    full: "192 N Avon Ave. suite 370, Avon, IN 46123",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=192+N+Avon+Ave+suite+370+Avon+IN+46123",
    parkingNote:
      "Located inside Bloom Studio Salon. Suite 370 — free parking available in the lot.",
  },

  bookingLabel: "Book with Amanda",
  bookNowLabel: "Book Now",

  phone: "",
  phoneHref: "",
  email: "",
  instagram: "",

  heroImage: "/images/amanda.jpg",
  aboutImage: "/images/amanda.jpg",

  bio: [
    "With more than eleven years behind the chair, I specialize in creating beautiful, dimensional hair that still feels like you — from soft blondes and lived-in color to rich brunettes and beaded weft extensions.",
    "Every appointment is personalized around your texture, lifestyle, and maintenance preferences. My goal is to help you leave the salon feeling confident, polished, and genuinely like yourself.",
  ] as const,

  galleryImages: [
    { src: "/images/gallery/gallery-1.jpg", alt: "Dimensional blonde color" },
    { src: "/images/gallery/gallery-2.jpg", alt: "Lived-in brunette styling" },
    { src: "/images/gallery/gallery-3.jpg", alt: "Soft blonde highlights" },
    { src: "/images/gallery/hair-color.jpg", alt: "Custom color work" },
    { src: "/images/gallery/salon-lifestyle.jpg", alt: "Precision cut and style" },
    { src: "/images/gallery/treatment.jpg", alt: "Hair treatment and finish" },
  ] satisfies GalleryImage[],

  themeColor: "#9a8578",
  backgroundColor: "#faf6f0",

  developer: {
    name: "Signal Works",
    url: "https://hiresignalworks.com",
  },
} as const;
