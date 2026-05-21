import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Dexter Stephane METSANOU TSAFACK | Operations Research & Data Science",

  description:
    "PhD researcher in Operations Research and Data Science specializing in healthcare digital twins, patient pathway modeling, optimization, simulation, and process mining.",

  keywords: [
    "Operations Research",
    "Data Science",
    "Optimization",
    "Healthcare Digital Twin",
    "Simulation",
    "Process Mining",
    "Machine Learning",
    "Patient Pathways",
    "Healthcare Analytics",
  ],

  authors: [
    {
      name: "Dexter Stephane METSANOU TSAFACK",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
