"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, User, Link } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const highlights = [
  {
    title: "Research",
    description:
      "Healthcare digital twins, patient pathway modeling, simulation, optimization and process mining.",
    href: "/research",
  },
  {
    title: "Projects",
    description:
      "Optimization, data science, healthcare analytics, clustering and simulation projects.",
    href: "/projects",
  },
  {
    title: "Demos",
    description:
      "Interactive dashboards and visual analytics for healthcare systems and patient flows.",
    href: "/demos",
  },
];

export default function Home() {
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

            <div className="absolute inset-0 bg-purple-600 blur-[120px] opacity-20 rounded-full"></div>

            <div className="relative bg-white/5 border border-white/8 rounded-[40px] p-10 backdrop-blur-md">

              <img
                src="/photo.png"
                alt="Dexter Stephane METSANOU TSAFACK"
                className="w-35 h-50 rounded-full object-cover mx-auto mb-8 border-4 border-purple-500 shadow-2xl shadow-purple-500/30"
              />

              <div className="grid grid-cols-4 gap-10 text-center">

                <div className="bg-black/20 border border-white/10 rounded-2xl p-5">
                  <p className="text-3xl font-bold text-purple-300">PhD</p>
                  <p className="text-gray-400 text-sm">Researcher</p>
                </div>

                <div className="bg-black/20 border border-white/10 rounded-2xl p-5">
                  <p className="text-3xl font-bold text-blue-300">OR</p>
                  <p className="text-gray-400 text-sm">Optimization</p>
                </div>

                <div className="bg-black/20 border border-white/10 rounded-2xl p-5">
                  <p className="text-3xl font-bold text-green-300">AI</p>
                  <p className="text-gray-400 text-sm">Data Science</p>
                </div>

                <div className="bg-black/20 border border-white/10 rounded-2xl p-5">
                  <p className="text-3xl font-bold text-pink-300">DT</p>
                  <p className="text-gray-400 text-sm">Digital Twin</p>
                </div>

              </div>

            </div>

          </div>

          {/* TEXT */}

          <p className="text-purple-400 uppercase tracking-[0.3em] mb-5">
            Operations Research • Data Science • Healthcare Systems
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            Dexter Stephane
            <span className="text-purple-400"> METSANOU TSAFACK</span>
          </h1>

          <p className="text-gray-300 text-xl leading-relaxed mb-10 max-w-3xl">
            PhD researcher in Operations Research and Data Science working on
            healthcare digital twins, patient pathway modeling,
            discrete-event simulation, optimization and process mining for
            decision support in healthcare systems.
          </p>

          {/* BUTTONS */}

          <div className="flex flex-wrap gap-5 justify-center">

            <a
              href="/projects"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 transition px-8 py-4 rounded-2xl text-lg font-semibold"
            >
              View Projects
              <ArrowRight size={20} />
            </a>

            <a
              href="/cvp.pdf"
              download="Stephane_METSANOU_CV.pdf"
              className="inline-flex items-center gap-2 border border-white/20 hover:bg-white hover:text-black transition px-8 py-4 rounded-2xl text-lg"
            >
              <Download size={20} />
              Download CV
            </a>

          </div>

          {/* SOCIALS */}

          <div className="flex gap-5 mt-8">

            <a
              href="https://github.com/stephanedexter"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 border border-white/10 p-3 rounded-2xl hover:border-purple-500 transition"
            >
              <User size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/stephane-metsanou-750395114/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 border border-white/10 p-3 rounded-2xl hover:border-purple-500 transition"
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
          {highlights.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="group bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-md hover:border-purple-500 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]"
            >
              <h2 className="text-3xl font-bold mb-5 group-hover:text-purple-300 transition">
                {item.title}
              </h2>

              <p className="text-gray-300 leading-relaxed mb-8">
                {item.description}
              </p>

              <span className="inline-flex items-center gap-2 text-purple-300">
                Explore
                <ArrowRight size={18} />
              </span>
            </a>
          ))}
        </div>
      </motion.section>
    </main>
  );
}