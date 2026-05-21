import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react";

export type AppLanguage = "mn" | "en";
export type AppTheme = "dark" | "light";

type AppContextValue = {
  language: AppLanguage;
  theme: AppTheme;
  setLanguage: (language: AppLanguage) => void;
  toggleLanguage: () => void;
  toggleTheme: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

const LANGUAGE_KEY = "smart-health-language";
const THEME_KEY = "smart-health-theme";

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<AppLanguage>("mn");
  const [theme, setTheme] = useState<AppTheme>("dark");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const storedLanguage = window.localStorage.getItem(LANGUAGE_KEY);
    const storedTheme = window.localStorage.getItem(THEME_KEY);

    if (storedLanguage === "mn" || storedLanguage === "en") {
      setLanguage(storedLanguage);
    }

    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(LANGUAGE_KEY, language);
  }, [language]);

  const value = useMemo<AppContextValue>(
    () => ({
      language,
      theme,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === "mn" ? "en" : "mn")),
      toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
    }),
    [language, theme],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppPreferences() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppPreferences must be used within AppProvider");
  }

  return context;
}
