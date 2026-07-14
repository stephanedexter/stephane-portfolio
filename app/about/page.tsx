"use client";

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

const chipStyles = [
  { background: "var(--hue-violet-soft)", color: "var(--hue-violet)" },
  { background: "var(--hue-sky-soft)", color: "var(--hue-sky)" },
  { background: "var(--hue-emerald-soft)", color: "var(--hue-emerald)" },
  { background: "var(--hue-rose-soft)", color: "var(--hue-rose)" },
];

const experienceBorders = [
  "hover:border-[var(--hue-violet)]",
  "hover:border-[var(--hue-sky)]",
  "hover:border-[var(--hue-emerald)]",
  "hover:border-[var(--hue-rose)]",
];

export default function AboutPage() {
  const t = useTranslations();
  const { about } = t;

  return (
    <main className="px-6 py-24 overflow-hidden">
      {/* HERO */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-32"
      >
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}

          <div>
            <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-4">{about.eyebrow}</p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              {about.titlePrefix}
              <span className="text-[var(--accent)]"> {about.titleHighlight} </span>
              {about.titleSuffix}
            </h1>

            <p className="text-[var(--text-secondary)] text-xl leading-relaxed mb-8">{about.intro}</p>

            <div className="flex flex-wrap gap-4">
              {about.chips.map((chip, index) => {
                const style = chipStyles[index % chipStyles.length];
                return (
                  <span
                    key={chip}
                    className="px-4 py-2 rounded-full"
                    style={{ backgroundColor: style.background, color: style.color }}
                  >
                    {chip}
                  </span>
                );
              })}
            </div>
          </div>

          {/* RIGHT */}

          <div className="relative">
            <div className="absolute inset-0 bg-[var(--accent)] blur-[120px] opacity-20 rounded-full"></div>

            <div className="relative bg-[var(--surface)] border border-[var(--surface-border)] backdrop-blur-md rounded-[40px] p-10">
              <img
                src="/photo.png"
                alt="Dexter Stephane METSANOU TSAFACK"
                className="w-52 h-70 rounded-full object-cover mx-auto mb-8 border-4 border-[var(--accent)] shadow-2xl shadow-orange-500/20"
              />

              <div className="space-y-5 text-[var(--text-secondary)]">
                <div className="flex justify-between border-b border-[var(--surface-border)] pb-3">
                  <span>{about.infoCard.field}</span>
                  <span className="text-[var(--text-primary)]">{about.infoCardValues.field}</span>
                </div>

                <div className="flex justify-between border-b border-[var(--surface-border)] pb-3">
                  <span>{about.infoCard.institution}</span>
                  <span className="text-[var(--text-primary)]">
                    {about.infoCardValues.institution}
                  </span>
                </div>

                <div className="flex justify-between border-b border-[var(--surface-border)] pb-3">
                  <span>{about.infoCard.area}</span>
                  <span className="text-[var(--text-primary)]">{about.infoCardValues.area}</span>
                </div>

                <div className="flex justify-between">
                  <span>{about.infoCard.languages}</span>
                  <span className="text-[var(--text-primary)]">
                    {about.infoCardValues.languages}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* EXPERIENCE */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        <div className="mb-20">
          <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-4">
            {about.experienceEyebrow}
          </p>

          <h2 className="text-5xl font-bold">{about.experienceTitle}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {about.experience.map((item, index) => (
            <div
              key={item.title}
              className={`bg-[var(--surface)] border border-[var(--surface-border)] rounded-3xl p-8 transition ${experienceBorders[index % experienceBorders.length]}`}
            >
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>

              <p className="text-[var(--accent)] mb-4">{item.org}</p>

              <p className="text-[var(--text-secondary)] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </main>
  );
}
