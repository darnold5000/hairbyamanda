import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { siteConfig } from "@/config/site";
import AnnouncementBar from "@/components/AnnouncementBar";
import { BookingProvider } from "@/components/BookingProvider";
import BookingModal from "@/components/BookingModal";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import StickyBookButton from "@/components/StickyBookButton";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Hair by Amanda | Indiana Hairstylist",
  description:
    "Book effortless color, lived-in blondes, dimensional brunettes, and beaded weft extensions with Amanda — hairstylist in Indiana.",
  keywords: [
    "Indiana hair stylist",
    "hairstylist Indiana",
    "lived-in color Indiana",
    "blonde specialist Indiana",
    "beaded weft extensions",
    "book with Amanda",
  ],
  openGraph: {
    title: "Hair by Amanda | Indiana Hairstylist",
    description:
      "Effortless color, thoughtfully created for you. Book cuts, color, and consultations with Amanda.",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    locale: "en_US",
    type: "website",
    images: [{ url: siteConfig.heroImage, alt: `Hair by ${siteConfig.name}` }],
  },
  appleWebApp: {
    capable: true,
    title: siteConfig.shortName,
    statusBarStyle: "default",
  },
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorant.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-background pb-20 antialiased lg:pb-0">
        <BookingProvider>
          <AnnouncementBar />
          <Header />
          {children}
          <Footer />
          <StickyBookButton />
          <BookingModal />
        </BookingProvider>
      </body>
    </html>
  );
}
