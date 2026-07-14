"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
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

export default function CertificationsPage() {
  const t = useTranslations();
  const { certifications, common } = t;
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <main className="px-6 py-24 overflow-hidden">
      {/* HERO */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-32"
      >
        <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-4">
          {certifications.eyebrow}
        </p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          {certifications.titlePrefix}
          <span className="text-[var(--accent)]"> {certifications.titleHighlight} </span>
          {certifications.titleSuffix}
        </h1>

        <p className="text-[var(--text-secondary)] text-xl leading-relaxed max-w-4xl">
          {certifications.intro}
        </p>
      </motion.section>

      {/* GRID */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {certifications.items.map((certification) => {
            const isOpen = expanded === certification.title;

            return (
              <div
                key={certification.title}
                className="group relative bg-[var(--surface)] border border-[var(--surface-border)] rounded-[32px] overflow-hidden backdrop-blur-md hover:border-[var(--accent)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(251,122,74,0.3)]"
              >
                {/* TOP */}

                <div
                  className={`h-52 bg-gradient-to-br ${certification.gradient} relative overflow-hidden group-hover:scale-105 transition duration-700`}
                >
                  <div className="absolute inset-0 bg-black/5"></div>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
                </div>

                {/* CONTENT */}

                <div className="p-8">
                  <p className="text-[var(--accent)] uppercase tracking-widest text-sm mb-3">
                    {certification.organization}
                  </p>

                  <h2 className="text-2xl font-bold mb-5 group-hover:text-[var(--accent)] transition">
                    {certification.title}
                  </h2>

                  <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                    {certification.description}
                  </p>

                  {isOpen && (
                    <div className="mb-8 space-y-4 border-t border-[var(--surface-border)] pt-6">
                      <div className="flex flex-wrap gap-2">
                        {certification.skills.map((skill) => (
                          <span
                            key={skill}
                            className="bg-[var(--surface-strong)] border border-[var(--surface-border)] px-3 py-1 rounded-full text-xs text-[var(--text-secondary)]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      <p className="text-[var(--text-muted)] text-sm">{certification.issued}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-4">
                    <a
                      href={certification.verify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-5 py-3 rounded-xl text-sm font-semibold"
                    >
                      {common.verifyCredential}
                    </a>

                    {certification.pdf && (
                      <a
                        href={certification.pdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[var(--surface-border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition px-5 py-3 rounded-xl text-sm"
                      >
                        {common.certificatePdf}
                      </a>
                    )}

                    <button
                      onClick={() => setExpanded(isOpen ? null : certification.title)}
                      className="inline-flex items-center gap-2 border border-[var(--surface-border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition px-5 py-3 rounded-xl text-sm"
                    >
                      {isOpen ? common.close : common.certificate}
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>
    </main>
  );
}
