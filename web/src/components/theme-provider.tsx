"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Light (cream paper) and dark (oxblood night). Follows the system until the visitor picks one. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
      storageKey="accidentals-theme"
    >
      {children}
    </NextThemesProvider>
  );
}
