"use client";

import { motion } from "framer-motion";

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

export default function AboutPage() {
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

            <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
              ABOUT ME
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Researcher in
              <span className="text-purple-400"> Operations Research </span>
              & Data Science
            </h1>

            <p className="text-gray-300 text-xl leading-relaxed mb-8">
              PhD researcher specializing in healthcare digital twins,
              patient pathway modeling, process mining,
              simulation and optimization for healthcare systems.
            </p>

            <div className="flex flex-wrap gap-4">

              <span className="bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full">
                Digital Twins
              </span>

              <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full">
                Optimization
              </span>

              <span className="bg-green-500/20 text-green-300 px-4 py-2 rounded-full">
                Simulation
              </span>

              <span className="bg-pink-500/20 text-pink-300 px-4 py-2 rounded-full">
                Process Mining
              </span>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative">

            <div className="absolute inset-0 bg-purple-600 blur-[120px] opacity-20 rounded-full"></div>

            <div className="relative bg-white/5 border border-white/10 backdrop-blur-md rounded-[40px] p-10">

              <img
                src="/photo.png"
                alt="Dexter Stephane"
                className="w-52 h-52 rounded-full object-cover mx-auto mb-8 border-4 border-purple-500 shadow-2xl shadow-purple-500/30"
              />

              <div className="space-y-5 text-gray-300">

                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span>PhD Field</span>
                  <span className="text-white">
                    Operations Research
                  </span>
                </div>

                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span>Institution</span>
                  <span className="text-white">
                    University of Tours
                  </span>
                </div>

                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span>Research Area</span>
                  <span className="text-white">
                    Healthcare Systems
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Languages</span>
                  <span className="text-white">
                    FR / EN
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

          <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
            EXPERIENCE
          </p>

          <h2 className="text-5xl font-bold">
            Professional Journey
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-purple-500 transition">

            <h3 className="text-2xl font-bold mb-4">
              PhD Researcher
            </h3>

            <p className="text-purple-300 mb-4">
              University of Tours — LIFAT / ROOT
            </p>

            <p className="text-gray-300 leading-relaxed">
              Research on healthcare digital twins,
              process mining, patient pathway analysis,
              simulation and optimization under uncertainty.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-blue-500 transition">

            <h3 className="text-2xl font-bold mb-4">
              Renault Group
            </h3>

            <p className="text-blue-300 mb-4">
              Optimization R&D Engineer
            </p>

            <p className="text-gray-300 leading-relaxed">
              Development of optimization approaches
              for 2D bin packing and logistics loading problems.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-green-500 transition">

            <h3 className="text-2xl font-bold mb-4">
              SOBEBRA
            </h3>

            <p className="text-green-300 mb-4">
              Optimization Engineer
            </p>

            <p className="text-gray-300 leading-relaxed">
              Resource planning optimization,
              operational analysis and performance evaluation.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-pink-500 transition">

            <h3 className="text-2xl font-bold mb-4">
              Data Science & AI
            </h3>

            <p className="text-pink-300 mb-4">
              Research & Projects
            </p>

            <p className="text-gray-300 leading-relaxed">
              Machine learning, clustering,
              predictive analytics, deep learning
              and healthcare data analysis.
            </p>

          </div>

        </div>

      </motion.section>

    </main>
  );
}