import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { defaultLocale, getDictionary, isLocale } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://stephane-portfolio.vercel.app";

async function getLocaleFromCookies() {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get("locale")?.value;
  return isLocale(cookieLocale) ? cookieLocale : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromCookies();
  const t = getDictionary(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: t.metaTitle,
    description: t.metaDescription,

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

    authors: [{ name: "Dexter Stephane METSANOU TSAFACK" }],

    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: "/",
      siteName: "Dexter Stephane Portfolio",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "Dexter Stephane Portfolio",
        },
      ],
      locale: locale === "fr" ? "fr_FR" : "en_US",
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: t.metaTitle,
      description: t.metaDescription,
      images: ["/og-image.png"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocaleFromCookies();

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body>
        <Providers initialLocale={locale}>
          <main className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] relative overflow-hidden">
            {/* BACKGROUND */}

            <div className="absolute inset-0 -z-10">
              <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-[var(--bg-blob-1)] rounded-full blur-[180px] opacity-25"></div>
              <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-[var(--bg-blob-2)] rounded-full blur-[180px] opacity-25"></div>
            </div>

            {/* NAVBAR */}

            <Navbar />

            {/* PAGE CONTENT */}

            <div className="pt-24 flex-1">{children}</div>

            {/* FOOTER */}

            <Footer />
          </main>
        </Providers>
      </body>
    </html>
  );
}
