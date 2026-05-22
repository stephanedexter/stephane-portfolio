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

const publications = [
    {
      title: "Healthcare Digital Twin for Patient Pathway Planning",
      authors: "Dexter Stephane METSANOU TSAFACK",
      venue: "PhD Research — Work in Progress",
      year: "2026",
      type: "Work in Progress",
      abstract:
        "Ongoing PhD research on digital twins for healthcare systems, combining process mining, discrete-event simulation and optimization for patient pathway planning.",
      tags: ["PhD Research", "Digital Twin", "Healthcare", "Optimization"],
    },
    {
      title: "Optimization of 2D Bin Packing for Trucks and Containers",
      authors: "Dexter Stephane METSANOU TSAFACK",
      venue: "Master’s Thesis — University of Toulouse III / ENAC",
      year: "2024",
      type: "Master’s Thesis",
      abstract:
        "Master’s thesis focused on the optimization of 2D bin packing problems for logistics loading applications.",
      tags: ["Master Thesis", "Bin Packing", "Optimization", "Logistics"],
    },
    {
      title: "Cost Optimization in Supply Chain",
      authors: "Dexter Stephane METSANOU TSAFACK",
      venue: "Master’s Thesis — IMSP",
      year: "2023",
      type: "Master’s Thesis",
      abstract:
        "Research work on cost optimization in supply chain systems using operations research methods.",
      tags: ["Supply Chain", "Optimization", "Operations Research"],
    },
    {
      title: "ROADEF 2024 & PGMO 2024",
      authors: "Participant",
      venue: "Scientific Conferences",
      year: "2024",
      type: "Conference Participation",
      abstract:
        "Participation in scientific events related to operations research, optimization and decision support.",
      tags: ["Conference", "ROADEF", "PGMO", "Optimization"],
    },
  ];

  
export default function PublicationsPage() {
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
          Publications
        </p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
        Research Outputs
        <span className="text-purple-400"> & Scientific Work </span>
        </h1>

        <p className="text-gray-300 text-xl leading-relaxed max-w-4xl">
          Research publications, conference work,
          optimization projects and scientific contributions
          related to healthcare systems,
          operations research and data science.
        </p>

      </motion.section>

      {/* PUBLICATIONS */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto space-y-10"
      >

        {publications.map((publication) => (

          <div
            key={publication.title}
            className="bg-white/5 border border-white/10 rounded-[32px] p-10 backdrop-blur-md hover:border-purple-500 transition duration-500"
          >

            <div className="flex flex-wrap justify-between gap-6 mb-6">

              <div>

                <p className="text-purple-300 uppercase tracking-widest text-sm mb-3">
                  {publication.type}
                </p>

                <h2 className="text-3xl font-bold mb-4">
                  {publication.title}
                </h2>

                <p className="text-gray-400">
                  {publication.authors}
                </p>

              </div>

              <div className="text-right">

                <p className="text-white font-semibold">
                  {publication.venue}
                </p>

                <p className="text-gray-400">
                  {publication.year}
                </p>

              </div>

            </div>

            <p className="text-gray-300 leading-relaxed mb-8">
              {publication.abstract}
            </p>

            {/* TAGS */}

            <div className="flex flex-wrap gap-3 mb-8">

              {publication.tags.map((tag) => (

                <span
                  key={tag}
                  className="bg-white/10 border border-white/10 px-3 py-1 rounded-full text-sm text-gray-300"
                >
                  {tag}
                </span>

              ))}

            </div>

            {/* ACTIONS */}

            <div className="flex flex-wrap gap-4">

              <button className="bg-purple-600 hover:bg-purple-500 transition px-5 py-3 rounded-xl text-sm font-semibold">
                View PDF
              </button>

              <button className="border border-white/20 hover:bg-white hover:text-black transition px-5 py-3 rounded-xl text-sm">
                BibTeX
              </button>

              <button className="border border-white/20 hover:bg-white hover:text-black transition px-5 py-3 rounded-xl text-sm">
                Citation
              </button>

            </div>

          </div>

        ))}

      </motion.section>

    </main>
  );
}