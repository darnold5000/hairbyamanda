export type GalleryImage = {
  src: string;
  alt: string;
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

  bio: [
    "With more than eleven years behind the chair, I specialize in creating beautiful, dimensional hair that still feels like you — from soft blondes and lived-in color to rich brunettes and beaded weft extensions.",
    "Every appointment is personalized around your texture, lifestyle, and maintenance preferences. My goal is to help you leave the salon feeling confident, polished, and genuinely like yourself.",
  ] as const,

  galleryImages: [
    {
      src: "/images/gallery/portfolio-1.png",
      alt: "Before and after: auburn length transformation with honey-blonde balayage",
    },
    {
      src: "/images/gallery/portfolio-2.png",
      alt: "Before and after: men's fade haircut and beard grooming",
    },
    {
      src: "/images/gallery/portfolio-3.png",
      alt: "Before and after: brunette to dimensional blonde balayage with curls",
    },
    {
      src: "/images/gallery/portfolio-4.png",
      alt: "Before and after: dark hair to shoulder-length lob with warm highlights",
    },
    {
      src: "/images/gallery/portfolio-5.png",
      alt: "Before and after: waist-length hair to chin-length bob",
    },
    {
      src: "/images/gallery/portfolio-6.png",
      alt: "Before and after: long blonde hair to textured chin-length bob",
    },
  ] satisfies GalleryImage[],

  themeColor: "#9a8578",
  backgroundColor: "#faf6f0",

  developer: {
    name: "Signal Works",
    url: "https://hiresignalworks.com",
  },
} as const;
