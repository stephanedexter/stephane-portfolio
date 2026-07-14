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

export default function ProjectsPage() {
  const t = useTranslations();
  const { projects } = t;

  return (
    <main className="px-6 py-24 overflow-hidden">
      {/* HERO */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-32"
      >
        <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-4">{projects.eyebrow}</p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          {projects.titlePrefix}
          <span className="text-[var(--accent)]"> {projects.titleHighlight} </span>
          {projects.titleSuffix}
        </h1>

        <p className="text-[var(--text-secondary)] text-xl leading-relaxed max-w-4xl">
          {projects.intro}
        </p>
      </motion.section>

      {/* PROJECTS GRID */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.items.map((project) => (
            <div
              key={project.title}
              className="group relative bg-[var(--surface)] border border-[var(--surface-border)] rounded-[32px] overflow-hidden backdrop-blur-md hover:border-[var(--accent)] transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(251,122,74,0.3)]"
            >
              {/* TOP VISUAL */}

              <div
                className={`h-52 bg-gradient-to-br ${project.gradient} relative overflow-hidden group-hover:scale-105 transition duration-700`}
              >
                <div className="absolute inset-0 bg-black/5"></div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
              </div>

              {/* CONTENT */}

              <div className="p-8">
                <h2 className="text-2xl font-bold mb-5 group-hover:text-[var(--accent)] transition">
                  {project.title}
                </h2>

                <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                  {project.description}
                </p>

                {/* TAGS */}

                <div className="flex flex-wrap gap-3 mb-8">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[var(--surface-strong)] border border-[var(--surface-border)] px-3 py-1 rounded-full text-sm text-[var(--text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* BUTTONS */}

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-5 py-3 rounded-xl text-sm font-semibold"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </main>
  );
}
