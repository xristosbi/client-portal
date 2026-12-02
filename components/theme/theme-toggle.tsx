"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Sun/moon switch. Renders a neutral placeholder until mounted, because the
 * resolved theme is unknown during SSR and the wrong icon would flash.
 */
export function ThemeToggle({
  className,
  dark = false,
}: {
  className?: string;
  /** Styling for the dark sidebar / login card. */
  dark?: boolean;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={isDark ? "Φωτεινό θέμα" : "Σκούρο θέμα"}
      title={isDark ? "Φωτεινό θέμα" : "Σκούρο θέμα"}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        dark && "text-zinc-400 hover:bg-zinc-800/60 hover:text-zinc-100",
        className
      )}
    >
      {!mounted ? (
        <Sun className="opacity-0" />
      ) : isDark ? (
        <Sun />
      ) : (
        <Moon />
      )}
    </Button>
  );
}
