import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import ThemeToggle from "@/components/theme-toggle";
import LanguageToggle from "@/components/language-toggle";
import Navbar from "@/components/navbar";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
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

  openGraph: {
    title:
      "Dexter Stephane METSANOU TSAFACK | Operations Research & Data Science",
  
    description:
      "PhD researcher specializing in healthcare digital twins, optimization, simulation and process mining.",
  
    url: "https://vercel.com/dexter-stephane-metsanous-projects/stephane-portfolio",
  
    siteName: "Dexter Stephane Portfolio",
  
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Dexter Stephane Portfolio",
      },
    ],
  
    locale: "en_US",
    type: "website",
  },
  
  twitter: {
    card: "summary_large_image",
    title:
      "Dexter Stephane METSANOU TSAFACK | Operations Research & Data Science",
  
    description:
      "Healthcare digital twins, optimization, simulation and process mining.",
  
    images: ["/og-image.png"],
  },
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
      <body>
      <ThemeProvider>

      <main className="min-h-screen bg-[#050816] text-white relative overflow-hidden">

        {/* BACKGROUND */}

        <div className="absolute inset-0 -z-10">

          <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-600 rounded-full blur-[150px] opacity-30"></div>

          <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[150px] opacity-30"></div>

        </div>

        {/* NAVBAR */}

        <Navbar />

        {/* PAGE CONTENT */}

        <div className="pt-24 flex-1">
          {children}
        </div>

        {/* FOOTER */}

        <footer className="border-t border-white/10 bg-black/20 backdrop-blur-md mt-24">

          <div className="max-w-7xl mx-auto px-6 py-12">

            <div className="grid md:grid-cols-3 gap-12">

              {/* LEFT */}

              <div>

                <h2 className="text-2xl font-bold mb-4">
                  Dexter Stephane
                </h2>

                <p className="text-gray-400 leading-relaxed">
                  PhD researcher in Operations Research & Data Science
                  specializing in healthcare digital twins,
                  simulation, optimization and process mining.
                </p>

              </div>

              {/* CENTER */}

              <div>

                <h3 className="text-lg font-semibold mb-5">
                  Navigation
                </h3>

                <div className="flex flex-col gap-3 text-gray-400">

                  <a href="/" className="hover:text-white transition">
                    Home
                  </a>

                  <a href="/about" className="hover:text-white transition">
                    About
                  </a>

                  <a href="/research" className="hover:text-white transition">
                    Research
                  </a>

                  <a href="/projects" className="hover:text-white transition">
                    Projects
                  </a>

                  <a href="/blog" className="hover:text-white transition">
                    Blog
                  </a>

                  <a href="/contact" className="hover:text-white transition">
                    Contact
                  </a>

                </div>

              </div>

              {/* RIGHT */}

              <div>

                <h3 className="text-lg font-semibold mb-5">
                  Connect
                </h3>

                <div className="flex flex-col gap-3 text-gray-400">

                  <a
                    href="mailto:stephanedexter20@gmail.com"
                    className="hover:text-white transition"
                  >
                    stephanedexter20@gmail.com
                  </a>

                  <a
                    href="https://github.com/stephanedexter"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    GitHub
                  </a>

                  <a
                    href="https://www.linkedin.com/in/stephane-metsanou-750395114/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    LinkedIn
                  </a>

                </div>

              </div>

            </div>

            {/* BOTTOM */}

            <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">

              <p>
                © 2026 Dexter Stephane METSANOU TSAFACK.
                All rights reserved.
              </p>

              <p>
                Built with Next.js, TailwindCSS & Framer Motion.
              </p>

            </div>

          </div>

        </footer>

      </main>
      </ThemeProvider>
      </body>
    </html>
  );
}
