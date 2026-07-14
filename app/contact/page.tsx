"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, User, Link as LinkIcon } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "@/components/locale-provider";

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
  const t = useTranslations();
  const { contact } = t;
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
        <p className="text-[var(--accent)] uppercase tracking-[0.3em] mb-4">{contact.eyebrow}</p>

        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 max-w-5xl">
          {contact.titlePrefix}
          <span className="text-[var(--accent)]"> {contact.titleHighlight} </span>
        </h1>

        <p className="text-[var(--text-secondary)] text-xl leading-relaxed max-w-4xl">
          {contact.intro}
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

        <div className="bg-[var(--surface)] border border-[var(--surface-border)] rounded-[40px] p-10 backdrop-blur-md">
          <h2 className="text-3xl font-bold mb-10">{contact.infoTitle}</h2>

          <div className="space-y-8">
            <div className="flex items-start gap-5">
              <div
                className="p-4 rounded-2xl"
                style={{ backgroundColor: "var(--hue-violet-soft)" }}
              >
                <Mail style={{ color: "var(--hue-violet)" }} />
              </div>

              <div>
                <p className="text-[var(--text-secondary)] mb-2">{contact.emailLabel}</p>

                <a
                  href="mailto:stephanedexter20@gmail.com"
                  className="text-lg hover:text-[var(--accent)] transition"
                >
                  stephanedexter20@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="p-4 rounded-2xl" style={{ backgroundColor: "var(--hue-sky-soft)" }}>
                <LinkIcon style={{ color: "var(--hue-sky)" }} />
              </div>

              <div>
                <p className="text-[var(--text-secondary)] mb-2">{contact.linkedinLabel}</p>

                <a
                  href="https://www.linkedin.com/in/stephane-metsanou-750395114/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg hover:text-[var(--accent)] transition"
                >
                  {contact.linkedinValue}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="bg-[var(--surface-strong)] p-4 rounded-2xl">
                <User className="text-[var(--text-secondary)]" />
              </div>

              <div>
                <p className="text-[var(--text-secondary)] mb-2">{contact.githubLabel}</p>

                <a
                  href="https://github.com/stephanedexter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg hover:text-[var(--accent)] transition"
                >
                  github.com/stephanedexter
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div
                className="p-4 rounded-2xl"
                style={{ backgroundColor: "var(--hue-emerald-soft)" }}
              >
                <MapPin style={{ color: "var(--hue-emerald)" }} />
              </div>

              <div>
                <p className="text-[var(--text-secondary)] mb-2">{contact.locationLabel}</p>

                <p className="text-lg">{contact.locationValue}</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}

        <div className="bg-[var(--surface)] border border-[var(--surface-border)] rounded-[40px] p-10 backdrop-blur-md">
          <h2 className="text-3xl font-bold mb-10">{contact.formTitle}</h2>

          <form
            className="space-y-6"
            onSubmit={async (e) => {
              e.preventDefault();

              const form = e.currentTarget;
              const formData = new FormData(form);

              try {
                const response = await fetch("https://formspree.io/f/mbdbyoev", {
                  method: "POST",
                  body: formData,
                  headers: {
                    Accept: "application/json",
                  },
                });

                if (response.ok) {
                  setStatus(contact.successMessage);
                  form.reset();
                } else {
                  setStatus(contact.errorMessage);
                }
              } catch {
                setStatus(contact.errorMessage);
              }
            }}
          >
            <input
              type="text"
              name="name"
              placeholder={contact.namePlaceholder}
              required
              className="w-full bg-[var(--surface-strong)] border border-[var(--surface-border)] rounded-2xl px-6 py-4 outline-none focus:border-[var(--accent)] transition"
            />

            <input
              type="email"
              name="email"
              placeholder={contact.emailPlaceholder}
              required
              className="w-full bg-[var(--surface-strong)] border border-[var(--surface-border)] rounded-2xl px-6 py-4 outline-none focus:border-[var(--accent)] transition"
            />

            <textarea
              name="message"
              placeholder={contact.messagePlaceholder}
              required
              rows={6}
              className="w-full bg-[var(--surface-strong)] border border-[var(--surface-border)] rounded-2xl px-6 py-4 outline-none focus:border-[var(--accent)] transition resize-none"
            />

            <button
              type="submit"
              className="bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-8 py-4 rounded-2xl font-semibold"
            >
              {contact.sendMessage}
            </button>

            {status && <p className="text-[var(--hue-emerald)] mt-4">{status}</p>}
          </form>
        </div>
      </motion.section>
    </main>
  );
}
