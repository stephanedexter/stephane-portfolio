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

const projects = [
  {
    title: "Healthcare Digital Twin",
    description:
      "Digital twin architecture for healthcare systems integrating patient pathways, process mining, simulation and optimization.",
    technologies: [
      "Python",
      "Simulation",
      "Optimization",
      "Process Mining",
    ],
    gradient: "from-purple-600 to-blue-600",
    github: "https://github.com/stephanedexter",
  },

  {
    title: "Patient Pathway Clustering",
    description:
      "Clustering patient trajectories using temporal, resource and activity-based similarity measures for healthcare analytics.",
    technologies: [
      "Machine Learning",
      "Clustering",
      "Healthcare Analytics",
      "Python",
    ],
    gradient: "from-green-500 to-emerald-700",
    github: "https://github.com/stephanedexter",
  },

  {
    title: "2D Bin Packing Optimization",
    description:
      "Optimization model and algorithms for truck and container loading developed during my Renault Group internship.",
    technologies: [
      "Operations Research",
      "Optimization",
      "Gurobi",
      "CPLEX",
    ],
    gradient: "from-orange-500 to-red-700",
    github: "https://github.com/stephanedexter",
  },

  {
    title: "Process Mining for Healthcare",
    description:
      "Conformance checking and patient pathway discovery from healthcare event logs using process mining techniques.",
    technologies: [
      "PM4Py",
      "Event Logs",
      "Conformance",
      "Python",
    ],
    gradient: "from-cyan-500 to-blue-700",
    github: "https://github.com/stephanedexter",
  },

  {
    title: "Airport Optimization Projects",
    description:
      "Aircraft landing scheduling and airport counter allocation under uncertainty and operational constraints.",
    technologies: [
      "Stochastic Optimization",
      "Scheduling",
      "Simulation",
      "Operations Research",
    ],
    gradient: "from-pink-500 to-purple-700",
    github: "https://github.com/stephanedexter",
  },

  {
    title: "Deep Learning Projects",
    description:
      "Image segmentation, anomaly detection and machine learning projects using TensorFlow and PyTorch.",
    technologies: [
      "TensorFlow",
      "PyTorch",
      "Deep Learning",
      "Computer Vision",
    ],
    gradient: "from-yellow-500 to-orange-600",
    github: "https://github.com/stephanedexter",
  },
];

export default function ProjectsPage() {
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
          Projects
        </p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          Research,
          <span className="text-purple-400"> Optimization </span>
          & AI Projects
        </h1>

        <p className="text-gray-300 text-xl leading-relaxed max-w-4xl">
          A selection of research, optimization, simulation,
          machine learning and healthcare analytics projects
          developed during academic and industrial experiences.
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

          {projects.map((project) => (

            <div
              key={project.title}
              className="group relative bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-md hover:border-purple-500 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]"            >

              {/* TOP VISUAL */}

              <div
                className={`h-52 bg-gradient-to-br ${project.gradient} relative overflow-hidden group-hover:scale-105 transition duration-700`}
              >

                <div className="absolute inset-0 bg-black/10"></div>

                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

              </div>

              {/* CONTENT */}

              <div className="p-8">

                <h2 className="text-2xl font-bold mb-5 group-hover:text-purple-300 transition">
                  {project.title}
                </h2>

                <p className="text-gray-300 leading-relaxed mb-8">
                  {project.description}
                </p>

                {/* TAGS */}

                <div className="flex flex-wrap gap-3 mb-8">

                  {project.technologies.map((tech) => (

                    <span
                      key={tech}
                      className="bg-white/10 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300"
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
                    className="bg-purple-600 hover:bg-purple-500 transition px-5 py-3 rounded-xl text-sm font-semibold"
                  >
                    GitHub
                  </a>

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