import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: `Terms of Use | ${siteConfig.brandName}`,
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16 sm:px-6">
      <Link href="/" className="text-sm font-medium text-accent hover:underline">
        ← Back to home
      </Link>
      <h1 className="mt-6 font-serif text-4xl font-medium text-text">Terms of Use</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted">
        <p>
          By using {siteConfig.brandName}, you agree to use this website for lawful purposes and to
          provide accurate information when booking appointments.
        </p>
        <p>
          Appointment availability, pricing, and service details are managed by {siteConfig.name}{" "}
          through Cal.com. Cancellation and rescheduling policies are communicated at the time of
          booking.
        </p>
        <p>
          Portfolio images are for illustrative purposes. Individual results may vary based on hair
          type, history, and service selected.
        </p>
        <p className="text-xs text-muted/80">Last updated: July 2026</p>
      </div>
    </main>
  );
}
