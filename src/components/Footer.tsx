import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-text px-5 py-10 text-center text-sm text-white/70 sm:px-6">
      <p className="font-serif text-lg text-white/90">{siteConfig.brandName}</p>
      <nav className="mt-4 flex flex-wrap items-center justify-center gap-4 text-white/55">
        <a href="/privacy" className="transition hover:text-white/80">
          Privacy
        </a>
        <span aria-hidden>·</span>
        <a href="/terms" className="transition hover:text-white/80">
          Terms
        </a>
      </nav>
      <p className="mt-6 text-white/45">© 2026 {siteConfig.brandName}</p>
      <p className="mt-2 text-white/45">
        Website by{" "}
        <a
          href={siteConfig.developer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white/60 underline decoration-white/20 underline-offset-2 transition hover:text-accent-soft hover:decoration-accent-soft"
        >
          {siteConfig.developer.name}
        </a>
      </p>
    </footer>
  );
}
