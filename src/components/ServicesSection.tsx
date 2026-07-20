import { Clock } from "lucide-react";
import { services } from "@/lib/booking";
import BookButton from "./BookButton";
import SectionHeading from "./SectionHeading";

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <SectionHeading
          title="Services created around you"
          description="Choose the appointment that best fits what you are looking for. Not sure where to begin? Start with a consultation."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="relative flex flex-col rounded-3xl border border-border bg-surface p-6 shadow-sm transition hover:shadow-md sm:p-8"
            >
              {service.badge && (
                <span className="absolute right-5 top-5 rounded-full bg-blush px-3 py-1 text-xs font-semibold text-text">
                  {service.badge}
                </span>
              )}

              <h3 className="font-serif text-2xl font-medium text-text">{service.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden />
                {service.duration}
              </p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{service.description}</p>

              {service.note && (
                <p className="mt-4 text-xs leading-relaxed text-muted/90">{service.note}</p>
              )}

              <div className="mt-6">
                <BookButton
                  label={service.cta}
                  service={service.id}
                  className="w-full"
                  size="large"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
