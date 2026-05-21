"use client";
import { motion } from "framer-motion";
import { Mail, Link, User, Menu, X } from "lucide-react";
import { useState } from "react";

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


export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="min-h-screen bg-[#050816] text-white relative overflow-hidden">

      {/* BACKGROUND EFFECTS */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-600 rounded-full blur-[150px] opacity-30"></div>

        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px] opacity-30"></div>

      </div>

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-black/20 border-b border-white/10 z-50">

        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          
          <h1 className="text-2xl font-bold">
          Dexter Stephane METSANOU TSAFACK

          </h1>

          {/* DESKTOP MENU */}

            <div className="hidden md:flex gap-8 text-gray-300">
              <a href="#about" className="hover:text-white transition">
                About
              </a>

              <a href="#experience" className="hover:text-white transition">
                Experience
              </a>

              <a href="#projects" className="hover:text-white transition">
                Projects
              </a>

              <a href="#contact" className="hover:text-white transition">
                Contact
              </a>
            </div>

            {/* MOBILE BUTTON */}

            <button
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

        </div>
      </nav>


      {/* MOBILE MENU */}

      {menuOpen && (
        <div className="fixed top-20 left-0 w-full bg-[#050816] border-b border-white/10 z-40 md:hidden">

          <div className="flex flex-col items-center gap-6 py-10 text-lg">

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>

            <a
              href="#experience"
              onClick={() => setMenuOpen(false)}
            >
              Experience
            </a>

            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>

          </div>

        </div>
      )}


      {/* HERO SECTION */}
      <motion.section
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          /*className="h-screen flex flex-col justify-center items-center text-center px-6 relative z-10"*/
          className="h-screen flex flex-col justify-center items-center text-center px-6 pt-80 relative z-10"
        >        
        <p className="text-purple-400 mb-4 text-lg tracking-widest">
          OPERATIONS RESEARCH • DATA SCIENCE • OPTIMIZATION
        </p>

        <div className="mb-8">
          <img
            src="/photo.png"
            alt="Dexter Stephane METSANOU TSAFACK"
            className="w-35 h-60 rounded-full object-cover border-4 border-purple-500 shadow-3xl shadow-purple-500/30"
          />
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold mb-6">
          Dexter Stephane METSANOU TSAFACK
        </h1>

        <p className="max-w-3xl text-gray-300 text-lg md:text-2xl leading-relaxed mb-10">
          Research engineer, PhD Student working on healthcare digital twins,
          patient pathway modeling, simulation, optimization,
          and process mining for healthcare systems.
        </p>

        <div className="flex flex-wrap gap-5 justify-center relative z-3">
          
          <button className="bg-purple-600 hover:bg-purple-500 transition px-8 py-4 rounded-3xl text-lg font-semibold">
            View Projects
          </button>

          <a
            href="/cvp.pdf"
            download="Stephane_METSANOU_CV.pdf"
            className="inline-flex items-center justify-center border border-gray-400 hover:bg-white hover:text-black transition px-8 py-4 rounded-3xl text-lg cursor-pointer relative z-50  pointer-events-auto">
            Download CV
          </a>

        </div>

      </motion.section>


      {/* ABOUT SECTION */}

      {/*<section className="py-32 px-6 max-w-6xl mx-auto relative z-10" id="about">*/}
      <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-32 px-6 max-w-6xl mx-auto relative z-10"
          id="about"
        >

        <div className="mb-16">
          <p className="text-purple-400 uppercase tracking-widest mb-3">
            About Me
          </p>

          <h2 className="text-5xl font-bold">
            Research & Expertise
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-purple-500 transition">
            
            <h3 className="text-2xl font-bold mb-5">
              PhD Research
            </h3>

            <p className="text-gray-300 leading-relaxed">
              My research focuses on healthcare digital twins,
              patient pathway modeling, process mining,
              discrete-event simulation, and optimization
              under uncertainty for healthcare systems.
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm hover:border-purple-500 transition">
            
            <h3 className="text-2xl font-bold mb-5">
              Technical Skills
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>• Python & Data Science</li>
              <li>• Optimization (Gurobi, CPLEX)</li>
              <li>• Machine Learning</li>
              <li>• Process Mining</li>
              <li>• Discrete-Event Simulation</li>
              <li>• Healthcare Analytics</li>
            </ul>

          </div>

        </div>

        </motion.section>


          {/* EXPERIENCE SECTION */}

          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="py-32 px-6 max-w-6xl mx-auto relative z-10"
            id="experience"
          >

            <div className="mb-20">
              <p className="text-purple-400 uppercase tracking-widest mb-3">
                Experience
              </p>

              <h2 className="text-5xl font-bold">
                Professional Journey
              </h2>
            </div>

            <div className="space-y-12 border-l border-white/10 pl-8">

              <div className="relative">
                <div className="absolute -left-[41px] top-2 w-5 h-5 rounded-full bg-purple-500"></div>
                <p className="text-sm text-purple-300 mb-2">2025 — Present</p>
                <h3 className="text-2xl font-bold mb-3">
                  PhD Researcher — University of Tours, LIFAT / ROOT Team
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Research on healthcare digital twins for patient pathway planning,
                  combining process mining, discrete-event simulation, mathematical
                  optimization and uncertainty modeling to support decision-making in
                  healthcare systems.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] top-2 w-5 h-5 rounded-full bg-blue-500"></div>
                <p className="text-sm text-blue-300 mb-2">2024 — 2025</p>
                <h3 className="text-2xl font-bold mb-3">
                  Research Engineer — University of Tours
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Development of data-driven models for healthcare operations,
                  patient flow analysis, simulation experiments and optimization-based
                  decision support tools for complex care pathways.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] top-2 w-5 h-5 rounded-full bg-green-500"></div>
                <p className="text-sm text-green-300 mb-2">2024</p>
                <h3 className="text-2xl font-bold mb-3">
                  Optimization Research Intern — Renault Group
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Designed and evaluated optimization approaches for 2D bin packing
                  and vehicle/container loading problems, including mathematical
                  modeling, algorithmic testing and performance comparison.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] top-2 w-5 h-5 rounded-full bg-orange-500"></div>
                <p className="text-sm text-orange-300 mb-2">Previous Experience</p>
                <h3 className="text-2xl font-bold mb-3">
                  Optimization & Data Analysis Intern — SOBEBRA
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Contributed to operational performance improvement through data
                  analysis, process modeling, resource planning and optimization of
                  industrial decision-making processes.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] top-2 w-5 h-5 rounded-full bg-pink-500"></div>
                <p className="text-sm text-pink-300 mb-2">2017 — 2020</p>
                <h3 className="text-2xl font-bold mb-3">
                  Digital Transformation & Data Analyst — Universal Business & Tour
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Supported digital transformation initiatives through business data
                  analysis, process improvement, coordination of digital tools and
                  reporting solutions for operational monitoring.
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[41px] top-2 w-5 h-5 rounded-full bg-cyan-500"></div>
                <p className="text-sm text-cyan-300 mb-2">Academic Projects</p>
                <h3 className="text-2xl font-bold mb-3">
                  Data Science, Machine Learning & Operations Research Projects
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  Built analytical and optimization models using Python, machine
                  learning, mathematical programming, simulation and data visualization
                  for logistics, healthcare, planning and decision-support problems.
                </p>
              </div>

            </div>
          </motion.section>


        {/* PROJECTS SECTION */}

        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-32 px-6 max-w-6xl mx-auto relative z-10"
          id="projects"
        >
        

          <div className="mb-16">
            <p className="text-purple-400 uppercase tracking-widest mb-3">
              Projects
            </p>

            <h2 className="text-5xl font-bold">
              Featured Work
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* PROJECT 1 */}

            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

              <div className="h-52 bg-gradient-to-br from-purple-600 to-blue-600"></div>

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-4">
                  Healthcare Digital Twin
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  Digital twin architecture for healthcare systems
                  integrating simulation, optimization,
                  process mining, and patient pathways.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                    Python
                  </span>

                  <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                    Simulation
                  </span>

                  <span className="bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full text-sm">
                    Optimization
                  </span>
                </div>

              </div>

            </div>

            {/* PROJECT 2 */}

            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

              <div className="h-52 bg-gradient-to-br from-green-500 to-emerald-700"></div>

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-4">
                  Patient Pathway Clustering
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  Clustering patient trajectories using
                  temporal, resource, and activity-based
                  similarity measures.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm">
                    Machine Learning
                  </span>

                  <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
                    Process Mining
                  </span>

                  <span className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm">
                    Data Science
                  </span>
                </div>

              </div>

            </div>

            {/* PROJECT 3 */}

            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

              <div className="h-52 bg-gradient-to-br from-orange-500 to-red-700"></div>

              <div className="p-8">

                <h3 className="text-2xl font-bold mb-4">
                  Optimization Models
                </h3>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  Mathematical optimization models for
                  healthcare planning, logistics,
                  and resource allocation.
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="bg-orange-500/20 text-orange-300 px-3 py-1 rounded-full text-sm">
                    Gurobi
                  </span>

                  <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-sm">
                    CPLEX
                  </span>

                  <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm">
                    OR
                  </span>
                </div>

              </div>

            </div>

          </div>

        </motion.section>


          {/* CONTACT SECTION */}

          <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="py-32 px-6 max-w-6xl mx-auto relative z-10"
            id="contact"
          >

            <p className="text-purple-400 uppercase tracking-widest mb-3">
              Contact
            </p>

            <h2 className="text-5xl font-bold mb-8">
              Let’s Work Together
            </h2>

            <p className="text-gray-300 text-lg leading-relaxed mb-12 max-w-2xl mx-auto">
              Interested in research collaborations, healthcare analytics,
              optimization, simulation, or data science projects?
              Feel free to get in touch.
            </p>

            <div className="flex flex-wrap justify-center gap-6">

              <a
                href="mailto:stephanedexter20@gmail.com"
                rel="noopener noreferrer"
                className="bg-purple-600 hover:bg-purple-500 transition px-8 py-4 rounded-2xl text-lg font-semibold"
              >
                <div className="flex items-center gap-2">
                  <Mail size={20} />
                  Email Me
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/stephane-metsanou-750395114/"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 hover:bg-white hover:text-black transition px-8 py-4 rounded-2xl text-lg"
              >
                <div className="flex items-center gap-2">
                  <Link size={20} />
                  LinkedIn
                </div>
              </a>

              <a
                href="https://github.com/stephanedexter"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 hover:bg-white hover:text-black transition px-8 py-4 rounded-2xl text-lg"
              >
                <div className="flex items-center gap-2">
                  <User size={20} />
                  GitHub
                </div>
              </a>

            </div>

          </motion.section>



          {/* FOOTER */}

          <footer className="border-t border-white/10 py-10 px-6 text-center text-gray-400 relative z-10">

          <h3 className="text-2xl font-bold text-white mb-3">
            Dexter Stephane METSANOU TSAFACK
          </h3>

          <p className="mb-6">
            Operations Research • Data Science • Optimization
          </p>

          <div className="flex justify-center gap-6 mb-6">

            <a
              href="https://www.linkedin.com/in/stephane-metsanou-750395114/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/stephanedexter/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              GitHub
            </a>

            <a
              href="mailto:stephanedexter20@gmail.com"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Email
            </a>

          </div>

          <p className="text-sm text-gray-500">
            © 2026 Dexter Stephane METSANOU TSAFACK. All rights reserved.
          </p>

          </footer>


    </main>
  );
}