"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, User, Link } from "lucide-react";
import { useTranslations } from "@/components/locale-provider";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const statColors = [
  "text-[var(--hue-violet)]",
  "text-[var(--hue-sky)]",
  "text-[var(--hue-emerald)]",
  "text-[var(--hue-rose)]",
];

export default function Home() {
  const t = useTranslations();

  return (
    <main className="px-6 py-24 overflow-hidden">
      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto min-h-[80vh] flex flex-col justify-center"
      >
        <div className="flex flex-col items-center text-center">
          {/* PHOTO + STATS */}

          <div className="relative mb-16">
            <div className="absolute inset-0 bg-[var(--accent)] blur-[120px] opacity-20 rounded-full"></div>

            <div className="relative bg-[var(--surface)] border border-[var(--surface-border)] rounded-[40px] p-5 sm:p-10 backdrop-blur-md">
              <img
                src="/photo.png"
                alt="Dexter Stephane METSANOU TSAFACK"
                className="w-36 h-36 sm:w-30 sm:h-40 rounded-full object-cover mx-auto mb-6 sm:mb-8 border-4 border-[var(--accent)] shadow-2xl shadow-orange-500/20"
              />

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 md:gap-10 text-center">
                {t.home.stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className="bg-[var(--surface-strong)] border border-[var(--surface-border)] rounded-2xl p-3 sm:p-5 min-w-0"
                  >
                    <p
                      className={`text-xl sm:text-2xl md:text-3xl font-bold ${statColors[index % statColors.length]}`}
                    >
                      {stat.value}
                    </p>
                    <p className="text-[var(--text-secondary)] text-xs sm:text-sm leading-snug break-words">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* TEXT */}

          <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-5">{t.home.tagline}</p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            {t.home.namePrefix}
            <span className="text-[var(--accent)]"> {t.home.nameSuffix}</span>
          </h1>

          <p className="text-[var(--text-secondary)] text-xl leading-relaxed mb-10 max-w-3xl">
            {t.home.intro}
          </p>

          {/* BUTTONS */}

          <div className="flex flex-wrap gap-5 justify-center">
            <a
              href="/projects"
              className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-8 py-4 rounded-2xl text-lg font-semibold"
            >
              {t.common.viewProjects}
              <ArrowRight size={20} />
            </a>

            <a
              href="/cvp.pdf"
              download="Stephane_METSANOU_CV.pdf"
              className="inline-flex items-center gap-2 border border-[var(--surface-border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition px-8 py-4 rounded-2xl text-lg"
            >
              <Download size={20} />
              {t.common.downloadCv}
            </a>
          </div>

          {/* SOCIALS */}

          <div className="flex gap-5 mt-8">
            <a
              href="https://github.com/stephanedexter"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--surface)] border border-[var(--surface-border)] p-3 rounded-2xl hover:border-[var(--accent)] transition"
            >
              <User size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/stephane-metsanou-750395114/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[var(--surface)] border border-[var(--surface-border)] p-3 rounded-2xl hover:border-[var(--accent)] transition"
            >
              <Link size={22} />
            </a>
          </div>
        </div>
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto py-24"
      >
        <div className="grid md:grid-cols-3 gap-8">
          {t.home.highlights.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group bg-[var(--surface)] border border-[var(--surface-border)] rounded-[32px] p-8 backdrop-blur-md hover:border-[var(--accent)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(251,122,74,0.3)]"
            >
              <h2 className="text-3xl font-bold mb-5 group-hover:text-[var(--accent)] transition">
                {item.title}
              </h2>

              <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                {item.description}
              </p>

              <span className="inline-flex items-center gap-2 text-[var(--accent)]">
                {t.common.explore}
                <ArrowRight size={18} />
              </span>
            </a>
          ))}
        </div>
      </motion.section>
    </main>
  );
}
