import Image from "next/image";
import { siteConfig } from "@/config/site";
import SectionHeading from "./SectionHeading";

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border bg-surface py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-accent-soft/40">
          <Image
            src={siteConfig.aboutImage}
            alt={`${siteConfig.name}, ${siteConfig.title}`}
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <SectionHeading
            title={`Meet ${siteConfig.name}`}
            className="text-left [&_p]:mx-0"
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            {siteConfig.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 border-t border-border pt-6">
            <p className="font-serif text-xl font-medium text-text">{siteConfig.name}</p>
            <p className="mt-1 text-sm text-muted">{siteConfig.title}</p>
            <p className="mt-1 text-sm text-muted">{siteConfig.location.label}</p>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-accent">
              {siteConfig.eyebrow}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
