import { siteConfig } from "@/config/site";
import BookButton from "./BookButton";
import SectionHeading from "./SectionHeading";

export default function BookSection() {
  return (
    <section id="book" className="scroll-mt-20 border-t border-border bg-accent-soft/25 py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-6">
        <SectionHeading
          title="Ready to book?"
          description="Choose the appointment that fits your goals. Your booking opens right here — no need to leave the site."
        />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <BookButton size="large" label="Book an Appointment" />
          <BookButton
            size="large"
            label="Start with a Consultation"
            service="consultation"
            variant="secondary"
          />
        </div>
        <p className="mt-6 text-sm text-muted">
          Serving clients in {siteConfig.location.label} at {siteConfig.salonName}.
        </p>
      </div>
    </section>
  );
}
