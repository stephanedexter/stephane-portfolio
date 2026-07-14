"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import ThemeToggle from "@/components/theme-toggle";
import LanguageToggle from "@/components/language-toggle";
import { useTranslations } from "@/components/locale-provider";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = useTranslations();

  return (
    <>
      <nav className="fixed top-0 w-full backdrop-blur-md bg-[var(--nav-bg)] border-b border-[var(--surface-border)] z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <a href="/" className="text-2xl font-bold">
            Dexter. S METSANOU
          </a>

          {/* DESKTOP */}

          <div className="hidden md:flex items-center gap-8 text-[var(--text-secondary)]">
            <a href="/about" className="hover:text-[var(--text-primary)] transition">
              {t.nav.about}
            </a>

            <a href="/research" className="hover:text-[var(--text-primary)] transition">
              {t.nav.research}
            </a>

            <a href="/projects" className="hover:text-[var(--text-primary)] transition">
              {t.nav.projects}
            </a>

            <a href="/publications" className="hover:text-[var(--text-primary)] transition">
              {t.nav.publications}
            </a>

            <a href="/certifications" className="hover:text-[var(--text-primary)] transition">
              {t.nav.certifications}
            </a>

            <a href="/blog" className="hover:text-[var(--text-primary)] transition">
              {t.nav.blog}
            </a>

            <a href="/contact" className="hover:text-[var(--text-primary)] transition">
              {t.nav.contact}
            </a>

            <div className="flex items-center gap-4">
              <LanguageToggle />
              <ThemeToggle />
            </div>
          </div>

          {/* MOBILE BUTTON */}

          <button
            className="md:hidden bg-[var(--surface)] border border-[var(--surface-border)] p-3 rounded-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[var(--bg-base)]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10 text-3xl font-semibold">
          <a
            href="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[var(--accent)] transition"
          >
            {t.nav.home}
          </a>

          <a
            href="/about"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[var(--accent)] transition"
          >
            {t.nav.about}
          </a>

          <a
            href="/research"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[var(--accent)] transition"
          >
            {t.nav.research}
          </a>

          <a
            href="/projects"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[var(--accent)] transition"
          >
            {t.nav.projects}
          </a>

          <a
            href="/publications"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[var(--accent)] transition"
          >
            {t.nav.publications}
          </a>

          <a
            href="/certifications"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[var(--accent)] transition"
          >
            {t.nav.certifications}
          </a>

          <a
            href="/blog"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[var(--accent)] transition"
          >
            {t.nav.blog}
          </a>

          <a
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="hover:text-[var(--accent)] transition"
          >
            {t.nav.contact}
          </a>

          <div className="flex items-center gap-4">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      )}
    </>
  );
}
