"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {

  const { theme, setTheme } = useTheme();

  return (

    <button
      onClick={() =>
        setTheme(theme === "dark" ? "light" : "dark")
      }
      className="bg-white/10 border border-white/10 hover:border-purple-500 transition p-3 rounded-2xl"
    >

      {theme === "dark" ? (
        <Sun size={20} />
      ) : (
        <Moon size={20} />
      )}

    </button>

  );
}