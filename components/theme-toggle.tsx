"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // The real theme is only known on the client (it depends on
  // localStorage / the OS preference), so we render a neutral
  // placeholder until after mount to avoid a hydration mismatch.
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="bg-[var(--surface)] border border-[var(--surface-border)] hover:border-[var(--accent)] transition p-3 rounded-2xl"
      aria-label="Toggle theme"
    >
      {!mounted ? (
        <span className="block w-5 h-5" />
      ) : theme === "dark" ? (
        <Sun size={20} />
      ) : (
        <Moon size={20} />
      )}
    </button>
  );
}
