"use client";

interface CalEmbedProps {
  calLink: string;
  className?: string;
}

export function CalEmbed({ calLink, className = "" }: CalEmbedProps) {
  const embedUrl = `https://cal.com/${calLink}/embed`;

  return (
    <iframe
      title="Book appointment"
      src={embedUrl}
      className={`h-[min(700px,70vh)] w-full rounded-xl border-0 bg-surface ${className}`}
      allow="payment *"
    />
  );
}
