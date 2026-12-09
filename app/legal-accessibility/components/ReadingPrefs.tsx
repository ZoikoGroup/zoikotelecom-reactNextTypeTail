"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export type Prefs = {
  text: "standard" | "larger" | "largest";
  contrast: "standard" | "higher";
  spacing: "standard" | "wider";
  motion: "on" | "reduced";
};

export const DEFAULT_PREFS: Prefs = { text: "standard", contrast: "standard", spacing: "standard", motion: "on" };

type Ctx = { prefs: Prefs; set: <K extends keyof Prefs>(key: K, value: Prefs[K]) => void; reset: () => void };

const PrefsContext = createContext<Ctx | null>(null);

export function useReadingPrefs() {
  const ctx = useContext(PrefsContext);
  if (!ctx) throw new Error("useReadingPrefs must be used inside <ReadingPrefsRoot>");
  return ctx;
}

/**
 * Page root: holds the reading options and exposes them as data attributes,
 * which the stylesheet uses to restyle this page only. Not saved between visits.
 */
export function ReadingPrefsRoot({ className, children }: { className: string; children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const set: Ctx["set"] = (key, value) => setPrefs((p) => ({ ...p, [key]: value }));
  const reset = () => setPrefs(DEFAULT_PREFS);

  return (
    <PrefsContext.Provider value={{ prefs, set, reset }}>
      <main className={className} data-text={prefs.text} data-contrast={prefs.contrast}
        data-spacing={prefs.spacing} data-motion={prefs.motion}>
        {children}
      </main>
    </PrefsContext.Provider>
  );
}
