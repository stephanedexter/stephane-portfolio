"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "@/components/locale-provider";

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
    },
  },
};

function buildCitation(authors: string, title: string, venue: string, year: string) {
  return `${authors} (${year}). ${title}. ${venue}.`;
}

export default function PublicationsPage() {
  const t = useTranslations();
  const { publications, common } = t;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 2000);
    } catch {
      // Clipboard API may be unavailable (e.g. insecure context) — fail silently.
    }
  };

  return (
    <main className="px-6 py-24 overflow-hidden">
      {/* HERO */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-32"
      >
        <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-4">{publications.eyebrow}</p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          {publications.titlePrefix}
          <span className="text-[var(--accent)]"> {publications.titleHighlight} </span>
        </h1>

        <p className="text-[var(--text-secondary)] text-xl leading-relaxed max-w-4xl">
          {publications.intro}
        </p>
      </motion.section>

      {/* PUBLICATIONS */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto space-y-10"
      >
        {publications.items.map((publication) => {
          const bibtexKey = `bibtex-${publication.title}`;
          const citationKey = `citation-${publication.title}`;

          return (
            <div
              key={publication.title}
              className="bg-[var(--surface)] border border-[var(--surface-border)] rounded-[32px] p-10 backdrop-blur-md hover:border-[var(--accent)] transition duration-500"
            >
              <div className="flex flex-wrap justify-between gap-6 mb-6">
                <div>
                  <p className="text-[var(--accent)] uppercase tracking-widest text-sm mb-3">
                    {publication.type}
                  </p>

                  <h2 className="text-3xl font-bold mb-4">{publication.title}</h2>

                  <p className="text-[var(--text-secondary)]">{publication.authors}</p>
                </div>

                <div className="text-right">
                  <p className="text-[var(--text-primary)] font-semibold">{publication.venue}</p>
                  <p className="text-[var(--text-secondary)]">{publication.year}</p>
                </div>
              </div>

              <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                {publication.abstract}
              </p>

              {/* TAGS */}

              <div className="flex flex-wrap gap-3 mb-8">
                {publication.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[var(--surface-strong)] border border-[var(--surface-border)] px-3 py-1 rounded-full text-sm text-[var(--text-secondary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* ACTIONS */}

              <div className="flex flex-wrap gap-4">
                <a
                  href={`mailto:stephanedexter20@gmail.com?subject=${encodeURIComponent(
                    `Request: ${publication.title}`
                  )}`}
                  className="bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-5 py-3 rounded-xl text-sm font-semibold"
                >
                  {common.viewPdf}
                </a>

                <button
                  onClick={() => handleCopy(bibtexKey, publication.bibtex)}
                  className="border border-[var(--surface-border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition px-5 py-3 rounded-xl text-sm"
                >
                  {copiedKey === bibtexKey ? common.copied : common.bibtex}
                </button>

                <button
                  onClick={() =>
                    handleCopy(
                      citationKey,
                      buildCitation(
                        publication.authors,
                        publication.title,
                        publication.venue,
                        publication.year
                      )
                    )
                  }
                  className="border border-[var(--surface-border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition px-5 py-3 rounded-xl text-sm"
                >
                  {copiedKey === citationKey ? common.copied : common.citation}
                </button>
              </div>
            </div>
          );
        })}
      </motion.section>
    </main>
  );
}
