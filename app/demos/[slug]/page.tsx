"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useTranslations } from "@/components/locale-provider";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const clusterData = [
  { name: "C1", size: 320 },
  { name: "C2", size: 275 },
  { name: "C3", size: 240 },
  { name: "C4", size: 210 },
  { name: "C5", size: 195 },
];

const occupancyData = [
  { day: "Mon", occupancy: 71 },
  { day: "Tue", occupancy: 74 },
  { day: "Wed", occupancy: 78 },
  { day: "Thu", occupancy: 82 },
  { day: "Fri", occupancy: 85 },
  { day: "Sat", occupancy: 69 },
  { day: "Sun", occupancy: 64 },
];

const variantData = [
  { name: "Variant A", count: 620 },
  { name: "Variant B", count: 410 },
  { name: "Variant C", count: 285 },
  { name: "Variant D", count: 160 },
];

const resourceData = [
  { name: "Beds", utilization: 78 },
  { name: "Nurses", utilization: 88 },
  { name: "Physicians", utilization: 65 },
  { name: "Imaging", utilization: 54 },
  { name: "Lab", utilization: 71 },
];

function DemoChart({ slug }: { slug: string }) {
  switch (slug) {
    case "patient-pathway-clustering":
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={clusterData}>
            <XAxis dataKey="name" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" />
            <Tooltip />
            <Bar dataKey="size" fill="var(--hue-violet)" />
          </BarChart>
        </ResponsiveContainer>
      );
    case "healthcare-digital-twin":
      return (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={occupancyData}>
            <XAxis dataKey="day" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" />
            <Tooltip />
            <Line type="monotone" dataKey="occupancy" strokeWidth={3} stroke="var(--hue-emerald)" />
          </LineChart>
        </ResponsiveContainer>
      );
    case "process-mining-explorer":
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={variantData}>
            <XAxis dataKey="name" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" />
            <Tooltip />
            <Bar dataKey="count" fill="var(--accent)" />
          </BarChart>
        </ResponsiveContainer>
      );
    case "hospital-resource-dashboard":
    default:
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={resourceData}>
            <XAxis dataKey="name" stroke="var(--text-muted)" />
            <YAxis stroke="var(--text-muted)" />
            <Tooltip />
            <Bar dataKey="utilization" fill="var(--hue-cyan)" />
          </BarChart>
        </ResponsiveContainer>
      );
  }
}

export default function DemoDetailPage() {
  const params = useParams<{ slug: string }>();
  const t = useTranslations();
  const { demos, common } = t;

  const demo = demos.items.find((item) => item.slug === params.slug);

  if (!demo) {
    return (
      <main className="px-6 py-24">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6">404</h1>
          <p className="text-[var(--text-secondary)] mb-8">This demo could not be found.</p>
          <Link
            href="/demos"
            className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-6 py-3 rounded-xl"
          >
            <ArrowLeft size={18} />
            {common.backToDemos}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="px-6 py-24 overflow-hidden">
      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="max-w-5xl mx-auto">
        <Link
          href="/demos"
          className="inline-flex items-center gap-2 text-[var(--accent)] hover:opacity-80 transition mb-10"
        >
          <ArrowLeft size={18} />
          {common.backToDemos}
        </Link>

        <div
          className={`h-56 rounded-[32px] bg-gradient-to-br ${demo.gradient} relative overflow-hidden mb-10`}
        >
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="absolute -bottom-10 -right-10 w-52 h-52 bg-white/20 rounded-full blur-3xl"></div>
        </div>

        <div className="flex flex-wrap gap-3 mb-6">
          {demo.tags.map((tag) => (
            <span
              key={tag}
              className="bg-[var(--surface-strong)] border border-[var(--surface-border)] px-3 py-1 rounded-full text-sm text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-4xl md:text-5xl font-black leading-tight mb-8">{demo.title}</h1>

        <p className="text-[var(--text-secondary)] text-xl leading-relaxed mb-12">
          {demo.longDescription}
        </p>

        {/* METRICS */}

        <div className="grid sm:grid-cols-3 gap-6 mb-12">
          {demo.metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-[var(--surface)] border border-[var(--surface-border)] rounded-2xl p-6 text-center"
            >
              <p className="text-3xl font-bold text-[var(--accent)] mb-2">{metric.value}</p>
              <p className="text-[var(--text-secondary)] text-sm">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* CHART */}

        <div className="bg-[var(--surface)] border border-[var(--surface-border)] rounded-[32px] p-8 backdrop-blur-md mb-12">
          <div className="h-96 min-h-[320px] w-full min-w-0">
            <DemoChart slug={demo.slug} />
          </div>
        </div>

        <Link
          href="/demos"
          className="inline-flex items-center gap-2 bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-contrast)] transition px-6 py-3 rounded-xl font-semibold"
        >
          <ArrowLeft size={18} />
          {common.backToDemos}
        </Link>
      </motion.div>
    </main>
  );
}
