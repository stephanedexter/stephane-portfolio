"use client";

import { useTranslations } from "@/components/locale-provider";

export default function Footer() {
  const t = useTranslations();

  return (
    <footer className="border-t border-[var(--surface-border)] bg-[var(--nav-bg)] backdrop-blur-md mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-12">
          {/* LEFT */}
          <div>
            <h2 className="text-2xl font-bold mb-4">Dexter Stephane METSANOU TSAFACK</h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">{t.footer.bio}</p>
          </div>

          {/* CENTER */}
          <div>
            <h3 className="text-lg font-semibold mb-5">{t.footer.navigationTitle}</h3>
            <div className="flex flex-col gap-3 text-[var(--text-secondary)]">
              <a href="/" className="hover:text-[var(--text-primary)] transition">
                {t.nav.home}
              </a>
              <a href="/about" className="hover:text-[var(--text-primary)] transition">
                {t.nav.about}
              </a>
              <a href="/research" className="hover:text-[var(--text-primary)] transition">
                {t.nav.research}
              </a>
              <a href="/projects" className="hover:text-[var(--text-primary)] transition">
                {t.nav.projects}
              </a>
              <a href="/blog" className="hover:text-[var(--text-primary)] transition">
                {t.nav.blog}
              </a>
              <a href="/contact" className="hover:text-[var(--text-primary)] transition">
                {t.nav.contact}
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div>
            <h3 className="text-lg font-semibold mb-5">{t.footer.connectTitle}</h3>
            <div className="flex flex-col gap-3 text-[var(--text-secondary)]">
              <a
                href="mailto:stephanedexter20@gmail.com"
                className="hover:text-[var(--text-primary)] transition"
              >
                stephanedexter20@gmail.com
              </a>
              <a
                href="https://github.com/stephanedexter"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)] transition"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/stephane-metsanou-750395114/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)] transition"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-[var(--surface-border)] mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--text-muted)]">
          <p>© 2026 Dexter Stephane METSANOU TSAFACK. {t.footer.rights}</p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
