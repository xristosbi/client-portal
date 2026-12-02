"use client";

import { cn } from "@/lib/utils";
import { useSeasonal } from "./seasonal-provider";

/**
 * Small tilted Santa hat, drawn inline (original shapes, no licensed
 * characters). Absolutely positioned — the caller wraps the logo in a
 * `relative` element and this hangs off its top-left corner.
 */
export function SantaHat({
  className,
  size = 22,
}: {
  className?: string;
  size?: number;
}) {
  const { decorationsOn } = useSeasonal();

  if (!decorationsOn) return null;

  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={cn(
        "pointer-events-none absolute -left-2 -top-2 -rotate-[28deg] drop-shadow-sm",
        className
      )}
    >
      {/* Cap */}
      <path
        d="M5 23C5 23 4 14.5 9.5 9.5C14.5 5 21.5 5.5 24.5 9.5C26.5 12.2 26 16 24 18.5L9 24L5 23Z"
        fill="#c0392b"
      />
      {/* Highlight along the crown */}
      <path
        d="M9.5 9.5C14.5 5 21.5 5.5 24.5 9.5C22 8 17 7.5 13 10.5C10.6 12.3 9.8 15 9.6 17L8 16C8 13.5 8.2 10.7 9.5 9.5Z"
        fill="#e05a4a"
      />
      {/* Fur brim */}
      <rect
        x="3"
        y="21.5"
        width="22"
        height="6.5"
        rx="3.25"
        fill="#fdfdfd"
      />
      {/* Pom-pom */}
      <circle cx="25.5" cy="10" r="4" fill="#fdfdfd" />
    </svg>
  );
}
