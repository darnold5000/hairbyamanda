import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/site";
import BookButton from "./BookButton";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">
        <div className="order-2 animate-fade-in-up lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {siteConfig.eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-5xl font-medium leading-none text-text sm:text-6xl lg:text-7xl">
            {siteConfig.name}
          </h1>
          <p className="mt-2 font-serif text-2xl text-muted sm:text-3xl">{siteConfig.title}</p>
          <p className="mt-6 max-w-lg font-serif text-2xl leading-snug text-text sm:text-3xl">
            {siteConfig.headline}
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
            {siteConfig.specialtyStatement}
          </p>

          <div className="mt-6 space-y-4 max-w-lg text-base leading-relaxed text-muted">
            {siteConfig.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 border-t border-border pt-5">
            <p className="text-sm text-muted">
              {siteConfig.title} · {siteConfig.location.label}
            </p>
          </div>

          <div className="mt-8">
            <BookButton size="large" label="Book an Appointment" scrollToBook />
          </div>
        </div>

        <div className="relative order-1 lg:order-2">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-accent-soft/40 shadow-lg">
            <Image
              src={siteConfig.heroImage}
              alt={`${siteConfig.name}, hairstylist in ${siteConfig.location.label}`}
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 400px"
            />
          </div>

          <ul className="absolute -bottom-4 left-4 right-4 flex flex-wrap justify-center gap-2 sm:left-auto sm:right-6 sm:justify-end">
            {siteConfig.heroBadges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-border/80 bg-surface/95 px-3.5 py-1.5 text-xs font-semibold text-text shadow-sm backdrop-blur-sm"
              >
                {badge}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <a
        href="#services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted lg:flex"
        aria-label="Scroll to services"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-scroll-hint" />
      </a>
    </section>
  );
}
