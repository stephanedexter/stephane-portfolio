"use client";

import { useLocale } from "@/components/locale-provider";

export default function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        className={
          locale === "en"
            ? "bg-[var(--accent)] text-[var(--accent-contrast)] px-3 py-2 rounded-xl text-sm"
            : "bg-[var(--surface)] border border-[var(--surface-border)] px-3 py-2 rounded-xl text-sm hover:border-[var(--accent)] transition"
        }
      >
        EN
      </button>

      <button
        onClick={() => setLocale("fr")}
        aria-pressed={locale === "fr"}
        className={
          locale === "fr"
            ? "bg-[var(--accent)] text-[var(--accent-contrast)] px-3 py-2 rounded-xl text-sm"
            : "bg-[var(--surface)] border border-[var(--surface-border)] px-3 py-2 rounded-xl text-sm hover:border-[var(--accent)] transition"
        }
      >
        FR
      </button>
    </div>
  );
}
