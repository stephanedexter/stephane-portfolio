"use client";

import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

const researchAxes = [
  {
    title: "Healthcare Digital Twin",
    tag: "Digital Twin",
    color: "text-purple-300",
    border: "hover:border-purple-500",
    description:
      "Design of a digital twin architecture for hospital systems, connecting real patient pathways, resources, event logs, simulation models and optimization modules.",
  },
  {
    title: "Patient Pathway Modeling",
    tag: "Care Pathways",
    color: "text-blue-300",
    border: "hover:border-blue-500",
    description:
      "Modeling theoretical and observed patient pathways by integrating activities, temporal constraints, resources, deviations and clinical trajectory evolution.",
  },
  {
    title: "Process Mining",
    tag: "Event Logs",
    color: "text-green-300",
    border: "hover:border-green-500",
    description:
      "Discovery and conformance analysis of patient pathways from event logs to detect deviations, recurrent variants and organizational patterns.",
  },
  {
    title: "Discrete-Event Simulation",
    tag: "Simulation",
    color: "text-pink-300",
    border: "hover:border-pink-500",
    description:
      "Simulation of patient flows and hospital resource utilization to evaluate scenarios, waiting times, occupancy rates and organizational strategies.",
  },
  {
    title: "Optimization under Uncertainty",
    tag: "Optimization",
    color: "text-orange-300",
    border: "hover:border-orange-500",
    description:
      "Development of optimization models for resource allocation, planning and decision support while considering uncertainty and dynamic system evolution.",
  },
  {
    title: "Decision Support Systems",
    tag: "Planning",
    color: "text-cyan-300",
    border: "hover:border-cyan-500",
    description:
      "Integration of data, simulation and optimization outputs into operational recommendations for healthcare managers and decision-makers.",
  },
];

export default function ResearchPage() {
  return (
    <main className="px-6 py-24 overflow-hidden">
      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-32"
      >
        <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
          Research
        </p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          Digital Twins for
          <span className="text-purple-400"> Healthcare Pathway Planning</span>
        </h1>

        <p className="text-gray-300 text-xl leading-relaxed max-w-4xl mb-10">
          My PhD research focuses on modeling and planning patient care pathways
          by integrating uncertainty, dynamic system evolution, process mining,
          discrete-event simulation and optimization.
        </p>

        <div className="flex flex-wrap gap-4">
          <span className="bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full">
            Healthcare Systems
          </span>
          <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full">
            Patient Pathways
          </span>
          <span className="bg-green-500/20 text-green-300 px-4 py-2 rounded-full">
            Process Mining
          </span>
          <span className="bg-pink-500/20 text-pink-300 px-4 py-2 rounded-full">
            DES Simulation
          </span>
          <span className="bg-orange-500/20 text-orange-300 px-4 py-2 rounded-full">
            Optimization
          </span>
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
          {researchAxes.map((axis) => (
            <div
              key={axis.title}
              className={`bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md transition ${axis.border}`}
            >
              <p className={`${axis.color} uppercase tracking-widest text-sm mb-4`}>
                {axis.tag}
              </p>

              <h2 className="text-2xl font-bold mb-5">
                {axis.title}
              </h2>

              <p className="text-gray-300 leading-relaxed">
                {axis.description}
              </p>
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
        <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 md:p-14 backdrop-blur-md">
          <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
            Research Vision
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            From hospital data to decision support
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            The objective is to build a decision-support framework where real
            hospital data continuously informs virtual models. These models are
            used to analyze pathway deviations, simulate possible future states,
            evaluate planning scenarios and support resource allocation
            decisions.
          </p>

          <div className="grid md:grid-cols-4 gap-6 mt-10">
            <div className="bg-black/20 border border-white/10 rounded-2xl p-6">
              <p className="text-3xl font-bold text-purple-300 mb-2">01</p>
              <p className="text-gray-300">Collect event logs</p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-6">
              <p className="text-3xl font-bold text-blue-300 mb-2">02</p>
              <p className="text-gray-300">Analyze patient pathways</p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-6">
              <p className="text-3xl font-bold text-green-300 mb-2">03</p>
              <p className="text-gray-300">Simulate care systems</p>
            </div>

            <div className="bg-black/20 border border-white/10 rounded-2xl p-6">
              <p className="text-3xl font-bold text-pink-300 mb-2">04</p>
              <p className="text-gray-300">Optimize decisions</p>
            </div>
          </div>
        </div>
      </motion.section>
    </main>
  );
}