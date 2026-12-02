"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CHRISTMAS_MODE, DECORATIONS_STORAGE_KEY } from "./christmas";

interface SeasonalState {
  /** True only in season AND not switched off by the user. */
  decorationsOn: boolean;
  /** True while the season is active — drives whether the toggle shows. */
  inSeason: boolean;
  toggleDecorations: () => void;
}

const SeasonalContext = createContext<SeasonalState>({
  decorationsOn: false,
  inSeason: false,
  toggleDecorations: () => {},
});

export function SeasonalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Starts off so the server markup and the first client render agree; the
  // stored preference is applied on mount.
  const [enabled, setEnabled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!CHRISTMAS_MODE) return;
    try {
      setEnabled(
        window.localStorage.getItem(DECORATIONS_STORAGE_KEY) !== "off"
      );
    } catch {
      setEnabled(true);
    }
  }, []);

  const toggleDecorations = useCallback(() => {
    setEnabled((previous) => {
      const next = !previous;
      try {
        window.localStorage.setItem(
          DECORATIONS_STORAGE_KEY,
          next ? "on" : "off"
        );
      } catch {
        // Private mode / blocked storage: the choice just won't persist.
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      decorationsOn: mounted && CHRISTMAS_MODE && enabled,
      inSeason: CHRISTMAS_MODE,
      toggleDecorations,
    }),
    [mounted, enabled, toggleDecorations]
  );

  return (
    <SeasonalContext.Provider value={value}>
      {children}
    </SeasonalContext.Provider>
  );
}

export function useSeasonal() {
  return useContext(SeasonalContext);
}
