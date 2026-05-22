"use client";

import { motion } from "framer-motion";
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

const demos = [
  {
    title: "Patient Pathway Clustering",
    description:
      "Interactive visualization of patient clustering based on activities, resources and temporal trajectories.",
    gradient: "from-purple-600 to-blue-600",
    tags: ["Clustering", "Healthcare", "Machine Learning"],
  },

  {
    title: "Healthcare Digital Twin",
    description:
      "Simulation-oriented representation of healthcare systems integrating patient flows and resources.",
    gradient: "from-green-500 to-emerald-700",
    tags: ["Digital Twin", "Simulation", "Optimization"],
  },

  {
    title: "Process Mining Explorer",
    description:
      "Exploration of patient event logs and conformance checking visualizations.",
    gradient: "from-orange-500 to-red-700",
    tags: ["Process Mining", "Event Logs", "Conformance"],
  },

  {
    title: "Hospital Resource Dashboard",
    description:
      "Interactive dashboards for occupancy, waiting times and resource utilization analysis.",
    gradient: "from-cyan-500 to-blue-700",
    tags: ["Dashboard", "Analytics", "Healthcare"],
  },
];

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
  return (
    <main className="px-6 py-24 overflow-hidden">

      {/* HERO */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-32"
      >

        <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
          Interactive Demos
        </p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          Visualizations
          <span className="text-purple-400"> & Research Demos </span>
        </h1>

        <p className="text-gray-300 text-xl leading-relaxed max-w-4xl">
          Interactive demonstrations and visual analytics
          related to healthcare systems, simulation,
          clustering and optimization.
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
        <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-md">
          <h2 className="text-3xl font-bold mb-3">
            Patient Flow Dashboard
          </h2>

          <p className="text-gray-300 mb-8">
            Weekly patient volume across the simulated healthcare system.
          </p>

          <div className="h-80 min-h-[320px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={patientFlowData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="patients" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 backdrop-blur-md">
          <h2 className="text-3xl font-bold mb-3">
            Waiting Time Evolution
          </h2>

          <p className="text-gray-300 mb-8">
            Average waiting time evolution in the simulated pathway.
          </p>

          <div className="h-80 min-h-[320px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={patientFlowData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="waiting" strokeWidth={3} />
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

          {demos.map((demo) => (

            <div
              key={demo.title}
              className="group relative bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-md hover:border-purple-500 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]"
            >

              {/* HEADER */}

              <div
                className={`h-56 bg-gradient-to-br ${demo.gradient} relative overflow-hidden group-hover:scale-105 transition duration-700`}
              >

                <div className="absolute inset-0 bg-black/10"></div>

                <div className="absolute -bottom-10 -right-10 w-52 h-52 bg-white/10 rounded-full blur-3xl"></div>

              </div>

              {/* CONTENT */}

              <div className="p-8">

                <h2 className="text-3xl font-bold mb-5 group-hover:text-purple-300 transition">
                  {demo.title}
                </h2>

                <p className="text-gray-300 leading-relaxed mb-8">
                  {demo.description}
                </p>

                {/* TAGS */}

                <div className="flex flex-wrap gap-3 mb-8">

                  {demo.tags.map((tag) => (

                    <span
                      key={tag}
                      className="bg-white/10 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300"
                    >
                      {tag}
                    </span>

                  ))}

                </div>

                {/* BUTTONS */}

                <div className="flex gap-4">

                  <button className="bg-purple-600 hover:bg-purple-500 transition px-5 py-3 rounded-xl text-sm font-semibold">
                    Open Demo
                  </button>

                  <button className="border border-white/20 hover:bg-white hover:text-black transition px-5 py-3 rounded-xl text-sm">
                    Details
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </motion.section>

    </main>
  );
}