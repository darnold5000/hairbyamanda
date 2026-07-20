import { siteConfig } from "@/config/site";

export default function AnnouncementBar() {
  if (!siteConfig.announcement.enabled) return null;

  return (
    <div className="bg-text px-4 py-2.5 text-center text-xs font-medium tracking-wide text-white/90 sm:text-sm">
      {siteConfig.announcement.message}
    </div>
  );
}
