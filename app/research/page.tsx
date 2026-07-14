"use client";

import { motion } from "framer-motion";
import { useTranslations } from "@/components/locale-provider";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const chipStyles = [
  { background: "var(--hue-violet-soft)", color: "var(--hue-violet)" },
  { background: "var(--hue-sky-soft)", color: "var(--hue-sky)" },
  { background: "var(--hue-emerald-soft)", color: "var(--hue-emerald)" },
  { background: "var(--hue-rose-soft)", color: "var(--hue-rose)" },
  { background: "var(--hue-amber-soft)", color: "var(--hue-amber)" },
];

const stepColors = [
  "text-[var(--hue-violet)]",
  "text-[var(--hue-sky)]",
  "text-[var(--hue-emerald)]",
  "text-[var(--hue-rose)]",
];

export default function ResearchPage() {
  const t = useTranslations();
  const { research } = t;

  return (
    <main className="px-6 py-24 overflow-hidden">
      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-32"
      >
        <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-4">{research.eyebrow}</p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          {research.titlePrefix}
          <span className="text-[var(--accent)]"> {research.titleHighlight}</span>
        </h1>

        <p className="text-[var(--text-secondary)] text-xl leading-relaxed max-w-4xl mb-10">
          {research.intro}
        </p>

        <div className="flex flex-wrap gap-4">
          {research.chips.map((chip, index) => {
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
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto mb-32"
      >
        <div className="grid lg:grid-cols-3 gap-8">
          {research.axes.map((axis) => (
            <div
              key={axis.title}
              className={`bg-[var(--surface)] border border-[var(--surface-border)] rounded-3xl p-8 backdrop-blur-md transition ${axis.border}`}
            >
              <p className={`${axis.color} uppercase tracking-widest text-sm mb-4`}>{axis.tag}</p>

              <h2 className="text-2xl font-bold mb-5">{axis.title}</h2>

              <p className="text-[var(--text-secondary)] leading-relaxed">{axis.description}</p>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        <div className="bg-[var(--surface)] border border-[var(--surface-border)] rounded-[40px] p-10 md:p-14 backdrop-blur-md">
          <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-4">
            {research.visionEyebrow}
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-8">{research.visionTitle}</h2>

          <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-8">
            {research.visionText}
          </p>

          <div className="grid md:grid-cols-4 gap-6 mt-10">
            {research.steps.map((step, index) => (
              <div
                key={step.number}
                className="bg-[var(--surface-strong)] border border-[var(--surface-border)] rounded-2xl p-6"
              >
                <p className={`text-3xl font-bold mb-2 ${stepColors[index % stepColors.length]}`}>
                  {step.number}
                </p>
                <p className="text-[var(--text-secondary)]">{step.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </main>
  );
}
