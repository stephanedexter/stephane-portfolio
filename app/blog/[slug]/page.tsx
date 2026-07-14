"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "@/components/locale-provider";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function BlogArticlePage() {
  const params = useParams<{ slug: string }>();
  const t = useTranslations();
  const { blog, common } = t;

  const article = blog.articles.find((item) => item.slug === params.slug);

  if (!article) {
    return (
      <main className="px-6 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6">404</h1>
          <p className="text-[var(--text-secondary)] mb-8">This article could not be found.</p>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-6 py-3 rounded-xl"
          >
            <ArrowLeft size={18} />
            {common.backToBlog}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="px-6 py-24 overflow-hidden">
      <motion.article
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="max-w-3xl mx-auto"
      >
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[var(--accent)] hover:opacity-80 transition mb-10"
        >
          <ArrowLeft size={18} />
          {common.backToBlog}
        </Link>

        <div
          className={`h-64 rounded-[32px] bg-gradient-to-br ${article.gradient} relative overflow-hidden mb-10`}
        >
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="absolute -bottom-10 -right-10 w-52 h-52 bg-white/20 rounded-full blur-3xl"></div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <span className="text-[var(--accent)] text-sm uppercase tracking-widest">
            {article.category}
          </span>
          <span className="text-[var(--text-muted)] text-sm">{article.readTime}</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-black leading-tight mb-8">{article.title}</h1>

        <p className="text-[var(--text-secondary)] text-xl leading-relaxed mb-12">
          {article.description}
        </p>

        <div className="space-y-6">
          {article.content.map((paragraph, index) => (
            <p key={index} className="text-[var(--text-secondary)] leading-relaxed text-lg">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--surface-border)]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-6 py-3 rounded-xl font-semibold"
          >
            <ArrowLeft size={18} />
            {common.backToBlog}
          </Link>
        </div>
      </motion.article>
    </main>
  );
}
