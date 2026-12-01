"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Theme provider — wraps the whole app with next-themes so any component
 * can call useTheme() (e.g. the Navbar theme toggle).
 * Uses the existing shadcn CSS variables: `class` attribute = "light" | "dark".
 */
function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}

export default ThemeProvider;
