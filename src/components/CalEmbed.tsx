"use client";

import Cal from "@calcom/embed-react";

interface CalEmbedProps {
  calLink: string;
  className?: string;
}

export function CalEmbed({ calLink, className = "" }: CalEmbedProps) {
  return (
    <div className={`min-h-[min(700px,70vh)] w-full overflow-hidden rounded-xl ${className}`}>
      <Cal
        calLink={calLink}
        calOrigin="https://app.cal.com"
        config={{ layout: "month_view" }}
        style={{ width: "100%", height: "100%", minHeight: "650px", overflow: "auto" }}
      />
    </div>
  );
}
