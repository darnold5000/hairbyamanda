import Link from "next/link";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: `Privacy Policy | ${siteConfig.brandName}`,
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16 sm:px-6">
      <Link href="/" className="text-sm font-medium text-accent hover:underline">
        ← Back to home
      </Link>
      <h1 className="mt-6 font-serif text-4xl font-medium text-text">Privacy Policy</h1>
      <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted">
        <p>
          {siteConfig.brandName} respects your privacy. When you book an appointment through this
          website, your information is collected and processed by Cal.com in accordance with their
          privacy policy.
        </p>
        <p>
          This website does not use a database or account system. We do not sell your personal
          information.
        </p>
        <p>
          For questions about your booking or personal data, please contact {siteConfig.name}{" "}
          directly through the booking confirmation or salon contact information.
        </p>
        <p className="text-xs text-muted/80">Last updated: July 2026</p>
      </div>
    </main>
  );
}
