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

const articles = [
  {
    title: "Digital Twins for Healthcare Systems",
    category: "Healthcare",
    readTime: "8 min read",
    description:
      "How digital twins can support patient pathway planning, healthcare simulation and operational decision-making.",
    gradient: "from-purple-600 to-blue-600",
  },

  {
    title: "Patient Pathway Clustering using Process Mining",
    category: "Process Mining",
    readTime: "10 min read",
    description:
      "Combining event logs, temporal information and resource utilization for patient trajectory clustering.",
    gradient: "from-green-500 to-emerald-700",
  },

  {
    title: "Optimization under Uncertainty in Healthcare",
    category: "Optimization",
    readTime: "7 min read",
    description:
      "Using stochastic optimization and simulation for healthcare resource allocation and planning.",
    gradient: "from-orange-500 to-red-700",
  },

  {
    title: "Discrete-Event Simulation for Patient Flows",
    category: "Simulation",
    readTime: "6 min read",
    description:
      "Simulation-based evaluation of healthcare systems and patient flow management strategies.",
    gradient: "from-pink-500 to-purple-700",
  },

  {
    title: "Machine Learning for Healthcare Analytics",
    category: "Machine Learning",
    readTime: "9 min read",
    description:
      "Applications of machine learning and predictive analytics for healthcare operations.",
    gradient: "from-cyan-500 to-blue-700",
  },

  {
    title: "Conformance Checking in Patient Pathways",
    category: "Process Mining",
    readTime: "11 min read",
    description:
      "Analyzing deviations between theoretical and observed patient pathways using process mining techniques.",
    gradient: "from-yellow-500 to-orange-600",
  },
];

export default function BlogPage() {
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
          Blog
        </p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          Scientific
          <span className="text-purple-400"> Articles </span>
          & Insights
        </h1>

        <p className="text-gray-300 text-xl leading-relaxed max-w-4xl">
          Thoughts, research insights and technical articles
          about optimization, healthcare systems,
          simulation, process mining and data science.
        </p>

      </motion.section>

      {/* ARTICLES */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {articles.map((article) => (

            <article
              key={article.title}
              className="group relative bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-md hover:border-purple-500 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]"            
            >
            
              {/* HEADER */}

              <div
                  className={`h-52 bg-gradient-to-br ${article.gradient} relative overflow-hidden group-hover:scale-105 transition duration-700`}

              >

                <div className="absolute inset-0 bg-black/10"></div>

                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

              </div>

              {/* CONTENT */}

              <div className="p-8">

                <div className="flex justify-between items-center mb-5">

                  <span className="text-purple-300 text-sm uppercase tracking-widest">
                    {article.category}
                  </span>

                  <span className="text-gray-400 text-sm">
                    {article.readTime}
                  </span>

                </div>

                <h2 className="text-2xl font-bold mb-5 group-hover:text-purple-300 transition">
                  {article.title}
                </h2>

                <p className="text-gray-300 leading-relaxed mb-8">
                  {article.description}
                </p>

                <button className="bg-purple-600 hover:bg-purple-500 transition px-5 py-3 rounded-xl text-sm font-semibold">
                  Read Article
                </button>

              </div>

            </article>

          ))}

        </div>

      </motion.section>

    </main>
  );
}