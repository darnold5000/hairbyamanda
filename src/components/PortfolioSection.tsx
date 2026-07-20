import Image from "next/image";
import { siteConfig } from "@/config/site";
import SectionHeading from "./SectionHeading";

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          title="Portfolio"
          description="A selection of color, cuts, and styling transformations."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {siteConfig.galleryImages.map((image) => (
            <div
              key={image.src}
              className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-background shadow-sm"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
