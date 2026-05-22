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

const certifications = [
  {
    title: "Google Data Analytics Professional Certificate",
    organization: "Google",
    description:
      "Data analytics, data visualization, SQL, spreadsheets and business intelligence.",
    gradient: "from-blue-500 to-cyan-600",
    verify: "#",
  },

  {
    title: "PwC Data Analysis & Presentation Skills",
    organization: "PwC",
    description:
      "Business analytics, reporting and professional data presentation.",
    gradient: "from-yellow-500 to-orange-600",
    verify: "#",
  },

  {
    title: "Data Science in Python",
    organization: "Python",
    description:
      "Data preprocessing, machine learning and data visualization techniques.",
    gradient: "from-green-500 to-emerald-700",
    verify: "#",
  },

  {
    title: "Deep Learning with PyTorch",
    organization: "PyTorch",
    description:
      "Deep learning and image segmentation using PyTorch frameworks.",
    gradient: "from-orange-500 to-red-600",
    verify: "#",
  },

  {
    title: "Deep Learning with Keras",
    organization: "Keras",
    description:
      "Neural networks, training pipelines and deep learning architectures.",
    gradient: "from-pink-500 to-purple-700",
    verify: "#",
  },



];

export default function CertificationsPage() {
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
          Certifications
        </p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          Professional
          <span className="text-purple-400"> Certifications </span>
          & Training
        </h1>

        <p className="text-gray-300 text-xl leading-relaxed max-w-4xl">
          Certifications and professional learning experiences
          in data science, artificial intelligence,
          optimization and analytics.
        </p>

      </motion.section>

      {/* GRID */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto"
      >

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

          {certifications.map((certification) => (

            <div
              key={certification.title}
              className="group relative bg-white/5 border border-white/10 rounded-[32px] overflow-hidden backdrop-blur-md hover:border-purple-500 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]"
            >

              {/* TOP */}

              <div
                  className={`h-52 bg-gradient-to-br ${certification.gradient} relative overflow-hidden group-hover:scale-105 transition duration-700`}
              >

                <div className="absolute inset-0 bg-black/10"></div>

                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>

              </div>

              {/* CONTENT */}

              <div className="p-8">

                <p className="text-purple-300 uppercase tracking-widest text-sm mb-3">
                  {certification.organization}
                </p>

                <h2 className="text-2xl font-bold mb-5 group-hover:text-purple-300 transition">
                  {certification.title}
                </h2>

                <p className="text-gray-300 leading-relaxed mb-8">
                  {certification.description}
                </p>

                <div className="flex gap-4">

                  <a
                    href={certification.verify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-purple-600 hover:bg-purple-500 transition px-5 py-3 rounded-xl text-sm font-semibold"
                  >
                    Verify Credential
                  </a>

                  <button className="border border-white/20 hover:bg-white hover:text-black transition px-5 py-3 rounded-xl text-sm">
                    Certificate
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