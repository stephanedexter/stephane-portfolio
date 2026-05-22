"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, User, Link } from "lucide-react";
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

export default function ContactPage() {
const [status, setStatus] = useState("");
  return (
    <main className="px-6 py-24 overflow-hidden">

      {/* HERO */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto mb-24"
      >

        <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
          Contact
        </p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          Let’s
          <span className="text-purple-400"> Connect </span>
        </h1>

        <p className="text-gray-300 text-xl leading-relaxed max-w-4xl">
          Open to research collaborations, academic opportunities,
          optimization projects and healthcare analytics discussions.
        </p>

      </motion.section>

      {/* CONTENT */}

      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10"
      >

        {/* LEFT */}

        <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 backdrop-blur-md">

          <h2 className="text-3xl font-bold mb-10">
            Contact Information
          </h2>

          <div className="space-y-8">

            <div className="flex items-start gap-5">

              <div className="bg-purple-500/20 p-4 rounded-2xl">
                <Mail className="text-purple-300" />
              </div>

              <div>
                <p className="text-gray-400 mb-2">
                  Email
                </p>

                <a
                  href="mailto:stephanedexter20@gmail.com"
                  className="text-lg hover:text-purple-300 transition"
                >
                  stephanedexter20@gmail.com
                </a>
              </div>

            </div>

            <div className="flex items-start gap-5">

              <div className="bg-blue-500/20 p-4 rounded-2xl">
                <Link className="text-blue-300" />
              </div>

              <div>
                <p className="text-gray-400 mb-2">
                  LinkedIn
                </p>

                <a
                  href="https://www.linkedin.com/in/stephane-metsanou-750395114/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg hover:text-blue-300 transition"
                >
                  View Profile
                </a>
              </div>

            </div>

            <div className="flex items-start gap-5">

              <div className="bg-gray-500/20 p-4 rounded-2xl">
                <User className="text-gray-300" />
              </div>

              <div>
                <p className="text-gray-400 mb-2">
                  GitHub
                </p>

                <a
                  href="https://github.com/stephanedexter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg hover:text-white transition"
                >
                  github.com/stephanedexter
                </a>
              </div>

            </div>

            <div className="flex items-start gap-5">

              <div className="bg-green-500/20 p-4 rounded-2xl">
                <MapPin className="text-green-300" />
              </div>

              <div>
                <p className="text-gray-400 mb-2">
                  Location
                </p>

                <p className="text-lg">
                  Tours, France
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 backdrop-blur-md">

          <h2 className="text-3xl font-bold mb-10">
            Send a Message
          </h2>


        <form
            className="space-y-6"
            onSubmit={async (e) => {
                e.preventDefault();

                const form = e.currentTarget;
                const formData = new FormData(form);

                const response = await fetch("https://formspree.io/f/mbdbyoev", {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json",
                },
                });

                if (response.ok) {
                setStatus("Message sent successfully ✅");
                form.reset();
                } else {
                setStatus("Something went wrong. Please try again.");
                }
            }}
            >

            
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple-500 transition"
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple-500 transition"
            />

            <textarea
              name="massage"
              placeholder="Your Message"
              required
              rows={6}
              className="w-full bg-black/20 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-purple-500 transition resize-none"
            />

            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-500 transition px-8 py-4 rounded-2xl font-semibold"
            >
              Send Message
            </button>
            {status && (
            <p className="text-green-300 mt-4">
                {status}
            </p>
            )}

          </form>

        </div>

      </motion.section>

    </main>
  );
}