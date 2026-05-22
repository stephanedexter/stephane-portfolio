"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

import ThemeToggle from "@/components/theme-toggle";
import LanguageToggle from "@/components/language-toggle";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>

      <nav className="fixed top-0 w-full backdrop-blur-md bg-black/20 border-b border-white/10 z-50">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          <a href="/" className="text-2xl font-bold">
            Dexter Stephane
          </a>

          {/* DESKTOP */}

          <div className="hidden md:flex items-center gap-8 text-gray-300">

            <a href="/about" className="hover:text-white transition">
              About
            </a>

            <a href="/research" className="hover:text-white transition">
              Research
            </a>

            <a href="/projects" className="hover:text-white transition">
              Projects
            </a>

            <a href="/publications" className="hover:text-white transition">
              Publications
            </a>

            <a href="/certifications" className="hover:text-white transition">
              Certifications
            </a>

            <a href="/blog" className="hover:text-white transition">
              Blog
            </a>

            <a href="/contact" className="hover:text-white transition">
              Contact
            </a>

            <div className="flex items-center gap-4">
              <LanguageToggle />
              <ThemeToggle />
            </div>

          </div>

          {/* MOBILE BUTTON */}

          <button
            className="md:hidden bg-white/10 border border-white/10 p-3 rounded-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

      </nav>

      {/* MOBILE MENU */}

      {menuOpen && (

        <div className="fixed inset-0 z-40 bg-[#050816]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-10 text-3xl font-semibold">

          <a
            href="/"
            onClick={() => setMenuOpen(false)}
            className="hover:text-purple-400 transition"
          >
            Home
          </a>

          <a
            href="/about"
            onClick={() => setMenuOpen(false)}
            className="hover:text-purple-400 transition"
          >
            About
          </a>

          <a
            href="/research"
            onClick={() => setMenuOpen(false)}
            className="hover:text-purple-400 transition"
          >
            Research
          </a>

          <a
            href="/projects"
            onClick={() => setMenuOpen(false)}
            className="hover:text-purple-400 transition"
          >
            Projects
          </a>

          <a
            href="/blog"
            onClick={() => setMenuOpen(false)}
            className="hover:text-purple-400 transition"
          >
            Blog
          </a>

          <a
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="hover:text-purple-400 transition"
          >
            Contact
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