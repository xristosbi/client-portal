"use client";

import { Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSeasonal } from "./seasonal-provider";

/** Shown only during the season; hidden entirely the rest of the year. */
export function DecorationsToggle({
  className,
  dark = false,
}: {
  className?: string;
  dark?: boolean;
}) {
  const { decorationsOn, inSeason, toggleDecorations } = useSeasonal();

  if (!inSeason) return null;

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={
        decorationsOn ? "Απόκρυψη χριστουγεννιάτικης διακόσμησης" : "Εμφάνιση χριστουγεννιάτικης διακόσμησης"
      }
      title={
        decorationsOn ? "Απόκρυψη διακόσμησης" : "Εμφάνιση διακόσμησης"
      }
      onClick={toggleDecorations}
      className={cn(
        dark
          ? "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100"
          : undefined,
        decorationsOn && "text-gold hover:text-gold",
        className
      )}
    >
      <Snowflake className={decorationsOn ? undefined : "opacity-50"} />
    </Button>
  );
}
