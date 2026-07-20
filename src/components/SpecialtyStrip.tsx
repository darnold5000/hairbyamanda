import { siteConfig } from "@/config/site";

export default function SpecialtyStrip() {
  return (
    <section className="border-y border-border bg-accent-soft/30 py-5">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <ul className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {siteConfig.specialties.map((specialty) => (
            <li
              key={specialty}
              className="shrink-0 rounded-full border border-border/70 bg-surface px-5 py-2.5 text-center text-sm font-semibold text-text sm:shrink"
            >
              {specialty}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
