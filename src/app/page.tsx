import AboutSection from "@/components/AboutSection";
import BookSection from "@/components/BookSection";
import Hero from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import PortfolioSection from "@/components/PortfolioSection";
import ServicesSection from "@/components/ServicesSection";
import SpecialtyStrip from "@/components/SpecialtyStrip";
import { localBusinessSchema, personSchema } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <JsonLd data={[personSchema(), localBusinessSchema()]} />
      <main>
        <Hero />
        <SpecialtyStrip />
        <ServicesSection />
        <AboutSection />
        <PortfolioSection />
        <BookSection />
      </main>
    </>
  );
}
