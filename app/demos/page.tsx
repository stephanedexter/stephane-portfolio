"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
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

const patientFlowData = [
  { day: "Mon", patients: 42, waiting: 3.2 },
  { day: "Tue", patients: 58, waiting: 4.1 },
  { day: "Wed", patients: 51, waiting: 3.8 },
  { day: "Thu", patients: 67, waiting: 5.2 },
  { day: "Fri", patients: 73, waiting: 5.8 },
  { day: "Sat", patients: 38, waiting: 2.9 },
  { day: "Sun", patients: 31, waiting: 2.4 },
];

export default function DemosPage() {
  const t = useTranslations();
  const { demos, common } = t;

  return (
    <main className="px-6 py-24 overflow-hidden">
      {/* HERO */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-32"
      >
        <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-4">{demos.eyebrow}</p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          {demos.titlePrefix}
          <span className="text-[var(--accent)]"> {demos.titleHighlight} </span>
        </h1>

        <p className="text-[var(--text-secondary)] text-xl leading-relaxed max-w-4xl">
          {demos.intro}
        </p>
      </motion.section>

      {/* DASHBOARDS */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto mb-32"
      >
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-[var(--surface)] border border-[var(--surface-border)] rounded-[32px] p-8 backdrop-blur-md">
            <h2 className="text-3xl font-bold mb-3">{demos.dashboard1Title}</h2>

            <p className="text-[var(--text-secondary)] mb-8">{demos.dashboard1Desc}</p>

            <div className="h-80 min-h-[320px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={patientFlowData}>
                  <XAxis dataKey="day" stroke="var(--text-muted)" />
                  <YAxis stroke="var(--text-muted)" />
                  <Tooltip />
                  <Bar dataKey="patients" name={demos.chartPatientsLabel} fill="var(--accent)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-[var(--surface)] border border-[var(--surface-border)] rounded-[32px] p-8 backdrop-blur-md">
            <h2 className="text-3xl font-bold mb-3">{demos.dashboard2Title}</h2>

            <p className="text-[var(--text-secondary)] mb-8">{demos.dashboard2Desc}</p>

            <div className="h-80 min-h-[320px] w-full min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={patientFlowData}>
                  <XAxis dataKey="day" stroke="var(--text-muted)" />
                  <YAxis stroke="var(--text-muted)" />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="waiting"
                    name={demos.chartWaitingLabel}
                    strokeWidth={3}
                    stroke="var(--hue-cyan)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </motion.section>

      {/* DEMOS GRID */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-8">
          {demos.items.map((demo) => (
            <Link
              key={demo.slug}
              href={`/demos/${demo.slug}`}
              className="group relative bg-[var(--surface)] border border-[var(--surface-border)] rounded-[32px] overflow-hidden backdrop-blur-md hover:border-[var(--accent)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(251,122,74,0.3)]"
            >
              {/* HEADER */}

              <div
                className={`h-56 bg-gradient-to-br ${demo.gradient} relative overflow-hidden group-hover:scale-105 transition duration-700`}
              >
                <div className="absolute inset-0 bg-black/5"></div>
                <div className="absolute -bottom-10 -right-10 w-52 h-52 bg-white/20 rounded-full blur-3xl"></div>
              </div>

              {/* CONTENT */}

              <div className="p-8">
                <h2 className="text-3xl font-bold mb-5 group-hover:text-[var(--accent)] transition">
                  {demo.title}
                </h2>

                <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                  {demo.description}
                </p>

                {/* TAGS */}

                <div className="flex flex-wrap gap-3 mb-8">
                  {demo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-[var(--surface-strong)] border border-[var(--surface-border)] px-3 py-1 rounded-full text-sm text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}

                <span className="inline-flex items-center gap-2 bg-[var(--accent)] group-hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-5 py-3 rounded-xl text-sm font-semibold">
                  {common.openDemo}
                  <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </motion.section>
    </main>
  );
}
